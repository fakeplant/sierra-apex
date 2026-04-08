import { createFileRoute } from "@tanstack/react-router";
import { HomeIntroPanel } from "../components/marketing/HomeIntroPanel";
import { SectionFrame } from "../components/marketing/SectionFrame";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { homeSections } from "../content/home";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  useDocumentMeta({
    title: "Home",
    description:
      "Sierra Apex Wealth Advisors — personalized financial planning in Rocklin, CA.",
  });

  return (
    <div>
      <HomeIntroPanel />

      <div id="content" className="border-t border-brand-200">
        {homeSections.map((section) => (
          <SectionFrame
            key={section.title}
            eyebrow={section.eyebrow}
            title={section.title}
            description={section.body}
          >
            <div className="grid gap-6 md:grid-cols-3">
              {section.metrics.map((metric) => (
                <article key={metric.label}>
                  <p className="text-xs font-semibold uppercase tracking-[0.34em] text-brand-400">
                    {metric.label}
                  </p>
                  <p className="mt-3 font-serif text-3xl tracking-[-0.04em] text-brand-900">
                    {metric.value}
                  </p>
                </article>
              ))}
            </div>
          </SectionFrame>
        ))}
      </div>
    </div>
  );
}
