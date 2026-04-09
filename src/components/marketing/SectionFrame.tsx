import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionFrameProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function SectionFrame({
  eyebrow,
  title,
  description,
  children,
}: SectionFrameProps) {
  return (
    <section className="px-6 py-12 md:px-10 lg:px-14">
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.38em] text-stone-900/50">
              {eyebrow}
            </p>
            <h2 className="mt-5 max-w-xl font-serif text-4xl leading-none tracking-[-0.04em] text-stone-900 md:text-6xl">
              {title}
            </h2>
          </div>

          <div className="flex items-end">
            <p className="max-w-xl text-pretty text-base leading-8 text-stone-900/70 md:text-lg">
              {description}
            </p>
          </div>
        </div>

        <div className="mt-10">{children}</div>
      </Reveal>
    </section>
  );
}
