"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/button";

const heroWords = ["COLLECT", "THE", "SPEED"];

// Desktop: landscape videos
const DESKTOP_VIDEOS = [
  "/hero-car.mp4",
  "/hero-video-1.mp4",
  "/hero-video-2.mp4",
  "/hero-video-3.mp4",
];

// Mobile: portrait video that fits the screen perfectly, then the other videos
const MOBILE_VIDEOS = [
  "/hero-car-mobile.mp4",
  "/hero-video-1.mp4",
  "/hero-video-2.mp4",
  "/hero-video-3.mp4",
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    setMounted(true);
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === activeIdx) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeIdx, mounted]);

  const advanceMedia = () => {
    const videos = isMobile ? MOBILE_VIDEOS : DESKTOP_VIDEOS;
    setActiveIdx((prev) => (prev + 1) % videos.length);
  };

  // Pick the right playlist
  const videos = isMobile ? MOBILE_VIDEOS : DESKTOP_VIDEOS;

  return (
    <section
      className="relative w-full overflow-hidden min-h-[500px]"
      style={{ background: "var(--gradient-hero)", height: "100dvh" }}
      id="hero"
    >
      {/* Video Playlist Background */}
      {mounted && (
        <div className="absolute inset-0 z-[1] bg-black">
          {videos.map((src, i) => (
              <video
                key={src}
                ref={(el) => { videoRefs.current[i] = el; }}
                src={src}
                muted
                playsInline
                preload={i === 0 ? "auto" : "metadata"}
                autoPlay={i === 0}
                loop={videos.length === 1}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
                className={`transition-opacity duration-700 ${
                  activeIdx === i ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onEnded={videos.length > 1 ? advanceMedia : undefined}
              />
          ))}
        </div>
      )}

      {/* Content Overlay */}
      <div className="absolute inset-0 z-[2] flex flex-col justify-end md:justify-center pb-32 md:pb-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-[60vh] bg-gradient-to-t from-black via-black/80 to-transparent md:hidden" />

        <div className="container-velocity pointer-events-auto relative z-10 w-full px-4 md:px-8">
          <div className="max-w-3xl mx-auto md:mx-0 text-center md:text-left">
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] uppercase mb-4 md:mb-6"
              style={{
                color: "var(--color-accent)",
                fontFamily: "var(--font-inter)",
                fontWeight: 600,
              }}
            >
              Premium Hot Wheels Collectibles
            </motion.p>

            <h1 className="mb-4 md:mb-6 flex flex-wrap justify-center md:justify-start gap-x-2 md:gap-x-4">
              {heroWords.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 60, rotateX: -40 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    delay: 1.0 + i * 0.15,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                  style={{
                    fontSize: "clamp(2.2rem, 9vw, 6rem)",
                    fontFamily: "var(--font-outfit)",
                    fontWeight: 900,
                    lineHeight: 1,
                    color: i === 2 ? "transparent" : "var(--color-text-primary)",
                    background: i === 2 ? "var(--gradient-accent)" : undefined,
                    WebkitBackgroundClip: i === 2 ? "text" : undefined,
                    WebkitTextFillColor: i === 2 ? "transparent" : undefined,
                    textShadow: i === 2 ? "none" : "0 0 80px rgba(99,102,241,0.12)",
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.8 }}
              className="text-sm md:text-lg mb-8 md:mb-10 max-w-lg mx-auto md:mx-0"
              style={{
                color: "var(--color-text-secondary)",
                fontFamily: "var(--font-inter)",
                lineHeight: 1.7,
              }}
            >
              Discover rare die-cast collectibles and limited edition racing
              products. Where speed becomes art.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.9, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-start w-full"
            >
              <Button
                variant="primary"
                size="lg"
                id="hero-cta-shop"
                onClick={() =>
                  document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Shop Collection
              </Button>
              <Button
                variant="secondary"
                size="lg"
                id="hero-cta-limited"
                className="w-full sm:w-auto"
                onClick={() =>
                  document.getElementById("limited-drop")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                ★ Limited Editions
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-[1]"
        style={{
          background: "linear-gradient(to top, var(--color-bg) 0%, transparent 100%)",
        }}
      />
    </section>
  );
}
