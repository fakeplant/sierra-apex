import { createFileRoute } from '@tanstack/react-router'
import { PagePlaceholder } from '../components/marketing/PagePlaceholder'

export const Route = createFileRoute('/resources')({
  component: ResourcesPage,
})

function ResourcesPage() {
  return (
    <PagePlaceholder
      eyebrow="Resources"
      title="Create a home for insights, downloads, and helpful guidance pieces."
      description="This section is designed to hold articles, guides, PDFs, or curated links in a way that feels intentional and consistent with the rest of the site."
      metaDescription="Placeholder resources page for Sierra Apex Wealth Advisors."
      cards={[
        {
          title: 'Featured insight',
          body: 'A hero slot for a lead article, market note, or evergreen planning guide that you want to surface first.',
        },
        {
          title: 'Download library',
          body: 'A clean card pattern for PDF resources, checklists, and planning tools you may want to offer later.',
        },
        {
          title: 'Evergreen education',
          body: 'A placeholder for explainers on retirement, taxes, estate basics, or any resource series you want to build.',
        },
      ]}
      footerNote="If you want, we can turn this into either a clean resource grid or a more article-led journal layout when the content starts arriving."
    />
  )
}
