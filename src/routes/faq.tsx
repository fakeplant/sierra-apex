import { createFileRoute } from "@tanstack/react-router"
import { useDocumentMeta } from "../hooks/useDocumentMeta"
import { Reveal } from "../components/marketing/Reveal"
import { Accordion } from "../components/marketing/Accordion"
import { Section } from "../components/ui/Section"
import { Title } from "../components/ui/Title"
import { Text } from "../components/ui/Text"
import { Eyebrow } from "../components/ui/Eyebrow"
import { faqItems } from "../content/faq"

export const Route = createFileRoute("/faq")({
  component: FaqPage,
})

function FaqPage() {
  useDocumentMeta({
    title: "FAQ",
    description:
      "Find answers to common questions about our financial guidance and services.",
    canonical: "/faq",
  })

  return (
    <div>
      <Section border={false} width="narrow" className="pt-12 md:pt-20 lg:pt-24">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <Title size="xl" as="h1" className="mt-5">
            Questions we hear often
          </Title>
          <Text className="mt-6 max-w-2xl text-pretty">
            Straightforward answers about how we work, what to expect, and how
            to get started.
          </Text>
        </Reveal>

        <div className="mt-12">
          <Reveal>
            <Accordion items={faqItems} />
          </Reveal>
        </div>

      </Section>
    </div>
  )
}
