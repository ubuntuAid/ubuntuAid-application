"use server";

import { revalidateTag } from "next/cache";
import { callStrapi } from "@/lib/api";
import { formLocale, isBot, normalisePhone, text } from "@/lib/form";
import type { HelpState } from "@/components/help/steps";
import { HELP_STEPS } from "@/components/help/steps";

type Errors = NonNullable<HelpState["error"]>;

const errorFor = (status: number, fallback: Errors): Errors => {
  if (status === 429) return "tooMany";
  if (status === 403) return "notAccepted";
  if (status === 503) return "smsFailed";
  if (status === 400) return fallback;
  return "network";
};

async function sendCode(phone: string, language: string) {
  return callStrapi("phone-verifications", {
    body: { data: { phone, language } },
  });
}

/**
 * One step of the Get Help flow. All answers travel with the form, so nothing is
 * stored on the device or the web server, and it works before JavaScript loads.
 */
export async function helpStep(
  previous: HelpState,
  form: FormData,
): Promise<HelpState> {
  const locale = formLocale(form);
  const answers = {
    practiceArea: text(form, "practiceArea"),
    description: text(form, "description"),
    location: text(form, "location"),
    phone: text(form, "phone"),
    token: text(form, "token"),
  };
  const attempt = previous.attempt + 1;
  const current = HELP_STEPS.find((step) => step === text(form, "step"));
  const step = current ?? "issue";
  const stay = (error: Errors): HelpState => ({
    step,
    answers,
    error,
    attempt,
  });
  const go = (
    next: HelpState["step"],
    extra: Partial<HelpState> = {},
  ): HelpState => ({ step: next, answers, attempt, ...extra });

  const intent = text(form, "intent");
  const index = HELP_STEPS.indexOf(step);
  if (intent === "back") {
    // The code step is used up once confirmed, so go back to the phone.
    return go(step === "consent" ? "phone" : HELP_STEPS[Math.max(0, index - 1)]);
  }

  switch (step) {
    case "issue":
      return answers.practiceArea ? go("describe") : stay("chooseIssue");
    case "describe":
      if (answers.description.length < 10) return stay("describeMore");
      return answers.description.length > 2000
        ? stay("tooLong")
        : go("location");
    case "location":
      return answers.location.length > 120 ? stay("tooLong") : go("phone");
    case "phone": {
      const phone = normalisePhone(answers.phone);
      if (!phone) return stay("phone");
      answers.phone = phone;
      answers.token = "";
      // A bot is shown the next screen, but no SMS is sent.
      if (isBot(form)) return go("code");
      const sent = await sendCode(phone, locale);
      return sent.ok ? go("code") : stay(errorFor(sent.status, "phone"));
    }
    case "code": {
      if (intent === "resend") {
        const sent = await sendCode(answers.phone, locale);
        return sent.ok
          ? go("code", { notice: "resent" })
          : stay(errorFor(sent.status, "phone"));
      }
      const code = text(form, "code").replace(/\s/g, "");
      if (!/^\d{6}$/.test(code) || isBot(form)) return stay("code");
      const confirmed = await callStrapi<{
        data: { verificationToken: string };
      }>("phone-verifications/confirm", {
        body: { data: { phone: answers.phone, code } },
      });
      if (!confirmed.ok) return stay(errorFor(confirmed.status, "code"));
      answers.token = confirmed.data.data.verificationToken;
      return go("consent");
    }
    case "consent": {
      if (form.get("consent") !== "yes") return stay("consent");
      if (isBot(form)) return stay("network");
      const created = await callStrapi<{ data: { referenceCode: string } }>(
        "help-requests",
        {
          body: {
            data: {
              phone: answers.phone,
              verificationToken: answers.token,
              language: locale,
              practiceArea: answers.practiceArea,
              description: answers.description,
              ...(answers.location && { location: answers.location }),
              consentGiven: true,
            },
          },
        },
      );
      if (created.ok) {
        return {
          step: "done",
          referenceCode: created.data.data.referenceCode,
          answers: {
            practiceArea: "",
            description: "",
            location: "",
            phone: "",
            token: "",
          },
          attempt,
        };
      }
      // 403 here almost always means the confirmation expired.
      if (created.status === 403) return go("phone", { error: "confirmAgain" });
      if (created.status === 400 && created.fields.includes("description")) {
        return go("describe", { error: "describeMore" });
      }
      // Our list of practice areas is out of date: reload it and ask again.
      if (created.status === 400 && created.fields.includes("practiceArea")) {
        revalidateTag("practice-area", { expire: 0 });
        answers.practiceArea = "";
        return go("issue", { error: "chooseIssue" });
      }
      return stay(errorFor(created.status, "network"));
    }
    default:
      return go("issue");
  }
}
