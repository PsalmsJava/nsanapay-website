"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { EASE_ENTER } from "./MotionPrimitives";
import { type ContactIntent, navigateToContactWithIntent } from "@/lib/contactIntent";

interface AudienceProfile {
    id: string;
    shortLabel: string;
    tag: string;
    badge: string;
    title: string;
    desc: string;
    features: string[];
    ctaLabel: string;
    intent: ContactIntent;
    workflow: {
        label: string;
        value: string;
    }[];
    summaryNote: string;
}

const audiences: AudienceProfile[] = [
    {
        id: "households",
        shortLabel: "Everyone & Homes",
        tag: "Individuals & Households",
        badge: "Open to Everyone",
        title: "Keep your home clean and earn from everyday bottles and cans.",
        desc: "Anyone with a smartphone can use NsanaPay. Set aside clean water bottles, beverage cans, delivery cartons, and newspapers at home or in your compound. Once a bag fills up, publish your listing in under a minute and let verified buyers and couriers handle pickup.",
        features: [
            "Zero listing fees — post directly from your phone anytime",
            "Review clear buyer offers before handing anything over",
            "Withdraw earnings straight to any Nigerian bank account",
        ],
        ctaLabel: "Join early access as a seller",
        intent: "App Launch Waitlist",
        workflow: [
            { label: "Typical streams", value: "Water bottles, cans, paper & kegs" },
            { label: "Listing cadence", value: "Whenever your bag or sack is full" },
            { label: "Pickup vehicle", value: "Dispatch bike or local tricycle" },
            { label: "Settlement", value: "Direct Naira wallet cashout" },
        ],
        summaryNote: "Built for individuals, students, families, estates, and neighborhood compounds.",
    },
    {
        id: "businesses",
        shortLabel: "Businesses & Venues",
        tag: "Commercial Generators",
        badge: "Recurring Business Income",
        title: "Turn routine business packaging and empty containers into steady revenue.",
        desc: "Offices, retail shops, supermarkets, schools, factories, and hospitality venues (restaurants, bars, hotels, and event centers) generate clean cartons, bottles, cans, and crates every single week. Instead of paying disposal fees or watching waste fill canals, list sorted batches and let buyers pick them up.",
        features: [
            "Sell PET bottles, cans, dry cartons, HDPE kegs & intact glass crates",
            "Book routine weekly schedules or on-demand bulk collections",
            "Exportable digital payout records for staff & accounting clarity",
        ],
        ctaLabel: "Onboard your business",
        intent: "Businesses & Venues",
        workflow: [
            { label: "Typical streams", value: "Cartons, PET, Cans, Glass Crates" },
            { label: "Listing cadence", value: "Daily or scheduled weekly" },
            { label: "Pickup vehicle", value: "Tricycle cargo, van, or truck" },
            { label: "Settlement", value: "Escrow → business bank wallet" },
        ],
        summaryNote: "Ideal for shops, offices, supermarkets, campuses, event centers, restaurants, and hotels.",
    },
    {
        id: "vendors",
        shortLabel: "Vendors & Recyclers",
        tag: "Verified Material Buyers",
        badge: "Pre-Sorted Supply",
        title: "Source consistent, clean recyclables straight from generators.",
        desc: "Whether you buy reusable bottles and kegs for redistribution or aggregate bulk feedstock for recycling plants, stop relying solely on unpredictable roadside scouting. Browse live local listings, contact sellers directly, and unlock cleaner loads protected by escrow.",
        features: [
            "Direct access to high-volume businesses & everyday sellers",
            "Chat with sellers, verify quantity & agree pricing transparently",
            "Funds remain safe in escrow until delivery is confirmed",
        ],
        ctaLabel: "Register as a verified buyer",
        intent: "Vendor / Off-taker",
        workflow: [
            { label: "Supply access", value: "Sorted by type, weight & units" },
            { label: "Purchasing", value: "Direct listing offers & repeat deals" },
            { label: "Delivery", value: "Integrated door-to-hub haulage" },
            { label: "Protection", value: "Escrow released on handoff check" },
        ],
        summaryNote: "Built for reuse merchants, scrap aggregators, processors, and industrial off-takers.",
    },
    {
        id: "logistics",
        shortLabel: "Haulage & Logistics",
        tag: "Pickup & Delivery Partners",
        badge: "Guaranteed Trip Pay",
        title: "Move confirmed green cargo with live routing and prompt pay.",
        desc: "Tricycle, van, dispatch bike, and truck owners connect directly to paid marketplace orders — picking up from sellers' locations and delivering straight to the vendor who made the purchase.",
        features: [
            "Turn idle hours and return trips into scheduled cargo jobs",
            "Turn-by-turn map pickup routes & live order chat built in",
            "Guaranteed prompt payout upon verified drop-off handoff",
        ],
        ctaLabel: "Join as a haulage partner",
        intent: "Logistics / Haulage",
        workflow: [
            { label: "Fleet classes", value: "Bike, Keke, Van, Pickup, Truck" },
            { label: "Job dispatch", value: "Matched to paid escrow orders" },
            { label: "Coordination", value: "Live GPS + seller/buyer chat" },
            { label: "Settlement", value: "Released on delivery confirmation" },
        ],
        summaryNote: "Open to independent operators and established courier fleets across Akwa Ibom.",
    },
];

