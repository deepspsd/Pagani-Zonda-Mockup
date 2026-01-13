"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { carData } from "@/data/carData";
import { ScrambleText } from "./ScrambleText";

export function SpecsGrid() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="specs" ref={ref} className="relative py-32 px-6 md:px-16 lg:px-24 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `
              linear-gradient(rgba(212, 175, 55, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(212, 175, 55, 0.3) 1px, transparent 1px)
            `,
                        backgroundSize: "100px 100px",
                    }}
                />
            </div>

            {/* Section Header */}
            <motion.div
                className="text-center mb-20"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
            >
                <div className="flex items-center justify-center gap-4 mb-6">
                    <div className="w-24 h-px bg-gradient-to-r from-transparent to-pagani-gold" />
                    <span className="text-xs tracking-[0.5em] text-pagani-gold uppercase font-heading">
                        Technical Data
                    </span>
                    <div className="w-24 h-px bg-gradient-to-l from-transparent to-pagani-gold" />
                </div>

                <h2 className="font-heading text-5xl md:text-6xl font-bold tracking-[0.2em] text-white mb-4">
                    SPECIFICATIONS
                </h2>

                <p className="text-lg text-white/50 tracking-wide max-w-2xl mx-auto">
                    Every detail engineered for perfection. Every number tells a story of uncompromising excellence.
                </p>
            </motion.div>

            {/* Specs Grid */}
            <div className="container-page grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {carData.specs.map((category, categoryIndex) => (
                    <motion.div
                        key={category.category}
                        className="relative group"
                        initial={{ opacity: 0, y: 50 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: categoryIndex * 0.15 }}
                    >
                        {/* Card */}
                        <div className="relative h-full p-6 overflow-hidden surface-carbon lift-hover edge-glow">
                            {/* Hover Glow */}
                            <div className="absolute inset-0 bg-gradient-to-b from-pagani-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Category Header */}
                            <div className="relative mb-6">
                                <h3 className="font-heading text-xs tracking-[0.4em] text-pagani-gold uppercase mb-2">
                                    {category.category}
                                </h3>
                                <div className="w-12 h-px bg-gradient-to-r from-pagani-gold to-transparent" />
                            </div>

                            {/* Items */}
                            <div className="relative space-y-4">
                                {category.items.map((item, itemIndex) => (
                                    <div key={itemIndex} className="flex justify-between items-baseline group/item">
                                        <span className="text-sm text-white/50 tracking-wide group-hover/item:text-white/70 transition-colors">
                                            {item.label}
                                        </span>
                                        <span className="font-heading text-sm text-white tracking-wider">
                                            <ScrambleText trigger={isInView}>{item.value}</ScrambleText>
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Corner Accents */}
                            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-pagani-gold/30 group-hover:border-pagani-gold transition-colors duration-500" />
                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-pagani-gold/30 group-hover:border-pagani-gold transition-colors duration-500" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
