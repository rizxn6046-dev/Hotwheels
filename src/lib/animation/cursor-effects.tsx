"use client";

import { useEffect, useRef, useState } from "react";

export function CursorEffect() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Only show custom cursor on non-touch devices
    if (typeof window === "undefined" || "ontouchstart" in window) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      // Dot follows immediately
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      }
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    // Detect interactive elements
    const handleElementHover = (e: Event) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.dataset.cursor === "pointer"
      ) {
        setIsHovering(true);
      }
    };

    const handleElementLeave = () => {
      setIsHovering(false);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleElementHover);
    document.addEventListener("mouseout", handleElementLeave);

    // Smooth trailing cursor with RAF
    let rafId: number;
    const animateCursor = () => {
      const ease = 0.15;
      cursorPos.current.x +=
        (mousePos.current.x - cursorPos.current.x) * ease;
      cursorPos.current.y +=
        (mousePos.current.y - cursorPos.current.y) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${cursorPos.current.x - 20}px, ${cursorPos.current.y - 20}px)`;
      }

      rafId = requestAnimationFrame(animateCursor);
    };
    rafId = requestAnimationFrame(animateCursor);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleElementHover);
      document.removeEventListener("mouseout", handleElementLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible]);

  // Don't render on SSR or touch devices
  if (typeof window !== "undefined" && "ontouchstart" in window) return null;

  return (
    <>
      {/* Glow ring - trails the cursor */}
      <div
        ref={cursorRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: `1.5px solid ${isHovering ? "var(--color-accent)" : "rgba(255,255,255,0.3)"}`,
          pointerEvents: "none",
          zIndex: 99999,
          transition: `width 0.3s var(--ease-smooth), height 0.3s var(--ease-smooth), border-color 0.3s ease`,
          opacity: isVisible ? 1 : 0,
          mixBlendMode: "difference",
          ...(isHovering
            ? {
                width: 56,
                height: 56,
                marginLeft: -8,
                marginTop: -8,
                background: "rgba(99, 102, 241, 0.08)",
              }
            : {}),
        }}
      />
      {/* Center dot - follows immediately */}
      <div
        ref={cursorDotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: isHovering ? "var(--color-accent)" : "#fff",
          pointerEvents: "none",
          zIndex: 99999,
          transition: "background-color 0.3s ease, transform 0.05s linear",
          opacity: isVisible ? 1 : 0,
          mixBlendMode: "difference",
        }}
      />
    </>
  );
}
