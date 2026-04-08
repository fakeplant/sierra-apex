import type { ReactNode } from 'react'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { Reveal } from './Reveal'
import { SectionFrame } from './SectionFrame'

type PageCard = {
  title: string
  body: string
}

type PagePlaceholderProps = {
  eyebrow: string
  title: string
  description: string
  metaDescription: string
  cards: PageCard[]
  footerNote: ReactNode
}

export function PagePlaceholder({
  eyebrow,
  title,
  description,
  metaDescription,
  cards,
  footerNote,
}: PagePlaceholderProps) {
  useDocumentMeta({
    title,
    description: metaDescription,
  })

  return (
    <div>
      <section className="px-6 pt-12 md:px-10 md:pt-20 lg:px-14 lg:pt-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-none tracking-[-0.05em] text-brand-900 md:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-8 text-brand-900/60 md:text-lg">
            {description}
          </p>
        </Reveal>
      </section>

      <SectionFrame
        eyebrow="Working draft"
        title="Placeholder content modules are ready for real copy."
        description="These cards are standing in for the specific messaging, proof points, and offers you want to land on this page."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <article key={card.title}>
              <h3 className="font-serif text-2xl tracking-[-0.03em] text-brand-900">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-brand-900/60">{card.body}</p>
            </article>
          ))}
        </div>
      </SectionFrame>

      <section className="px-6 pb-16 md:px-10 md:pb-20 lg:px-14">
        <Reveal>
          <div className="border-t border-brand-200 pt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-brand-900/30">
              Next content pass
            </p>
            <div className="mt-5 max-w-2xl text-pretty text-base leading-8 text-brand-900/60 md:text-lg">
              {footerNote}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
