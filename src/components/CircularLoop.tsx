"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { EASE_ENTER } from "./MotionPrimitives";

const loopStages = [
    {
        num: "01",
        title: "List Your Recyclables",
        subtitle: "Sellers & Businesses",
        desc: "Post plastic bottles, cans, paper, or glass from your home, bar, restaurant, or hotel. Add photos, approximate weight or unit count, and your pickup address.",
        statusLabel: "New Listing Published",
        statusValue: "250 units · Glass Bottle",
        statusMeta: "Visible to verified buyers in Uyo",
        metrics: [
            { k: "Listing fee", v: "₦0" },
            { k: "Time to post", v: "< 60 sec" },
        ],
    },
    {
        num: "02",
        title: "Vendors Contact & Buy",
        subtitle: "Verified Buyers · Escrow",
        desc: "Nearby vendors who reuse packaging or supply recycling plants review your listing, confirm price directly in chat, and lock funds securely inside NsanaPay escrow.",
        statusLabel: "Escrow Vault Locked",
        statusValue: "Payment secured on deal",
        statusMeta: "Protected prior to rider assignment",
        metrics: [
            { k: "Protection", v: "100% Escrow" },
            { k: "Negotiation", v: "In-app chat" },
        ],
    },
    {
        num: "03",
        title: "Haulage Picks Up & Delivers",
        subtitle: "Integrated Logistics",
        desc: "No carrying bulky bags across town. An assigned courier, tricycle, or truck picks up from your gate and delivers straight to the buyer with live GPS tracking.",
        statusLabel: "Live Dispatch · Active",
        statusValue: "Rider on the way to pickup",
        statusMeta: "Route & order chat shared with both parties",
        metrics: [
            { k: "Tracking", v: "Live map" },
            { k: "Handoff", v: "Verified code" },
        ],
    },
    {
        num: "04",
        title: "Instant Naira Settlement",
        subtitle: "Wallet Payout & Impact",
        desc: "Once delivery and batch quantity are confirmed at handoff, escrow releases straight into your Naira wallet for direct bank withdrawal — logging kg recycled and CO₂ saved.",
        statusLabel: "Settlement Complete",
        statusValue: "Credited to Naira Wallet",
        statusMeta: "Withdraw anytime to any Nigerian bank",
        metrics: [
            { k: "Payout rail", v: "NUBAN bank" },
            { k: "Impact log", v: "kg & CO₂" },
        ],
    },
];

const AUTO_INTERVAL_MS = 5800;
const RADIUS = 82;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SEGMENT = CIRCUMFERENCE / loopStages.length;

