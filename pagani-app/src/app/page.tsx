"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { ZondaScrollCanvas } from "@/components/ZondaScrollCanvas";
import { ZondaExperience } from "@/components/ZondaExperience";
import { SpecsGrid } from "@/components/SpecsGrid";
import { ScrollMaskReveal } from "@/components/ScrollMaskReveal";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";

export default function Home() {
  // Reference for the scroll container
  const containerRef = useRef<HTMLElement>(null);

  // Master scroll hook - attached to the 600vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black min-h-screen">
      {/* Navigation */}
      <Navbar />

      {/* ===== SCROLL SEQUENCE SECTION ===== */}
      {/* This section is 600vh tall, creating the scroll-controlled animation space */}
      <section
        ref={containerRef}
        className="relative h-[400vh]"
        aria-label="Pagani Zonda R Interactive Showcase"
      >
        {/* Sticky viewport container - locks in place while user scrolls through 600vh */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Layer 1: Canvas Background (z-0) */}
          {/* Renders the car frames based on scroll position */}
          <div className="absolute inset-0 z-0">
            <ZondaScrollCanvas
              scrollYProgress={scrollYProgress}
              totalFrames={40}
              framePrefix="/frames/ezgif-frame-"
            />
          </div>

          {/* Layer 2: HUD Overlay (z-10) */}
          {/* Shows Hero → Design → Engine content based on scroll */}
          <div className="absolute inset-0 z-10">
            <ZondaExperience scrollYProgress={scrollYProgress} />
          </div>

          {/* Layer 3: Ambient Effects (z-5) */}
          <div className="absolute inset-0 z-5 pointer-events-none">
            {/* Top gradient fade for navbar blending */}
            <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-pagani-black/60 to-transparent" />

            {/* Bottom gradient for seamless transition */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-pagani-black to-transparent" />

            {/* Side vignettes */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-pagani-black/40 to-transparent" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-pagani-black/40 to-transparent" />

            {/* Subtle noise texture */}
            <div
              className="absolute inset-0 opacity-[0.015]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              }}
            />
          </div>
        </div>
      </section>

      {/* ===== REST OF SITE ===== */}
      {/* These sections scroll naturally after the image sequence completes */}
      <div className="relative z-20 bg-pagani-black">
        {/* Specifications Grid */}
        <SpecsGrid />

        <ScrollMaskReveal />

        {/* Features Section */}
        <Features />

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}
