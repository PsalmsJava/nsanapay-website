"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { EASE_ENTER, VIEWPORT_CONFIG } from "./MotionPrimitives";

const faqs = [
    {
        q: "Does it cost anything to list bottles, cans, paper, or glass?",
        a: "No. Listing recyclables on NsanaPay is completely free for individuals, households, and businesses. You simply post what you have, review offers from verified buyers, and agree on a deal before pickup.",
    },
    {
        q: "How do I know a buyer won't collect my materials without paying?",
        a: "Every confirmed deal uses NsanaPay escrow. Before any courier or vehicle is dispatched to your gate, the buyer's payment is already locked securely in escrow inside the app. Once handoff and quantity are verified, funds release straight to your Naira wallet.",
    },
    {
        q: "Do I have to carry heavy sacks to a collection center myself?",
        a: "No. NsanaPay integrates haulage and logistics directly into every order. Depending on your load size, a bike, keke tricycle, van, or truck picks up from your home or venue and delivers straight to the vendor who bought it — with live GPS tracking.",
    },
    {
        q: "Can businesses schedule recurring pickups for recyclables?",
        a: "Yes. Businesses — from offices, retail shops, and supermarkets to event centers, restaurants, bars, and hotels — generate steady volumes of cans, plastic bottles, cartons, and glass every week. You can list batches as they fill up or partner with us for scheduled routine pickups.",
    },
    {
        q: "How do I receive and withdraw my earnings?",
        a: "As soon as a deal settles, your earnings appear in your NsanaPay Naira Wallet. You can withdraw directly to any Nigerian bank account (NUBAN) anytime without chasing middlemen.",
    },
    {
        q: "Who can use NsanaPay right now?",
        a: "Anyone who generates or buys recyclables — households, students, everyday businesses, commercial facilities, reuse vendors, recycling aggregators, and haulage drivers. We are rolling out first in Uyo, Akwa Ibom State, and taking early access sign-ups and partnership inquiries now.",
    },
];

export const FaqSection = () => {
    const [openIdx, setOpenIdx] = useState<number>(0);

    return (
        <section id="faq" className="py-24 sm:py-32 bg-canvas dark:bg-surface-dark">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    <div className="lg:col-span-5">
                        <SectionHeading
                            align="left"
                            eyebrow="Common Questions"
                            title="Everything you'd want to know before your first listing."
                            description="Clear, direct answers on how listings, escrow payments, pickup haulage, and Naira payouts work in everyday practice."
                        />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.6, ease: EASE_ENTER }}
                        className="lg:col-span-7 space-y-3"
                    >
                        {faqs.map((item, i) => {
                            const isOpen = openIdx === i;
                            return (
                                <div
                                    key={item.q}
                                    className={`rounded-3xl transition-colors duration-300 ${
                                        isOpen
                                            ? "bg-surface-soft dark:bg-surface-dark-card dark-surface-sheen"
                                            : "bg-surface-soft/55 hover:bg-surface-soft dark:bg-surface-dark-soft dark:hover:bg-surface-dark-card"
                                    }`}
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenIdx(isOpen ? -1 : i)}
                                        className="w-full text-left px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 cursor-pointer"
                                    >
                                        <span className="font-display text-[15.5px] sm:text-base font-bold text-ink dark:text-white leading-snug">
                                            {item.q}
                                        </span>
                                        <span
                                            className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                                                isOpen
                                                    ? "bg-forest dark:bg-brand text-white rotate-45"
                                                    : "bg-white dark:bg-surface-dark-elevated text-ink-secondary dark:text-[#A3B2A9]"
                                            }`}
                                            aria-hidden
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                                            </svg>
                                        </span>
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.32, ease: EASE_ENTER }}
                                                className="overflow-hidden"
                                            >
                                                <p className="px-6 sm:px-7 pb-6 text-[14.5px] sm:text-[15px] text-ink-secondary dark:text-[#9CAEA4] leading-[1.72] prose-justify">
                                                    {item.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
