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

export type HomeMetric = {
  label: string
  value: string
}

export type HomeSection = {
  eyebrow: string
  title: string
  body: string
  metrics: HomeMetric[]
}
