"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { FaqItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  if (faqs.length === 0) return null;

  return (
    <section className="w-full bg-[#111111] py-20 lg:py-28 border-b border-[#1A1A1A]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <MotionReveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              eyebrow="QUESTIONS"
              title="FREQUENTLY ASKED QUESTIONS."
              description="Answers to common questions about our detailing approach, enquiries, and vehicle care."
            />
          </MotionReveal>

          <div className="lg:col-span-8 flex flex-col divide-y divide-[#242424] border-y border-[#242424]">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={cn(
                    "transition-colors",
                    isOpen && "bg-[#141414]/60 px-2 -mx-2 rounded"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                  >
                    <span className="font-[family-name:var(--font-sora)] text-base sm:text-lg font-medium text-white group-hover:text-[#D5D5D5] transition-colors">
                      {faq.question}
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                        isOpen
                          ? "border-white bg-white text-[#080808]"
                          : "border-[#2A2A2A] bg-[#191919] text-white"
                      )}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-5"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm leading-relaxed text-[#A6A6A6] pr-8">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
