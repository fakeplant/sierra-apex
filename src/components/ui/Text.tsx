import type { ElementType, ReactNode } from "react";

type TextTone = 1 | 2 | 3;

type TextSize = "base" | "sm" | "xs";

type TextProps = {
  children: ReactNode;
  /** 1 = full (900), 2 = medium (900/70), 3 = light (900/50) */
  tone?: TextTone;
  size?: TextSize;
  as?: ElementType;
  className?: string;
};

const tones: Record<TextTone, string> = {
  1: "text-stone-900",
  2: "text-stone-900/70",
  3: "text-stone-900/50",
};

const sizeStyles: Record<TextSize, string> = {
  base: "text-base leading-8 md:text-lg",
  sm: "text-sm leading-7",
  xs: "text-xs leading-6",
};

export function Text({
  children,
  tone = 2,
  size = "base",
  as: Tag = "p",
  className = "",
}: TextProps) {
  return (
    <Tag className={`${tones[tone]} ${sizeStyles[size]} ${className}`}>
      {children}
    </Tag>
  );
}
