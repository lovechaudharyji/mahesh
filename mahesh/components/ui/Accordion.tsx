"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/content/faq";

export function Accordion({
  items,
  className,
  tone = "light",
}: {
  items: FaqItem[];
  className?: string;
  tone?: "light" | "dark";
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className={cn("divide-y", tone === "light" ? "divide-line" : "divide-white/10", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-trigger-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn(
                  "flex w-full items-center justify-between gap-6 py-5 text-left transition-colors",
                  tone === "light" ? "hover:text-green" : "text-white hover:text-green-2",
                )}
              >
                <span className="text-[15px] font-semibold text-navy sm:text-base">{item.question}</span>
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                    isOpen
                      ? "rotate-45 border-green bg-green text-white"
                      : tone === "light"
                        ? "border-line text-navy"
                        : "border-white/25 text-white",
                  )}
                >
                  <Plus className="size-4" aria-hidden />
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-trigger-${i}`}
              hidden={!isOpen}
              className="pb-5 pr-12"
            >
              <p className={cn("text-sm leading-relaxed", tone === "light" ? "text-muted" : "text-white/70")}>
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
