"use client";

import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { AmbientBackdrop } from "@/components/effects/ambient-backdrop";
import { CursorGlow } from "@/components/effects/cursor-glow";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { SmoothScroll } from "@/components/effects/smooth-scroll";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      <AmbientBackdrop />
      <CursorGlow />
      <ScrollProgress />
      <SmoothScroll>{children}</SmoothScroll>
      <Toaster
        theme="dark"
        richColors
        toastOptions={{
          style: {
            background: "rgba(10,10,12,0.72)",
            border: "1px solid rgba(255,255,255,0.10)",
            color: "rgba(255,255,255,0.92)",
          },
        }}
      />
    </>
  );
}