export const AudiencePillars = () => {
    const [activeIdx, setActiveIdx] = useState<number>(0);
    const active = audiences[activeIdx];

    return (
        <section id="ecosystem" className="py-24 sm:py-32 bg-canvas dark:bg-surface-dark">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <SectionHeading
                    align="left"
                    eyebrow="Who Can Use It"
                    title="Built for everyone — households, businesses, buyers & riders."
                    description="Everyone plays a practical role in the loop. Pick a role below to see how NsanaPay fits naturally into your day-to-day operations."
                />

                {/* Smooth borderless sliding tab bar */}
                <div className="mt-12 overflow-x-auto no-scrollbar pb-1">
                    <div
                        className="inline-flex items-center gap-1 p-1.5 rounded-full bg-surface-soft dark:bg-surface-dark-soft min-w-max"
                        role="tablist"
                        aria-label="Audience roles"
                    >
                        {audiences.map((aud, i) => {
                            const isActive = i === activeIdx;
                            return (
                                <motion.button
                                    key={aud.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={() => setActiveIdx(i)}
                                    className={`relative px-5 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                                        isActive
                                            ? "text-ink dark:text-white"
                                            : "text-ink-secondary dark:text-[#8E9F95] hover:text-ink dark:hover:text-white"
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="audience-active-tab"
                                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                            className="absolute inset-0 rounded-full bg-white dark:bg-surface-dark-elevated shadow-subtle"
                                        />
                                    )}
                                    <span className="relative z-10">{aud.shortLabel}</span>
                                </motion.button>
                            );
                        })}
                    </div>
                </div>

                {/* Borderless elevated spotlight card */}
                <div className="mt-7 rounded-[32px] bg-surface-soft dark:bg-surface-dark-soft p-6 sm:p-10 lg:p-12 overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.34, ease: EASE_ENTER }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
                        >
                            {/* Left copy column */}
                            <div className="lg:col-span-7">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest dark:text-brand-bright">
                                        {active.tag}
                                    </span>
                                    <span className="px-3 py-1 rounded-full bg-accent-amber-soft dark:bg-accent-amber/15 text-accent-amber dark:text-accent-amber-bright text-[11px] font-semibold">
                                        {active.badge}
                                    </span>
                                </div>

                                <h3 className="mt-4 font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-[-0.025em] leading-[1.15] text-ink dark:text-white text-balance">
                                    {active.title}
                                </h3>

                                <p className="mt-4 text-base text-ink-secondary dark:text-[#9CAEA4] leading-[1.72] max-w-[56ch] prose-justify">
                                    {active.desc}
                                </p>

                                <ul className="mt-7 space-y-3.5 text-[15px] text-ink dark:text-[#E1E8E4]">
                                    {active.features.map((feat, fi) => (
                                        <motion.li
                                            key={feat}
                                            initial={{ opacity: 0, x: -6 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3, delay: 0.05 + fi * 0.06, ease: EASE_ENTER }}
                                            className="flex items-start gap-3"
                                        >
                                            <span className="mt-1 w-5 h-5 rounded-full bg-brand-light dark:bg-brand/20 text-forest dark:text-brand-bright flex items-center justify-center shrink-0">
                                                <svg
                                                    className="w-3 h-3"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={3}
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </span>
                                            <span>{feat}</span>
                                        </motion.li>
                                    ))}
                                </ul>

                                <motion.button
                                    type="button"
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => navigateToContactWithIntent(active.intent)}
                                    className="group mt-9 inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-forest hover:bg-forest-deep dark:bg-brand dark:hover:bg-brand-dark text-white shadow-subtle hover:shadow-card transition-all duration-250 hover:-translate-y-0.5 cursor-pointer"
                                >
                                    {active.ctaLabel}
                                    <svg
                                        className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        strokeWidth={2.1}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </motion.button>
                            </div>

                            {/* Right summary card */}
                            <div className="lg:col-span-5">
                                <div className="rounded-[26px] bg-white dark:bg-surface-dark-card dark-surface-sheen p-7 sm:p-8">
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-muted dark:text-[#7E9186]">
                                        At a Glance
                                    </p>
                                    <div className="mt-5 space-y-4">
                                        {active.workflow.map((row) => (
                                            <div
                                                key={row.label}
                                                className="rounded-2xl bg-surface-soft dark:bg-surface-dark-elevated/80 px-4 py-3.5"
                                            >
                                                <p className="text-[11px] font-medium text-ink-muted dark:text-[#84968C]">
                                                    {row.label}
                                                </p>
                                                <p className="mt-0.5 text-sm font-semibold text-ink dark:text-white">
                                                    {row.value}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="mt-5 text-xs text-ink-muted dark:text-[#7E9186] leading-relaxed">
                                        {active.summaryNote}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Scannable quick overview row showing all 4 roles at a glance */}
                <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {audiences.map((aud, i) => {
                        const isActive = i === activeIdx;
                        return (
                            <motion.button
                                key={aud.id}
                                type="button"
                                whileTap={{ scale: 0.985 }}
                                onClick={() => setActiveIdx(i)}
                                className={`text-left p-5 rounded-2xl transition-all duration-250 cursor-pointer ${
                                    isActive
                                        ? "bg-forest text-white shadow-card -translate-y-0.5"
                                        : "bg-surface-soft dark:bg-surface-dark-card text-ink dark:text-[#DDE5E0] hover:bg-surface-warm dark:hover:bg-surface-dark-elevated"
                                }`}
                            >
                                <span
                                    className={`text-[11px] font-semibold tabular-nums ${
                                        isActive ? "text-accent-amber-bright" : "text-ink-muted dark:text-[#7E9186]"
                                    }`}
                                >
                                    0{i + 1}
                                </span>
                                <p className="mt-1.5 font-display text-sm font-bold leading-snug">
                                    {aud.shortLabel}
                                </p>
                                <p
                                    className={`mt-1 text-xs ${
                                        isActive ? "text-white/75" : "text-ink-muted dark:text-[#84968C]"
                                    }`}
                                >
                                    {aud.badge}
                                </p>
                            </motion.button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
