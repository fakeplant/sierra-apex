import { BrandMark } from "../layout/BrandMark";
import { Reveal } from "./Reveal";
import { GrowthBackground } from "./GrowthBackground";
import { IconChevronDown } from "@tabler/icons-react";

export function HomeIntroPanel() {
  const scrollToContent = () => {
    document.getElementById("content")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative z-10 flex min-h-[calc(100svh-73px)] flex-col items-center px-6 py-16 lg:min-h-svh lg:px-12">
      <GrowthBackground />

      <div className="flex-1" />

      <Reveal className="relative flex flex-col items-center text-center">
        <BrandMark />
      </Reveal>

      <div className="flex-1" />

      <button
        type="button"
        onClick={scrollToContent}
        className="shimmer relative flex cursor-pointer flex-col items-center gap-1 pb-0 text-stone-900/50 transition-colors hover:text-stone-900/70"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.3em]">
          Learn more
        </span>
        <IconChevronDown size={18} stroke={1.5} />
      </button>
    </section>
  );
}
