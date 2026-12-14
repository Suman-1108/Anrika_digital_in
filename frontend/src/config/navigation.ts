export interface NavLinkItem {
  name: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Our Work", href: "/portfolio" },
  { name: "Process", href: "/process" },
  { name: "Careers", href: "/careers" },
];
