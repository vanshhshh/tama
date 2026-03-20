"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { heroSlides } from "@/lib/tama-content";
import { Particles } from "@/components/effects/particles";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function scrollToId(id: string) {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  const slides = useMemo(() => heroSlides, []);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(
      () => setIndex((value) => (value + 1) % slides.length),
      7400,
    );
    return () => window.clearInterval(timer);
  }, [reduceMotion, slides.length]);

  const active = slides[index] ?? slides[0];

  return (
    <section className="relative h-[100svh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={active.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.04, y: 0 }}
              animate={reduceMotion ? { scale: 1.04 } : { scale: 1.14, y: -10 }}
              transition={{ duration: 12, ease: "easeOut" }}
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/90" />
            <div className="absolute inset-0 bg-[radial-gradient(700px_circle_at_20%_20%,rgba(214,178,94,0.22),transparent_55%)]" />
          </motion.div>
        </AnimatePresence>

        <Particles />
      </div>

      <div className="relative z-10 flex h-full items-center">
        <div className="container pb-10 pt-24">
          <div className="max-w-3xl">
            <Badge variant="gold" className="mb-5">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              Nightlife dining. Crafted pours. Live energy.
            </Badge>

            <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              More than a Brewery.
              <br />
              <span className="text-primary">It is an Experience.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base text-white/75 sm:text-lg">
              Crafted drinks. Elevated dining. Unforgettable nights.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button onClick={() => scrollToId("book")} className="group">
                Book a Table
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button
                variant="glass"
                onClick={() => scrollToId("signature")}
                className="justify-center"
              >
                Explore Menu
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:max-w-xl sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <div className="text-xs text-white/60">Atmosphere</div>
                <div className="mt-1 text-sm font-medium text-white">
                  Dark. Gold. Electric.
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <div className="text-xs text-white/60">Signature</div>
                <div className="mt-1 text-sm font-medium text-white">
                  Flights and Cocktails
                </div>
              </div>
              <div className="hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:block">
                <div className="text-xs text-white/60">After Dark</div>
                <div className="mt-1 text-sm font-medium text-white">
                  Live Music and Events
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 md:block">
            <div className="flex items-center gap-3 text-xs text-white/55">
              <span className="h-px w-10 bg-white/20" />
              Scroll to enter
              <span className="h-px w-10 bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
