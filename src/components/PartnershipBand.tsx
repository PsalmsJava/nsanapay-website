"use client";

import React from "react";
import { motion } from "framer-motion";
import { EASE_ENTER, VIEWPORT_CONFIG } from "./MotionPrimitives";
import { type ContactIntent, navigateToContactWithIntent } from "@/lib/contactIntent";

const partnershipLanes: { title: string; detail: string; intent: ContactIntent }[] = [
    {
        title: "Businesses & Workplaces",
        detail: "Offices, shops, supermarkets & hospitality",
        intent: "Businesses & Venues",
    },
    {
        title: "Recycling Off-Takers",
        detail: "Reuse buyers, aggregators & plants",
        intent: "Vendor / Off-taker",
    },
    {
        title: "Haulage & Fleets",
        detail: "Tricycle, van & courier partners",
        intent: "Logistics / Haulage",
    },
    {
        title: "Brands & EPR",
        detail: "Beverage & FMCG recovery programs",
        intent: "Strategic Partnership",
    },
    {
        title: "Grants & Investment",
        detail: "Impact capital & scaling support",
        intent: "Grant / Investment",
    },
    {
        title: "Municipal Rollout",
        detail: "State & community cleanups",
        intent: "Strategic Partnership",
    },
];

export const PartnershipBand = () => {
    return (
        <section id="partner" className="py-20 sm:py-24 bg-canvas dark:bg-surface-dark">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.7, ease: EASE_ENTER }}
                    className="rounded-[36px] bg-forest-deep text-white p-8 sm:p-12 lg:p-16 shadow-monolith overflow-hidden relative"
                    style={{
                        backgroundImage:
                            "radial-gradient(ellipse 75% 85% at 100% 0%, rgb(13 105 62 / 0.6), transparent 62%)",
                    }}
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
                        <div className="lg:col-span-6">
                            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-amber-bright">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent-amber-bright" aria-hidden />
                                Open to Partnerships
                            </p>
                            <h2 className="mt-4 font-display text-[2rem] sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.03em] leading-[1.09] text-balance">
                                Build cleaner cities and steady supply with us.
                            </h2>
                            <p className="mt-5 text-base sm:text-[1.06rem] text-white/75 leading-[1.7] max-w-lg prose-justify">
                                Whether you run a business turning daily packaging, bottles, and cans into extra
                                revenue, source bulk recyclables, operate delivery vehicles, or fund climate
                                infrastructure in Nigeria — pick a lane to start the conversation.
                            </p>

                            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                                <a
                                    href="#app-preview"
                                    className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-brand hover:bg-brand-dark text-white text-[15px] font-semibold transition-all duration-250 hover:-translate-y-0.5"
                                >
                                    Get Early Access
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
                                <button
                                    type="button"
                                    onClick={() => navigateToContactWithIntent("Strategic Partnership")}
                                    className="inline-flex items-center justify-center px-7 py-4 rounded-full bg-white/[0.1] hover:bg-white/[0.18] text-white text-[15px] font-semibold transition-colors duration-250 cursor-pointer"
                                >
                                    Talk to Our Team
                                </button>
                            </div>
                        </div>

                        {/* Interactive borderless partnership lanes — pre-fill contact form on click */}
                        <div className="lg:col-span-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                {partnershipLanes.map((lane) => (
                                    <button
                                        key={lane.title}
                                        type="button"
                                        onClick={() => navigateToContactWithIntent(lane.intent, lane.title)}
                                        className="group text-left p-5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.13] transition-all duration-250 hover:-translate-y-0.5 cursor-pointer flex items-start justify-between gap-3"
                                    >
                                        <div>
                                            <p className="font-display text-[15px] font-semibold text-white">
                                                {lane.title}
                                            </p>
                                            <p className="text-xs text-white/65 mt-1 leading-relaxed">
                                                {lane.detail}
                                            </p>
                                        </div>
                                        <svg
                                            className="w-4 h-4 text-white/40 group-hover:text-brand-bright shrink-0 mt-0.5 transition-all duration-250 group-hover:translate-x-0.5"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            strokeWidth={2}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                        </svg>
                                    </button>
                                ))}
                            </div>
                            <p className="mt-4 text-xs text-white/48 text-right">
                                Select any category to pre-fill the inquiry form below
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
