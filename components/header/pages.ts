/** The options in the menu, in order. "Create your video" has its own button. */
export const pages = [
  { name: "Home", href: "/" },
  { name: "Templates", href: "/templates" },
  { name: "Occasions", href: "/occasions" },
  { name: "How it works", href: "/how-it-works" },
] as const;

/** For aria-current: "page" for the page itself, "true" for the part of the site it belongs to. */
export const isCurrent = (href: string, path: string) => (href === path ? "page" : href !== "/" && path.startsWith(`${href}/`) ? "true" : undefined);
