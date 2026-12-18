"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionHeading from "@/components/sectionHeading";
import { useTranslations } from "next-intl";


export default function Faq() {
  const t = useTranslations("faq");
  const items = t.raw("items") as { question: string; answer: string }[];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-primary py-20 px-6" id="faq">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="space-y-4">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;

            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition duration-300 ${
                  isOpen
                    ? "border-secondary/60 bg-white/5"
                    : "border-secondary/20 bg-white/[0.02]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full flex items-center justify-between gap-4 text-start px-6 py-5"
                >
                  <span className="text-gray-200 font-semibold text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`shrink-0 text-secondary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Animated height via grid rows */}
                <div
                  id={panelId}
                  role="region"
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
