import { createFileRoute, Link } from "@tanstack/react-router"
import { useDocumentMeta } from "../hooks/useDocumentMeta"
import { Reveal } from "../components/marketing/Reveal"
import { MiniChart } from "../components/marketing/MiniChart"
import {
  servicesIntro,
  serviceCategories,
  primaryServices,
  secondaryServices,
} from "../content/services"
import type { ServiceItem } from "../content/services"

export const Route = createFileRoute("/services")({
  component: ServicesPage,
})

function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article className="group">
      <div className="mb-5 h-36 overflow-hidden rounded bg-brand-100/60">
        <MiniChart variant={service.chart} />
      </div>
      <h3 className="font-serif text-2xl tracking-[-0.03em] text-brand-900">
        {service.title}
      </h3>
      <p className="mt-2 text-sm leading-7 text-brand-900/60">
        {service.summary}
      </p>
      <ul className="mt-3 space-y-1.5">
        {service.highlights.map((h) => (
          <li
            key={h}
            className="flex items-start gap-2 text-sm leading-6 text-brand-900/60"
          >
            <span className="mt-2 block h-1 w-1 shrink-0 rounded-full bg-brand-500" />
            {h}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-6 text-brand-900/30 italic">
        {service.detail}
      </p>
    </article>
  )
}

function ServicesPage() {
  useDocumentMeta({
    title: "Services",
    description:
      "Explore services like Portfolio Management, Retirement Strategies, and Risk Management from Sierra Apex Wealth Advisors.",
  })

  return (
    <div>
      {/* Hero */}
      <section className="px-6 pt-12 pb-14 md:px-10 md:pt-20 lg:px-14 lg:pt-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
            {servicesIntro.eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-none tracking-[-0.05em] text-brand-900 md:text-7xl">
            {servicesIntro.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-8 text-brand-900/60 md:text-lg">
            {servicesIntro.description}
          </p>
        </Reveal>
      </section>

      {/* Primary services — large cards with charts */}
      <section className="border-t border-brand-200 px-6 py-14 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
            Core services
          </p>
          <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-none tracking-[-0.04em] text-brand-900 md:text-5xl">
            The Foundation of Every Plan
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {primaryServices.map((service) => (
            <Reveal key={service.title}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Section divider — full-width mini chart */}
      <section className="h-32 border-t border-brand-200 bg-brand-100/40">
        <MiniChart variant="growth" />
      </section>

      {/* Secondary services — dense grid */}
      <section className="px-6 py-14 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
            {serviceCategories.eyebrow}
          </p>
          <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-none tracking-[-0.04em] text-brand-900 md:text-5xl">
            {serviceCategories.headline}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-brand-900/60">
            {serviceCategories.description}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {secondaryServices.map((service) => (
            <Reveal key={service.title}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Cross-link to advisors */}
      <section className="border-t border-brand-200 px-6 py-14 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
                Who's behind the plan
              </p>
              <h2 className="mt-5 font-serif text-3xl leading-tight tracking-[-0.03em] text-brand-900 md:text-4xl">
                Every strategy starts with a conversation
              </h2>
            </div>
            <div>
              <p className="text-base leading-8 text-brand-900/60">
                These services don't exist in isolation — they're coordinated by an advisor who knows your full picture. Learn about the philosophy and the person behind the planning.
              </p>
              <Link
                to="/advisors"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-500 transition-colors hover:text-brand-700"
              >
                Meet your advisor
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
