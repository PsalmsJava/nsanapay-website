"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { EASE_ENTER } from "./MotionPrimitives";
import { StoreBadges } from "./StoreBadges";

const liveTicker = [
    { badge: "Settled", item: "500 kg · Plastic Bottle", sub: "Escrow released · Logistics" },
    { badge: "In Transit", item: "180 kg · Aluminum Can", sub: "Escrow Held · Uyo route" },
    { badge: "Agreed", item: "250 units · Glass Bottle", sub: "Escrow Held · Ready for pickup" },
];

const metrics = [
    { value: "₦0", label: "Listing fee", sub: "Free for homes & businesses" },
    { value: "100%", label: "Escrow-backed", sub: "Funds locked before dispatch" },
    { value: "5 Streams", label: "Recyclables accepted", sub: "PET, cans, paper, glass & kegs" },
    { value: "Akwa Ibom", label: "Pilot rollout", sub: "Launching in Uyo · Open to partners" },
];

export const Hero = () => {
    const [tickerIdx, setTickerIdx] = useState<number>(0);
    const stageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const id = window.setInterval(() => {
            setTickerIdx((prev) => (prev + 1) % liveTicker.length);
        }, 4200);
        return () => window.clearInterval(id);
    }, []);

    const { scrollYProgress } = useScroll({
        target: stageRef,
        offset: ["start start", "end start"],
    });
    const phoneY = useTransform(scrollYProgress, [0, 1], [0, -20]);

    return (
        <section className="relative pt-32 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 bg-canvas dark:bg-surface-dark overflow-x-clip">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
                    {/* Left Cleva/Grey editorial column */}
                    <div className="lg:col-span-6">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: EASE_ENTER }}
                            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-brand-light dark:bg-brand/15 text-forest dark:text-brand-bright text-xs font-semibold tracking-wide"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-brand dark:bg-brand-bright" aria-hidden />
                            Recyclables marketplace + pickup haulage
                        </motion.div>

                        <h1 className="mt-6 font-display text-[2.65rem] sm:text-[3.45rem] lg:text-[4rem] xl:text-[4.35rem] font-bold tracking-[-0.036em] leading-[1.04] text-ink dark:text-[#F4F6F3] text-balance">
                            <span className="block overflow-hidden pb-1">
                                <motion.span
                                    initial={{ y: "100%", opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.68, delay: 0.05, ease: EASE_ENTER }}
                                    className="block"
                                >
                                    List recyclables.
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden pb-1">
                                <motion.span
                                    initial={{ y: "100%", opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.68, delay: 0.13, ease: EASE_ENTER }}
                                    className="block text-forest dark:text-brand-bright"
                                >
                                    Get paid safely.
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden pb-1">
                                <motion.span
                                    initial={{ y: "100%", opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.68, delay: 0.21, ease: EASE_ENTER }}
                                    className="block"
                                >
                                    We handle pickup.
                                </motion.span>
                            </span>
                        </h1>

                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65, delay: 0.28, ease: EASE_ENTER }}
                            className="mt-6 text-base sm:text-[1.12rem] text-ink-secondary dark:text-[#A0B1A7] leading-[1.72] max-w-[50ch] prose-justify"
                        >
                            Built for everyone — from households clearing empty bottles and cans to businesses of
                            all sizes turning daily packaging waste into steady income instead of filling canals.
                            Verified buyers lock payment in escrow while integrated haulage delivers.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65, delay: 0.36, ease: EASE_ENTER }}
                            className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5"
                        >
                            <a
                                href="#app-preview"
                                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-[15px] font-semibold bg-forest hover:bg-forest-deep dark:bg-brand dark:hover:bg-brand-dark text-white shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5"
                            >
                                Get Early Access
                                <svg
                                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2.2}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </a>

                            <a
                                href="#partner"
                                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-[15px] font-semibold bg-surface-soft hover:bg-surface-warm dark:bg-surface-dark-card dark:hover:bg-surface-dark-elevated text-ink dark:text-[#F4F6F3] transition-all duration-300"
                            >
                                Partner With Us
                            </a>
                        </motion.div>

                        {/* Official-style Coming Soon Store Badges */}
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65, delay: 0.44, ease: EASE_ENTER }}
                            className="mt-7"
                        >
                            <StoreBadges tone="dark" compact href="#app-preview" />
                        </motion.div>

                        {/* Cleva-style Credibility Strip right below CTAs */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.7, delay: 0.52 }}
                            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-ink-muted dark:text-[#84968C]"
                        >
                            {[
                                "Escrow before pickup",
                                "Direct NUBAN bank payouts",
                                "Door-to-buyer haulage",
                            ].map((item) => (
                                <span key={item} className="inline-flex items-center gap-2">
                                    <span className="w-4 h-4 rounded-full bg-brand-light dark:bg-brand/20 text-forest dark:text-brand-bright flex items-center justify-center">
                                        <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </span>
                                    {item}
                                </span>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right Grey/Myaza Soft Mint Product Showcase housing real dual-phone mockup */}
                    <motion.div
                        ref={stageRef}
                        initial={{ opacity: 0, y: 24, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.85, delay: 0.14, ease: EASE_ENTER }}
                        className="lg:col-span-6"
                    >
                        <div className="relative rounded-[36px] bg-[#EAF5EE] dark:bg-[#0D2017] dark-surface-sheen pt-8 px-5 sm:pt-10 sm:px-8 pb-6 overflow-hidden">
                            {/* Floating top-right status chip (Myaza-style) */}
                            <div className="flex items-center justify-between gap-2 px-1 mb-2">
                                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-surface-dark-card/90 text-[11px] font-semibold text-forest dark:text-brand-bright shadow-subtle">
                                    <span className="relative flex w-2 h-2">
                                        <span className="absolute inline-flex w-full h-full rounded-full bg-brand opacity-55 animate-ping" />
                                        <span className="relative inline-flex w-2 h-2 rounded-full bg-brand" />
                                    </span>
                                    NsanaPay Mobile
                                </span>
                                <span className="px-3 py-1 rounded-full bg-accent-amber-soft dark:bg-accent-amber/20 text-[11px] font-semibold text-accent-amber dark:text-accent-amber-bright">
                                    Coming Soon · Android &amp; iOS
                                </span>
                            </div>

                            <motion.div
                                style={{ y: phoneY }}
                                className="relative mx-auto max-w-[540px] flex items-center justify-center py-2 will-change-transform"
                            >
                                <Image
                                    src="/images/app-mockup.png"
                                    alt="NsanaPay mobile app showing Naira wallet, escrow balance, active glass bottle deal, and live pickup tracking map in Uyo, Akwa Ibom"
                                    width={575}
                                    height={584}
                                    priority
                                    sizes="(max-width: 1024px) 92vw, 540px"
                                    className="w-full h-auto max-h-[430px] sm:max-h-[470px] object-contain drop-shadow-[0_26px_42px_rgba(7,40,22,0.22)]"
                                />
                            </motion.div>

                            {/* Myaza-style live settlement & tracking ticker */}
                            <div className="mt-2 rounded-2xl bg-white/92 dark:bg-surface-dark-card/95 backdrop-blur-md px-4 py-3.5 shadow-card">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={liveTicker[tickerIdx].item}
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -5 }}
                                        transition={{ duration: 0.25, ease: EASE_ENTER }}
                                        className="flex items-center justify-between gap-3"
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <span className="px-2.5 py-0.5 rounded-full bg-brand-light dark:bg-brand/20 text-forest dark:text-brand-bright text-[11px] font-semibold shrink-0">
                                                {liveTicker[tickerIdx].badge}
                                            </span>
                                            <span className="text-xs sm:text-[13px] font-bold text-ink dark:text-white truncate">
                                                {liveTicker[tickerIdx].item}
                                            </span>
                                        </div>
                                        <span className="hidden sm:inline text-[11.5px] text-ink-muted dark:text-[#8E9F95] shrink-0">
                                            {liveTicker[tickerIdx].sub}
                                        </span>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Myaza / Grey horizontal proof strip */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.45, ease: EASE_ENTER }}
                    className="mt-14 sm:mt-16 rounded-[28px] bg-surface-soft dark:bg-surface-dark-soft px-6 sm:px-10 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {metrics.map((m) => (
                        <div key={m.label}>
                            <p className="font-display text-2xl sm:text-[1.85rem] font-bold tracking-[-0.03em] text-ink dark:text-white tabular-nums">
                                {m.value}
                            </p>
                            <p className="mt-1 text-sm font-semibold text-ink dark:text-[#DDE5E0]">
                                {m.label}
                            </p>
                            <p className="mt-0.5 text-xs text-ink-muted dark:text-[#7E9186]">
                                {m.sub}
                            </p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
