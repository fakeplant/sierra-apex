import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ComponentProps<"a"> & {
  variant?: ButtonVariant;
};

const styles: Record<ButtonVariant, string> = {
  primary: "bg-brand-500 text-white! hover:bg-brand-600",
  secondary:
    "border border-brand-300 text-brand-900 hover:text-brand-900 hover:border-brand-400 bg-brand-50",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <a
      {...props}
      className={`inline-flex w-full items-center justify-center rounded px-5 py-2.5 text-xs font-bold tracking-widest transition-colors ${styles[variant]} ${className}`}
    />
  );
}
