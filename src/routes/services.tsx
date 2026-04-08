import { createFileRoute } from '@tanstack/react-router'
import { PagePlaceholder } from '../components/marketing/PagePlaceholder'

export const Route = createFileRoute('/services')({
  component: ServicesPage,
})

function ServicesPage() {
  return (
    <PagePlaceholder
      eyebrow="Services"
      title="Outline the planning and wealth-management work with clear, modular sections."
      description="The layout is ready for service categories, planning workflows, and client-fit language without drifting away from the editorial feel of the rest of the site."
      metaDescription="Placeholder services page for Sierra Apex Wealth Advisors."
      cards={[
        {
          title: 'Planning overview',
          body: 'A lead block for your core service categories, ideal client situations, and the outcomes you help clients work toward.',
        },
        {
          title: 'Process snapshots',
          body: 'A section for phased planning, onboarding, review cadence, and how recommendations are presented over time.',
        },
        {
          title: 'Special focus areas',
          body: 'Room for retirement income, tax-aware strategy, legacy goals, business-owner planning, or any niche you want to emphasize.',
        },
      ]}
      footerNote="Once you share service copy, we can turn these three modules into a sharper benefits page with proof points and CTAs."
    />
  )
}
