export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Facilities & Services", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact & Location", href: "/contact" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Facilities & Services", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact & Location", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];
