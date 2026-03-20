"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { experienceCards } from "@/lib/tama-content";

export function ExperienceShowcase() {
  return (
    <section id="experience" className="scroll-mt-28 py-16 sm:py-24">
      <div className="container">
        <div className="max-w-2xl">
          <div className="text-xs tracking-[0.32em] text-white/55">EXPERIENCE</div>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            Built for nights you remember.
          </h2>
          <p className="mt-4 text-white/70">
            Three worlds, one destination: brewery craft, world kitchen plates,
            and live energy after dark.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {experienceCards.map((card) => (
            <motion.article
              key={card.title}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-glow backdrop-blur-xl"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/85" />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-[radial-gradient(500px_circle_at_50%_20%,rgba(214,178,94,0.22),transparent_60%)]" />
              </div>

              <div className="relative z-10 p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {card.title}
                  </h3>
                  <div className="rounded-full border border-white/10 bg-white/5 p-2 text-white/70 backdrop-blur-xl transition group-hover:border-primary/40 group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 text-sm text-white/70">{card.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

