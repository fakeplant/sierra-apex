import { createFileRoute } from "@tanstack/react-router";
import { HomeIntroPanel } from "../components/marketing/HomeIntroPanel";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { Reveal } from "../components/marketing/Reveal";
import { MiniChart } from "../components/marketing/MiniChart";
import { Section } from "../components/ui/Section";
import { Title } from "../components/ui/Title";
import { Text } from "../components/ui/Text";
import { Eyebrow } from "../components/ui/Eyebrow";
import { CrossLink } from "../components/ui/CrossLink";
import {
  planningIntro,
  featuredServices,
  processSteps,
  aboutSnippet,
} from "../content/home";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  useDocumentMeta({
    title: "Home",
    description:
      "Sierra Apex Wealth Advisors — personalized financial planning in Rocklin, CA.",
    canonical: "/",
  });

  return (
    <div>
      <HomeIntroPanel />

      <div id="content">
        {/* Planning intro */}
        <Section>
          <Reveal>
            <Eyebrow>{planningIntro.tagline}</Eyebrow>
            <Title size="lg" className="mt-5 max-w-3xl">
              {planningIntro.title}
            </Title>
          </Reveal>

          <Reveal>
            <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12">
              <Text className="text-pretty">{planningIntro.lead}</Text>
              <Text className="text-pretty">{planningIntro.description}</Text>
            </div>
          </Reveal>
        </Section>

        {/* Featured services grid */}
        <Section>
          <Reveal>
            <Eyebrow>Our solutions</Eyebrow>
            <Title size="lg" className="mt-5 max-w-2xl">
              What We Do at the Summit
            </Title>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded border border-stone-200 bg-stone-200 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <Reveal key={service.title}>
                <Link
                  to={service.href}
                  className="group flex h-full flex-col bg-stone-50 p-7 transition-colors hover:bg-stone-100/60"
                >
                  <Title size="sm" as="h3" className="leading-snug">
                    {service.title}
                  </Title>
                  <Text size="sm" className="mt-2 flex-1">
                    {service.description}
                  </Text>
                  <span className="mt-4 text-xs font-semibold text-blue-900 opacity-0 transition-opacity group-hover:opacity-100">
                    Learn more &rarr;
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-8 text-center">
              <CrossLink to="/services">Explore all services</CrossLink>
            </div>
          </Reveal>
        </Section>

        {/* About snippet */}
        <Section>
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <Eyebrow>{aboutSnippet.eyebrow}</Eyebrow>
                <blockquote className="mt-6 max-w-lg font-serif text-2xl leading-snug tracking-[-0.02em] text-stone-900 md:text-3xl">
                  &ldquo;{aboutSnippet.quote}&rdquo;
                </blockquote>
                <p className="mt-4 text-sm text-stone-900/50">
                  &mdash; {aboutSnippet.attribution}
                </p>
              </div>
              <div className="flex flex-col justify-center">
                <Text className="text-pretty" tone={3}>
                  {aboutSnippet.body}
                </Text>
                <CrossLink to="/advisors" className="mt-6">
                  Meet Jeff Sinclair
                </CrossLink>
              </div>
            </div>
          </Reveal>
        </Section>

        {/* Process steps */}
        <Section>
          <Reveal>
            <Eyebrow>The process</Eyebrow>
            <Title size="lg" className="mt-5 max-w-2xl">
              Here's What It's Like to Work Together
            </Title>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded border border-stone-200 bg-stone-200 md:grid-cols-3">
            {processSteps.map((step) => (
              <Reveal key={step.step}>
                <article className="flex h-full flex-col bg-stone-50 p-8 md:p-10">
                  <p className="font-serif text-4xl leading-none tracking-[-0.04em] text-stone-900/15">
                    {step.step}
                  </p>
                  <Title size="sm" as="h3" className="mt-4">
                    {step.title}
                  </Title>
                  <Text size="sm" className="mt-3">
                    {step.body}
                  </Text>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* FAQ cross-link */}
        <Section>
          <Reveal>
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <Eyebrow>Questions?</Eyebrow>
                <Title size="md" className="mt-5">
                  Get answers before we even meet
                </Title>
              </div>
              <div>
                <Text>
                  From how I charge to what a first meeting looks like — the FAQ
                  covers the practical details so you can come to our
                  conversation feeling prepared.
                </Text>
                <CrossLink to="/faq" className="mt-5">
                  Read the FAQ
                </CrossLink>
              </div>
            </div>
          </Reveal>
        </Section>
      </div>
    </div>
  );
}
