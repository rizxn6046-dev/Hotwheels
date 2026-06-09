"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  gradient?: boolean;
  id?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  gradient = false,
  id,
}: SectionHeadingProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : "text-left"}`}
      id={id}
    >
      {/* Decorative line */}
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: 60 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`h-[2px] mb-6 ${align === "center" ? "mx-auto" : ""}`}
        style={{ background: "var(--color-accent)" }}
      />

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
          gradient ? "gradient-text" : ""
        }`}
        style={{
          fontFamily: "var(--font-outfit)",
          color: gradient ? undefined : "var(--color-text-primary)",
          lineHeight: 1.1,
        }}
      >
        {title}
      </motion.h2>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-base md:text-lg max-w-xl"
          style={{
            color: "var(--color-text-secondary)",
            fontFamily: "var(--font-inter)",
            margin: align === "center" ? "0 auto" : undefined,
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
