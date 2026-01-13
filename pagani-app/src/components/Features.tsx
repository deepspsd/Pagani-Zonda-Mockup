"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { carData } from "@/data/carData";

// Icon components
const icons = {
    carbon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
            <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M2 17L12 22L22 17"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M2 12L12 17L22 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    ),
    aero: (
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
            <path
                d="M12 2V6M12 18V22M4.93 4.93L7.76 7.76M16.24 16.24L19.07 19.07M2 12H6M18 12H22M4.93 19.07L7.76 16.24M16.24 7.76L19.07 4.93"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    ),
    gearbox: (
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
            <path
                d="M12 1V4M12 20V23M23 12H20M4 12H1M20.5 3.5L18.4 5.6M5.6 18.4L3.5 20.5M20.5 20.5L18.4 18.4M5.6 5.6L3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
        </svg>
    ),
    interior: (
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
            <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.5"
            />
            <path
                d="M9 3V21M3 9H21M3 15H9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
        </svg>
    ),
};

export function Features() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="engineering" ref={ref} className="relative py-32 px-6 md:px-16 lg:px-24 overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-pagani-black via-carbon-gray/20 to-pagani-black" />

            {/* Section Header */}
            <motion.div
                className="relative text-center mb-20"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
            >
                <h2 className="font-heading text-5xl md:text-6xl font-bold tracking-[0.2em] text-white mb-4">
                    ENGINEERING
                </h2>
                <p className="text-lg text-white/50 tracking-wide max-w-2xl mx-auto">
                    Where art meets aerodynamics. Every component is a masterpiece.
                </p>
            </motion.div>

            {/* Features Grid */}
            <div className="container-page relative grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
                {carData.features.map((feature, index) => (
                    <motion.div
                        key={index}
                        className="group relative"
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: index * 0.15 }}
                    >
                        {/* Card */}
                        <div className="relative h-full p-8 overflow-hidden surface-carbon lift-hover edge-glow">
                            {/* Scan Effect */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pagani-gold to-transparent animate-pulse" />
                            </div>

                            {/* Content */}
                            <div className="relative z-10">
                                {/* Icon */}
                                <div className="text-pagani-gold mb-6 transform group-hover:scale-110 transition-transform duration-300">
                                    {icons[feature.icon as keyof typeof icons]}
                                </div>

                                {/* Title */}
                                <h3 className="font-heading text-xl tracking-[0.2em] text-white mb-4 group-hover:text-gradient-gold transition-colors duration-300">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-white/60 leading-relaxed">
                                    {feature.description}
                                </p>

                                {/* Learn More Link */}
                                <div className="mt-6 flex items-center gap-2 text-pagani-gold/70 group-hover:text-pagani-gold transition-colors duration-300">
                                    <span className="text-xs tracking-[0.2em] uppercase font-heading">
                                        Learn More
                                    </span>
                                    <svg
                                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                                        />
                                    </svg>
                                </div>
                            </div>

                            {/* Corner Decoration */}
                            <div className="absolute bottom-0 right-0 w-24 h-24">
                                <div className="absolute bottom-4 right-4 w-full h-full border-b border-r border-pagani-gold/10 group-hover:border-pagani-gold/30 transition-colors duration-500" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Performance Banner */}
            <motion.div
                className="container-page relative mt-20 max-w-5xl"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
            >
                <div className="relative p-8 md:p-12 overflow-hidden surface-carbon lift-hover edge-glow">
                    {/* Scan Line */}
                    <div className="absolute inset-0 scan-effect" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        {/* Text */}
                        <div>
                            <h3 className="font-heading text-2xl md:text-3xl tracking-[0.2em] text-white mb-2">
                                {carData.performance.title}
                            </h3>
                            <p className="text-pagani-gold/70 tracking-wide">
                                {carData.performance.subtitle}
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-8 md:gap-12">
                            {carData.performance.stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="flex items-baseline justify-center gap-1">
                                        <span className="font-heading text-3xl md:text-4xl font-bold text-white">
                                            {stat.value}
                                        </span>
                                        <span className="text-sm text-pagani-gold tracking-wider">
                                            {stat.unit}
                                        </span>
                                    </div>
                                    <span className="text-[10px] tracking-[0.2em] text-white/40 uppercase">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
