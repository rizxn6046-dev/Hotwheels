"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail("");
    }
  };

  const footerLinks = [
    {
      title: "Shop",
      links: ["All Products", "Originals", "Premium", "Limited Drops", "Track Sets"],
    },
    {
      title: "Support",
      links: ["Contact Us", "Shipping Info", "Returns", "FAQ", "Track Order"],
    },
    {
      title: "Company",
      links: ["About Us", "Blog", "Careers", "Press", "Partners"],
    },
  ];

  const socialLinks = [
    { name: "Instagram", icon: "📸" },
    { name: "Twitter", icon: "🐦" },
    { name: "YouTube", icon: "▶️" },
    { name: "Discord", icon: "💬" },
  ];

  const paymentMethods = ["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay"];

  return (
    <footer
      className="relative pt-20 pb-8"
      style={{
        background:
          "linear-gradient(180deg, var(--color-bg-secondary) 0%, var(--color-bg) 100%)",
        borderTop: "1px solid var(--color-border)",
      }}
      id="footer"
    >
      <div className="container-velocity">
        {/* Newsletter Section */}
        <div className="text-center mb-16">
          <h3
            className="text-2xl md:text-3xl font-bold mb-3"
            style={{
              fontFamily: "var(--font-outfit)",
              color: "var(--color-text-primary)",
            }}
          >
            Join the <span className="gradient-text">Drop List</span>
          </h3>
          <p
            className="text-sm mb-6"
            style={{
              color: "var(--color-text-secondary)",
              fontFamily: "var(--font-inter)",
            }}
          >
            Get early access to limited drops and exclusive deals.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="flex max-w-md mx-auto gap-2"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300"
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                color: "var(--color-text-primary)",
                fontFamily: "var(--font-inter)",
              }}
              onFocus={(e) =>
                (e.currentTarget.style.borderColor = "var(--color-accent)")
              }
              onBlur={(e) =>
                (e.currentTarget.style.borderColor = "var(--color-border)")
              }
              id="newsletter-email"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="px-6 py-3 rounded-xl text-sm font-semibold text-white cursor-pointer"
              style={{
                background: "var(--gradient-accent)",
                border: "none",
                fontFamily: "var(--font-outfit)",
                letterSpacing: "0.05em",
              }}
              data-cursor="pointer"
              id="newsletter-submit"
            >
              {subscribed ? "✓ Subscribed!" : "Subscribe"}
            </motion.button>
          </form>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h4
              className="text-xl font-black tracking-wider gradient-text mb-3"
              style={{
                fontFamily: "var(--font-outfit)",
                letterSpacing: "0.15em",
              }}
            >
              VELOCITY
            </h4>
            <p
              className="text-xs mb-4"
              style={{
                color: "var(--color-text-muted)",
                fontFamily: "var(--font-inter)",
                lineHeight: 1.6,
              }}
            >
              Premium Hot Wheels collectibles for passionate enthusiasts. Where
              speed becomes art.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 text-sm"
                  style={{
                    background: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                  }}
                  title={social.name}
                  data-cursor="pointer"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-accent)";
                    e.currentTarget.style.background =
                      "rgba(99, 102, 241, 0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-border)";
                    e.currentTarget.style.background = "var(--color-surface)";
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h5
                className="text-xs font-semibold uppercase tracking-wider mb-4"
                style={{
                  color: "var(--color-text-primary)",
                  fontFamily: "var(--font-outfit)",
                }}
              >
                {col.title}
              </h5>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs transition-colors duration-300 no-underline"
                      style={{
                        color: "var(--color-text-muted)",
                        fontFamily: "var(--font-inter)",
                      }}
                      data-cursor="pointer"
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = "var(--color-accent)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color =
                          "var(--color-text-muted)")
                      }
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Trust badges & payment */}
        <div
          className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          {/* Trust badges */}
          <div className="flex gap-6">
            {["🔒 SSL Encrypted", "✅ Authentic Products", "🚚 Worldwide Shipping"].map(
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

          {/* Payment methods */}
          <div className="flex gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="px-2 py-1 rounded text-xs"
                style={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text-muted)",
                  fontFamily: "var(--font-inter)",
                  fontSize: 10,
                }}
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-8">
          <p
            className="text-xs"
            style={{
              color: "var(--color-text-muted)",
              fontFamily: "var(--font-inter)",
            }}
          >
            © {new Date().getFullYear()} VELOCITY. All rights reserved. Hot
            Wheels® is a registered trademark of Mattel, Inc.
          </p>
        </div>

        {/* Back to top */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 w-10 h-10 rounded-full flex items-center justify-center z-50 cursor-pointer"
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            color: "var(--color-text-primary)",
            boxShadow: "var(--shadow-card)",
          }}
          data-cursor="pointer"
          id="back-to-top"
        >
          ↑
        </motion.button>
      </div>
    </footer>
  );
}
