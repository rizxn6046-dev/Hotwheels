"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/button";

export default function ExitIntent() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let triggered = false;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !triggered) {
        triggered = true;
        // Only show if they haven't seen it before this session
        const seen = sessionStorage.getItem("exit-intent-shown");
        if (!seen) {
          setShow(true);
          sessionStorage.setItem("exit-intent-shown", "true");
        }
      }
    };

    // Delay adding the listener so it doesn't fire immediately
    const timer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 5000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setShow(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[3000]"
            style={{ background: "rgba(0, 0, 0, 0.8)" }}
            onClick={() => setShow(false)}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[3001] w-[90%] max-w-md rounded-2xl p-8 text-center"
            style={{
              background: "var(--gradient-card)",
              border: "1px solid var(--color-border)",
              boxShadow: "var(--shadow-elevated)",
            }}
            id="exit-intent-modal"
          >
            {/* Close */}
            <button
              onClick={() => setShow(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                color: "var(--color-text-muted)",
                fontSize: 14,
              }}
              data-cursor="pointer"
            >
              ✕
            </button>

            {submitted ? (
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
              >
                <p className="text-4xl mb-4">🎉</p>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{
                    fontFamily: "var(--font-outfit)",
                    color: "var(--color-text-primary)",
                  }}
                >
                  You&apos;re In!
                </h3>
                <p
                  className="text-sm"
                  style={{
                    color: "var(--color-text-secondary)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  Check your inbox for your exclusive 10% off code.
                </p>
              </motion.div>
            ) : (
              <>
                <p className="text-4xl mb-4">⚡</p>
                <h3
                  className="text-2xl font-bold mb-2"
                  style={{
                    fontFamily: "var(--font-outfit)",
                    color: "var(--color-text-primary)",
                  }}
                >
                  Wait! Don&apos;t Miss Out
                </h3>
                <p
                  className="text-sm mb-6"
                  style={{
                    color: "var(--color-text-secondary)",
                    fontFamily: "var(--font-inter)",
                    lineHeight: 1.6,
                  }}
                >
                  Get <span className="gradient-text font-bold">10% OFF</span> your
                  first order. Plus early access to all limited drops.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{
                      background: "var(--color-surface)",
                      border: "1px solid var(--color-border)",
                      color: "var(--color-text-primary)",
                      fontFamily: "var(--font-inter)",
                    }}
                    id="exit-intent-email"
                  />
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    id="exit-intent-submit"
                  >
                    Claim My 10% Off
                  </Button>
                </form>

                <button
                  onClick={() => setShow(false)}
                  className="mt-4 text-xs cursor-pointer"
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--color-text-muted)",
                    fontFamily: "var(--font-inter)",
                  }}
                  data-cursor="pointer"
                >
                  No thanks, I&apos;ll pay full price
                </button>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
