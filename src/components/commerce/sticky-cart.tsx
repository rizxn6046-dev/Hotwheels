"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cart-store";

export default function StickyCart() {
  const [visible, setVisible] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems);
  const totalPrice = useCartStore((s) => s.totalPrice);
  const toggleCart = useCartStore((s) => s.toggleCart);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const itemCount = totalItems();

  if (itemCount === 0) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-[1500] glass-strong"
          style={{
            boxShadow: "0 -10px 40px rgba(0,0,0,0.3)",
          }}
          id="sticky-cart"
        >
          <div className="container-velocity py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{
                  background: "var(--color-accent)",
                  animation: "pulse-glow 2s ease-in-out infinite",
                }}
              >
                {itemCount}
              </div>
              <div>
                <p
                  className="text-sm font-semibold"
                  style={{
                    color: "var(--color-text-primary)",
                    fontFamily: "var(--font-outfit)",
                  }}
                >
                  {itemCount} {itemCount === 1 ? "item" : "items"} in cart
                </p>
                <p
                  className="text-xs"
                  style={{
                    color: "var(--color-text-muted)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  ${totalPrice().toFixed(2)}
                </p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={toggleCart}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
              style={{
                background: "var(--gradient-accent)",
                border: "none",
                fontFamily: "var(--font-outfit)",
                letterSpacing: "0.05em",
                boxShadow: "0 4px 20px var(--color-accent-glow)",
              }}
              data-cursor="pointer"
              id="sticky-cart-checkout"
            >
              View Cart →
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
