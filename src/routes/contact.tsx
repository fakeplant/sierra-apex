import { createFileRoute } from "@tanstack/react-router";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { Reveal } from "../components/marketing/Reveal";
import { Section } from "../components/ui/Section";
import { Title } from "../components/ui/Title";
import { Text } from "../components/ui/Text";
import { Eyebrow } from "../components/ui/Eyebrow";
import { Button } from "../components/ui/Button";
import { contactIntro } from "../content/contact";
import { office, advisor, mapEmbedUrl } from "../content/firm";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  useDocumentMeta({
    title: "Contact",
    description:
      "Get in touch with Sierra Apex Wealth Advisors. Call, email, or visit our Rocklin, CA office.",
    canonical: "/contact",
  });

  return (
    <div>
      <Section border={false} className="pt-12 md:pt-20 lg:pt-24">
        <Reveal>
          <Eyebrow>{contactIntro.eyebrow}</Eyebrow>
          <Title size="xl" as="h1" className="mt-5">
            {contactIntro.headline}
          </Title>
          <Text className="mt-6 max-w-2xl">{contactIntro.description}</Text>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            {/* Office Details */}
            <div>
              <Title size="sm" as="h2">
                {office.label}
              </Title>

              <div className="mt-6 space-y-5">
                {/* Address */}
                <div>
                  <Text
                    tone={2}
                    size="xs"
                    className="mb-1 font-semibold uppercase tracking-wider"
                  >
                    Address
                  </Text>
                  {office.addressLines.map((line) => (
                    <Text key={line} tone={2}>
                      {line}
                    </Text>
                  ))}
                </div>

                {/* Phone */}
                <div>
                  <Text
                    tone={2}
                    size="xs"
                    className="mb-1 font-semibold uppercase tracking-wider"
                  >
                    Phone
                  </Text>
                  <Text tone={2}>
                    <a
                      href={advisor.phoneHref}
                      className="text-stone-900/60 transition-colors hover:text-stone-900"
                    >
                      {advisor.phone}
                    </a>
                  </Text>
                </div>

                {/* Hours */}
                <div>
                  <Text
                    tone={2}
                    size="xs"
                    className="mb-1 font-semibold uppercase tracking-wider"
                  >
                    Office Hours
                  </Text>
                  {office.hours.map((h) => (
                    <Text key={h.label} tone={2}>
                      {h.label}: {h.value}
                    </Text>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button href={advisor.phoneHref} variant="primary">
                  Call Now
                </Button>
                <Button href={advisor.emailHref} variant="secondary">
                  Send Email
                </Button>
              </div>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-lg border border-stone-200">
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 400 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sierra Apex Wealth Advisors office location"
              />
            </div>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
