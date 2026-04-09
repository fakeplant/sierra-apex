import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

export function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.38em] text-stone-900/50 ${className}`}
    >
      {children}
    </p>
  );
}
