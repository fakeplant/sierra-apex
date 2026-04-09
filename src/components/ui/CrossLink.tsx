import { Link } from "@tanstack/react-router";

type CrossLinkProps = {
  to: string;
  children: string;
  className?: string;
};

export function CrossLink({ to, children, className = "" }: CrossLinkProps) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2 text-sm font-semibold text-blue-900 transition-colors hover:text-blue-900 ${className}`}
    >
      {children}
      <span aria-hidden="true">&rarr;</span>
    </Link>
  );
}
