export type NavLink = {
  label: string;
  /** id of the section to scroll to */
  href: `#${string}`;
};

/** Same order as the Figma navbar. */
export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#shop" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];
