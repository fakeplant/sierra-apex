import { Link } from "@tanstack/react-router";
import { accountPanel, navigationItems } from "../../content/navigation";
import { BrandMark } from "./BrandMark";
import { Button } from "../ui/Button";

type SidebarNavProps = {
  mobile?: boolean;
  onNavigate?: () => void;
};

export function SidebarNav({ mobile = false, onNavigate }: SidebarNavProps) {
  return (
    <div
      className={`flex h-full flex-col ${
        mobile ? "px-6 py-2" : "border-r border-stone-200 bg-stone-50 px-6 py-7"
      }`}
    >
      {!mobile && (
        <div className="mb-8">
          <BrandMark compact />
        </div>
      )}

      <nav className="space-y-0" aria-label="Primary">
        {navigationItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            activeOptions={{ exact: item.href === "/" }}
            onClick={onNavigate}
            className="block py-1.5 text-lg font-medium text-stone-900 transition-colors hover:text-stone-900 outline-none focus-visible:text-stone-900 focus-visible:nav-active"
            activeProps={{
              className: "text-stone-900 nav-active",
            }}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-8 text-stone-900/70">
        {!mobile && (
          <>
            <div className="space-y-1 mb-3 text-xs leading-tight">
              {accountPanel.addressLines.map((line) => (
                <p key={line} className="text-stone-900/70">
                  {line}
                </p>
              ))}
            </div>

            <div className="space-y-1 mb-3 text-xs leading-tight">
              <a
                href={accountPanel.phoneHref}
                className="block text-stone-900/70 transition-colors hover:text-stone-900"
              >
                {accountPanel.phoneLabel}
              </a>
            </div>

            <div className="space-y-1 mb-3 text-xs leading-tight">
              <a
                href={accountPanel.emailHref}
                className="block text-xs break-all text-stone-900/50 transition-colors hover:text-stone-900/70"
              >
                {accountPanel.emailLabel}
              </a>
            </div>
          </>
        )}

        <div className={`flex flex-col gap-2 ${mobile ? "" : "mt-6"}`}>
          <Link
            to="/contact"
            onClick={onNavigate}
            className="inline-flex w-full items-center justify-center rounded bg-blue-900 px-5 py-2.5 text-xs font-bold tracking-widest text-white! transition-colors hover:bg-blue-600"
          >
            Schedule a Call
          </Link>
          <Button href="#" variant="secondary">
            Account View
          </Button>
        </div>
      </div>
    </div>
  );
}
