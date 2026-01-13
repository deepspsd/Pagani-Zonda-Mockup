"use client";

import { MotionValue, motion, useTransform, useSpring } from "framer-motion";
import { carData } from "@/data/carData";
import { ScrambleText } from "./ScrambleText";

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export function ZondaExperience({ scrollYProgress }: ZondaExperienceProps) {
    // Smooth out the scroll progress for animations
    const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    // Phase calculations (0-33% Hero, 33-66% Design, 66-100% Engine)
    const heroOpacity = useTransform(smoothProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const heroScale = useTransform(smoothProgress, [0, 0.3], [1, 0.9]);
    const heroBlur = useTransform(smoothProgress, [0, 0.25], ["0px", "10px"]);

    const designOpacity = useTransform(smoothProgress, [0.25, 0.35, 0.6, 0.7], [0, 1, 1, 0]);
    const designX = useTransform(smoothProgress, [0.25, 0.35, 0.6, 0.7], [-50, 0, 0, -50]);

    const engineOpacity = useTransform(smoothProgress, [0.65, 0.75, 0.95, 1], [0, 1, 1, 1]);
    const engineScale = useTransform(smoothProgress, [0.65, 0.75], [0.9, 1]);

    // Progress indicator
    const progressWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
            {/* Global HUD Overlay */}
            <div className="absolute inset-0 z-0">
                {/* Central Crosshair */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03] border border-pagani-gold rounded-full pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.05] border border-dashed border-pagani-gold rounded-full pointer-events-none animate-[spin_60s_linear_infinite]" />
            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-12 left-12 w-64 z-20 hidden md:block">
                <div className="flex justify-between mb-2 text-[10px] tracking-[0.2em] text-white/40 font-heading uppercase">
                    <span>System Status</span>
                    <ScrambleText className="text-pagani-gold" trigger={true}>ONLINE</ScrambleText>
                </div>
                <div className="h-0.5 bg-white/10 relative overflow-hidden">
                    <motion.div
                        className="absolute inset-y-0 left-0 bg-pagani-gold box-shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                        style={{ width: progressWidth }}
                    />
                </div>
                <div className="flex justify-between mt-1 text-[8px] tracking-[0.1em] text-white/20 font-mono">
                    <span>SEQ.01</span>
                    <span>SEQ.99</span>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-12 right-12 flex flex-col items-end gap-2"
                style={{ opacity: heroOpacity }}
            >
                <span className="text-[10px] tracking-[0.3em] text-white/50 uppercase font-heading text-right">
                    Initialize<br />Experience
                </span>
                <div className="w-px h-16 bg-gradient-to-b from-transparent via-pagani-gold to-transparent">
                    <motion.div
                        className="w-full h-1/2 bg-pagani-gold blur-[1px]"
                        animate={{ y: [-20, 20] }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
                    />
                </div>
            </motion.div>

            {/* ===== HERO PHASE ===== */}
            <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
                style={{ opacity: heroOpacity, scale: heroScale, filter: `blur(${heroBlur})` }}
            >
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(ellipse at center, rgba(26,26,26,0.15) 0%, rgba(26,26,26,0.55) 55%, rgba(26,26,26,0.85) 100%)",
                    }}
                />
                {/* Decorative Elements */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent to-pagani-gold/20" />

                {/* Main Title */}
                <div className="relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <h1 className="font-heading text-7xl sm:text-8xl md:text-[10rem] lg:text-[13rem] leading-none font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/15 drop-shadow-[0_0_40px_rgba(255,255,255,0.12)]">
                            <span className="tracking-[0.12em] mr-6">ZONDA</span>
                            <span className="text-pagani-gold inline-block drop-shadow-[0_0_22px_rgba(212,175,55,0.25)]">R</span>
                        </h1>
                    </motion.div>
                </div>

                {/* Subtitle & Specs Row */}
                <div className="relative z-10 mt-8 flex flex-col items-center gap-5">
                    <div className="flex items-center gap-6 md:gap-14">
                        <div className="hidden md:block w-24 h-px bg-gradient-to-r from-transparent to-white/25" />
                        <p className="text-xs sm:text-sm md:text-base tracking-[0.45em] text-pagani-gold/85 font-light uppercase">
                            {carData.hero.subtitle}
                        </p>
                        <div className="hidden md:block w-24 h-px bg-gradient-to-l from-transparent to-white/25" />
                    </div>

                    <p className="max-w-xl text-white/60 text-sm md:text-base tracking-wide leading-relaxed">
                        {carData.hero.tagline}
                    </p>
                </div>

                {/* Price Tag with Tech Border */}
                <motion.div
                    className="mt-16 relative group cursor-pointer pointer-events-auto"
                    whileHover={{ scale: 1.05 }}
                >
                    <div className="absolute -inset-1 bg-pagani-gold/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative border border-white/20 bg-pagani-black/80 backdrop-blur-md px-8 py-3 flex items-center gap-4">
                        {/* Corner Accents */}
                        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-pagani-gold" />
                        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-pagani-gold" />

                        <span className="text-[10px] tracking-[0.2em] text-white/40 uppercase">Price_Est</span>
                        <div className="h-4 w-px bg-white/20" />
                        <span className="font-heading text-2xl text-pagani-gold tracking-widest">
                            <ScrambleText>{carData.hero.price}</ScrambleText>
                        </span>
                    </div>
                </motion.div>

                <div className="relative z-10 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto">
                    <a
                        href="#specs"
                        className="px-7 py-3 font-heading text-xs tracking-[0.28em] uppercase btn-gold"
                    >
                        <span className="relative z-10 text-white group-hover:text-pagani-black transition-colors duration-300">
                            Explore Specs
                        </span>
                    </a>

                    <a
                        href="#contact"
                        className="px-7 py-3 font-heading text-xs tracking-[0.28em] uppercase text-white/80 hover:text-white transition-colors duration-300 link-underline-gold"
                    >
                        {carData.hero.cta}
                    </a>
                </div>
            </motion.div>

            {/* ===== DESIGN PHASE ===== */}
            <motion.div
                className="absolute inset-0 flex items-center px-6 md:px-16 lg:px-24"
                style={{ opacity: designOpacity, x: designX }}
            >
                <div className="max-w-xl relative">
                    {/* Vertical Line Decoration */}
                    <div className="absolute -left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-pagani-gold/40 to-transparent hidden md:block" />

                    {/* Section Header */}
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-2 h-2 bg-pagani-gold rotate-45" />
                            <span className="text-xs tracking-[0.3em] text-white/60 uppercase font-heading">
                                Aerodynamics
                            </span>
                        </div>
                        <h2 className="font-heading text-6xl md:text-8xl font-bold tracking-tight text-white/90">
                            DESIGN
                        </h2>
                    </div>

                    {/* Content Box */}
                    <div className="border-l-2 border-pagani-gold/30 pl-8 py-2 relative">
                        <h3 className="text-3xl tracking-widest text-pagani-gold font-heading mb-6">
                            <ScrambleText>{carData.design.headline}</ScrambleText>
                        </h3>
                        <p className="text-lg text-white/70 leading-relaxed font-light mb-8 max-w-md">
                            {carData.design.description}
                        </p>
                    </div>

                    {/* Tech Specs Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                        {carData.design.features.map((feature, index) => (
                            <div key={index} className="relative bg-white/5 p-4 border border-white/10 hover:border-pagani-gold/40 transition-colors">
                                <div className="absolute top-0 right-0 p-1">
                                    <div className="w-1 h-1 bg-pagani-gold/50 rounded-full" />
                                </div>
                                <span className="block text-[8px] tracking-[0.2em] text-white/40 uppercase mb-2">
                                    {feature.label}
                                </span>
                                <div className="font-heading text-lg tracking-wider text-pagani-gold">
                                    <ScrambleText>{feature.value}</ScrambleText>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* ===== ENGINE PHASE ===== */}
            <motion.div
                className="absolute inset-0 flex items-center justify-end px-6 md:px-16 lg:px-24"
                style={{ opacity: engineOpacity, scale: engineScale }}
            >
                <div className="max-w-2xl text-right relative">
                    {/* Background Tech Pattern */}
                    <div className="absolute inset-0 -z-10 bg-[url('/grid.svg')] opacity-10" />

                    <div className="mb-12">
                        <span className="inline-block py-1 px-3 border border-pagani-gold/30 text-[10px] tracking-[0.3em] text-pagani-gold uppercase font-heading mb-4">
                            PowerUnit_V12
                        </span>
                        <h2 className="font-heading text-6xl md:text-8xl font-bold tracking-tighter text-white mb-2">
                            AMG V12
                        </h2>
                        <div className="h-1 w-32 bg-gradient-to-r from-transparent to-pagani-gold ml-auto" />
                    </div>

                    <div className="grid grid-cols-2 gap-6 ml-auto max-w-lg">
                        {carData.engine.specs.map((spec, index) => (
                            <div key={index} className="group relative text-right p-6 bg-gradient-to-l from-white/5 to-transparent border-r border-white/20 hover:border-pagani-gold transition-colors duration-500">
                                <span className="absolute top-0 right-0 w-2 h-2 text-pagani-gold text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                                    +
                                </span>
                                <span className="block text-[10px] tracking-[0.2em] text-white/40 uppercase mb-1">
                                    {spec.label}
                                </span>
                                <div className="flex items-baseline justify-end gap-2">
                                    <span className="font-heading text-4xl md:text-5xl font-bold text-white group-hover:text-pagani-gold transition-colors">
                                        <ScrambleText>{spec.value}</ScrambleText>
                                    </span>
                                    <span className="text-xs text-pagani-gold/60 uppercase font-mono">
                                        {spec.unit}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="mt-8 text-white/50 text-sm tracking-wide border-t border-white/5 pt-4 inline-block">
                        Engineered for pure performance. No compromise.
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
