"use client";

import { ReactNode, useState } from "react";
import { motion } from "framer-motion";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
  id?: string;
  disabled?: boolean;
  loading?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  onClick,
  className = "",
  id,
  disabled = false,
  loading = false,
}: ButtonProps) {
  const [ripple, setRipple] = useState<{ x: number; y: number } | null>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;

    // Ripple effect
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setTimeout(() => setRipple(null), 600);

    onClick?.();
  };

  const sizeClasses = {
    sm: "px-6 py-2.5 text-xs",
    md: "px-8 py-3.5 text-sm",
    lg: "px-10 py-4 text-sm",
  };

  const baseStyles: React.CSSProperties = {
    fontFamily: "var(--font-outfit)",
    fontWeight: 500,
    borderRadius: "100px",
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "all 0.3s var(--ease-smooth)",
    position: "relative",
    overflow: "hidden",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    opacity: disabled ? 0.5 : 1,
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      background: "var(--gradient-accent)",
      color: "#ffffff",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      boxShadow: "0 8px 25px var(--color-accent-glow)",
    },
    secondary: {
      background: "rgba(255, 255, 255, 0.03)",
      color: "var(--color-text-primary)",
      border: "1px solid rgba(255, 255, 255, 0.15)",
      backdropFilter: "blur(10px)",
      boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
    },
    ghost: {
      background: "transparent",
      color: "var(--color-text-primary)",
      border: "none",
      boxShadow: "none",
    },
  };

  return (
    <motion.button
      whileHover={
        !disabled
          ? {
              scale: 1.03,
              boxShadow:
                variant === "primary"
                  ? "0 12px 35px var(--color-accent-glow)"
                  : variant === "secondary"
                  ? "0 8px 25px rgba(255, 255, 255, 0.05)"
                  : "none",
            }
          : {}
      }
      whileTap={!disabled ? { scale: 0.97 } : {}}
      onClick={handleClick}
      className={`${sizeClasses[size]} ${className}`}
      style={{ ...baseStyles, ...variantStyles[variant] }}
      id={id}
      disabled={disabled || loading}
      data-cursor="pointer"
    >
      {/* Ripple */}
      {ripple && (
        <span
          style={{
            position: "absolute",
            left: ripple.x,
            top: ripple.y,
            width: 200,
            height: 200,
            marginLeft: -100,
            marginTop: -100,
            background: "rgba(255,255,255,0.3)",
            borderRadius: "50%",
            transform: "scale(0)",
            animation: "ripple 0.6s ease-out forwards",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Loading spinner */}
      {loading && (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          style={{ animation: "spin-slow 0.8s linear infinite" }}
        >
          <circle
            cx="8"
            cy="8"
            r="6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="30 10"
          />
        </svg>
      )}

      {children}

      {/* Shimmer overlay for primary */}
      {variant === "primary" && !disabled && (
        <span
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)",
            animation: "shimmer 3s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
      )}

      <style jsx>{`
        @keyframes ripple {
          to {
            transform: scale(1);
            opacity: 0;
          }
        }
      `}</style>
    </motion.button>
  );
}
