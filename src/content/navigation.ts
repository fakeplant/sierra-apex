import type { NavItem } from "../types/marketing";
import { office, advisor } from "./firm";

export const navigationItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Advisors", href: "/advisors" },
  { label: "Services", href: "/services" },
  { label: "LPL", href: "/lpl" },
  { label: "FAQ", href: "/faq" },
  { label: "Resources", href: "/resources" },
  // { label: 'Contact', href: '/contact' },
];

export const accountPanel = {
  heading: "Account View",
  subheading: "Placeholder portal block",
  addressLines: office.addressLines,
  phoneLabel: advisor.phone,
  phoneHref: advisor.phoneHref,
  emailLabel: advisor.email,
  emailHref: advisor.emailHref,
  portalLabel: "Portal Placeholder",
};
