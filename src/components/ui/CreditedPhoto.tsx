import Image, { type ImageProps } from "next/image";

type Props = Omit<ImageProps, "alt"> & {
  /** Describes the picture, in the page language. */
  alt: string;
  /** Names as the owner wants them shown, e.g. "Organisation / Photographer". */
  credit: string;
  /** Needed for Creative Commons photos: the licence name and its address. */
  licence?: { name: string; url: string };
};

/**
 * A photo with its credit line in the corner.
 * Only for photos where the people shown agreed to this use (see ../CLAUDE.md):
 * a licence or a credit is not their consent. Record that consent first.
 */
export function CreditedPhoto({
  alt,
  credit,
  licence,
  className = "",
  sizes = "(max-width: 1100px) 100vw, 1100px",
  ...image
}: Props) {
  return (
    <figure className={`relative overflow-hidden ${className}`}>
      <Image alt={alt} sizes={sizes} className="h-auto w-full" {...image} />
      <figcaption
        dir="ltr"
        className="absolute end-0 bottom-0 bg-black/70 px-2 py-1 text-xs text-white"
      >
        © <bdi>{credit}</bdi>
        {licence && (
          <>
            {" · "}
            <a href={licence.url} rel="license noopener" className="underline">
              {licence.name}
            </a>
          </>
        )}
      </figcaption>
    </figure>
  );
}
