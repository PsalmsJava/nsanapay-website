"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { EASE_ENTER, VIEWPORT_CONFIG } from "./MotionPrimitives";

const steps = [
    {
        num: "01",
        title: "Sort, snap & list",
        desc: "Separate bottles, cans, paper, or glass from general wet waste at home or behind your bar, restaurant, or hotel. Take a quick photo and publish your lot.",
    },
    {
        num: "02",
        title: "Accept an escrow-backed offer",
        desc: "Verified local vendors review your listing and message with clear offers. Once you accept, the buyer locks full payment in escrow before pickup begins.",
    },
    {
        num: "03",
        title: "Hand off & cash out",
        desc: "Integrated haulage arrives at your gate and delivers straight to the vendor with live tracking. Once confirmed, funds land in your Naira wallet.",
    },
];

export const Steps = () => {
    return (
        <section
            id="steps"
            className="py-24 sm:py-32 bg-forest-deep text-white relative overflow-hidden"
            style={{
                backgroundImage:
                    "radial-gradient(ellipse 70% 80% at 88% 10%, rgb(13 105 62 / 0.48), transparent 65%)",
            }}
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <SectionHeading
                    align="left"
                    tone="light"
                    eyebrow="Simple in Practice"
                    title="Three steps from full bins to money in the bank."
                    description="Built to fit effortlessly into how Nigerian homes and busy hospitality venues already operate."
                />

                {/* Smooth scroll-drawn progress connector */}
                <div className="hidden md:block mt-16 mb-10 h-[2px] w-full rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 1.1, ease: EASE_ENTER }}
                        className="h-full w-full origin-left bg-gradient-to-r from-accent-amber-bright via-brand-bright to-brand"
                    />
                </div>

                <div className="mt-12 md:mt-0 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    {steps.map((s, i) => (
                        <motion.div
                            key={s.num}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_CONFIG}
                            transition={{ duration: 0.6, delay: i * 0.12, ease: EASE_ENTER }}
                            className="rounded-3xl bg-white/[0.04] hover:bg-white/[0.07] transition-colors duration-350 p-8 sm:p-9"
                        >
                            <span className="font-display text-5xl sm:text-[3.5rem] font-bold tracking-[-0.04em] text-accent-amber-bright leading-none tabular-nums">
                                {s.num}
                            </span>
                            <h3 className="mt-6 font-display text-xl sm:text-2xl font-bold tracking-[-0.015em] text-white">
                                {s.title}
                            </h3>
                            <p className="mt-3 text-[15px] text-white/76 leading-[1.7] prose-justify">
                                {s.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
