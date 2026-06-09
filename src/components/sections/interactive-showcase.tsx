"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";

const FrameScrubber = dynamic(() => import("@/components/3d/frame-scrubber"), { ssr: false });

const specs = [
  { label: "Scale", value: "1:64" },
  { label: "Material", value: "Die-Cast Metal" },
  { label: "Wheels", value: "Real Riders™" },
  { label: "Paint", value: "Spectraflame™" },
  { label: "Edition", value: "Limited 500pcs" },
  { label: "Weight", value: "45g" },
];

export default function InteractiveShowcase() {
  const [mounted, setMounted] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => setMounted(true), []);

  const handleAddToCart = () => {
    addItem({
      id: "velo-001",
      name: "Twin Mill™ Midnight Chrome",
      price: 89.99,
      color: "Inferno Red",
      colorHex: "#cc0000",
      image: "/products/twin-mill-1.jpg",
      maxStock: 15,
    });
  };

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--color-bg) 0%, var(--color-bg-secondary) 50%, var(--color-bg) 100%)",
      }}
      id="showcase"
    >
      <div className="container-velocity">
        <SectionHeading
          title="3D Showroom"
          subtitle="Inspect every detail. Drag to rotate and explore the craftsmanship."
          gradient
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* 3D Frame Viewer */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-2xl overflow-hidden w-full aspect-video md:aspect-auto md:h-[500px]"
            style={{
              background: "var(--gradient-card)",
              border: "1px solid var(--color-border)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            {mounted && <FrameScrubber />}

            {/* Drag hint */}
            <div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full text-xs z-10"
              style={{
                background: "rgba(0,0,0,0.5)",
                color: "var(--color-text-muted)",
                fontFamily: "var(--font-inter)",
              }}
            >
              ↔ Drag to rotate
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Product name */}
            <div className="mb-2">
              <span
                className="text-xs tracking-widest uppercase px-3 py-1 rounded-full"
                style={{
                  background: "rgba(99, 102, 241, 0.15)",
                  color: "var(--color-accent)",
                  fontFamily: "var(--font-inter)",
                  fontWeight: 600,
                }}
              >
                Best Seller
              </span>
            </div>
            <h3
              className="text-2xl md:text-3xl font-bold mt-3 mb-2"
              style={{
                fontFamily: "var(--font-outfit)",
                color: "var(--color-text-primary)",
              }}
            >
              Twin Mill™ Midnight Chrome
            </h3>
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-2xl font-bold"
                style={{ color: "var(--color-accent)" }}
              >
                $89.99
              </span>
              <span
                className="text-lg line-through"
                style={{ color: "var(--color-text-muted)" }}
              >
                $119.99
              </span>
              <span
                className="text-xs font-semibold px-2 py-1 rounded"
                style={{
                  background: "rgba(0,255,0,0.1)",
                  color: "#44cc44",
                }}
              >
                -25%
              </span>
            </div>

            {/* Description */}
            <p
              className="mb-6"
              style={{
                color: "var(--color-text-secondary)",
                fontFamily: "var(--font-inter)",
                fontSize: 14,
                lineHeight: 1.7,
              }}
            >
              The iconic Twin Mill reimagined in stunning midnight chrome. Hand-finished
              die-cast metal body with real rubber tires and precision rolling chassis.
            </p>

            {/* Specs grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 mb-6">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-lg p-2 md:p-3 text-center"
                  style={{
                    background: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <p
                    className="text-[10px] md:text-xs mb-1"
                    style={{
                      color: "var(--color-text-muted)",
                      fontFamily: "var(--font-inter)",
                    }}
                  >
                    {spec.label}
                  </p>
                  <p
                    className="text-sm font-semibold"
                    style={{
                      color: "var(--color-text-primary)",
                      fontFamily: "var(--font-outfit)",
                    }}
                  >
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Add to cart */}
            <div className="flex gap-3">
              <Button
                variant="primary"
                size="lg"
                onClick={handleAddToCart}
                id="showcase-add-to-cart"
                className="flex-1"
              >
                Add to Cart — $89.99
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 md:gap-6 mt-4">
              {["🔒 Secure Checkout", "🚚 Free Shipping", "🔄 30-Day Returns"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="text-xs"
                    style={{
                      color: "var(--color-text-muted)",
                      fontFamily: "var(--font-inter)",
                    }}
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
