import { PageFadeIn } from "@/components/effects/page-fade-in";
import { BookingSection } from "@/components/site/booking-section";
import { ExperienceShowcase } from "@/components/site/experience-showcase";
import { SiteFooter } from "@/components/site/footer";
import { GallerySection } from "@/components/site/gallery-section";
import { SiteHeader } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { ScrollStory } from "@/components/site/scroll-story";
import { SignatureCarousel } from "@/components/site/signature-carousel";
import { StickyBookBar } from "@/components/site/sticky-book-bar";
import { TestimonialsSection } from "@/components/site/testimonials-section";

export default function HomePage() {
  return (
    <PageFadeIn>
      <div className="relative z-10">
        <SiteHeader />
        <main>
          <Hero />
          <ScrollStory />
          <ExperienceShowcase />
          <SignatureCarousel />
          <GallerySection />
          <TestimonialsSection />
          <BookingSection />
        </main>
        <SiteFooter />
        <StickyBookBar />
      </div>
    </PageFadeIn>
  );
}

