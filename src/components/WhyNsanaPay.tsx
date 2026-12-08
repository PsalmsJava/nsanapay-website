"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { EASE_ENTER, VIEWPORT_CONFIG } from "./MotionPrimitives";

const points = [
    {
        num: "01",
        title: "Escrow-Protected Deals",
        desc: "Nobody gets shortchanged. Buyer payment locks securely inside NsanaPay before pickup starts and releases automatically once delivery and count are confirmed.",
        pastel: "bg-[#EAF5EE] dark:bg-[#102219]",
        iconBg: "bg-white dark:bg-[#193326] text-forest dark:text-brand-bright",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 4v5c0 5-3.5 8.5-8 9.5C7.5 20.5 4 17 4 12V7l8-4z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
            </svg>
        ),
    },
    {
        num: "02",
        title: "Verified Handoff Codes",
        desc: "Every pickup and vendor drop-off is logged with digital handoff confirmation, removing quantity disputes across sellers, couriers, and buyers.",
        pastel: "bg-[#FAF2E4] dark:bg-[#1E1A12]",
        iconBg: "bg-white dark:bg-[#2E271A] text-accent-amber dark:text-accent-amber-bright",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                <rect x="7" y="2" width="10" height="20" rx="2.5" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 18h2M9.5 8.5l1.5 1.5 3-3" />
            </svg>
        ),
    },
    {
        num: "03",
        title: "Direct NUBAN Settlement",
        desc: "Engineered for Nigerian realities — mobile-first, lightweight on intermittent networks, with fast payouts directly to any local bank account.",
        pastel: "bg-[#ECF2EC] dark:bg-[#111E17]",
        iconBg: "bg-white dark:bg-[#1B2F24] text-forest dark:text-brand-bright",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18M12 3c2.5 2.7 4 5.7 4 9s-1.5 6.3-4 9c-2.5-2.7-4-5.7-4-9s1.5-6.3 4-9z" />
            </svg>
        ),
    },
    {
        num: "04",
        title: "Clear Impact Tally",
        desc: "Every completed order logs kilograms kept out of canals and estimated CO₂ saved — helpful for households and measurable for brand partners.",
        pastel: "bg-[#F3F1EA] dark:bg-[#161B17]",
        iconBg: "bg-white dark:bg-[#222923] text-forest dark:text-brand-bright",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 20V11m6 9V5m6 15v-7m4 7H2" />
            </svg>
        ),
    },
];

export const WhyNsanaPay = () => {
    return (
        <section className="py-24 sm:py-32 bg-white dark:bg-surface-dark-soft">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <SectionHeading
                    align="left"
                    eyebrow="Built for Peace of Mind"
                    title="Calm, fair trade from doorstep to factory."
                    description="No chasing unpaid middlemen or haggling on the roadside — NsanaPay keeps pricing, escrow, and pickup logistics transparent for everyone."
                />

                {/* Grey-inspired soft pastel bento cards */}
                <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {points.map((p, i) => (
                        <motion.article
                            key={p.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_CONFIG}
                            transition={{ duration: 0.55, delay: i * 0.08, ease: EASE_ENTER }}
                            className={`group rounded-[28px] p-7 sm:p-8 ${p.pastel} dark-surface-sheen hover:shadow-card-hover transition-all duration-350 hover:-translate-y-1 flex flex-col justify-between`}
                        >
                            <div>
                                <div className="flex items-center justify-between">
                                    <div
                                        className={`w-11 h-11 rounded-2xl ${p.iconBg} shadow-subtle flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
                                    >
                                        {p.icon}
                                    </div>
                                    <span className="text-xs font-semibold text-ink-muted/70 dark:text-[#7E9186] tabular-nums">
                                        {p.num}
                                    </span>
                                </div>
                                <h3 className="mt-6 font-display text-lg font-bold tracking-[-0.015em] text-ink dark:text-white leading-snug">
                                    {p.title}
                                </h3>
                                <p className="mt-2.5 text-[14.5px] text-ink-secondary dark:text-[#9CAEA4] leading-[1.68] prose-justify">
                                    {p.desc}
                                </p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};
