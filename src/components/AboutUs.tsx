"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { EASE_ENTER, VIEWPORT_CONFIG } from "./MotionPrimitives";

const storyPillars = [
    {
        num: "01",
        label: "Why we started",
        title: "Goodwill alone doesn't clear drainage.",
        body: "People rarely discard bottles and cans out of neglect — they do it because holding bulky bags with no reliable buyer or pickup transport feels pointless. When every sorted batch pays real Naira, keeping streets clean becomes second nature.",
    },
    {
        num: "02",
        label: "How we protect trust",
        title: "Escrow and haulage in one quiet flow.",
        body: "Informal scrap trading breaks down over pricing disputes, delayed cash, and haulage stress. NsanaPay locks buyer funds in escrow before dispatch and pairs every deal with tracked local riders so both sides stay safe.",
    },
    {
        num: "03",
        label: "Where we are growing",
        title: "Starting in Akwa Ibom, built for West Africa.",
        body: "Beginning in Uyo with households, everyday businesses, commercial venues, reuse vendors, and fleet partners — proving a reliable regional model that scales city by city across Nigeria.",
    },
];

const values = [
    "Environmental Sustainability",
    "Radical Transparency",
    "Grassroots Economic Impact",
    "Climate Innovation",
    "Community Dignity",
];

export const AboutUs = () => {
    return (
        <section id="about" className="py-24 sm:py-32 bg-canvas dark:bg-surface-dark">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                {/* Top story narrative + Uyo regional grounding */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.65, ease: EASE_ENTER }}
                        className="lg:col-span-7"
                    >
                        <SectionHeading
                            align="left"
                            eyebrow="About NsanaPay"
                            title="Built in Uyo so clean neighbourhoods pay for themselves."
                        />
                        <p className="mt-7 text-base sm:text-[1.12rem] text-ink-secondary dark:text-[#AFC0B6] leading-[1.74] max-w-[58ch] prose-justify">
                            Every rainy season, blocked drains tell the same story: thousands of plastic
                            bottles, beverage cans, and cartons sitting in canals when local vendors and
                            recycling plants actually need them.
                        </p>
                        <p className="mt-4 text-base text-ink-secondary dark:text-[#90A298] leading-[1.74] max-w-[58ch] prose-justify">
                            NsanaPay bridges that gap calmly and practically. Headquartered in{" "}
                            <strong className="text-ink dark:text-white font-semibold">Akwa Ibom State</strong>,
                            we give households, businesses, reuse buyers, and haulage operators one trusted
                            mobile marketplace where clean recovery turns into dependable income.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-2.5">
                            {values.map((v, i) => (
                                <motion.span
                                    key={v}
                                    initial={{ opacity: 0, y: 8 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={VIEWPORT_CONFIG}
                                    transition={{ duration: 0.4, delay: 0.1 + i * 0.04, ease: EASE_ENTER }}
                                    className="px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium bg-surface-soft dark:bg-surface-dark-card text-ink dark:text-[#DCE4DF]"
                                >
                                    {v}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Calm Mission, Vision & Territory card */}
                    <motion.div
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.65, delay: 0.1, ease: EASE_ENTER }}
                        className="lg:col-span-5 space-y-4"
                    >
                        <div className="rounded-[28px] bg-sage dark:bg-[#112219] p-7 sm:p-8">
                            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-forest dark:text-brand-bright">
                                <span className="w-2 h-2 rounded-full bg-brand" aria-hidden />
                                Our Mission
                            </span>
                            <p className="mt-3 font-display text-lg sm:text-xl font-bold text-ink dark:text-white leading-snug">
                                Keep recyclable waste out of Nigerian canals by turning recovery into steady
                                household and business income.
                            </p>
                        </div>

                        <div className="rounded-[28px] bg-cream dark:bg-surface-dark-card dark-surface-sheen p-7 sm:p-8">
                            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-accent-amber dark:text-accent-amber-bright">
                                <span className="w-2 h-2 rounded-full bg-accent-amber-bright" aria-hidden />
                                Our Vision
                            </span>
                            <p className="mt-3 font-display text-lg sm:text-xl font-bold text-ink dark:text-white leading-snug">
                                West Africa&apos;s most dependable, transparent supply network for post-consumer
                                recyclables.
                            </p>
                        </div>

                        <div className="rounded-[24px] bg-surface-soft dark:bg-surface-dark-soft px-7 py-5 flex items-center justify-between gap-4">
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted dark:text-[#7E9186]">
                                    Home Territory
                                </p>
                                <p className="mt-0.5 font-display text-sm sm:text-base font-bold text-ink dark:text-white">
                                    Uyo · Akwa Ibom State, Nigeria
                                </p>
                            </div>
                            <span className="px-3 py-1 rounded-full bg-white dark:bg-surface-dark-card text-xs font-semibold text-forest dark:text-brand-bright shadow-subtle shrink-0">
                                Pilot Active
                            </span>
                        </div>
                    </motion.div>
                </div>

                {/* 3-Column Story Progression */}
                <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
                    {storyPillars.map((item, i) => (
                        <motion.article
                            key={item.num}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_CONFIG}
                            transition={{ duration: 0.55, delay: i * 0.08, ease: EASE_ENTER }}
                            className="rounded-[26px] bg-surface-soft dark:bg-surface-dark-soft p-7 sm:p-8 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest dark:text-brand-bright">
                                        {item.label}
                                    </span>
                                    <span className="text-xs font-semibold text-ink-muted dark:text-[#7E9186] tabular-nums">
                                        {item.num}
                                    </span>
                                </div>
                                <h3 className="mt-4 font-display text-lg sm:text-xl font-bold tracking-[-0.015em] text-ink dark:text-white leading-snug">
                                    {item.title}
                                </h3>
                                <p className="mt-3 text-[14.5px] text-ink-secondary dark:text-[#9CAEA4] leading-[1.7] prose-justify">
                                    {item.body}
                                </p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};
