import type { NavItem } from '../types/marketing'

export const navigationItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Advisors', href: '/advisors' },
  { label: 'Services', href: '/services' },
  { label: 'LPL', href: '/lpl' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Resources', href: '/resources' },
]

export const accountPanel = {
  heading: 'Account View',
  subheading: 'Placeholder portal block',
  addressLines: ['4465 Granite Drive', 'Suite 1016', 'Rocklin, CA 95677'],
  phoneLabel: '(530) 770-7710',
  phoneHref: 'tel:+15307707710',
  emailLabel: 'jeff@sierraapexwealth.com',
  emailHref: 'mailto:jeff@sierraapexwealth.com',
  portalLabel: 'Portal Placeholder',
}
