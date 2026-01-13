"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { carData } from "@/data/carData";

export function Footer() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <footer id="contact" ref={ref} className="relative py-20 px-6 md:px-16 lg:px-24 overflow-hidden">
            {/* Top Border */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl">
                <div className="h-px bg-gradient-to-r from-transparent via-pagani-gold/30 to-transparent" />
            </div>

            <div className="container-page relative max-w-7xl">
                {/* Main Footer Content */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    {/* Brand Column */}
                    <div>
                        {/* Logo */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-full border-2 border-pagani-gold flex items-center justify-center">
                                <span className="font-heading text-pagani-gold text-xl font-bold">P</span>
                            </div>
                            <div>
                                <span className="font-heading text-xl tracking-[0.3em] text-white font-semibold block">
                                    PAGANI
                                </span>
                                <span className="text-[10px] tracking-[0.5em] text-pagani-gold/80 uppercase">
                                    Automobili Modena
                                </span>
                            </div>
                        </div>

                        <p className="text-white/50 leading-relaxed mb-6">
                            Where science and art come together to create a unique, exclusive and unrepeatable
                            masterpiece. Established in 1992, San Cesario sul Panaro, Italy.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-4">
                            {["facebook", "instagram", "twitter", "youtube"].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="w-10 h-10 flex items-center justify-center surface-carbon lift-hover"
                                >
                                    <span className="text-white/50 hover:text-pagani-gold text-xs uppercase font-heading">
                                        {social[0]}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Column */}
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="font-heading text-xs tracking-[0.3em] text-pagani-gold uppercase mb-4">
                                Models
                            </h4>
                            <ul className="space-y-3">
                                {["Utopia", "Huayra", "Zonda", "Imola"].map((model) => (
                                    <li key={model}>
                                        <a
                                            href="#"
                                            className="text-white/50 hover:text-white transition-colors duration-300 tracking-wide link-underline-gold"
                                        >
                                            {model}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-heading text-xs tracking-[0.3em] text-pagani-gold uppercase mb-4">
                                Company
                            </h4>
                            <ul className="space-y-3">
                                {["About", "Heritage", "Sustainability", "Careers"].map((item) => (
                                    <li key={item}>
                                        <a
                                            href="#"
                                            className="text-white/50 hover:text-white transition-colors duration-300 tracking-wide link-underline-gold"
                                        >
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h4 className="font-heading text-xs tracking-[0.3em] text-pagani-gold uppercase mb-4">
                            Atelier
                        </h4>

                        <address className="not-italic text-white/50 leading-relaxed mb-6">
                            Via dell&apos;Industria, 26<br />
                            41018 San Cesario sul Panaro<br />
                            Modena, Italy
                        </address>

                        <div className="space-y-2 text-white/50">
                            <p>
                                <span className="text-pagani-gold/70">Tel:</span> +39 059 936 669
                            </p>
                            <p>
                                <span className="text-pagani-gold/70">Email:</span> info@pagani.com
                            </p>
                        </div>

                        {/* Newsletter */}
                        <div className="mt-8">
                            <h5 className="text-xs tracking-[0.2em] text-white/70 uppercase mb-3">
                                Subscribe to Newsletter
                            </h5>
                            <div className="flex">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="flex-1 bg-white/5 border border-white/20 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-pagani-gold transition-colors duration-300"
                                />
                                <button className="px-6 py-3 bg-pagani-gold text-pagani-black font-heading text-xs tracking-[0.2em] uppercase hover:bg-bright-gold transition-colors duration-300">
                                    Join
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Bottom Bar */}
                <motion.div
                    className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <p className="text-sm text-white/30 tracking-wide">
                        {carData.footer.copyright}
                    </p>

                    <div className="flex gap-6">
                        {carData.footer.links.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-sm text-white/30 hover:text-white/60 transition-colors duration-300 tracking-wide link-underline-gold"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </motion.div>

                {/* Decorative Elements */}
                <div className="absolute bottom-0 left-0 w-32 h-32 pointer-events-none">
                    <div className="absolute bottom-8 left-8 w-px h-20 bg-gradient-to-t from-pagani-gold/20 to-transparent" />
                    <div className="absolute bottom-8 left-8 w-20 h-px bg-gradient-to-r from-pagani-gold/20 to-transparent" />
                </div>

                <div className="absolute bottom-0 right-0 w-32 h-32 pointer-events-none">
                    <div className="absolute bottom-8 right-8 w-px h-20 bg-gradient-to-t from-pagani-gold/20 to-transparent" />
                    <div className="absolute bottom-8 right-8 w-20 h-px bg-gradient-to-l from-pagani-gold/20 to-transparent" />
                </div>
            </div>
        </footer>
    );
}