export const CircularLoop = () => {
    const [activeStep, setActiveStep] = useState<number>(0);
    const [paused, setPaused] = useState<boolean>(false);

    useEffect(() => {
        if (paused) return;
        const timer = window.setInterval(() => {
            setActiveStep((prev) => (prev + 1) % loopStages.length);
        }, AUTO_INTERVAL_MS);
        return () => window.clearInterval(timer);
    }, [paused]);

    const current = loopStages[activeStep];

    return (
        <section id="solution" className="py-24 sm:py-32 bg-surface-soft dark:bg-surface-dark-soft">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <SectionHeading
                    eyebrow="How the Loop Works"
                    title="One seamless flow from bin to verified vendor gate."
                    description="Listing, buyer discovery, escrow protection, and pickup haulage run inside a single mobile system — keeping both sides protected from start to settlement."
                />

                <div
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                    {/* Left borderless deep-forest live stage card */}
                    <div className="lg:col-span-5">
                        <div
                            className="rounded-[32px] bg-forest-deep dark:bg-[#092317] text-white p-8 sm:p-10 shadow-monolith flex flex-col items-center"
                            style={{
                                backgroundImage:
                                    "radial-gradient(ellipse 90% 65% at 50% 15%, rgb(13 105 62 / 0.55), transparent 72%)",
                            }}
                        >
                            {/* Circular step progress ring */}
                            <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
                                <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200" aria-hidden>
                                    <circle
                                        cx="100"
                                        cy="100"
                                        r={RADIUS}
                                        fill="none"
                                        stroke="rgba(255,255,255,0.1)"
                                        strokeWidth="6"
                                    />
                                    <motion.circle
                                        cx="100"
                                        cy="100"
                                        r={RADIUS}
                                        fill="none"
                                        stroke="#00D484"
                                        strokeWidth="6"
                                        strokeLinecap="round"
                                        strokeDasharray={CIRCUMFERENCE}
                                        animate={{ strokeDashoffset: CIRCUMFERENCE - SEGMENT * (activeStep + 1) }}
                                        transition={{ duration: 0.7, ease: EASE_ENTER }}
                                    />
                                </svg>

                                <div className="absolute inset-0 m-auto w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-white/[0.06] backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={current.num}
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -6 }}
                                            transition={{ duration: 0.26, ease: EASE_ENTER }}
                                            className="flex flex-col items-center"
                                        >
                                            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-bright tabular-nums">
                                                Step {current.num} / 04
                                            </span>
                                            <p className="mt-2 font-display text-[15px] sm:text-base font-bold text-white leading-snug">
                                                {current.title}
                                            </p>
                                            <span className="mt-1 text-[11px] text-white/60">
                                                {current.subtitle}
                                            </span>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </div>

                            {/* Crossfading in-app ledger snapshot */}
                            <div className="mt-8 w-full rounded-2xl bg-white/[0.07] p-5 min-h-[146px]">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={current.num}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        transition={{ duration: 0.28, ease: EASE_ENTER }}
                                    >
                                        <div className="flex items-center justify-between gap-2 text-[11px]">
                                            <span className="uppercase tracking-[0.14em] font-semibold text-accent-amber-bright">
                                                {current.statusLabel}
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-white/65">
                                                <span className="w-1.5 h-1.5 rounded-full bg-brand-bright" aria-hidden />
                                                Live State
                                            </span>
                                        </div>
                                        <p className="mt-2 font-display text-lg font-semibold text-white">
                                            {current.statusValue}
                                        </p>
                                        <p className="mt-0.5 text-xs text-white/65">{current.statusMeta}</p>

                                        <div className="mt-4 pt-3.5 grid grid-cols-2 gap-3 bg-white/[0.04] -mx-2 px-3 py-2.5 rounded-xl">
                                            {current.metrics.map((m) => (
                                                <div key={m.k}>
                                                    <p className="text-[10.5px] uppercase tracking-wider text-white/50">
                                                        {m.k}
                                                    </p>
                                                    <p className="text-xs font-semibold text-white mt-0.5 tabular-nums">
                                                        {m.v}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    {/* Right borderless stage selector with sliding layoutId elevation */}
                    <div className="lg:col-span-7 flex flex-col gap-2">
                        {loopStages.map((stage, idx) => {
                            const isActive = activeStep === idx;
                            return (
                                <button
                                    key={stage.title}
                                    type="button"
                                    onClick={() => {
                                        setActiveStep(idx);
                                        setPaused(true);
                                    }}
                                    onFocus={() => {
                                        setActiveStep(idx);
                                        setPaused(true);
                                    }}
                                    aria-pressed={isActive}
                                    className="relative w-full text-left p-6 sm:p-7 rounded-[24px] transition-colors duration-200 cursor-pointer group"
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="loop-active-card"
                                            transition={{ type: "spring", stiffness: 360, damping: 32 }}
                                            className="absolute inset-0 rounded-[24px] bg-white dark:bg-surface-dark-card dark-surface-sheen"
                                        />
                                    )}

                                    <div className="relative z-10 flex items-start gap-5">
                                        <span
                                            className={`shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center font-display text-sm font-bold tabular-nums transition-all duration-300 ${
                                                isActive
                                                    ? "bg-forest dark:bg-brand text-white"
                                                    : "bg-white/75 dark:bg-surface-dark-card/60 text-ink-muted dark:text-[#7E9186] group-hover:text-ink dark:group-hover:text-white"
                                            }`}
                                        >
                                            {stage.num}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <h3
                                                    className={`font-display text-lg font-bold tracking-[-0.015em] transition-colors ${
                                                        isActive
                                                            ? "text-ink dark:text-white"
                                                            : "text-ink-secondary dark:text-[#9CAEA4] group-hover:text-ink dark:group-hover:text-white"
                                                    }`}
                                                >
                                                    {stage.title}
                                                </h3>
                                                <span
                                                    className={`text-[11px] font-semibold px-3 py-1 rounded-full whitespace-nowrap transition-colors ${
                                                        isActive
                                                            ? "bg-brand-light dark:bg-brand/15 text-forest dark:text-brand-bright"
                                                            : "text-ink-muted dark:text-[#73857B]"
                                                    }`}
                                                >
                                                    {stage.subtitle}
                                                </span>
                                            </div>
                                            <p
                                                className={`text-[14.5px] mt-2 leading-[1.68] prose-justify transition-colors ${
                                                    isActive
                                                        ? "text-ink-secondary dark:text-[#A5B6AC]"
                                                        : "text-ink-muted dark:text-[#75877D]"
                                                }`}
                                            >
                                                {stage.desc}
                                            </p>

                                            {/* Clean animated progress line on active stage */}
                                            {isActive && (
                                                <div className="mt-4 h-[2px] w-full rounded-full bg-surface-soft dark:bg-white/[0.08] overflow-hidden">
                                                    <motion.div
                                                        key={`${idx}-${paused ? "paused" : "auto"}`}
                                                        initial={{ scaleX: paused ? 1 : 0 }}
                                                        animate={{ scaleX: 1 }}
                                                        transition={{
                                                            duration: paused ? 0.35 : AUTO_INTERVAL_MS / 1000,
                                                            ease: "linear",
                                                        }}
                                                        className="h-full w-full origin-left bg-brand rounded-full"
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </button>
                            );
                        })}

                        <div className="flex items-center justify-end px-4 pt-1">
                            <button
                                type="button"
                                onClick={() => setPaused((p) => !p)}
                                className="text-[11.5px] font-medium text-ink-muted dark:text-[#7E9186] hover:text-forest dark:hover:text-brand-bright transition-colors cursor-pointer"
                            >
                                {paused ? "Resume auto-play" : "Auto-advancing · Pause"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
