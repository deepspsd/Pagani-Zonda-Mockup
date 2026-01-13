"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { clsx } from "clsx";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState<"experience" | "specs" | "atelier" | "engineering" | "contact">("experience");
    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 100], [0, 1]);

    const navLinks: Array<{ label: string; href: string; key: "experience" | "specs" | "atelier" | "engineering" | "contact" }> = [
        { label: "Experience", href: "#", key: "experience" },
        { label: "Specifications", href: "#specs", key: "specs" },
        { label: "Atelier", href: "#atelier", key: "atelier" },
        { label: "Engineering", href: "#engineering", key: "engineering" },
        { label: "Contact", href: "#contact", key: "contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!isMenuOpen) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsMenuOpen(false);
        };

        window.addEventListener("keydown", onKeyDown);
        document.documentElement.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", onKeyDown);
            document.documentElement.style.overflow = "";
        };
    }, [isMenuOpen]);

    useEffect(() => {
        const specsEl = document.getElementById("specs");
        const atelierEl = document.getElementById("atelier");
        const engineeringEl = document.getElementById("engineering");
        const contactEl = document.getElementById("contact");

        const getSectionTop = (el: HTMLElement | null) => (el ? el.getBoundingClientRect().top + window.scrollY : Number.POSITIVE_INFINITY);
        const specsTop = getSectionTop(specsEl);

        const onScroll = () => {
            const y = window.scrollY + 120;
            if (y < specsTop) {
                setActiveSection("experience");
            }
        };

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => (a.boundingClientRect.top ?? 0) - (b.boundingClientRect.top ?? 0));

                const first = visible[0];
                const id = first?.target instanceof HTMLElement ? first.target.id : "";
                if (id === "specs" || id === "atelier" || id === "engineering" || id === "contact") {
                    setActiveSection(id);
                }
            },
            {
                root: null,
                threshold: 0.35,
                rootMargin: "-25% 0px -55% 0px",
            }
        );

        if (specsEl) observer.observe(specsEl);
        if (atelierEl) observer.observe(atelierEl);
        if (engineeringEl) observer.observe(engineeringEl);
        if (contactEl) observer.observe(contactEl);

        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();

        return () => {
            window.removeEventListener("scroll", onScroll);
            observer.disconnect();
        };
    }, []);

    return (
        <motion.nav
            aria-label="Primary"
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                isScrolled ? "py-4" : "py-6"
            )}
        >
            {/* Glassmorphism Background */}
            <motion.div
                className="absolute inset-0 glass-dark border-b border-pagani-gold/20"
                style={{ opacity }}
            />

            <div className="relative z-10 container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <motion.a
                    href="#"
                    className="flex items-center gap-3 group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Pagani Emblem */}
                    <div className="relative">
                        <div className="w-10 h-10 rounded-full border-2 border-pagani-gold flex items-center justify-center group-hover:border-bright-gold transition-colors duration-300">
                            <span className="font-heading text-pagani-gold text-lg font-bold group-hover:text-bright-gold transition-colors duration-300">
                                P
                            </span>
                        </div>
                        <div className="absolute -inset-1 rounded-full bg-pagani-gold/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Brand Name */}
                    <div className="flex flex-col">
                        <span className="font-heading text-xl tracking-[0.3em] text-white font-semibold">
                            PAGANI
                        </span>
                        <span className="text-[10px] tracking-[0.5em] text-pagani-gold/80 uppercase">
                            Automobili
                        </span>
                    </div>
                </motion.a>

                {/* Navigation Links */}
                <motion.div
                    className="hidden md:flex items-center gap-8"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {navLinks.map((link, index) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className={clsx(
                                "font-body text-sm tracking-[0.2em] uppercase transition-colors duration-300 link-underline-gold",
                                activeSection === link.key ? "text-pagani-gold" : "text-white/70 hover:text-white"
                            )}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {link.label}
                        </a>
                    ))}
                </motion.div>

                {/* CTA Button */}
                <motion.button
                    type="button"
                    className="group px-6 py-3 font-heading text-xs tracking-[0.3em] uppercase btn-gold"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    {/* Corner Accents */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-pagani-gold" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-pagani-gold" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-pagani-gold" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-pagani-gold" />

                    <span className="relative z-10 text-white group-hover:text-pagani-black transition-colors duration-300">
                        INQUIRE
                    </span>
                </motion.button>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    className="md:hidden flex flex-col gap-1.5 p-2"
                    aria-label="Open menu"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                    onClick={() => setIsMenuOpen(true)}
                >
                    <span className="w-6 h-px bg-pagani-gold" />
                    <span className="w-4 h-px bg-pagani-gold" />
                    <span className="w-6 h-px bg-pagani-gold" />
                </button>
            </div>

            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        <motion.button
                            type="button"
                            aria-label="Close menu"
                            className="fixed inset-0 z-40 bg-black/60"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMenuOpen(false)}
                        />

                        <motion.aside
                            aria-label="Mobile"
                            id="mobile-menu"
                            className="fixed top-0 right-0 z-50 h-full w-[min(92vw,420px)] glass-dark border-l border-white/10"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", stiffness: 240, damping: 28 }}
                        >
                            <div className="px-6 py-6 flex items-center justify-between border-b border-white/10">
                                <span className="font-heading text-xs tracking-[0.3em] uppercase text-white/70">Menu</span>
                                <button
                                    type="button"
                                    className="w-10 h-10 grid place-items-center border border-white/10 hover:border-pagani-gold/40 transition-colors"
                                    onClick={() => setIsMenuOpen(false)}
                                    aria-label="Close"
                                >
                                    <span className="text-white/80 text-lg leading-none">×</span>
                                </button>
                            </div>

                            <nav className="px-6 py-8">
                                <div className="flex flex-col gap-6">
                                    {navLinks.map((link) => (
                                        <a
                                            key={link.label}
                                            href={link.href}
                                            onClick={() => setIsMenuOpen(false)}
                                            className={clsx(
                                                "font-heading text-sm tracking-[0.25em] uppercase transition-colors link-underline-gold",
                                                activeSection === link.key ? "text-pagani-gold" : "text-white/80 hover:text-white"
                                            )}
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                </div>

                                <div className="mt-10">
                                    <button
                                        type="button"
                                        className="w-full py-4 font-heading text-xs tracking-[0.3em] uppercase btn-gold"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <span className="relative z-10 text-white group-hover:text-pagani-black transition-colors duration-300">
                                            INQUIRE
                                        </span>
                                    </button>
                                </div>
                            </nav>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
