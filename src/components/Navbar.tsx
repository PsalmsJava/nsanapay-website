"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { EASE_ENTER } from "./MotionPrimitives";

const SunIcon = () => (
    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v2m0 14v2M5.6 5.6l1.4 1.4m10 10l1.4 1.4M3 12h2m14 0h2M5.6 18.4l1.4-1.4m10-10l1.4-1.4M16 12a4 4 0 11-8 0 4 4 0 018 0z"
        />
    </svg>
);

const MoonIcon = () => (
    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"
        />
    </svg>
);

const navLinks = [
    { id: "solution", label: "How It Works", href: "#solution" },
    { id: "materials", label: "What We Trade", href: "#materials" },
    { id: "ecosystem", label: "Who Uses It", href: "#ecosystem" },
    { id: "app-preview", label: "The App", href: "#app-preview" },
    { id: "about", label: "About", href: "#about" },
    { id: "faq", label: "FAQ", href: "#faq" },
];

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [scrolled, setScrolled] = useState<boolean>(false);
    const [activeId, setActiveId] = useState<string>("");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);
            if (window.scrollY < 260) {
                setActiveId("");
            }
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        const sections = navLinks
            .map((l) => document.getElementById(l.id))
            .filter((el): el is HTMLElement => el !== null);

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (visible[0]?.target.id) {
                    setActiveId(visible[0].target.id);
                }
            },
            { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] }
        );

        sections.forEach((s) => observer.observe(s));

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("keydown", handleKeyDown);
            observer.disconnect();
        };
    }, []);

    const toggleTheme = () => {
        const next = !document.documentElement.classList.contains("dark");
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("nsana_theme", next ? "dark" : "light");
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50">
            {/* Cleva / Myaza-inspired slim top announcement strip (slides away gracefully on scroll) */}
            <div
                className={`bg-forest-deep text-white transition-all duration-300 overflow-hidden ${
                    scrolled ? "h-0 opacity-0" : "h-9 opacity-100"
                }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-8 h-9 flex items-center justify-center text-[11.5px] sm:text-xs font-medium gap-2 text-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-bright shrink-0" aria-hidden />
                    <span className="truncate text-white/90">
                        Launching in Uyo, Akwa Ibom · Escrow-protected recycling &amp; haulage
                    </span>
                    <a
                        href="#app-preview"
                        className="font-semibold text-accent-amber-bright hover:underline shrink-0 inline-flex items-center gap-1"
                    >
                        Join Early Access &rarr;
                    </a>
                </div>
            </div>

            <div
                className={`transition-all duration-300 ${
                    scrolled ? "glass-nav py-3" : "bg-canvas/85 dark:bg-surface-dark/85 backdrop-blur-md py-3.5"
                }`}
            >
                <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 group shrink-0"
                        aria-label="NsanaPay home"
                    >
                        <div className="relative w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center bg-white shadow-subtle transition-transform duration-300 ease-out group-hover:scale-105">
                            <Image
                                src="/logo.png"
                                alt="NsanaPay Logo"
                                width={36}
                                height={36}
                                priority
                                className="object-contain w-full h-full p-0.5"
                            />
                        </div>
                        <span className="font-display text-[1.15rem] font-bold tracking-[-0.025em] text-ink dark:text-white">
                            Nsana<span className="text-brand dark:text-brand-bright">Pay</span>
                        </span>
                    </Link>

                    <nav
                        className="hidden lg:flex items-center gap-0.5 text-[13.5px] font-medium"
                        aria-label="Main navigation"
                    >
                        {navLinks.map((link) => {
                            const isActive = activeId === link.id;
                            return (
                                <a
                                    key={link.id}
                                    href={link.href}
                                    className={`relative px-3.5 py-2 rounded-full transition-colors duration-200 ${
                                        isActive
                                            ? "text-ink dark:text-white"
                                            : "text-ink-secondary dark:text-[#9CAEA4] hover:text-ink dark:hover:text-white"
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="navbar-active-pill"
                                            transition={{ type: "spring", stiffness: 380, damping: 34 }}
                                            className="absolute inset-0 rounded-full bg-surface-soft dark:bg-white/[0.08] -z-10"
                                        />
                                    )}
                                    {link.label}
                                </a>
                            );
                        })}
                    </nav>

                    <div className="hidden lg:flex items-center gap-2.5 shrink-0">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label="Toggle color theme"
                            className="w-9 h-9 rounded-full flex items-center justify-center text-ink-secondary dark:text-[#9CAEA4] hover:bg-surface-soft dark:hover:bg-white/[0.08] hover:text-ink dark:hover:text-white transition-all duration-200 cursor-pointer"
                        >
                            <span className="hidden dark:inline"><SunIcon /></span>
                            <span className="dark:hidden"><MoonIcon /></span>
                        </button>

                        <a
                            href="#contact"
                            className="px-3.5 py-2 rounded-full text-[13.5px] font-semibold text-ink-secondary dark:text-[#C4D0C9] hover:text-forest dark:hover:text-white transition-colors"
                        >
                            Partner With Us
                        </a>

                        <a
                            href="#app-preview"
                            className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13.5px] font-semibold bg-forest hover:bg-forest-deep dark:bg-brand dark:hover:bg-brand-dark text-white shadow-subtle hover:shadow-card transition-all duration-250 hover:-translate-y-[1px]"
                        >
                            Get Early Access
                            <svg
                                className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                strokeWidth={2.2}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                        </a>
                    </div>

                    <div className="flex items-center gap-1 lg:hidden">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label="Toggle color theme"
                            className="w-10 h-10 rounded-full flex items-center justify-center text-ink-secondary dark:text-[#9CAEA4] hover:bg-surface-soft dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
                        >
                            <span className="hidden dark:inline"><SunIcon /></span>
                            <span className="dark:hidden"><MoonIcon /></span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle navigation menu"
                            aria-expanded={isOpen}
                            className="w-10 h-10 rounded-full flex items-center justify-center text-ink dark:text-white hover:bg-surface-soft dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: "auto" }}
                        exit={{ opacity: 0, y: -8, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE_ENTER }}
                        className="lg:hidden glass-nav overflow-hidden mt-2 mx-4 rounded-3xl"
                    >
                        <div className="p-4 flex flex-col gap-1">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.id}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.035, ease: EASE_ENTER }}
                                    className="text-[15px] font-medium text-ink dark:text-[#F4F6F3] py-3 px-4 rounded-2xl hover:bg-surface-soft dark:hover:bg-white/[0.06] transition-colors"
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                            <a
                                href="#app-preview"
                                onClick={() => setIsOpen(false)}
                                className="w-full text-center mt-2 py-3.5 rounded-full text-sm font-semibold bg-forest dark:bg-brand text-white"
                            >
                                Get Early Access
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};
