"use client";

import React from "react";
import { motion } from "framer-motion";
import { EASE_ENTER, VIEWPORT_CONFIG } from "./MotionPrimitives";

interface SectionHeadingProps {
    eyebrow: string;
    title: React.ReactNode;
    description?: string;
    align?: "left" | "center";
    tone?: "default" | "light";
    className?: string;
}

export const SectionHeading = ({
    eyebrow,
    title,
    description,
    align = "center",
    tone = "default",
    className = "",
}: SectionHeadingProps) => {
    const isCenter = align === "center";
    const isLight = tone === "light";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: EASE_ENTER }}
            className={`${isCenter ? "text-center max-w-2xl mx-auto" : "max-w-2xl"} ${className}`}
        >
            <p
                className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase ${
                    isLight
                        ? "text-accent-amber-bright"
                        : "text-brand dark:text-brand-bright"
                }`}
            >
                <span
                    className={`w-1.5 h-1.5 rounded-full ${
                        isLight ? "bg-accent-amber-bright" : "bg-brand dark:bg-brand-bright"
                    }`}
                    aria-hidden
                />
                {eyebrow}
            </p>
            <h2
                className={`mt-4 font-display text-[2rem] sm:text-[2.6rem] lg:text-[3.05rem] font-bold tracking-[-0.03em] leading-[1.09] text-balance ${
                    isLight ? "text-white" : "text-ink dark:text-[#F4F6F3]"
                }`}
            >
                {title}
            </h2>
            {description && (
                <p
                    className={`mt-5 text-base sm:text-[1.08rem] leading-[1.7] ${
                        isCenter ? "mx-auto max-w-xl" : "max-w-[54ch] prose-justify"
                    } ${
                        isLight ? "text-white/74" : "text-ink-secondary dark:text-[#9CAEA4]"
                    }`}
                >
                    {description}
                </p>
            )}
        </motion.div>
    );
};
