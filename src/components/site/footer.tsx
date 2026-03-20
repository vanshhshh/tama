import Link from "next/link";
import { Instagram, Phone, MapPin, Mail } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black/30 py-14 backdrop-blur-xl">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="font-display text-xl tracking-[0.14em] text-white">
              TAMA
            </div>
            <p className="mt-3 max-w-md text-sm text-white/70">
              Tama Brewery and World Kitchen is a cinematic luxury experience for
              crafted pours, world plates, and unforgettable nights.
            </p>

            <div className="mt-6 grid gap-3 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Address (placeholder), India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 90000 00000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>reservations@tama.example</span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <Link
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 backdrop-blur-xl transition hover:bg-white/10 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-glow backdrop-blur-xl">
            <iframe
              title="Tama location map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full"
              src="https://www.google.com/maps?q=Tama%20Brewery%20%26%20World%20Kitchen&output=embed"
            />
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col justify-between gap-3 text-xs text-white/55 sm:flex-row sm:items-center">
          <div>(c) {new Date().getFullYear()} Tama Brewery and World Kitchen</div>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-white">
              Privacy
            </Link>
            <Link href="#" className="hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
