"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/types/cms";

const CATEGORIES = [
  "All",
  "GloveCom & Pilots",
  "Programmes & EdTech",
  "Mentorship & Hackathons",
  "Partnerships",
] as const;

export function FaqAccordionClient({ items }: { items: FaqItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const visibleItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={active}
              className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                active
                  ? "bg-[#7C3AED] text-white"
                  : "border border-slate-200 bg-[#F8FAFC] text-[#475569] hover:border-[#7C3AED]/40 hover:text-[#0B0B0F]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-8 space-y-3">
        {visibleItems.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="light-card overflow-hidden">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  id={`faq-trigger-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50"
                >
                  <div>
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                      {item.category}
                    </span>
                    <span className="mt-1 block font-heading text-base font-bold text-[#0B0B0F] sm:text-lg">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 stroke-[1.75] text-[#6D28D9] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-[#475569] sm:text-base"
                >
                  <p className="measure-prose">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
