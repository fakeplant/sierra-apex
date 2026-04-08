import { createFileRoute } from '@tanstack/react-router'
import { PagePlaceholder } from '../components/marketing/PagePlaceholder'

export const Route = createFileRoute('/advisors')({
  component: AdvisorsPage,
})

function AdvisorsPage() {
  return (
    <PagePlaceholder
      eyebrow="Advisors"
      title="Introduce the people, philosophy, and stewardship behind the firm."
      description="This route is ready for advisor bios, team positioning, differentiators, and the kind of calm, high-trust narrative that fits the home page experience."
      metaDescription="Placeholder advisors page for Sierra Apex Wealth Advisors."
      cards={[
        {
          title: 'Lead advisor profile',
          body: 'A strong opening section for background, credentials, specialty areas, and a concise positioning statement.',
        },
        {
          title: 'Guiding philosophy',
          body: 'Space for your planning beliefs, client relationship model, and the values that anchor the practice.',
        },
        {
          title: 'Why Sierra Apex',
          body: 'A proof-point module for process, partnership style, and the specific kind of client experience you want to signal.',
        },
      ]}
      footerNote="Drop in the bios first and we can shape the layout around headshots, credentials, and whatever level of personal narrative you want."
    />
  )
}
