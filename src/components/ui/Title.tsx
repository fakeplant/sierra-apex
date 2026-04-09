import type { ElementType, ReactNode } from "react";

type TitleSize = "xl" | "lg" | "md" | "sm";

type TitleProps = {
  children: ReactNode;
  size?: TitleSize;
  as?: ElementType;
  className?: string;
};

const sizes: Record<TitleSize, string> = {
  xl: "text-5xl md:text-7xl tracking-[-0.05em]",
  lg: "text-4xl md:text-5xl tracking-[-0.04em]",
  md: "text-3xl md:text-4xl tracking-[-0.03em]",
  sm: "text-2xl tracking-[-0.03em]",
};

export function Title({
  children,
  size = "lg",
  as: Tag = "h2",
  className = "",
}: TitleProps) {
  return (
    <Tag
      className={`font-serif leading-none text-stone-900 ${sizes[size]} ${className}`}
    >
      {children}
    </Tag>
  );
}
