export const NAV_ITEMS = [
  { href: "/", label: "HOME" },
  { href: "/route", label: "ROUTE" },
  { href: "/diary", label: "DIARY" },
  { href: "/photos", label: "PHOTOS" },
  { href: "/videos", label: "VIDEOS" },
  { href: "/press", label: "PRESS" },
  { href: "/messages", label: "MESSAGES" },
  { href: "/contact", label: "CONTACT" },
] as const;

export type NavHref = (typeof NAV_ITEMS)[number]["href"];
