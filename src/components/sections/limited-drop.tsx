"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Button from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";

// Set the drop date to 7 days from now
function getDropDate() {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  d.setHours(18, 0, 0, 0);
  return d;
}

interface TimeUnit {
  value: number;
  label: string;
}

export default function LimitedDrop() {
  const [timeLeft, setTimeLeft] = useState<TimeUnit[]>([]);
  const [stockPercent, setStockPercent] = useState(15);
  const dropDate = useRef(getDropDate());
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    const update = () => {
      const diff = dropDate.current.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft([
          { value: 0, label: "Days" },
          { value: 0, label: "Hours" },
          { value: 0, label: "Mins" },
          { value: 0, label: "Secs" },
        ]);
        return;
      }
      setTimeLeft([
        { value: Math.floor(diff / (1000 * 60 * 60 * 24)), label: "Days" },
        {
          value: Math.floor((diff / (1000 * 60 * 60)) % 24),
          label: "Hours",
        },
        { value: Math.floor((diff / (1000 * 60)) % 60), label: "Mins" },
        { value: Math.floor((diff / 1000) % 60), label: "Secs" },
      ]);
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={ref}
      className="section-padding relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--color-bg) 0%, #0f0a1a 50%, var(--color-bg) 100%)",
      }}
      id="limited-drop"
    >
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(99,102,241,0.08) 0%, transparent 60%)",
          animation: "float 8s ease-in-out infinite",
        }}
      />

      <div className="container-velocity">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{
              background: "rgba(99, 102, 241, 0.12)",
              border: "1px solid rgba(99, 102, 241, 0.25)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: "#818cf8",
                animation: "pulse-glow 2s ease-in-out infinite",
                boxShadow: "0 0 10px rgba(99, 102, 241, 0.5)",
              }}
            />
            <span
              className="text-xs font-semibold tracking-wider uppercase"
              style={{
                color: "#a78bfa",
                fontFamily: "var(--font-inter)",
              }}
            >
              Dropping Soon
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{
              fontFamily: "var(--font-outfit)",
              color: "var(--color-text-primary)",
            }}
          >
            Super Treasure Hunt{" "}
            <span className="gradient-text-gold">&apos;55 Gasser</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base mb-10"
            style={{
              color: "var(--color-text-secondary)",
              fontFamily: "var(--font-inter)",
              lineHeight: 1.7,
            }}
          >
            Factory-sealed Super Treasure Hunt. Only 200 units worldwide. Spectraflame gold
            with Real Riders™ wheels. This is the holy grail of Hot Wheels collecting.
          </motion.p>

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center gap-4 mb-10"
          >
            {timeLeft.map((unit, i) => (
              <div key={unit.label} className="text-center">
                <div
                  className="relative w-16 h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center mb-2"
                  style={{
                    background: "var(--gradient-card)",
                    border: "1px solid var(--color-border)",
                    boxShadow: "var(--shadow-card)",
                  }}
                >
                  <motion.span
                    key={unit.value}
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-2xl md:text-3xl font-bold"
                    style={{
                      fontFamily: "var(--font-outfit)",
                      color: "var(--color-gold)",
                    }}
                  >
                    {String(unit.value).padStart(2, "0")}
                  </motion.span>
                </div>
                <span
                  className="text-xs uppercase tracking-wider"
                  style={{
                    color: "var(--color-text-muted)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  {unit.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Stock indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-sm mx-auto mb-8"
          >
            <div className="flex justify-between mb-2">
              <span
                className="text-xs font-semibold"
                style={{
                  color: "#f87171",
                  fontFamily: "var(--font-inter)",
                }}
              >
                🔥 Only 3 Left
              </span>
              <span
                className="text-xs"
                style={{
                  color: "var(--color-text-muted)",
                  fontFamily: "var(--font-inter)",
                }}
              >
                {stockPercent}% claimed
              </span>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ background: "var(--color-surface)" }}
            >
              <motion.div
                initial={{ width: "0%" }}
                animate={isInView ? { width: `${100 - stockPercent}%` } : {}}
                transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #6366f1, #a78bfa)",
                  boxShadow: "0 0 15px rgba(99, 102, 241, 0.35)",
                }}
              />
            </div>
          </motion.div>

          {/* Price & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <p
              className="text-3xl font-bold mb-4"
              style={{
                fontFamily: "var(--font-outfit)",
                color: "var(--color-gold)",
              }}
            >
              $299.99
            </p>
            <Button
              variant="primary"
              size="lg"
              id="limited-drop-cta"
              onClick={() =>
                addItem({
                  id: "velo-007",
                  name: "Super Treasure Hunt '55 Gasser",
                  price: 299.99,
                  color: "Spectraflame Gold",
                  colorHex: "#c8a951",
                  image: "/products/gasser-1.jpg",
                  maxStock: 2,
                })
              }
            >
              🔒 Secure Yours Now
            </Button>
            <p
              className="mt-3 text-xs"
              style={{
                color: "var(--color-text-muted)",
                fontFamily: "var(--font-inter)",
              }}
            >
              Free insured shipping • Certificate of authenticity included
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
