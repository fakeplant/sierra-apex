import { createFileRoute, Link } from "@tanstack/react-router"
import { HomeIntroPanel } from "../components/marketing/HomeIntroPanel"
import { useDocumentMeta } from "../hooks/useDocumentMeta"
import { Reveal } from "../components/marketing/Reveal"
import { MiniChart } from "../components/marketing/MiniChart"
import {
  planningIntro,
  featuredServices,
  processSteps,
  aboutSnippet,
} from "../content/home"

export const Route = createFileRoute("/")({
  component: HomePage,
})

function HomePage() {
  useDocumentMeta({
    title: "Home",
    description:
      "Sierra Apex Wealth Advisors — personalized financial planning in Rocklin, CA.",
  })

  return (
    <div>
      <HomeIntroPanel />

      <div id="content">
        {/* Planning intro — combined hero messaging */}
        <section className="border-t border-brand-200 px-6 py-14 md:px-10 lg:px-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
              {planningIntro.tagline}
            </p>
            <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-none tracking-[-0.04em] text-brand-900 md:text-6xl">
              {planningIntro.title}
            </h2>
          </Reveal>

          <Reveal>
            <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12">
              <p className="text-pretty text-base leading-8 text-brand-900/60 md:text-lg">
                {planningIntro.lead}
              </p>
              <p className="text-pretty text-base leading-8 text-brand-900/60 md:text-lg">
                {planningIntro.description}
              </p>
            </div>
          </Reveal>

          {/* Ambient chart strip */}
          <div className="mt-10 h-28 overflow-hidden rounded bg-brand-100/50">
            <MiniChart variant="growth" />
          </div>
        </section>

        {/* Featured services grid */}
        <section className="border-t border-brand-200 px-6 py-14 md:px-10 lg:px-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
              Our solutions
            </p>
            <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-none tracking-[-0.04em] text-brand-900 md:text-5xl">
              What We Do at the Summit
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded border border-brand-200 bg-brand-200 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <Reveal key={service.title}>
                <Link
                  to={service.href}
                  className="group flex h-full flex-col bg-brand-50 p-7 transition-colors hover:bg-brand-100/60"
                >
                  <h3 className="font-serif text-xl tracking-[-0.02em] text-brand-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-7 text-brand-900/60">
                    {service.description}
                  </p>
                  <span className="mt-4 text-xs font-semibold text-brand-500 opacity-0 transition-opacity group-hover:opacity-100">
                    Learn more &rarr;
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-8 text-center">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-500 transition-colors hover:text-brand-700"
              >
                Explore all services
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </Reveal>
        </section>

        {/* About snippet */}
        <section className="border-t border-brand-200 px-6 py-14 md:px-10 lg:px-14">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
                  {aboutSnippet.eyebrow}
                </p>
                <blockquote className="mt-6 max-w-lg font-serif text-2xl leading-snug tracking-[-0.02em] text-brand-900 md:text-3xl">
                  &ldquo;{aboutSnippet.quote}&rdquo;
                </blockquote>
                <p className="mt-4 text-sm text-brand-900/30">
                  &mdash; {aboutSnippet.attribution}
                </p>
              </div>
              <div className="flex flex-col justify-center">
                <ul className="space-y-4">
                  {aboutSnippet.bullets.map((bullet) => {
                    const [label, ...rest] = bullet.split(": ")
                    const desc = rest.join(": ")
                    return (
                      <li key={bullet} className="flex items-start gap-3">
                        <span className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                        <span className="text-sm leading-7 text-brand-900/60">
                          <span className="font-semibold text-brand-900">
                            {label}
                          </span>
                          {desc ? `: ${desc}` : ""}
                        </span>
                      </li>
                    )
                  })}
                </ul>
                <Link
                  to="/advisors"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-500 transition-colors hover:text-brand-700"
                >
                  Meet Jeff Sinclair
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Process steps */}
        <section className="border-t border-brand-200 px-6 py-14 md:px-10 lg:px-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
              The process
            </p>
            <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-none tracking-[-0.04em] text-brand-900 md:text-5xl">
              Here's What It's Like to Work Together
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded border border-brand-200 bg-brand-200 md:grid-cols-3">
            {processSteps.map((step) => (
              <Reveal key={step.step}>
                <article className="flex h-full flex-col bg-brand-50 p-8 md:p-10">
                  <p className="font-serif text-4xl leading-none tracking-[-0.04em] text-brand-900/15">
                    {step.step}
                  </p>
                  <h3 className="mt-4 font-serif text-xl tracking-[-0.02em] text-brand-900">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-brand-900/60">
                    {step.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ cross-link */}
        <section className="border-t border-brand-200 px-6 py-14 md:px-10 lg:px-14">
          <Reveal>
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
                  Questions?
                </p>
                <h2 className="mt-5 font-serif text-3xl leading-tight tracking-[-0.03em] text-brand-900 md:text-4xl">
                  Get answers before we even meet
                </h2>
              </div>
              <div>
                <p className="text-base leading-8 text-brand-900/60">
                  From how I charge to what a first meeting looks like — the FAQ
                  covers the practical details so you can come to our
                  conversation feeling prepared.
                </p>
                <Link
                  to="/faq"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-500 transition-colors hover:text-brand-700"
                >
                  Read the FAQ
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  )
}
