import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  /** Full-bleed background behind the max-width content */
  background?: ReactNode;
  /** Show top border */
  border?: boolean;
  /** Use wide max-width (default) or narrow */
  width?: "wide" | "narrow";
};

const widths = {
  wide: "max-w-5xl",
  narrow: "max-w-3xl",
};

export function Section({
  children,
  className = "",
  background,
  border = true,
  width = "wide",
}: SectionProps) {
  return (
    <section
      className={`relative ${border ? "border-t border-stone-200" : ""} ${className}`}
    >
      {background && (
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          {background}
        </div>
      )}
      <div className={`relative mx-auto ${widths[width]} px-6 py-18 md:px-10`}>
        {children}
      </div>
    </section>
  );
}
