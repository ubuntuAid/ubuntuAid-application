export const HELP_STEPS = [
  "issue",
  "describe",
  "location",
  "phone",
  "code",
  "consent",
] as const;

export type HelpState = {
  step: (typeof HELP_STEPS)[number] | "done";
  answers: {
    practiceArea: string;
    description: string;
    location: string;
    phone: string;
    token: string;
  };
  /** Counts submissions, so fields are redrawn with the returned values. */
  attempt: number;
  error?:
    | "chooseIssue"
    | "describeMore"
    | "tooLong"
    | "phone"
    | "code"
    | "consent"
    | "confirmAgain"
    | "tooMany"
    | "notAccepted"
    | "smsFailed"
    | "network";
  notice?: "resent";
  referenceCode?: string;
};

export const initialHelpState: HelpState = {
  step: "issue",
  answers: {
    practiceArea: "",
    description: "",
    location: "",
    phone: "",
    token: "",
  },
  attempt: 0,
};
