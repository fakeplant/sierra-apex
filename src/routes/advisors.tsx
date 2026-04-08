import { createFileRoute, Link } from "@tanstack/react-router"
import { useDocumentMeta } from "../hooks/useDocumentMeta"
import { Reveal } from "../components/marketing/Reveal"
import {
  firmStory,
  differentiators,
  advisorProfile,
} from "../content/advisors"

export const Route = createFileRoute("/advisors")({
  component: AdvisorsPage,
})

function AdvisorsPage() {
  useDocumentMeta({
    title: "About",
    description:
      "Discover how Sierra Apex Wealth Advisors partners with professionals for comprehensive financial planning.",
  })

  return (
    <div>
      {/* Firm story hero */}
      <section className="px-6 pt-12 pb-14 md:px-10 md:pt-20 lg:px-14 lg:pt-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
            {firmStory.eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-none tracking-[-0.05em] text-brand-900 md:text-7xl">
            {firmStory.headline}
          </h1>
        </Reveal>

        <Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="space-y-5">
              {firmStory.paragraphs.slice(0, 2).map((p, i) => (
                <p
                  key={i}
                  className="text-base leading-8 text-brand-900/60 md:text-lg"
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="space-y-5">
              {firmStory.paragraphs.slice(2).map((p, i) => (
                <p
                  key={i}
                  className="text-base leading-8 text-brand-900/60 md:text-lg"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Jeff Sinclair bio — moved above differentiators */}
      <section className="border-t border-brand-200 px-6 py-14 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
            Meet the advisor
          </p>
          <h2 className="mt-5 max-w-xl font-serif text-4xl leading-none tracking-[-0.04em] text-brand-900 md:text-5xl">
            The Professional Behind Your Strategy
          </h2>
        </Reveal>

        <Reveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.5fr]">
            {/* Left — headshot + name card */}
            <div>
              {/* Headshot placeholder */}
              <div className="mb-6 flex aspect-[4/5] items-center justify-center overflow-hidden rounded bg-brand-200/60">
                <div className="flex flex-col items-center gap-3 text-brand-900/20">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-16 w-16"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M20 21a8 8 0 0 0-16 0" />
                  </svg>
                  <span className="text-xs font-semibold uppercase tracking-widest">
                    Headshot
                  </span>
                </div>
              </div>

              <div className="rounded border border-brand-200 bg-brand-100/40 p-8 md:p-10">
                <p className="font-serif text-3xl tracking-[-0.03em] text-brand-900">
                  {advisorProfile.name}
                </p>
                <p className="mt-1 text-sm font-medium text-brand-900/60">
                  {advisorProfile.title}
                </p>

                <div className="mt-8 space-y-3 border-t border-brand-200 pt-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.34em] text-brand-900/30">
                      Phone
                    </p>
                    <p className="mt-1 text-sm text-brand-900/60">
                      {advisorProfile.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.34em] text-brand-900/30">
                      Education
                    </p>
                    <p className="mt-1 text-sm text-brand-900/60">
                      UCLA, B.A. Economics (Honors)
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.34em] text-brand-900/30">
                      Location
                    </p>
                    <p className="mt-1 text-sm text-brand-900/60">
                      Rocklin, California
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — bio */}
            <div className="space-y-5">
              {advisorProfile.bio.map((p, i) => (
                <p
                  key={i}
                  className="text-base leading-8 text-brand-900/60 md:text-lg"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* The Sierra Apex Difference */}
      <section className="border-t border-brand-200 px-6 py-14 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
            Why I'm different
          </p>
          <h2 className="mt-5 max-w-xl font-serif text-4xl leading-none tracking-[-0.04em] text-brand-900 md:text-5xl">
            The Sierra Apex Difference
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-brand-900/60">
            There's no shortage of financial advisors. What's harder to find is one who truly specializes in your profession, your life stage, and the complexity that comes with it.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded border border-brand-200 bg-brand-200 md:grid-cols-2">
          {differentiators.map((d, i) => (
            <Reveal key={d.title}>
              <article className="flex h-full flex-col bg-brand-50 p-8 md:p-10">
                <p className="mb-4 font-serif text-3xl leading-none tracking-[-0.04em] text-brand-900/20">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-serif text-xl tracking-[-0.02em] text-brand-900 md:text-2xl">
                  {d.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-brand-900/60">
                  {d.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Cross-link to services */}
      <section className="border-t border-brand-200 px-6 py-14 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
                What we do
              </p>
              <h2 className="mt-5 font-serif text-3xl leading-tight tracking-[-0.03em] text-brand-900 md:text-4xl">
                See the full range of services behind the strategy
              </h2>
            </div>
            <div>
              <p className="text-base leading-8 text-brand-900/60">
                From portfolio management and retirement planning to estate
                strategy and small business guidance — every service is
                designed to work together as part of your plan.
              </p>
              <Link
                to="/services"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-500 transition-colors hover:text-brand-700"
              >
                Explore all services
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
