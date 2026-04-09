import { createFileRoute } from "@tanstack/react-router";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { Reveal } from "../components/marketing/Reveal";
import { MiniChart } from "../components/marketing/MiniChart";
import { Section } from "../components/ui/Section";
import { Title } from "../components/ui/Title";
import { Text } from "../components/ui/Text";
import { Eyebrow } from "../components/ui/Eyebrow";
import { CrossLink } from "../components/ui/CrossLink";
import {
  servicesIntro,
  serviceCategories,
  primaryServices,
  secondaryServices,
} from "../content/services";
import type { ServiceItem } from "../content/services";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article>
      <div className="mb-5 h-36 overflow-hidden rounded bg-brand-100/60">
        <MiniChart variant={service.chart} />
      </div>
      <Title size="sm" as="h3">
        {service.title}
      </Title>
      <Text size="sm" className="mt-2">
        {service.summary}
      </Text>
      <ul className="mt-3 space-y-1.5">
        {service.highlights.map((h) => (
          <li
            key={h}
            className="flex items-start gap-2 text-sm leading-6 text-brand-900/70"
          >
            <span className="mt-2 block h-1 w-1 shrink-0 rounded-full bg-brand-500" />
            {h}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-6 text-brand-900/50 italic">
        {service.detail}
      </p>
    </article>
  );
}

function ServicesPage() {
  useDocumentMeta({
    title: "Services",
    description:
      "Explore services like Portfolio Management, Retirement Strategies, and Risk Management from Sierra Apex Wealth Advisors.",
    canonical: "/services",
  });

  return (
    <div>
      {/* Hero */}
      <Section border={false} className="pt-12 md:pt-20 lg:pt-24">
        <Reveal>
          <Eyebrow>{servicesIntro.eyebrow}</Eyebrow>
          <Title size="xl" as="h1" className="mt-5 max-w-4xl">
            {servicesIntro.headline}
          </Title>
          <Text className="mt-6 max-w-2xl text-pretty">
            {servicesIntro.description}
          </Text>
        </Reveal>
      </Section>

      {/* Primary services */}
      <Section>
        <Reveal>
          <Eyebrow>Core services</Eyebrow>
          <Title size="lg" className="mt-5 max-w-2xl">
            The Foundation of Every Plan
          </Title>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {primaryServices.map((service) => (
            <Reveal key={service.title}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Secondary services */}
      <Section>
        <Reveal>
          <Eyebrow>{serviceCategories.eyebrow}</Eyebrow>
          <Title size="lg" className="mt-5 max-w-3xl">
            {serviceCategories.headline}
          </Title>
          <Text className="mt-5 max-w-2xl">
            {serviceCategories.description}
          </Text>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {secondaryServices.map((service) => (
            <Reveal key={service.title}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Cross-link to advisors */}
      <Section>
        <Reveal>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <Eyebrow>Who's behind the plan</Eyebrow>
              <Title size="md" className="mt-5">
                Every strategy starts with a conversation
              </Title>
            </div>
            <div>
              <Text>
                These services don't exist in isolation — they're coordinated by
                an advisor who knows your full picture. Learn about the
                philosophy and the person behind the planning.
              </Text>
              <CrossLink to="/advisors" className="mt-5">
                Meet your advisor
              </CrossLink>
            </div>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
