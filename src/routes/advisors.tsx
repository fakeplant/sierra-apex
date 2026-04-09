import { createFileRoute } from "@tanstack/react-router"
import { useDocumentMeta } from "../hooks/useDocumentMeta"
import { Reveal } from "../components/marketing/Reveal"
import { Section } from "../components/ui/Section"
import { Title } from "../components/ui/Title"
import { Text } from "../components/ui/Text"
import { Eyebrow } from "../components/ui/Eyebrow"
import { CrossLink } from "../components/ui/CrossLink"
import { IconDownload } from "@tabler/icons-react"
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
    canonical: "/advisors",
  })

  return (
    <div>
      {/* Firm story hero */}
      <Section border={false} className="pt-12 md:pt-20 lg:pt-24">
        <Reveal>
          <Eyebrow>{firmStory.eyebrow}</Eyebrow>
          <Title size="xl" as="h1" className="mt-5 max-w-4xl">
            {firmStory.headline}
          </Title>
        </Reveal>

        <Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12">
            {firmStory.paragraphs.map((p, i) => (
              <Text key={i} className="text-pretty">
                {p}
              </Text>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* Jeff Sinclair bio */}
      <Section>
        <Reveal>
          <Eyebrow>Meet the advisor</Eyebrow>
          <Title size="lg" className="mt-5 max-w-xl">
            The Professional Behind Your Strategy
          </Title>
        </Reveal>

        <Reveal>
          <div className="mt-12">
            <div className="flex overflow-hidden rounded border border-brand-200 bg-brand-100/40">
              <div className="flex shrink-0 items-start justify-center self-stretch bg-brand-200/60 p-6">
                <div className="flex aspect-square w-48 flex-col items-center justify-center gap-2 rounded bg-brand-300/30 text-brand-900/20">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-12 w-12"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M20 21a8 8 0 0 0-16 0" />
                  </svg>
                  <span className="text-[10px] font-semibold uppercase tracking-widest">
                    Headshot
                  </span>
                </div>
              </div>

              <div className="min-w-0 p-6 md:p-8">
                <Title size="md" as="p">
                  {advisorProfile.name}
                </Title>
                <Text size="sm" className="mt-1 font-medium">
                  {advisorProfile.title}
                </Text>
                <Text size="sm" className="mt-1">
                  {advisorProfile.phone}
                </Text>

                <div className="mt-4 space-y-3 border-t border-brand-200 pt-4">
                  {advisorProfile.bio.map((p, i) => (
                    <Text key={i} size="sm">
                      {p}
                    </Text>
                  ))}
                </div>

                <a
                  href="/jeff-sinclair.vcf"
                  download="Jeff Sinclair.vcf"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 underline underline-offset-2 hover:text-brand-900"
                >
                  <IconDownload size={16} />
                  Download Contact
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* The Sierra Apex Difference */}
      <Section>
        <Reveal>
          <Eyebrow>Why I'm different</Eyebrow>
          <Title size="lg" className="mt-5 max-w-xl">
            The Sierra Apex Difference
          </Title>
          <Text className="mt-5 max-w-2xl">
            There's no shortage of financial advisors. What's harder to find is
            one who truly specializes in your profession, your life stage, and
            the complexity that comes with it.
          </Text>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded border border-brand-200 bg-brand-200 md:grid-cols-2">
          {differentiators.map((d, i) => (
            <Reveal key={d.title}>
              <article className="flex h-full flex-col bg-brand-50 p-8 md:p-10">
                <p className="mb-4 font-serif text-3xl leading-none tracking-[-0.04em] text-brand-900/20">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <Title size="sm" as="h3">
                  {d.title}
                </Title>
                <Text size="sm" className="mt-3">
                  {d.body}
                </Text>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Cross-link to services */}
      <Section>
        <Reveal>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <Eyebrow>What we do</Eyebrow>
              <Title size="md" className="mt-5">
                See the full range of services behind the strategy
              </Title>
            </div>
            <div>
              <Text>
                From portfolio management and retirement planning to estate
                strategy and small business guidance — every service is designed
                to work together as part of your plan.
              </Text>
              <CrossLink to="/services" className="mt-5">
                Explore all services
              </CrossLink>
            </div>
          </div>
        </Reveal>
      </Section>
    </div>
  )
}
