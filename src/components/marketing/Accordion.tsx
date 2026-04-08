import { useState } from "react";
import { IconPlus, IconMinus } from "@tabler/icons-react";

type AccordionItem = {
  question: string;
  answer: string;
};

type AccordionProps = {
  items: AccordionItem[];
};

export function Accordion({ items }: AccordionProps) {
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set());

  const toggle = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div>
      {items.map((item, index) => {
        const isOpen = openIndices.has(index);
        return (
          <div key={index} className="border-b border-brand-200">
            <button
              type="button"
              onClick={() => toggle(index)}
              className="flex w-full items-start justify-between gap-4 py-6 text-left transition-colors"
            >
              <span className="font-serif text-xl tracking-tight text-brand-900 md:text-2xl">
                {item.question}
              </span>
              <span className="mt-1 shrink-0 text-brand-900/30">
                {isOpen ? (
                  <IconMinus size={18} stroke={1.5} />
                ) : (
                  <IconPlus size={18} stroke={1.5} />
                )}
              </span>
            </button>
            <div
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
              }}
            >
              <div className="overflow-hidden">
                <p className="pb-6 text-sm leading-7 text-brand-900/60 md:text-base md:leading-8">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
