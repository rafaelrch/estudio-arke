"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";

const SIZE = 280;

export default function GlobeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const phiRef = useRef(0);
  const hoveredRef = useRef(false);
  const speedRef = useRef(0.004); // current angular velocity, lerps to 0 on hover

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let destroyed = false;
    let rafId: number;

    const canvas = document.createElement("canvas");
    canvas.style.width = SIZE + "px";
    canvas.style.height = SIZE + "px";
    container.appendChild(canvas);

    let globe: ReturnType<typeof createGlobe> | null = null;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: 2,
        width: SIZE,
        height: SIZE,
        phi: 0,
        theta: 0.3,
        dark: 1,
        diffuse: 1.4,
        mapSamples: 20000,
        mapBrightness: 10,
        mapBaseBrightness: 0.05,
        baseColor: [0.18, 0.18, 0.18],
        markerColor: [0.2, 0.94, 0.2],
        glowColor: [0.12, 0.12, 0.12],
        markers: [],
      });
    } catch {
      return;
    }

    // cobe wraps canvas in its own div — track it for cleanup
    const cobeWrapper = canvas.parentElement;

    // lerp factor for ~0.5s deceleration at 60fps: 1 - (1 - factor)^60 ≈ target
    // factor = 0.09 gives ~0.5s to reach near zero
    const TARGET_SPEED = 0.004;
    const LERP = 0.09;

    function animate() {
      if (destroyed) return;
      const target = hoveredRef.current ? 0 : TARGET_SPEED;
      speedRef.current += (target - speedRef.current) * LERP;
      phiRef.current += speedRef.current;
      try { globe?.update({ phi: phiRef.current }); } catch { return; }
      rafId = requestAnimationFrame(animate);
    }
    rafId = requestAnimationFrame(animate);

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      try { globe?.destroy(); } catch { /* ignore */ }
      try {
        if (cobeWrapper && cobeWrapper.parentElement === container) {
          container.removeChild(cobeWrapper);
        } else if (canvas.parentElement === container) {
          container.removeChild(canvas);
        }
      } catch { /* ignore */ }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: SIZE,
        height: SIZE,
        overflow: "hidden",
        flexShrink: 0,
      }}
      onMouseEnter={() => { hoveredRef.current = true; }}
      onMouseLeave={() => { hoveredRef.current = false; }}
    />
  );
}
