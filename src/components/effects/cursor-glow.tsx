"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const hasFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia?.("(pointer: fine)").matches;

    if (!hasFinePointer) return;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const animate = () => {
      const lerp = 0.12;
      currentX = currentX + (targetX - currentX) * lerp;
      currentY = currentY + (targetY - currentY) * lerp;
      el.style.transform = `translate3d(${Math.round(currentX)}px, ${Math.round(
        currentY,
      )}px, 0)`;
      raf = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-2xl"
      style={{
        background:
          "radial-gradient(circle at 30% 30%, rgba(214,178,94,0.38), rgba(214,178,94,0.10) 34%, rgba(0,0,0,0) 72%)",
      }}
    />
  );
}

