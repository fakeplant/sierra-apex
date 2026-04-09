import { useState } from "react";
import type { ReactNode } from "react";
import { IconMenu2 } from "@tabler/icons-react";
import { BrandMark } from "./BrandMark";
import { MobileDrawer } from "./MobileDrawer";
import { SidebarNav } from "./SidebarNav";

type MarketingShellProps = {
  children: ReactNode;
};

export function MarketingShell({ children }: MarketingShellProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="min-h-svh bg-brand-50 text-brand-950">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[240px] lg:block">
        <SidebarNav />
      </aside>

      <div className="min-h-svh lg:pl-[240px]">
        <header className="sticky top-0 z-30 bg-brand-50 lg:hidden">
          <div className="flex items-center justify-between px-5 py-4">
            <BrandMark compact />
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-brand-900/70 transition-colors hover:text-brand-900"
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-navigation"
              aria-label="Open menu"
            >
              <IconMenu2 size={24} stroke={1.5} />
            </button>
          </div>
        </header>

        <main className="relative min-h-[calc(100svh-73px)] lg:min-h-svh">
          {children}
        </main>
      </div>

      <MobileDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}
