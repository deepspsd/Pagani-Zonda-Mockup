"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export function ScrollMaskReveal() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });

  const reveal1 = useTransform(p, [0, 0.5], [0, 1]);
  const reveal2 = useTransform(p, [0.5, 1], [0, 1]);

  const maskImage1 = useTransform(reveal1, (v) => {
    const r = `${Math.round(v * 140)}%`;
    return `radial-gradient(circle at 50% 55%, rgba(0,0,0,1) ${r}, rgba(0,0,0,0) calc(${r} + 22%))`;
  });

  const maskImage2 = useTransform(reveal2, (v) => {
    const r = `${Math.round(v * 140)}%`;
    return `radial-gradient(circle at 50% 55%, rgba(0,0,0,1) ${r}, rgba(0,0,0,0) calc(${r} + 22%))`;
  });

  const img1Opacity = useTransform(p, [0.0, 0.42, 0.58], [1, 1, 0]);
  const img2Opacity = useTransform(p, [0.42, 0.58, 1.0], [0, 1, 1]);

  const img1Scale = useTransform(p, [0, 0.5], [1.08, 1]);
  const img1Y = useTransform(p, [0, 0.5], [28, 0]);

  const img2Scale = useTransform(p, [0.5, 1], [1.08, 1]);
  const img2Y = useTransform(p, [0.5, 1], [28, 0]);

  const content1Opacity = useTransform(p, [0.0, 0.2, 0.45, 0.55], [0, 1, 1, 0]);
  const content2Opacity = useTransform(p, [0.45, 0.6, 1.0], [0, 1, 1]);

  const contentY = useTransform(p, [0, 1], [18, 0]);

  return (
    <section
      id="atelier"
      ref={sectionRef}
      className="relative bg-pagani-black px-6 md:px-16 lg:px-24"
      aria-label="Design details reveal"
      style={{ height: "260vh" }}
    >
      <div className="sticky top-0 h-screen flex items-center">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
          <div className="lg:col-span-7 relative">
            <div className="absolute -inset-6 opacity-40 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-pagani-gold/10 via-transparent to-pagani-gold/10 blur-2xl" />
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden surface-carbon edge-glow">
              <motion.div
                className="absolute inset-0"
                style={{
                  opacity: img1Opacity,
                  scale: img1Scale,
                  y: img1Y,
                  WebkitMaskImage: maskImage1,
                  maskImage: maskImage1,
                }}
              >
                <Image
                  src="/frames/Whisk_ido5mtn2etnjnwoy0sziltotemnhrtlzqtm30in.jpeg"
                  alt="Pagani Zonda R studio profile"
                  fill
                  priority={false}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </motion.div>

              <motion.div
                className="absolute inset-0"
                style={{
                  opacity: img2Opacity,
                  scale: img2Scale,
                  y: img2Y,
                  WebkitMaskImage: maskImage2,
                  maskImage: maskImage2,
                }}
              >
                <Image
                  src="/frames/Whisk_1b04d3b344f55708fca42d5c5648d8c5dr.png"
                  alt="Pagani Zonda R exposed carbon and mechanical detail"
                  fill
                  priority={false}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </motion.div>

              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-pagani-black/55 via-transparent to-pagani-black/35" />
                <div className="absolute inset-0 opacity-[0.018] mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }} />
              </div>
            </div>
          </div>

          <motion.div
            className="lg:col-span-5"
            style={{ y: contentY }}
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-pagani-gold rotate-45" />
                <span className="font-heading text-[10px] tracking-[0.35em] uppercase text-white/60">
                  Atelier Detail
                </span>
              </div>

              <motion.div style={{ opacity: content1Opacity }} className="space-y-5">
                <h3 className="font-heading text-3xl md:text-4xl tracking-tight text-white">
                  Carbon silhouette. Pure intent.
                </h3>
                <p className="text-white/60 leading-relaxed text-base md:text-lg">
                  A track-born profile shaped by downforce, not decoration. The Zonda R’s carbon bodywork is cut with
                  surgical precision to keep airflow attached at speed.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="surface-carbon p-4">
                    <div className="text-[10px] tracking-[0.28em] uppercase text-white/40">Material</div>
                    <div className="mt-2 font-heading text-sm tracking-[0.18em] text-pagani-gold">Carbon-Titanium</div>
                  </div>
                  <div className="surface-carbon p-4">
                    <div className="text-[10px] tracking-[0.28em] uppercase text-white/40">Focus</div>
                    <div className="mt-2 font-heading text-sm tracking-[0.18em] text-pagani-gold">Aero Efficiency</div>
                  </div>
                </div>
              </motion.div>

              <motion.div style={{ opacity: content2Opacity }} className="space-y-5">
                <h3 className="font-heading text-3xl md:text-4xl tracking-tight text-white">
                  Engineering on display.
                </h3>
                <p className="text-white/60 leading-relaxed text-base md:text-lg">
                  Lift the panels and the philosophy becomes obvious: every gram serves performance. Carbon weave,
                  titanium fasteners, and exposed mechanical clarity—built like a race car, finished like art.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="surface-carbon p-4">
                    <div className="text-[10px] tracking-[0.28em] uppercase text-white/40">Approach</div>
                    <div className="mt-2 font-heading text-sm tracking-[0.18em] text-pagani-gold">No Compromise</div>
                  </div>
                  <div className="surface-carbon p-4">
                    <div className="text-[10px] tracking-[0.28em] uppercase text-white/40">Detail</div>
                    <div className="mt-2 font-heading text-sm tracking-[0.18em] text-pagani-gold">Hand-Finished</div>
                  </div>
                </div>
              </motion.div>

              <div className="pt-2">
                <a
                  href="#engineering"
                  className="inline-flex items-center gap-3 text-pagani-gold/80 hover:text-pagani-gold transition-colors duration-300 link-underline-gold font-heading text-xs tracking-[0.25em] uppercase"
                >
                  Continue to Engineering
                  <span className="text-pagani-gold/70">→</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
