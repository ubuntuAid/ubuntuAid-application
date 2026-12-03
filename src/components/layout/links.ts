/** The main navigation. Nothing else goes in it (see CLAUDE.md). */
export const links = [
  { href: "/help", key: "help" },
  { href: "/guides", key: "guides" },
  { href: "/our-lawyers", key: "lawyers" },
  { href: "/about", key: "about" },
] as const;

export const footerColumns = [
  {
    key: "help",
    links: [
      { href: "/help", key: "help" },
      { href: "/help/status", key: "status" },
      { href: "/guides", key: "guides" },
    ],
  },
  {
    key: "lawyers",
    links: [
      { href: "/our-lawyers", key: "lawyers" },
      { href: "/offer-aid", key: "offer" },
    ],
  },
  {
    key: "about",
    links: [
      { href: "/about", key: "about" },
      { href: "/terms", key: "terms" },
      { href: "/privacy", key: "privacy" },
    ],
  },
] as const;

/** Add only accounts that UbuntuAid really owns. Nothing is shown while empty. */
export const socialLinks: { href: string; name: string }[] = [];
