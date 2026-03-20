"use client";

import { useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function scrollToId(id: string) {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function StickyBookBar() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => setShow(value > 420));

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 transition-all",
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <div className="mx-auto w-full max-w-3xl px-4 pb-4">
        <div className="rounded-2xl border border-white/10 bg-black/50 p-3 shadow-glow backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-xs text-white/60">
                Limited tables available tonight
              </div>
              <div className="truncate text-sm font-medium text-white">
                Reserve in 20 seconds
              </div>
            </div>
            <Button onClick={() => scrollToId("book")} className="shrink-0">
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

