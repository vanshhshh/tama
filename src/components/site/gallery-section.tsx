"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { galleryItems } from "@/lib/tama-content";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export function GallerySection() {
  const items = useMemo(() => galleryItems, []);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") setActive((value) => (value - 1 + items.length) % items.length);
      if (event.key === "ArrowRight") setActive((value) => (value + 1) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, items.length]);

  const current = items[active];

  return (
    <section id="gallery" className="scroll-mt-28 py-16 sm:py-24">
      <div className="container">
        <div className="max-w-2xl">
          <div className="text-xs tracking-[0.32em] text-white/55">AMBIENCE</div>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            A gallery of nights.
          </h2>
          <p className="mt-4 text-white/70">
            A cinematic space designed for glow, glass, and music. Click to step inside.
          </p>
        </div>

        <div className="mt-10 columns-2 gap-4 md:columns-3 lg:columns-4">
          {items.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              className="group mb-4 w-full break-inside-avoid overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-glow backdrop-blur-xl"
              onClick={() => {
                setActive(idx);
                setOpen(true);
              }}
            >
              <div className="relative w-full overflow-hidden">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-[radial-gradient(500px_circle_at_50%_20%,rgba(214,178,94,0.22),transparent_60%)]" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[96vw] bg-black/80 p-3 sm:p-4">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/30">
            <AnimatePresence mode="wait">
              {current ? (
                <motion.div
                  key={current.src}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.01 }}
                  transition={{ duration: 0.25 }}
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="96vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/35" />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="truncate text-sm text-white/70">{current?.alt}</div>
            <div className="flex items-center gap-2">
              <Button
                variant="glass"
                size="icon"
                aria-label="Previous image"
                onClick={() => setActive((value) => (value - 1 + items.length) % items.length)}
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="glass"
                size="icon"
                aria-label="Next image"
                onClick={() => setActive((value) => (value + 1) % items.length)}
              >
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

