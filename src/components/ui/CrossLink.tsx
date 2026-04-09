import { Link } from "@tanstack/react-router"

type CrossLinkProps = {
  to: string
  children: string
  className?: string
}

export function CrossLink({ to, children, className = "" }: CrossLinkProps) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2 text-sm font-semibold text-brand-500 transition-colors hover:text-brand-700 ${className}`}
    >
      {children}
      <span aria-hidden="true">&rarr;</span>
    </Link>
  )
}
