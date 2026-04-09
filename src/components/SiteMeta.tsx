import { Helmet } from "react-helmet-async"
import { firm, office, advisor } from "../content/firm"

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  "@id": firm.url,
  name: firm.name,
  url: firm.url,
  telephone: advisor.phone,
  email: advisor.email,
  priceRange: "N/A",
  address: {
    "@type": "PostalAddress",
    streetAddress: office.streetFull,
    addressLocality: office.city,
    addressRegion: office.state,
    postalCode: office.zip,
    addressCountry: office.country,
  },
  location: [
    {
      "@type": "PostalAddress",
      streetAddress: office.streetFull,
      addressLocality: office.city,
      addressRegion: office.state,
      postalCode: office.zip,
      addressCountry: office.country,
      telephone: advisor.phone,
    },
  ],
  founder: {
    "@type": "Person",
    name: advisor.name,
    jobTitle: advisor.title,
  },
  description: firm.description,
}

export function SiteMeta() {
  return (
    <Helmet>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content={firm.shortDescription} />
      <meta property="og:site_name" content={firm.name} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta property="og:image" content={`${firm.url}/og-image.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <link rel="canonical" href={firm.url} />
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  )
}
