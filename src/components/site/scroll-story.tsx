"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { storySlides } from "@/lib/tama-content";

export function ScrollStory() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bg1Opacity = useTransform(scrollYProgress, [0, 0.42], [1, 0]);
  const bg2Opacity = useTransform(scrollYProgress, [0.32, 0.78], [0, 1]);

  const bg1Y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bg2Y = useTransform(scrollYProgress, [0, 1], ["-4%", "10%"]);

  const step1Opacity = useTransform(scrollYProgress, [0.05, 0.18, 0.32], [0, 1, 0]);
  const step2Opacity = useTransform(scrollYProgress, [0.38, 0.56, 0.78], [0, 1, 0]);

  return (
    <section id="story" ref={ref} className="relative h-[220vh] w-full">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ opacity: bg1Opacity, y: bg1Y }} className="absolute inset-0">
          <Image
            src={storySlides[0].src}
            alt={storySlides[0].alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <motion.div style={{ opacity: bg2Opacity, y: bg2Y }} className="absolute inset-0">
          <Image
            src={storySlides[1].src}
            alt={storySlides[1].alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/55 to-black/90" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_70%_10%,rgba(214,178,94,0.18),transparent_55%)]" />

        <div className="relative z-10 flex h-full items-center">
          <div className="container">
            <div className="max-w-2xl">
              <motion.div style={{ opacity: step1Opacity }}>
                <div className="text-xs tracking-[0.32em] text-white/55">01</div>
                <h2 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
                  Step Into Tama
                </h2>
                <p className="mt-4 max-w-xl text-base text-white/75 sm:text-lg">
                  A doorway into amber light, velvet sound, and a room that feels alive.
                </p>
              </motion.div>

              <motion.div style={{ opacity: step2Opacity }} className="mt-12">
                <div className="text-xs tracking-[0.32em] text-white/55">02</div>
                <h2 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
                  Where Craft Meets Culture
                </h2>
                <p className="mt-4 max-w-xl text-base text-white/75 sm:text-lg">
                  Brewing as art. Cooking as theater. Music as atmosphere, curated nightly.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

