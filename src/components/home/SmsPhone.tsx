import { Phone } from "./mock";

/* A sample conversation, in Kiswahili in every language of the site. */
const messages = [
  { mine: true, text: "MSAADA" },
  {
    mine: false,
    text: "Karibu UbuntuAid. Jibu: 1 Hifadhi na ukimbizi, 2 Kazi, 3 Makazi, 4 Familia",
  },
  { mine: true, text: "1" },
  {
    mine: false,
    text: "Asante. Nambari yako ni UA-7K3P. Mwanasheria atakupigia simu.",
  },
];

export function SmsPhone() {
  return (
    <Phone
      screen="bg-slate-100"
      className="relative mx-auto mt-4 h-[26rem] w-56 md:absolute md:inset-x-0 md:top-44 md:mt-0"
    >
      <div className="flex items-center gap-2 border-b border-neutral-200 bg-white px-3 py-2 text-[13px] font-bold">
        <span className="flex size-6 items-center justify-center rounded-full bg-brand-blue text-[10px] text-white">
          UA
        </span>
        UbuntuAid
      </div>
      <div lang="sw" dir="ltr" className="flex flex-col gap-2 p-2.5 text-xs">
        {messages.map(({ mine, text }) => (
          <p
            key={text}
            className={`max-w-[85%] rounded-xl px-2.5 py-2 ${mine ? "self-end rounded-br-sm bg-brand-blue font-bold text-white" : "self-start rounded-bl-sm border border-neutral-200 bg-white"}`}
          >
            {text}
          </p>
        ))}
      </div>
    </Phone>
  );
}
