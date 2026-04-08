import { createFileRoute } from "@tanstack/react-router";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { Reveal } from "../components/marketing/Reveal";
import { Accordion } from "../components/marketing/Accordion";
import { Button } from "../components/ui/Button";
import { faqItems } from "../content/faq";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
});

function FaqPage() {
  useDocumentMeta({
    title: "FAQ",
    description:
      "Find answers to common questions about our financial guidance and services.",
  });

  return (
    <div className="mx-auto max-w-3xl px-6 py-12 md:py-20 lg:py-24">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
          FAQ
        </p>
        <h1 className="mt-5 font-serif text-5xl leading-none tracking-tight text-brand-900 md:text-7xl">
          Questions we hear often
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-base leading-8 text-brand-900/60 md:text-lg">
          Straightforward answers about how we work, what to expect, and how to
          get started.
        </p>
      </Reveal>

      <div className="mt-12">
        <Reveal>
          <Accordion items={faqItems} />
        </Reveal>
      </div>

      <Reveal>
        <div className="mt-16 border-t border-brand-200 pt-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-brand-900/30">
            Ready to talk?
          </p>
          <h2 className="mt-4 font-serif text-3xl tracking-tight text-brand-900 md:text-4xl">
            If you have any questions, feel free to contact me
          </h2>
          <p className="mt-4 text-base leading-8 text-brand-900/60">
            No pressure, no obligation — just a conversation about your life and
            your goals.
          </p>
          <div className="mt-8 inline-flex">
            <Button href="/contact" className="w-auto">
              Request a Consultation
            </Button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
