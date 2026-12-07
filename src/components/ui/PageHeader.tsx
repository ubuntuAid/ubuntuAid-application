import { h1, lead } from "./styles";

/** The tinted title band, as on the home page. */
export function PageHeader({
  title,
  intro,
  wide = false,
}: {
  title: string;
  intro?: string;
  wide?: boolean;
}) {
  return (
    <div className="border-b border-neutral-200 bg-brand-blue/5">
      <div
        className={`mx-auto w-full px-5 py-10 sm:py-14 ${wide ? "max-w-[1100px]" : "max-w-xl"}`}
      >
        <h1 className={h1}>{title}</h1>
        {intro && <p className={lead}>{intro}</p>}
      </div>
    </div>
  );
}
