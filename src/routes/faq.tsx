import { createFileRoute } from '@tanstack/react-router'
import { PagePlaceholder } from '../components/marketing/PagePlaceholder'

export const Route = createFileRoute('/faq')({
  component: FaqPage,
})

function FaqPage() {
  return (
    <PagePlaceholder
      eyebrow="FAQ"
      title="Stage a question-and-answer page that feels composed instead of cluttered."
      description="This route gives us room for common questions, onboarding expectations, service boundaries, and practical logistics while keeping the tone steady and elegant."
      metaDescription="Placeholder FAQ page for Sierra Apex Wealth Advisors."
      cards={[
        {
          title: 'Working together',
          body: 'Use this area for how engagements begin, what meetings look like, and how the relationship is typically structured.',
        },
        {
          title: 'Investment process',
          body: 'A placeholder for philosophy, coordination with planning, rebalancing, and how decisions are communicated.',
        },
        {
          title: 'Practical details',
          body: 'An easy place for office logistics, client portal guidance, timelines, and next-step expectations.',
        },
      ]}
      footerNote="Once your real FAQs are ready, this can become an accordion or remain deck-style depending on how conversational you want it to feel."
    />
  )
}
