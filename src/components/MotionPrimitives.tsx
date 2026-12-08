"use client";

import React, { useRef } from "react";
import {
    motion,
    MotionConfig,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";

/**
 * Silky executive easing curve (Apple / Stripe deceleration — smooth, zero bounce).
 */
export const EASE_ENTER = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_CONFIG = {
    once: true,
    amount: 0.14,
} as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
    return (
        <MotionConfig reducedMotion="user" transition={{ ease: EASE_ENTER, duration: 0.65 }}>
            {children}
        </MotionConfig>
    );
}

export function ScrollProgressBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <motion.div
            style={{ scaleX }}
            aria-hidden
            className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-forest via-brand to-brand-bright origin-left z-[60] pointer-events-none"
        />
    );
}

interface RevealProps {
    children: React.ReactNode;
    delay?: number;
    y?: number;
    duration?: number;
    className?: string;
}

export function Reveal({
    children,
    delay = 0,
    y = 22,
    duration = 0.65,
    className = "",
}: RevealProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration, delay, ease: EASE_ENTER }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

interface ParallaxProps {
    children: React.ReactNode;
    offset?: number;
    className?: string;
}

export function Parallax({ children, offset = 28, className = "" }: ParallaxProps) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });
    const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

    return (
        <div ref={ref} className={className}>
            <motion.div style={{ y }} className="will-change-transform">
                {children}
            </motion.div>
        </div>
    );
}
