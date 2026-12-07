import Image from "next/image";
import { mediaProps } from "@/lib/media";
import type { Provider } from "@/lib/strapi";

/** The provider's own photo, or their initials. Never a stand-in picture. */
export function Avatar({
  provider,
  className,
}: {
  provider: Provider;
  className: string;
}) {
  if (provider.photo) {
    return (
      <Image
        {...mediaProps(provider.photo)}
        alt=""
        sizes="144px"
        className={`shrink-0 rounded-full object-cover ${className}`}
      />
    );
  }
  const initials = provider.name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join("");
  return (
    <div
      aria-hidden="true"
      className={`rounded-full flex shrink-0 items-center justify-center bg-brand-blue/10 text-2xl font-bold text-brand-blue ${className}`}
    >
      {initials}
    </div>
  );
}
