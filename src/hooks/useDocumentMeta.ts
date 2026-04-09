import { useEffect } from "react"
import type { ReactNode } from "react"

export type DocumentMetaOptions = {
  title: string
  description: string
  /** Canonical path, e.g. "/services" — full URL built automatically */
  canonical?: string
  /** Open Graph type — defaults to "website" */
  ogType?: string
  /** Open Graph image URL */
  ogImage?: string
}

import { firm } from "../content/firm"

const baseTitle = firm.name
const siteUrl = firm.url

/**
 * Sets document title + meta description.
 * Use <SiteMeta> in the root layout for global structured data / OG defaults.
 * Use <PageMeta> in each route for per-page overrides.
 */
export function useDocumentMeta({
  title,
  description,
  canonical,
  ogType = "website",
  ogImage,
}: DocumentMetaOptions) {
  useEffect(() => {
    const fullTitle = `${title} | ${baseTitle}`
    const canonicalUrl = canonical ? `${siteUrl}${canonical}` : undefined

    // Title
    const previousTitle = document.title
    document.title = fullTitle

    // Description
    const metaDesc = getOrCreateMeta("description")
    const prevDesc = metaDesc.content
    metaDesc.content = description

    // OG tags
    const ogTitleMeta = getOrCreateMeta("og:title", "property")
    const prevOgTitle = ogTitleMeta.content
    ogTitleMeta.content = fullTitle

    const ogDescMeta = getOrCreateMeta("og:description", "property")
    const prevOgDesc = ogDescMeta.content
    ogDescMeta.content = description

    const ogTypeMeta = getOrCreateMeta("og:type", "property")
    const prevOgType = ogTypeMeta.content
    ogTypeMeta.content = ogType

    const ogUrlMeta = getOrCreateMeta("og:url", "property")
    const prevOgUrl = ogUrlMeta.content
    if (canonicalUrl) ogUrlMeta.content = canonicalUrl

    const ogSiteName = getOrCreateMeta("og:site_name", "property")
    const prevOgSiteName = ogSiteName.content
    ogSiteName.content = baseTitle

    let prevOgImage = ""
    const ogImageMeta = ogImage
      ? (() => {
          const m = getOrCreateMeta("og:image", "property")
          prevOgImage = m.content
          m.content = ogImage
          return m
        })()
      : null

    // Twitter card
    const twCard = getOrCreateMeta("twitter:card")
    const prevTwCard = twCard.content
    twCard.content = "summary"

    // Canonical link
    let canonicalEl = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    )
    const prevCanonical = canonicalEl?.href ?? ""
    if (canonicalUrl) {
      if (!canonicalEl) {
        canonicalEl = document.createElement("link")
        canonicalEl.rel = "canonical"
        document.head.appendChild(canonicalEl)
      }
      canonicalEl.href = canonicalUrl
    }

    return () => {
      document.title = previousTitle
      metaDesc.content = prevDesc
      ogTitleMeta.content = prevOgTitle
      ogDescMeta.content = prevOgDesc
      ogTypeMeta.content = prevOgType
      ogUrlMeta.content = prevOgUrl
      ogSiteName.content = prevOgSiteName
      if (ogImageMeta) ogImageMeta.content = prevOgImage
      twCard.content = prevTwCard
      if (canonicalEl) canonicalEl.href = prevCanonical
    }
  }, [title, description, canonical, ogType, ogImage])
}

function getOrCreateMeta(
  name: string,
  attr: "name" | "property" = "name",
): HTMLMetaElement {
  const existing = document.querySelector<HTMLMetaElement>(
    `meta[${attr}="${name}"]`,
  )
  if (existing) return existing

  const el = document.createElement("meta")
  el.setAttribute(attr, name)
  document.head.appendChild(el)
  return el
}
