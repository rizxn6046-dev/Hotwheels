"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/ui/section-heading";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ background: "var(--color-bg)" }}
      id="testimonials"
    >
      <div className="container-velocity">
        <SectionHeading
          title="What Collectors Say"
          subtitle="Join thousands of passionate collectors who trust VELOCITY for their premium Hot Wheels."
        />
      </div>

      {/* Horizontal scrolling testimonials */}
      <div
        ref={ref}
        className="scroll-container overflow-x-auto pb-6"
        style={{ cursor: "grab" }}
      >
        <div
          className="flex gap-6 px-8 md:px-16"
          style={{ width: "max-content" }}
        >
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={t.id}
              testimonial={t}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  testimonial: {
    id: string;
    name: string;
    location: string;
    avatar: string;
    rating: number;
    text: string;
    product: string;
    date: string;
  };
  index: number;
  isInView: boolean;
}

function TestimonialCard({
  testimonial,
  index,
  isInView,
}: TestimonialCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.1,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex-shrink-0 rounded-2xl p-6 md:p-8"
      style={{
        width: "clamp(300px, 35vw, 380px)",
        background: "var(--gradient-card)",
        border: `1px solid ${isHovered ? "var(--color-border-hover)" : "var(--color-border)"}`,
        boxShadow: isHovered ? "var(--shadow-elevated)" : "var(--shadow-card)",
        transition: "all 0.4s var(--ease-smooth)",
        transform: isHovered ? "translateY(-4px)" : "translateY(0)",
      }}
      id={`testimonial-${testimonial.id}`}
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="text-sm"
            style={{
              color:
                i < testimonial.rating
                  ? "var(--color-gold)"
                  : "var(--color-text-muted)",
              textShadow:
                i < testimonial.rating
                  ? "0 0 8px var(--color-gold-glow)"
                  : "none",
            }}
          >
            ★
          </span>
        ))}
      </div>

      {/* Quote */}
      <p
        className="text-sm mb-6"
        style={{
          color: "var(--color-text-secondary)",
          fontFamily: "var(--font-inter)",
          lineHeight: 1.7,
          fontStyle: "italic",
        }}
      >
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold"
          style={{
            background:
              "linear-gradient(135deg, var(--color-accent) 0%, #a78bfa 100%)",
            color: "#fff",
            fontFamily: "var(--font-outfit)",
          }}
        >
          {testimonial.avatar}
        </div>
        <div>
          <p
            className="text-sm font-semibold"
            style={{
              color: "var(--color-text-primary)",
              fontFamily: "var(--font-outfit)",
            }}
          >
            {testimonial.name}
          </p>
          <p
            className="text-xs"
            style={{
              color: "var(--color-text-muted)",
              fontFamily: "var(--font-inter)",
            }}
          >
            {testimonial.location}
          </p>
        </div>
      </div>

      {/* Product tag */}
      <div
        className="mt-4 pt-4"
        style={{ borderTop: "1px solid var(--color-border)" }}
      >
        <p
          className="text-xs"
          style={{
            color: "var(--color-text-muted)",
            fontFamily: "var(--font-inter)",
          }}
        >
          Purchased:{" "}
          <span style={{ color: "var(--color-accent)" }}>
            {testimonial.product}
          </span>
        </p>
      </div>
    </motion.div>
  );
}
