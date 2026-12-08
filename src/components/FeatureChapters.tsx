"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { SamsungGalaxyFrame } from "./SamsungGalaxyFrame";
import { EASE_ENTER, Parallax, VIEWPORT_CONFIG } from "./MotionPrimitives";
import { navigateToContactWithIntent } from "@/lib/contactIntent";

export const FeatureChapters = () => {
    return (
        <section id="solution" className="py-24 sm:py-32 bg-canvas dark:bg-surface-dark">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <SectionHeading
                    eyebrow="How NsanaPay Works"
                    title="Built like modern fintech. Engineered for Nigerian streets."
                    description="Three connected layers — escrow-backed deals, verified buyers, and live pickup haulage — working quietly together in one mobile app."
                />

                <div className="mt-16 space-y-10 sm:space-y-12">
                    {/* Chapter 01 — Deep Forest Panel with bottom-left anchored real hand-held dashboard */}
                    <motion.article
                        initial={{ opacity: 0, y: 26 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.7, ease: EASE_ENTER }}
                        className="relative rounded-[36px] bg-forest text-white overflow-hidden shadow-monolith"
                        style={{
                            backgroundImage:
                                "radial-gradient(ellipse 75% 75% at 22% 55%, rgb(22 112 67 / 0.55), transparent 70%)",
                        }}
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 items-end">
                            {/* Left: Real two-hand dashboard photo anchored flush to left & bottom edges */}
                            <div className="lg:col-span-6 order-2 lg:order-1 relative flex items-end justify-start pt-4 lg:pt-10">
                                <div className="relative w-full max-w-[440px] lg:max-w-[490px]">
                                    <Image
                                        src="/images/hand-dashboard.png"
                                        alt="Hands interacting with the NsanaPay mobile dashboard showing Naira Wallet ₦86,259.60 and In Escrow ₦217,045"
                                        width={576}
                                        height={770}
                                        sizes="(max-width: 1024px) 92vw, 490px"
                                        className="w-full h-auto object-contain object-bottom block"
                                    />
                                </div>

                                {/* Floating Myaza-style Escrow status chip with gentle breath */}
                                <motion.div
                                    animate={{ y: [0, -5, 0] }}
                                    transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                                    className="hidden sm:block absolute top-10 right-6 lg:right-8 z-20 rounded-2xl bg-white/95 text-ink px-5 py-4 shadow-card max-w-[230px]"
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-brand shrink-0" aria-hidden />
                                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-forest">
                                            Escrow Protected
                                        </span>
                                    </div>
                                    <p className="mt-1.5 font-display text-sm font-bold text-ink">
                                        250 units · Glass Bottle
                                    </p>
                                    <p className="mt-0.5 text-[11.5px] text-ink-muted">
                                        Funds locked before pickup
                                    </p>
                                </motion.div>
                            </div>

                            {/* Right: Copy */}
                            <div className="lg:col-span-6 order-1 lg:order-2 p-8 sm:p-11 lg:p-14 lg:pl-6 self-center">
                                <span className="inline-block px-3.5 py-1 rounded-full bg-white/12 text-brand-bright text-[11px] font-semibold uppercase tracking-[0.14em]">
                                    01 · List &amp; Escrow Protection
                                </span>

                                <h3 className="mt-5 font-display text-2xl sm:text-3xl lg:text-[2.3rem] font-bold tracking-[-0.028em] leading-[1.12] text-white text-balance">
                                    Lock your payout before anything leaves your gate.
                                </h3>

                                <p className="mt-4 text-base text-white/80 leading-[1.72] prose-justify">
                                    Post sorted plastic bottles, drink cans, cartons, or glass straight from your
                                    phone in under a minute. When a verified buyer accepts your batch, NsanaPay
                                    holds the payment safely in escrow before pickup begins — so nobody is ever
                                    shortchanged.
                                </p>

                                <ul className="mt-7 space-y-3 text-[15px] text-white/92">
                                    {[
                                        "Zero listing fees for households & commercial businesses",
                                        "Separate Naira Wallet & In-Escrow balances at a glance",
                                        "Instant release into your Nigerian bank account (NUBAN)",
                                    ].map((b) => (
                                        <li key={b} className="flex items-start gap-3">
                                            <span className="mt-1 w-5 h-5 rounded-full bg-white/15 text-brand-bright flex items-center justify-center shrink-0">
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </span>
                                            <span>{b}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-8">
                                    <a
                                        href="#app-preview"
                                        className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-white text-forest-deep hover:bg-brand-light transition-all duration-250 hover:-translate-y-0.5"
                                    >
                                        Preview wallet &amp; escrow
                                        <svg
                                            className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            strokeWidth={2.2}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.article>

                    {/* Chapter 02 — Warm Cream Panel with clean Samsung Galaxy S20 Market Orders */}
                    <motion.article
                        initial={{ opacity: 0, y: 26 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.7, ease: EASE_ENTER }}
                        className="rounded-[36px] bg-[#FAF2E4] dark:bg-[#1A1610] dark-surface-sheen p-8 sm:p-11 lg:p-14 overflow-hidden"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                            <div className="lg:col-span-6">
                                <span className="inline-block px-3.5 py-1 rounded-full bg-white dark:bg-[#2A2318] text-accent-amber dark:text-accent-amber-bright text-[11px] font-semibold uppercase tracking-[0.14em] shadow-subtle">
                                    02 · Real Buyers · Real Deals
                                </span>

                                <h3 className="mt-5 font-display text-2xl sm:text-3xl lg:text-[2.3rem] font-bold tracking-[-0.028em] leading-[1.12] text-ink dark:text-white text-balance">
                                    Empty bottles, cans &amp; cartons from businesses and homes — sold cleanly.
                                </h3>

                                <p className="mt-4 text-base text-ink-secondary dark:text-[#A0B1A7] leading-[1.72] prose-justify">
                                    Nigeria generates over 2.5 million tonnes of plastic waste yearly, yet less
                                    than 12% is recovered. Instead of watching cans, PET bottles, and packaging fill
                                    canals or overflowing back-of-house bins, list them once and connect directly
                                    with reuse vendors and recyclers.
                                </p>

                                <ul className="mt-7 space-y-3 text-[15px] text-ink dark:text-[#E1E8E4]">
                                    {[
                                        "Built for everyday homes and businesses (offices, shops, hospitality & venues)",
                                        "Clear per-kg and per-crate rates agreed before handoff",
                                        "Track every active, in-transit, and settled market order",
                                    ].map((b) => (
                                        <li key={b} className="flex items-start gap-3">
                                            <span className="mt-1 w-5 h-5 rounded-full bg-white dark:bg-white/10 text-forest dark:text-brand-bright flex items-center justify-center shrink-0 shadow-subtle">
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </span>
                                            <span>{b}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-8">
                                    <button
                                        type="button"
                                        onClick={() => navigateToContactWithIntent("Businesses & Venues")}
                                        className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-forest hover:bg-forest-deep dark:bg-brand dark:hover:bg-brand-dark text-white shadow-subtle hover:shadow-card transition-all duration-250 hover:-translate-y-0.5 cursor-pointer"
                                    >
                                        Onboard your business
                                        <svg
                                            className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            strokeWidth={2.2}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <div className="lg:col-span-6">
                                <div className="relative flex items-center justify-center py-2">
                                    <Parallax offset={14} className="relative z-10 w-[230px] sm:w-[258px]">
                                        <SamsungGalaxyFrame
                                            src="/images/screen-orders.jpg"
                                            alt="NsanaPay Market orders screen on Samsung Galaxy S20 showing 180 kg Aluminum Can, 50 kg Paper, and 500 kg Plastic Bottle transactions"
                                        />
                                    </Parallax>

                                    <motion.div
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ duration: 6, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
                                        className="hidden sm:block absolute bottom-8 left-2 lg:left-0 z-20 rounded-2xl bg-white/95 dark:bg-surface-dark-card/95 backdrop-blur-md px-5 py-4 shadow-card max-w-[235px]"
                                    >
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-brand shrink-0" aria-hidden />
                                            <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-forest dark:text-brand-bright">
                                                Settled Deal
                                            </span>
                                        </div>
                                        <p className="mt-1.5 font-display text-sm font-bold text-ink dark:text-white">
                                            500 kg · Plastic Bottle
                                        </p>
                                        <p className="mt-0.5 text-[11.5px] text-ink-muted dark:text-[#8E9F95]">
                                            Direct to verified buyer · Logistics
                                        </p>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </motion.article>

                    {/* Chapter 03 — Soft Sage Panel with right-edge anchored hand holding Live Delivery Map */}
                    <motion.article
                        initial={{ opacity: 0, y: 26 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.7, ease: EASE_ENTER }}
                        className="relative rounded-[36px] bg-[#ECF2EE] dark:bg-[#101E17] dark-surface-sheen overflow-hidden"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                            <div className="lg:col-span-6 p-8 sm:p-11 lg:p-14">
                                <span className="inline-block px-3.5 py-1 rounded-full bg-white dark:bg-[#192F23] text-forest dark:text-brand-bright text-[11px] font-semibold uppercase tracking-[0.14em] shadow-subtle">
                                    03 · Integrated Haulage
                                </span>

                                <h3 className="mt-5 font-display text-2xl sm:text-3xl lg:text-[2.3rem] font-bold tracking-[-0.028em] leading-[1.12] text-ink dark:text-white text-balance">
                                    Doorstep pickup and live GPS delivery to the buyer.
                                </h3>

                                <p className="mt-4 text-base text-ink-secondary dark:text-[#A0B1A7] leading-[1.72] prose-justify">
                                    You shouldn&apos;t have to haul bulky sacks across town to earn from
                                    recycling. Once an order is locked, NsanaPay dispatches a verified bike, keke
                                    tricycle, van, or truck right to your address and tracks the trip live all
                                    the way to the vendor hub.
                                </p>

                                <ul className="mt-7 space-y-3 text-[15px] text-ink dark:text-[#E1E8E4]">
                                    {[
                                        "Real-time route map from your street straight to the buyer",
                                        "Built-in Order Chat linking seller, rider, and vendor",
                                        "Digital handoff confirmation removes weight disputes",
                                    ].map((b) => (
                                        <li key={b} className="flex items-start gap-3">
                                            <span className="mt-1 w-5 h-5 rounded-full bg-white dark:bg-white/10 text-forest dark:text-brand-bright flex items-center justify-center shrink-0 shadow-subtle">
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </span>
                                            <span>{b}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-8">
                                    <button
                                        type="button"
                                        onClick={() => navigateToContactWithIntent("Logistics / Haulage")}
                                        className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-forest hover:bg-forest-deep dark:bg-brand dark:hover:bg-brand-dark text-white shadow-subtle hover:shadow-card transition-all duration-250 hover:-translate-y-0.5 cursor-pointer"
                                    >
                                        Partner with a vehicle or fleet
                                        <svg
                                            className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            strokeWidth={2.2}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Right: Hand holding phone anchored flush to right edge */}
                            <div className="lg:col-span-6 relative flex items-center justify-end pt-2 pb-6 lg:py-8">
                                <div className="relative w-full max-w-[440px] lg:max-w-[500px] ml-auto">
                                    <Image
                                        src="/images/hand-tracking.png"
                                        alt="Hand holding smartphone showing live NsanaPay delivery tracking map across Uyo, Akwa Ibom"
                                        width={482}
                                        height={588}
                                        sizes="(max-width: 1024px) 92vw, 500px"
                                        className="w-full h-auto object-contain object-right block drop-shadow-[0_22px_36px_rgba(7,32,19,0.18)]"
                                    />
                                </div>

                                <motion.div
                                    animate={{ y: [0, -5, 0] }}
                                    transition={{ duration: 6.5, delay: 1.1, repeat: Infinity, ease: "easeInOut" }}
                                    className="hidden sm:block absolute bottom-10 left-6 lg:left-4 z-20 rounded-2xl bg-white/95 dark:bg-surface-dark-card/95 backdrop-blur-md px-5 py-4 shadow-card max-w-[235px]"
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-brand shrink-0" aria-hidden />
                                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-forest dark:text-brand-bright">
                                            Live Dispatch · Uyo
                                        </span>
                                    </div>
                                    <p className="mt-1.5 font-display text-sm font-bold text-ink dark:text-white">
                                        Material picked up
                                    </p>
                                    <p className="mt-0.5 text-[11.5px] text-ink-muted dark:text-[#8E9F95]">
                                        Order chat active with courier
                                    </p>
                                </motion.div>
                            </div>
                        </div>
                    </motion.article>
                </div>
            </div>
        </section>
    );
};
