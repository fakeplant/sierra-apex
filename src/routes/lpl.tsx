import { createFileRoute } from '@tanstack/react-router'
import { PagePlaceholder } from '../components/marketing/PagePlaceholder'

export const Route = createFileRoute('/lpl')({
  component: LplPage,
})

function LplPage() {
  return (
    <PagePlaceholder
      eyebrow="LPL"
      title="Reserve a clean space for platform context, affiliations, and disclosure-friendly support copy."
      description="This page can carry firm relationship language, platform information, and supporting credibility details in a format that still feels on-brand."
      metaDescription="Placeholder LPL page for Sierra Apex Wealth Advisors."
      cards={[
        {
          title: 'Affiliation overview',
          body: 'A concise explanation of the LPL relationship, how it supports the practice, and why it matters for clients.',
        },
        {
          title: 'Operational confidence',
          body: 'A useful spot for custody, reporting, and service-experience details that help visitors understand the broader ecosystem.',
        },
        {
          title: 'Disclosure-ready area',
          body: 'A content zone designed to accept more formal language without disrupting the visual rhythm of the site.',
        },
      ]}
      footerNote="When you have the approved relationship language ready, we can shape this page around compliance needs while keeping it visually restrained."
    />
  )
}
