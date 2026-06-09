"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const storyBeats = [
  {
    title: "Born on the Track",
    description:
      "In 1968, Elliot Handler dreamed of creating miniature cars that actually felt fast. The result? A revolution in die-cast engineering that turned a toy into an obsession.",
    accent: "#6366f1",
    icon: "🏁",
  },
  {
    title: "Crafted to Perfection",
    description:
      "Every Premium collector car undergoes 14 stages of finishing. From spectraflame paint to hand-applied tampo details — each piece is a study in miniature excellence.",
    accent: "#fbbf24",
    icon: "✨",
  },
  {
    title: "Limited by Design",
    description:
      "Some things are valuable because they're rare. Our Limited Drops are produced in runs of 500 or fewer, making each piece a genuine investment in automotive art.",
    accent: "#34d399",
    icon: "💎",
  },
  {
    title: "Collected by Legends",
    description:
      "From Formula 1 drivers to Hollywood icons, Hot Wheels collectors span every walk of life. Join a community 50 million strong and growing.",
    accent: "#f472b6",
    icon: "🌟",
  },
];

export default function BrandStory() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      className="section-padding relative overflow-hidden"
      style={{ background: "var(--color-bg)" }}
      id="story"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(99,102,241,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="container-velocity">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <p
            className="text-xs tracking-[0.3em] uppercase mb-4"
            style={{
              color: "var(--color-accent)",
              fontFamily: "var(--font-inter)",
              fontWeight: 500,
            }}
          >
            Our Story
          </p>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4"
            style={{
              fontFamily: "var(--font-outfit)",
              color: "var(--color-text-primary)",
              lineHeight: 1.1,
            }}
          >
            How Speed Became{" "}
            <span className="gradient-text">Collectible Art</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px]"
            style={{ background: "var(--color-border)" }}
          >
            <motion.div
              className="w-full"
              style={{
                background: "var(--gradient-accent)",
                height: lineHeight,
              }}
            />
          </div>

          {/* Story beats */}
          {storyBeats.map((beat, i) => (
            <motion.div
              key={beat.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative flex items-start mb-16 md:mb-24 ${
                i % 2 === 0
                  ? "md:flex-row"
                  : "md:flex-row-reverse"
              }`}
              style={{ paddingLeft: "3.5rem" }}
              id={`story-beat-${i}`}
            >
              {/* Dot on timeline */}
              <div
                className="absolute left-[18px] md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full z-10"
                style={{
                  background: beat.accent,
                  boxShadow: `0 0 20px ${beat.accent}60`,
                  border: "3px solid var(--color-bg)",
                }}
              />

              {/* Content card */}
              <div
                className={`md:w-[calc(50%-2rem)] rounded-xl p-6 md:p-8 ${
                  i % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"
                }`}
                style={{
                  background: "var(--gradient-card)",
                  border: "1px solid var(--color-border)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <span className="text-3xl mb-3 block">{beat.icon}</span>
                <h3
                  className="text-xl md:text-2xl font-bold mb-3"
                  style={{
                    fontFamily: "var(--font-outfit)",
                    color: beat.accent,
                  }}
                >
                  {beat.title}
                </h3>
                <p
                  className="text-sm md:text-base"
                  style={{
                    color: "var(--color-text-secondary)",
                    fontFamily: "var(--font-inter)",
                    lineHeight: 1.7,
                  }}
                >
                  {beat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
