"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cart-store";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleCart = useCartStore((s) => s.toggleCart);
  const totalItems = useCartStore((s) => s.totalItems);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Collection", href: "#collections" },
    { label: "Showcase", href: "#showcase" },
    { label: "Story", href: "#story" },
    { label: "Limited", href: "#limited-drop" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
          scrolled
            ? "glass-strong shadow-lg"
            : "bg-transparent"
        }`}
        style={{ padding: scrolled ? "0.75rem 0" : "1.25rem 0" }}
        id="main-navigation"
      >
        <div className="container-velocity flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 no-underline"
            id="brand-logo"
            data-cursor="pointer"
          >
            <div
              className="relative flex items-center"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              <span
                className="text-2xl font-black tracking-wider gradient-text"
                style={{ letterSpacing: "0.15em" }}
              >
                VELOCITY
              </span>
              <span
                className="absolute -bottom-1 left-0 w-full h-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, var(--color-accent), transparent)",
                }}
              />
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div
            className="hidden md:flex items-center gap-8"
            id="desktop-nav-links"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-sm font-medium no-underline group"
                style={{
                  color: "var(--color-text-secondary)",
                  transition: "color 0.3s ease",
                  fontFamily: "var(--font-inter)",
                }}
                data-cursor="pointer"
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-text-primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--color-text-secondary)")
                }
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-300"
                  style={{ background: "var(--color-accent)" }}
                />
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Cart Button */}
            <button
              onClick={toggleCart}
              className="relative p-2 rounded-full transition-all duration-300"
              style={{
                background: "transparent",
                border: "1px solid var(--color-border)",
                color: "var(--color-text-primary)",
                cursor: "pointer",
              }}
              id="cart-button"
              data-cursor="pointer"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-accent)";
                e.currentTarget.style.background = "rgba(99, 102, 241, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--color-border)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {totalItems() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: "var(--color-accent)", fontSize: 10 }}
                >
                  {totalItems()}
                </motion.span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2"
              style={{
                background: "transparent",
                border: "none",
                color: "var(--color-text-primary)",
                cursor: "pointer",
              }}
              id="mobile-menu-button"
              data-cursor="pointer"
            >
              <div className="flex flex-col gap-1.5 w-6">
                <span
                  className="block h-[2px] rounded-full transition-all duration-300"
                  style={{
                    background: "var(--color-text-primary)",
                    width: menuOpen ? "100%" : "100%",
                    transform: menuOpen
                      ? "rotate(45deg) translate(4px, 4px)"
                      : "none",
                  }}
                />
                <span
                  className="block h-[2px] rounded-full transition-all duration-300"
                  style={{
                    background: "var(--color-text-primary)",
                    opacity: menuOpen ? 0 : 1,
                  }}
                />
                <span
                  className="block h-[2px] rounded-full transition-all duration-300"
                  style={{
                    background: "var(--color-text-primary)",
                    transform: menuOpen
                      ? "rotate(-45deg) translate(4px, -4px)"
                      : "none",
                  }}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] md:hidden"
            style={{ background: "rgba(10, 10, 15, 0.98)" }}
            id="mobile-menu-overlay"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-3xl font-bold no-underline"
                  style={{
                    color: "var(--color-text-primary)",
                    fontFamily: "var(--font-outfit)",
                  }}
                  onClick={() => setMenuOpen(false)}
                  data-cursor="pointer"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
