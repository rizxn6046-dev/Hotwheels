"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cart-store";
import Button from "@/components/ui/button";

export default function CartDrawer() {
  const { items, isCartOpen, setCartOpen, removeItem, updateQuantity, totalPrice } =
    useCartStore();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000]"
            style={{ background: "rgba(0, 0, 0, 0.7)" }}
            onClick={() => setCartOpen(false)}
            id="cart-backdrop"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-[2001] w-full max-w-md flex flex-col"
            style={{
              background: "var(--color-bg)",
              borderLeft: "1px solid var(--color-border)",
              boxShadow: "-10px 0 60px rgba(0,0,0,0.5)",
            }}
            id="cart-drawer"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between p-6"
              style={{ borderBottom: "1px solid var(--color-border)" }}
            >
              <h3
                className="text-lg font-bold"
                style={{
                  fontFamily: "var(--font-outfit)",
                  color: "var(--color-text-primary)",
                }}
              >
                Your Cart ({items.length})
              </h3>
              <button
                onClick={() => setCartOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text-primary)",
                  fontSize: 16,
                }}
                data-cursor="pointer"
              >
                ✕
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-4xl mb-4">🏎️</p>
                  <p
                    className="text-sm"
                    style={{
                      color: "var(--color-text-muted)",
                      fontFamily: "var(--font-inter)",
                    }}
                  >
                    Your cart is empty. Start collecting!
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={`${item.id}-${item.color}`}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 100 }}
                    className="flex gap-4 p-4 rounded-xl"
                    style={{
                      background: "var(--color-surface)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {/* Color swatch as thumbnail */}
                    <div
                      className="w-16 h-16 rounded-lg flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${item.colorHex}, ${item.colorHex}88)`,
                        boxShadow: `0 4px 15px ${item.colorHex}30`,
                      }}
                    />

                    <div className="flex-1 min-w-0">
                      <p
                        className="text-sm font-semibold truncate"
                        style={{
                          color: "var(--color-text-primary)",
                          fontFamily: "var(--font-outfit)",
                        }}
                      >
                        {item.name}
                      </p>
                      <p
                        className="text-xs mt-0.5"
                        style={{
                          color: "var(--color-text-muted)",
                          fontFamily: "var(--font-inter)",
                        }}
                      >
                        {item.color}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.color,
                                item.quantity - 1
                              )
                            }
                            className="w-6 h-6 rounded flex items-center justify-center text-xs cursor-pointer"
                            style={{
                              background: "var(--color-bg)",
                              border: "1px solid var(--color-border)",
                              color: "var(--color-text-primary)",
                            }}
                            data-cursor="pointer"
                          >
                            −
                          </button>
                          <span
                            className="text-sm font-semibold w-6 text-center"
                            style={{ color: "var(--color-text-primary)" }}
                          >
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.color,
                                item.quantity + 1
                              )
                            }
                            className="w-6 h-6 rounded flex items-center justify-center text-xs cursor-pointer"
                            style={{
                              background: "var(--color-bg)",
                              border: "1px solid var(--color-border)",
                              color: "var(--color-text-primary)",
                            }}
                            data-cursor="pointer"
                          >
                            +
                          </button>
                        </div>
                        <p
                          className="text-sm font-bold"
                          style={{
                            color: "var(--color-accent)",
                            fontFamily: "var(--font-outfit)",
                          }}
                        >
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeItem(item.id, item.color)}
                      className="text-xs self-start cursor-pointer"
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "var(--color-text-muted)",
                        padding: 4,
                      }}
                      data-cursor="pointer"
                    >
                      ✕
                    </button>
                  </motion.div>
                ))
              )}

              {/* Upsell */}
              {items.length > 0 && (
                <div
                  className="rounded-xl p-4 mt-4"
                  style={{
                    background: "rgba(99, 102, 241, 0.05)",
                    border: "1px solid rgba(99, 102, 241, 0.12)",
                  }}
                >
                  <p
                    className="text-xs font-semibold mb-1"
                    style={{
                      color: "var(--color-accent)",
                      fontFamily: "var(--font-outfit)",
                    }}
                  >
                    🔥 Complete Your Collection
                  </p>
                  <p
                    className="text-xs"
                    style={{
                      color: "var(--color-text-muted)",
                      fontFamily: "var(--font-inter)",
                    }}
                  >
                    Add a display case for only $29.99 and protect your
                    investment.
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div
                className="p-6"
                style={{ borderTop: "1px solid var(--color-border)" }}
              >
                <div className="flex justify-between mb-4">
                  <span
                    className="text-sm"
                    style={{
                      color: "var(--color-text-secondary)",
                      fontFamily: "var(--font-inter)",
                    }}
                  >
                    Subtotal
                  </span>
                  <span
                    className="text-lg font-bold"
                    style={{
                      color: "var(--color-text-primary)",
                      fontFamily: "var(--font-outfit)",
                    }}
                  >
                    ${totalPrice().toFixed(2)}
                  </span>
                </div>
                <p
                  className="text-xs mb-4"
                  style={{
                    color: "var(--color-text-muted)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  Shipping calculated at checkout
                </p>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  id="checkout-button"
                >
                  Continue to Checkout
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
