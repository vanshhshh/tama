"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/tama-content";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5 text-primary">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4"
          fill={i < rating ? "currentColor" : "transparent"}
          opacity={i < rating ? 1 : 0.35}
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const reduceMotion = useReducedMotion();
  const items = [...testimonials, ...testimonials];

  return (
    <section id="reviews" className="scroll-mt-28 py-16 sm:py-24">
      <div className="container">
        <div className="max-w-2xl">
          <div className="text-xs tracking-[0.32em] text-white/55">SOCIAL PROOF</div>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            Loved by people with taste.
          </h2>
          <p className="mt-4 text-white/70">
            Real reactions. Real nights. Here is what guests say when the lights come on.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-glow backdrop-blur-xl">
          <div className="p-4 sm:p-6">
            <motion.div
              className="flex gap-4"
              animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 34, ease: "linear", repeat: Infinity }
              }
            >
              {items.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="w-[78vw] max-w-[420px] flex-none rounded-2xl border border-white/10 bg-black/35 p-5 backdrop-blur-xl"
                >
                  <Stars rating={item.rating} />
                  <p className="mt-3 text-sm text-white/75">
                    &quot;{item.text}&quot;
                  </p>
                  <div className="mt-4 text-sm font-medium text-white">{item.name}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
