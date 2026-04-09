import { useEffect, useEffectEvent, useRef } from "react";
import { IconX } from "@tabler/icons-react";
import { SidebarNav } from "./SidebarNav";

type MobileDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === "Escape") {
      onClose();
      return;
    }

    if (event.key !== "Tab" || !panelRef.current) {
      return;
    }

    const focusable = panelRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );

    if (!focusable.length) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const listener = (event: KeyboardEvent) => {
      handleKeyDown(event);
    };

    document.addEventListener("keydown", listener);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", listener);
    };
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <div
      id="mobile-navigation"
      className="fixed inset-0 z-50 lg:hidden"
      aria-modal="true"
      role="dialog"
    >
      <div ref={panelRef} className="drawer-panel absolute inset-0 bg-brand-50">
        <div className="flex items-center justify-between px-5 py-4">
          <div className="h-10 w-12" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-brand-900/70 transition-colors hover:text-brand-900"
            aria-label="Close menu"
          >
            <IconX size={24} stroke={1.5} />
          </button>
        </div>

        <div className="h-[calc(100%-4.5rem)] overflow-y-auto px-2">
          <SidebarNav mobile onNavigate={onClose} />
        </div>
      </div>
    </div>
  );
}
