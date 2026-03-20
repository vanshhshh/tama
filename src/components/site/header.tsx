"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu } from "lucide-react";
import { AmbientSoundToggle } from "@/components/site/ambient-sound-toggle";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Experience", id: "experience" },
  { label: "Signature", id: "signature" },
  { label: "Gallery", id: "gallery" },
  { label: "Reviews", id: "reviews" },
];

function scrollToId(id: string) {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 12));

  return (
    <motion.header
      className={cn(
        "fixed inset-x-0 top-0 z-40",
        scrolled ? "border-b border-white/10" : "border-b border-transparent",
      )}
      style={{
        backdropFilter: scrolled ? "blur(18px)" : "blur(0px)",
      }}
    >
      <div
        className={cn(
          "transition-colors",
          scrolled ? "bg-black/40" : "bg-black/15",
        )}
      >
        <div className="container flex h-16 items-center justify-between gap-3">
          <Link href="/" className="group inline-flex items-baseline gap-2">
            <span className="font-display text-xl font-semibold tracking-[0.14em] text-white">
              TAMA
            </span>
            <span className="hidden text-xs text-white/55 sm:inline">
              Brewery &amp; World Kitchen
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToId(item.id)}
                className="text-sm text-white/70 transition hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <AmbientSoundToggle />

            <Button
              variant="default"
              className="hidden md:inline-flex"
              onClick={() => scrollToId("book")}
            >
              Book a Table
            </Button>

            <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
              <DialogTrigger asChild className="md:hidden">
                <Button variant="glass" size="icon" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-[92vw]">
                <div className="flex items-center justify-between">
                  <div className="font-display text-lg tracking-[0.14em] text-white">
                    TAMA
                  </div>
                </div>
                <div className="mt-2 grid gap-2">
                  {nav.map((item) => (
                    <Button
                      key={item.id}
                      variant="glass"
                      className="justify-start"
                      onClick={() => {
                        scrollToId(item.id);
                        setMobileOpen(false);
                      }}
                    >
                      {item.label}
                    </Button>
                  ))}
                  <Button
                    onClick={() => {
                      scrollToId("book");
                      setMobileOpen(false);
                    }}
                  >
                    Book a Table
                  </Button>
                </div>
                <p className="mt-2 text-xs text-white/55">
                  Premium ambience. Crafted pours. Elevated nights.
                </p>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

