"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/ui/section-heading";
import { categories } from "@/data/products";

const categoryIcons = ["🏎️", "👑", "🏁", "🔥"];
const categoryColors = ["#6366f1", "#fbbf24", "#34d399", "#f472b6"];

export default function FeaturedCollections() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      className="section-padding relative"
      style={{ background: "var(--color-bg)" }}
      id="collections"
    >
      <div className="container-velocity">
        <SectionHeading
          title="The Collection"
          subtitle="Explore our curated categories — from timeless originals to extremely limited releases."
          gradient
        />

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((cat, i) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              icon={categoryIcons[i]}
              color={categoryColors[i]}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    description: string;
    count: number;
  };
  icon: string;
  color: string;
  index: number;
  isInView: boolean;
}

function CategoryCard({
  category,
  icon,
  color,
  index,
  isInView,
}: CategoryCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.12,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group cursor-pointer h-full"
      style={{
        perspective: 1000,
      }}
      data-cursor="pointer"
      id={`category-${category.id}`}
    >
      <motion.div
        animate={{
          rotateX: isHovered ? -3 : 0,
          rotateY: isHovered ? 3 : 0,
          y: isHovered ? -8 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-2xl p-6 md:p-8 h-full flex flex-col"
        style={{
          background: "var(--gradient-card)",
          border: `1px solid ${isHovered ? color + "40" : "var(--color-border)"}`,
          boxShadow: isHovered
            ? `0 20px 60px rgba(0,0,0,0.4), 0 0 30px ${color}20`
            : "var(--shadow-card)",
          transition: "border-color 0.4s ease, box-shadow 0.4s ease",
          minHeight: 220,
        }}
      >
        {/* Glow effect on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${color}15 0%, transparent 60%)`,
          }}
        />

        {/* Icon */}
        <motion.div
          animate={{ scale: isHovered ? 1.15 : 1, rotate: isHovered ? 5 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-4xl mb-4"
        >
          {icon}
        </motion.div>

        {/* Name */}
        <h3
          className="text-xl font-bold mb-2"
          style={{
            fontFamily: "var(--font-outfit)",
            color: "var(--color-text-primary)",
          }}
        >
          {category.name}
        </h3>

        {/* Description */}
        <p
          className="text-sm mb-4"
          style={{
            color: "var(--color-text-secondary)",
            fontFamily: "var(--font-inter)",
            lineHeight: 1.5,
          }}
        >
          {category.description}
        </p>

        {/* Count */}
        <div className="flex items-center justify-between mt-auto pt-4">
          <span
            className="text-xs tracking-wide uppercase"
            style={{ color: color, fontWeight: 600 }}
          >
            {category.count} Products
          </span>
          <motion.span
            animate={{ x: isHovered ? 4 : 0 }}
            style={{ color: color }}
          >
            →
          </motion.span>
        </div>

        {/* Shimmer */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)",
              animation: "shimmer 2s ease-in-out",
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
