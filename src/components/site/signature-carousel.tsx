"use client";

import Image from "next/image";
import { useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { signatureItems } from "@/lib/tama-content";
import { Button } from "@/components/ui/button";

export function SignatureCarousel() {
  const items = useMemo(() => signatureItems, []);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollBy = (dir: 1 | -1) => {
    const element = scrollerRef.current;
    if (!element) return;
    const step = Math.min(element.clientWidth * 0.9, 760) * dir;
    element.scrollBy({ left: step, behavior: "smooth" });
  };

  return (
    <section id="signature" className="scroll-mt-28 py-16 sm:py-24">
      <div className="container">
        <div className="flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs tracking-[0.32em] text-white/55">SIGNATURE</div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              Dishes and drinks, crafted like a setlist.
            </h2>
            <p className="mt-4 text-white/70">
              A curated collection designed for late nights: smooth pours, bold plates,
              and clean finishes.
            </p>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <Button
              variant="glass"
              size="icon"
              aria-label="Scroll left"
              onClick={() => scrollBy(-1)}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="glass"
              size="icon"
              aria-label="Scroll right"
              onClick={() => scrollBy(1)}
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="scrollbar-none mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
        >
          {items.map((item) => (
            <motion.article
              key={item.name}
              whileHover={{ y: -4 }}
              className="group relative w-[82vw] max-w-[420px] flex-none snap-start overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-glow backdrop-blur-xl"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 768px) 420px, 82vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/85" />
              </div>
              <div className="p-6">
                <div className="font-display text-lg font-semibold text-white">{item.name}</div>
                <p className="mt-2 text-sm text-white/70">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

