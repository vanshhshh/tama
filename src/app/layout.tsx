import type { Metadata } from "next";
import { Cinzel } from "next/font/google";
import localFont from "next/font/local";
import { Providers } from "@/components/providers";
import { cn } from "@/lib/utils";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const display = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "Tama Brewery & World Kitchen",
    template: "%s - Tama Brewery & World Kitchen",
  },
  description:
    "A cinematic luxury microbrewery and world kitchen experience - crafted drinks, elevated dining, unforgettable nights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          "min-h-dvh overflow-x-hidden bg-background text-foreground antialiased",
          geistSans.variable,
          geistMono.variable,
          display.variable,
        )}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
