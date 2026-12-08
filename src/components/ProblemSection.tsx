"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { EASE_ENTER, VIEWPORT_CONFIG } from "./MotionPrimitives";

const problems = [
    {
        stat: "< 12%",
        barFill: 0.12,
        barColor: "bg-accent-amber-bright",
        label: "Recovery rate",
        title: "Lost to drains, canals & dumps",
        desc: "Most plastic bottles, drink cans, and paper packaging never reach a recycling plant — clogging urban canals, worsening flooding, or burning in open sites.",
    },
    {
        stat: "88%+",
        barFill: 0.88,
        barColor: "bg-forest dark:bg-brand",
        label: "Unrecovered value",
        title: "Daily income thrown in the bin",
        desc: "Bars, restaurants, hotels, offices, and households discard clean bottles, cans, and cartons every week without an effortless way to connect with paying buyers.",
    },
    {
        stat: "3-Way",
        barFill: 0.64,
        barColor: "bg-brand",
        label: "Supply bottleneck",
        title: "Disconnected listing, trust & haulage",
        desc: "Reuse vendors and factories operate below capacity because sellers, verified payment escrow, and pickup logistics rarely live in the same reliable system.",
    },
];

export const ProblemSection = () => {
    return (
        <section id="problem" className="py-24 sm:py-32 bg-surface-soft dark:bg-surface-dark-soft">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
                    <div className="lg:col-span-7">
                        <SectionHeading
                            align="left"
                            eyebrow="The Challenge"
                            title={
                                <>
                                    Nigeria generates over{" "}
                                    <span className="text-forest dark:text-brand-bright">
                                        2.5 million tonnes
                                    </span>{" "}
                                    of plastic waste every year.
                                </>
                            }
                        />
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.65, delay: 0.1, ease: EASE_ENTER }}
                        className="lg:col-span-5"
                    >
                        <p className="text-base sm:text-[1.06rem] text-ink-secondary dark:text-[#9CAEA4] leading-[1.72] prose-justify">
                            Instead of filling waste bins, choking canals, or burning in dumpsites behind homes,
                            bars, and hotels, plastic bottles, aluminium cans, cartons, and glass are industrial
                            commodities with repeatable naira value.
                        </p>
                    </motion.div>
                </div>

                {/* Completely borderless pure-white elevated cards */}
                <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
                    {problems.map((p, i) => (
                        <motion.article
                            key={p.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_CONFIG}
                            transition={{ duration: 0.6, delay: i * 0.09, ease: EASE_ENTER }}
                            className="group rounded-[28px] p-8 sm:p-9 bg-white dark:bg-surface-dark-card dark-surface-sheen hover:shadow-card-hover transition-all duration-350 hover:-translate-y-1 flex flex-col justify-between"
                        >
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted dark:text-[#7E9186]">
                                    {p.label}
                                </p>
                                <p className="mt-5 font-display text-[2.75rem] sm:text-[3.1rem] font-bold tracking-[-0.035em] leading-none text-ink dark:text-white tabular-nums">
                                    {p.stat}
                                </p>
                                <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.015em] text-ink dark:text-[#F4F6F3]">
                                    {p.title}
                                </h3>
                                <p className="mt-3 text-[15px] text-ink-secondary dark:text-[#9CAEA4] leading-[1.68] prose-justify">
                                    {p.desc}
                                </p>
                            </div>

                            {/* Subtle scroll-animated visual ratio bar */}
                            <div className="mt-8 h-1.5 w-full rounded-full bg-surface-soft dark:bg-white/[0.06] overflow-hidden">
                                <motion.div
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: p.barFill }}
                                    viewport={VIEWPORT_CONFIG}
                                    transition={{ duration: 0.95, delay: 0.2 + i * 0.1, ease: EASE_ENTER }}
                                    className={`h-full w-full origin-left rounded-full ${p.barColor}`}
                                />
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};
