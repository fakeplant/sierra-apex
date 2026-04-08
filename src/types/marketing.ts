export type AppRoutePath =
  | '/'
  | '/advisors'
  | '/services'
  | '/lpl'
  | '/faq'
  | '/resources'

export type NavItem = {
  label: string
  href: AppRoutePath
  descriptor?: string
}
