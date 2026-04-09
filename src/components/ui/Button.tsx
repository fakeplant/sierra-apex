import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ComponentProps<"a"> & {
  variant?: ButtonVariant;
};

const styles: Record<ButtonVariant, string> = {
  primary: "bg-blue-900 text-white! hover:bg-blue-600",
  secondary:
    "border border-stone-300 text-stone-900 hover:text-stone-900 hover:border-stone-400 bg-stone-50",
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
