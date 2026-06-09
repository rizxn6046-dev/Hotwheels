"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/section-heading";
import { faqItems, faqCategories } from "@/data/faq";

export default function Faq() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems =
    activeCategory === "all"
      ? faqItems
      : faqItems.filter((item) => item.category === activeCategory);

  return (
    <section
      className="section-padding relative"
      style={{
        background:
          "linear-gradient(180deg, var(--color-bg) 0%, var(--color-bg-secondary) 100%)",
      }}
      id="faq"
    >
      <div className="container-velocity max-w-3xl mx-auto">
        <SectionHeading
          title="Frequently Asked"
          subtitle="Everything you need to know about our products, shipping, and collecting."
        />

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {faqCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer"
              style={{
                background:
                  activeCategory === cat.id
                    ? "var(--color-accent)"
                    : "var(--color-surface)",
                color:
                  activeCategory === cat.id
                    ? "#fff"
                    : "var(--color-text-secondary)",
                border: `1px solid ${
                  activeCategory === cat.id
                    ? "var(--color-accent)"
                    : "var(--color-border)"
                }`,
                fontFamily: "var(--font-inter)",
              }}
              data-cursor="pointer"
              id={`faq-tab-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: i * 0.05 }}
              >
                <FaqItem
                  item={item}
                  isActive={activeId === item.id}
                  onToggle={() =>
                    setActiveId(activeId === item.id ? null : item.id)
                  }
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

interface FaqItemProps {
  item: { id: string; question: string; answer: string };
  isActive: boolean;
  onToggle: () => void;
}

function FaqItem({ item, isActive, onToggle }: FaqItemProps) {
  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-300"
      style={{
        background: isActive ? "var(--color-surface)" : "var(--gradient-card)",
        border: `1px solid ${
          isActive ? "var(--color-border-hover)" : "var(--color-border)"
        }`,
        boxShadow: isActive ? "var(--shadow-card)" : "none",
      }}
      id={`faq-item-${item.id}`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer"
        style={{
          background: "transparent",
          border: "none",
          color: "var(--color-text-primary)",
        }}
        data-cursor="pointer"
      >
        <span
          className="text-sm md:text-base font-semibold pr-4"
          style={{
            fontFamily: "var(--font-outfit)",
            color: isActive
              ? "var(--color-accent)"
              : "var(--color-text-primary)",
          }}
        >
          {item.question}
        </span>
        <motion.span
          animate={{ rotate: isActive ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 text-xl"
          style={{
            color: isActive
              ? "var(--color-accent)"
              : "var(--color-text-muted)",
          }}
        >
          +
        </motion.span>
      </button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 md:px-6 md:pb-6">
              <p
                className="text-sm"
                style={{
                  color: "var(--color-text-secondary)",
                  fontFamily: "var(--font-inter)",
                  lineHeight: 1.7,
                }}
              >
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
