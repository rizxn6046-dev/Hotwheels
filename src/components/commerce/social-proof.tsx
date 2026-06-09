"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const proofMessages = [
  { product: "Twin Mill™ Midnight Chrome", location: "Los Angeles, CA", time: "2 min ago" },
  { product: "Bone Shaker™ Gold Edition", location: "London, UK", time: "5 min ago" },
  { product: "Track Builder Mega Loop Set", location: "Tokyo, Japan", time: "8 min ago" },
  { product: "Custom '67 Camaro™", location: "Berlin, Germany", time: "12 min ago" },
  { product: "RLC Exclusive Datsun 510", location: "Sydney, AU", time: "15 min ago" },
  { product: "Porsche 911 GT3 RS", location: "Miami, FL", time: "18 min ago" },
];

export default function SocialProof() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Start after 10 seconds
    const startTimer = setTimeout(() => {
      setShow(true);
    }, 10000);

    return () => clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (!show) return;

    // Show notification, then hide after 4s, then show next after 15s
    const hideTimer = setTimeout(() => setShow(false), 4000);
    const nextTimer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % proofMessages.length);
      setShow(true);
    }, 20000);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(nextTimer);
    };
  }, [show, currentIndex]);

  const message = proofMessages[currentIndex];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ type: "spring", damping: 25 }}
          className="fixed bottom-6 left-6 z-[1400] max-w-xs rounded-xl p-4 glass-strong"
          style={{
            boxShadow: "var(--shadow-elevated)",
          }}
          id="social-proof-toast"
        >
          <div className="flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0"
              style={{
                background: "rgba(0, 255, 100, 0.15)",
              }}
            >
              ✅
            </div>
            <div>
              <p
                className="text-xs font-semibold"
                style={{
                  color: "var(--color-text-primary)",
                  fontFamily: "var(--font-outfit)",
                }}
              >
                Someone just purchased
              </p>
              <p
                className="text-xs mt-0.5"
                style={{
                  color: "var(--color-accent)",
                  fontFamily: "var(--font-inter)",
                  fontWeight: 600,
                }}
              >
                {message.product}
              </p>
              <p
                className="text-xs mt-1"
                style={{
                  color: "var(--color-text-muted)",
                  fontFamily: "var(--font-inter)",
                }}
              >
                📍 {message.location} · {message.time}
              </p>
            </div>
            <button
              onClick={() => setShow(false)}
              className="text-xs cursor-pointer"
              style={{
                background: "transparent",
                border: "none",
                color: "var(--color-text-muted)",
                padding: 2,
              }}
              data-cursor="pointer"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
