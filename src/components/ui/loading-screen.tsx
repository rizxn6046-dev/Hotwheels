"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center"
          style={{ background: "var(--color-bg)" }}
          id="loading-screen"
        >
          {/* Brand name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1
              className="text-4xl md:text-5xl font-black tracking-wider gradient-text"
              style={{
                fontFamily: "var(--font-outfit)",
                letterSpacing: "0.2em",
              }}
            >
              VELOCITY
            </h1>
          </motion.div>

          {/* Car silhouette animation */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <svg
              width="120"
              height="40"
              viewBox="0 0 120 40"
              fill="none"
              style={{ filter: "drop-shadow(0 0 10px var(--color-accent-glow))" }}
            >
              <path
                d="M10 30 L25 30 L30 20 L50 15 L70 15 L85 20 L95 20 L100 25 L110 25 L110 30 L100 30"
                stroke="var(--color-accent)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <animate
                  attributeName="stroke-dasharray"
                  from="0 300"
                  to="300 0"
                  dur="1.5s"
                  fill="freeze"
                />
              </path>
              {/* Wheels */}
              <circle cx="30" cy="32" r="6" fill="none" stroke="var(--color-accent)" strokeWidth="2">
                <animate attributeName="r" from="0" to="6" dur="0.5s" begin="0.8s" fill="freeze" />
              </circle>
              <circle cx="90" cy="32" r="6" fill="none" stroke="var(--color-accent)" strokeWidth="2">
                <animate attributeName="r" from="0" to="6" dur="0.5s" begin="1s" fill="freeze" />
              </circle>
            </svg>
          </motion.div>

          {/* Progress bar */}
          <div
            className="w-48 h-[2px] rounded-full overflow-hidden"
            style={{ background: "var(--color-border)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: "var(--gradient-accent)" }}
              initial={{ width: "0%" }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Loading text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.5 }}
            className="mt-4 text-xs tracking-widest uppercase"
            style={{
              color: "var(--color-text-muted)",
              fontFamily: "var(--font-inter)",
            }}
          >
            Loading Experience
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
