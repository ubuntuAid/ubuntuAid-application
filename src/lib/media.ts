import "server-only";
import type { Media } from "./strapi";

/** Cloudinary URLs are absolute; a local Strapi returns paths under /uploads. */
export function mediaProps(media: Media) {
  return {
    src: media.url.startsWith("/")
      ? `${process.env.STRAPI_URL ?? ""}${media.url}`
      : media.url,
    width: media.width,
    height: media.height,
    // next/image only optimises hosts listed in next.config.ts.
    unoptimized: !media.url.startsWith("https://res.cloudinary.com/"),
  };
}
