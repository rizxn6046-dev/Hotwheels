"use client";

import { useRef, useEffect, useState } from "react";

/**
 * Smooth video scrubber: extracts frames from video into memory on load,
 * then displays them on a canvas for buttery-smooth dragging.
 * No frames folder needed — all extracted at runtime from the video.
 */

const TARGET_FRAMES = 60; // capture 60 frames from the video

export default function FrameScrubber() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<ImageBitmap[]>([]);
  const currentFrame = useRef(0);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startFrame = useRef(0);
  const rafId = useRef(0);

  // Extract frames from video on mount
  useEffect(() => {
    const video = document.createElement("video");
    video.src = "/car-scrub-seek.mp4";
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";

    video.addEventListener("loadeddata", async () => {
      const duration = video.duration;
      const frames: ImageBitmap[] = [];

      for (let i = 0; i < TARGET_FRAMES; i++) {
        const time = (i / (TARGET_FRAMES - 1)) * duration;
        video.currentTime = time;

        await new Promise<void>((resolve) => {
          const onSeeked = () => {
            video.removeEventListener("seeked", onSeeked);
            resolve();
          };
          video.addEventListener("seeked", onSeeked);
        });

        // Capture frame
        const bitmap = await createImageBitmap(video);
        frames.push(bitmap);
        setProgress(Math.round(((i + 1) / TARGET_FRAMES) * 100));
      }

      framesRef.current = frames;
      setReady(true);

      // Draw first frame
      drawFrame(0);
    });

    return () => {
      video.src = "";
      framesRef.current.forEach((b) => b.close());
    };
  }, []);

  const drawFrame = (idx: number) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const frames = framesRef.current;
    const clamped = Math.max(0, Math.min(idx, frames.length - 1));
    const frame = frames[clamped];
    if (!frame) return;

    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Contain fit
    const imgRatio = frame.width / frame.height;
    const canvasRatio = canvas.width / canvas.height;
    let dw: number, dh: number, dx: number, dy: number;

    if (canvasRatio > imgRatio) {
      dh = canvas.height;
      dw = dh * imgRatio;
      dx = (canvas.width - dw) / 2;
      dy = 0;
    } else {
      dw = canvas.width;
      dh = dw / imgRatio;
      dx = 0;
      dy = (canvas.height - dh) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(frame, dx, dy, dw, dh);
    currentFrame.current = clamped;
  };

  // Ease back to frame 0
  const easeToStart = () => {
    const step = () => {
      if (dragging.current) return;
      const cur = currentFrame.current;
      if (cur <= 0) {
        drawFrame(0);
        return;
      }
      // Move ~20% closer to 0 each frame
      const next = Math.floor(cur * 0.8);
      drawFrame(next <= 0 ? 0 : next);
      rafId.current = requestAnimationFrame(step);
    };
    rafId.current = requestAnimationFrame(step);
  };

  // Drag handlers
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !ready) return;

    const totalFrames = framesRef.current.length;

    const getX = (e: MouseEvent | TouchEvent): number => {
      if ("touches" in e) return e.touches[0]?.clientX ?? 0;
      return e.clientX;
    };

    const onStart = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      cancelAnimationFrame(rafId.current);
      dragging.current = true;
      startX.current = getX(e);
      startFrame.current = currentFrame.current;
      container.style.cursor = "grabbing";
    };

    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current) return;
      e.preventDefault();

      const x = getX(e);
      const dx = x - startX.current;
      const w = container.getBoundingClientRect().width;
      const frameDelta = Math.round((dx / w) * totalFrames);
      let target = startFrame.current + frameDelta;

      if (target < 0) target = 0;
      if (target >= totalFrames) target = totalFrames - 1;

      drawFrame(target);
    };

    const onEnd = () => {
      if (!dragging.current) return;
      dragging.current = false;
      container.style.cursor = "grab";
      easeToStart();
    };

    container.addEventListener("mousedown", onStart);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onEnd);
    container.addEventListener("touchstart", onStart, { passive: false });
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onEnd);
    window.addEventListener("touchcancel", onEnd);

    return () => {
      cancelAnimationFrame(rafId.current);
      container.removeEventListener("mousedown", onStart);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onEnd);
      container.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
      window.removeEventListener("touchcancel", onEnd);
    };
  }, [ready]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        cursor: "grab",
        touchAction: "none",
        userSelect: "none",
        WebkitUserSelect: "none",
        overflow: "hidden",
        borderRadius: "inherit",
        background: "#000",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          opacity: ready ? 1 : 0,
          transition: "opacity 0.6s ease",
          filter: "brightness(1.5) contrast(1.1)",
        }}
      />

      {/* Loading bar */}
      {!ready && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ textAlign: "center", color: "#fff" }}>
            <div
              style={{
                width: 200,
                height: 4,
                background: "rgba(255,255,255,0.15)",
                borderRadius: 2,
                overflow: "hidden",
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  background: "var(--color-accent, #6366f1)",
                  borderRadius: 2,
                  transition: "width 0.15s ease",
                }}
              />
            </div>
            <p
              style={{
                fontSize: 13,
                fontFamily: "var(--font-inter, sans-serif)",
                letterSpacing: "0.05em",
              }}
            >
              Loading 3D View… {progress}%
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
