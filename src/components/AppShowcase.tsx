"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { StoreBadges } from "./StoreBadges";
import { SamsungGalaxyFrame } from "./SamsungGalaxyFrame";
import { EASE_ENTER, VIEWPORT_CONFIG } from "./MotionPrimitives";

interface AppScreenItem {
    id: string;
    tab: string;
    badge: string;
    title: string;
    desc: string;
    src: string;
    alt: string;
    highlights: string[];
}

const screens: AppScreenItem[] = [
    {
        id: "dashboard",
        tab: "Wallet & Escrow",
        badge: "Home Dashboard",
        title: "See your earnings, escrow balance & impact at a glance",
        desc: "Your home screen cleanly separates ready-to-withdraw Naira from funds safely locked in active deals — alongside a live tally of every kilogram you kept out of gutters and canals.",
        src: "/images/screen-dashboard.jpg",
        alt: "NsanaPay mobile home screen on Samsung Galaxy S20 displaying Naira Wallet, In Escrow balance, impact tracker, quick actions, and an active 250 units Glass Bottle deal",
        highlights: [
            "Available Naira wallet & escrow balance side by side",
            "One-tap Sell Waste, Market, Withdraw & Track shortcuts",
            "Live kg recycled & CO₂ saved impact counter",
        ],
    },
    {
        id: "orders",
        tab: "Market Orders",
        badge: "Live Deals",
        title: "Track every bottle, can, and paper sale cleanly",
        desc: "Whether you sold 180 kg of aluminium cans, 50 kg of paper, or 500 kg of plastic bottles, every deal clearly shows your rate per kg, escrow protection, and pickup logistics status.",
        src: "/images/screen-orders.jpg",
        alt: "NsanaPay Market orders screen on Samsung Galaxy S20 showing In Transit 180 kg Aluminum Can, 50 kg Paper, and Settled 500 kg and 100 kg Plastic Bottle deals",
        highlights: [
            "Transparent per-kilogram rates and total deal payout",
            "Status pills for In Transit, Awaiting User, and Settled",
            "Escrow Held & Logistics badges on active orders",
        ],
    },
    {
        id: "tracking",
        tab: "Live Delivery",
        badge: "Haulage GPS",
        title: "Watch pickup & delivery happen live on the map",
        desc: "No wondering where your rider is or calling back and forth. Follow your assigned courier moving across town with live route updates, direct order chat, and Google Maps navigation.",
        src: "/images/screen-tracking.jpg",
        alt: "NsanaPay Track delivery screen on Samsung Galaxy S20 showing a live map route in Uyo, pickup address, hub destination, and Order Chat button",
        highlights: [
            "Live GPS route from pickup address to buyer hub",
            "Built-in Order Chat directly with your haulage rider",
            "Refreshes automatically until delivery is confirmed",
        ],
    },
    {
        id: "signin",
        tab: "Quick Sign-In",
        badge: "Onboarding",
        title: "Simple sign-in built for Nigerian phone numbers",
        desc: "Get started calmly using your Nigerian phone number, email address, Google sign-in, or fingerprint unlock — clean, fast, and backed by secure, regulated payment rails.",
        src: "/images/screen-signin.jpg",
        alt: "NsanaPay Welcome back sign-in screen on Samsung Galaxy S20 supporting Email or Nigerian Phone, Google sign-in, and biometric fingerprint",
        highlights: [
            "Sign in with Nigerian phone number or email",
            "One-tap Google & biometric fingerprint support",
            "Light & dark theme toggle built right into the header",
        ],
    },
];

export const AppShowcase = () => {
    const [activeIdx, setActiveIdx] = useState<number>(0);
    const [waitlistEmail, setWaitlistEmail] = useState<string>("");
    const [waitlistRole, setWaitlistRole] = useState<string>("Seller / Household");
    const [waitlistStatus, setWaitlistStatus] = useState<"idle" | "sending" | "done">("idle");

    const active = screens[activeIdx];
    const leftIdx = (activeIdx + 1) % screens.length;
    const rightIdx = (activeIdx + 2) % screens.length;
    const leftScreen = screens[leftIdx];
    const rightScreen = screens[rightIdx];

    const stepPrev = () => setActiveIdx((prev) => (prev - 1 + screens.length) % screens.length);
    const stepNext = () => setActiveIdx((prev) => (prev + 1) % screens.length);

    const handleWaitlistSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!waitlistEmail.trim()) return;
        setWaitlistStatus("sending");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: "Mobile App Early Access",
                    email: waitlistEmail.trim(),
                    organization: waitlistRole,
                    intent: "App Launch Waitlist",
                    message: `Please notify me when the NsanaPay mobile app launches on Google Play and App Store. Role: ${waitlistRole}.`,
                }),
            });

            if (!res.ok) throw new Error("Server email not configured");
            setWaitlistStatus("done");
            setWaitlistEmail("");
        } catch {
            const subject = "[App Launch Waitlist] Notify me when NsanaPay launches";
            const body = `Email: ${waitlistEmail}\nRole: ${waitlistRole}\n\nPlease notify me when NsanaPay is live on Google Play and App Store.`;
            window.location.href = `mailto:officialnsanapay@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            setWaitlistStatus("done");
            setWaitlistEmail("");
        }
    };

    return (
        <section id="app-preview" className="py-24 sm:py-32 bg-canvas dark:bg-surface-dark overflow-x-clip">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <div className="rounded-[36px] bg-surface-soft dark:bg-surface-dark-soft p-6 sm:p-10 lg:p-14">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                        {/* Left column: calm app walkthrough + store coming soon banners + waitlist */}
                        <div className="lg:col-span-6">
                            <SectionHeading
                                align="left"
                                eyebrow="Mobile App · Coming Soon"
                                title="Designed to feel effortless from the very first tap."
                                description="Built for calm, everyday use in Nigeria — whether you are posting a sack of bottles from home, clearing a business storeroom, or delivering loads across town."
                            />

                            {/* Interactive 4-screen pill tabs with sliding spring highlight */}
                            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="App screens">
                                {screens.map((sc, i) => {
                                    const isActive = i === activeIdx;
                                    return (
                                        <motion.button
                                            key={sc.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={isActive}
                                            whileTap={{ scale: 0.97 }}
                                            onClick={() => setActiveIdx(i)}
                                            className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer ${
                                                isActive
                                                    ? "text-white"
                                                    : "bg-white dark:bg-surface-dark-card text-ink-secondary dark:text-[#9CAEA4] hover:text-ink dark:hover:text-white"
                                            }`}
                                        >
                                            {isActive && (
                                                <motion.span
                                                    layoutId="app-screen-tab-pill"
                                                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                                    className="absolute inset-0 rounded-full bg-forest dark:bg-brand shadow-subtle"
                                                />
                                            )}
                                            <span className="relative z-10">{sc.tab}</span>
                                        </motion.button>
                                    );
                                })}
                            </div>

                            {/* Screen explanation */}
                            <div className="mt-7 min-h-[176px]">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={active.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        transition={{ duration: 0.3, ease: EASE_ENTER }}
                                    >
                                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-white leading-snug">
                                            {active.title}
                                        </h3>
                                        <p className="mt-3 text-[15px] text-ink-secondary dark:text-[#9CAEA4] leading-[1.7] prose-justify">
                                            {active.desc}
                                        </p>
                                        <ul className="mt-5 space-y-2 text-sm text-ink dark:text-[#DCE4DF]">
                                            {active.highlights.map((h) => (
                                                <li key={h} className="flex items-center gap-2.5">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" aria-hidden />
                                                    <span>{h}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            {/* Official-style Coming Soon Store Banners */}
                            <div className="mt-8 pt-7">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-muted dark:text-[#7E9186] mb-3.5">
                                    Public release · Akwa Ibom first
                                </p>
                                <StoreBadges
                                    tone="dark"
                                    onBadgeClick={() => {
                                        const el = document.getElementById("waitlist-email");
                                        el?.focus();
                                    }}
                                />
                            </div>

                            {/* Quiet inline Launch Waitlist */}
                            <div className="mt-7 rounded-3xl bg-white dark:bg-surface-dark-card dark-surface-sheen p-5 sm:p-6">
                                {waitlistStatus === "done" ? (
                                    <div className="flex items-center justify-between gap-4 py-1">
                                        <div>
                                            <p className="font-display text-sm font-bold text-forest dark:text-brand-bright">
                                                You&apos;re on the launch list
                                            </p>
                                            <p className="text-xs text-ink-secondary dark:text-[#9CAEA4] mt-0.5">
                                                We&apos;ll send your Play Store &amp; App Store link as soon as doors open.
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setWaitlistStatus("idle")}
                                            className="text-xs font-semibold text-ink-muted hover:text-ink dark:hover:text-white cursor-pointer shrink-0"
                                        >
                                            Add another
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleWaitlistSubmit} className="space-y-3">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <label
                                                htmlFor="waitlist-email"
                                                className="text-xs font-semibold text-ink dark:text-white"
                                            >
                                                Get notified when the app goes live
                                            </label>
                                            <select
                                                aria-label="Your role"
                                                value={waitlistRole}
                                                onChange={(e) => setWaitlistRole(e.target.value)}
                                                className="text-xs font-medium bg-surface-soft dark:bg-surface-dark-elevated text-ink-secondary dark:text-[#B5C4BB] rounded-full px-3 py-1 focus:outline-none cursor-pointer"
                                            >
                                                <option value="Seller / Household">I want to sell recyclables</option>
                                                <option value="Businesses & Venues">Business / commercial seller</option>
                                                <option value="Vendor / Buyer">I buy recyclables</option>
                                                <option value="Haulage Rider">I drive / haulage fleet</option>
                                            </select>
                                        </div>
                                        <div className="flex flex-col sm:flex-row gap-2.5">
                                            <input
                                                id="waitlist-email"
                                                type="email"
                                                required
                                                value={waitlistEmail}
                                                onChange={(e) => setWaitlistEmail(e.target.value)}
                                                placeholder="Enter your email address"
                                                className="flex-1 px-4 py-3 rounded-full bg-field dark:bg-surface-dark-elevated text-sm text-ink dark:text-white placeholder:text-ink-muted focus:bg-white dark:focus:bg-[#1E3327] focus:outline-none transition-colors"
                                            />
                                            <motion.button
                                                type="submit"
                                                whileTap={{ scale: 0.97 }}
                                                disabled={waitlistStatus === "sending"}
                                                className="px-6 py-3 rounded-full bg-forest hover:bg-forest-deep dark:bg-brand dark:hover:bg-brand-dark text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 disabled:opacity-60"
                                            >
                                                {waitlistStatus === "sending" ? "Saving..." : "Notify Me"}
                                            </motion.button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* Right column: Multi-phone Samsung Galaxy S20 staggered Coming Soon mockup */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_CONFIG}
                            transition={{ duration: 0.7, ease: EASE_ENTER }}
                            className="lg:col-span-6 relative flex flex-col items-center justify-center py-4 sm:py-6"
                        >
                            {/* Soft sunlit backdrop behind Galaxy devices */}
                            <div
                                className="absolute inset-4 rounded-[32px] -z-0 opacity-80 dark:opacity-30 pointer-events-none"
                                style={{
                                    background:
                                        "radial-gradient(circle at 50% 45%, rgb(219 235 224), transparent 72%)",
                                }}
                                aria-hidden
                            />

                            <div className="relative z-10 flex items-center justify-center w-full max-w-[560px] min-h-[480px] sm:min-h-[550px]">
                                {/* Left peeking Galaxy S20 */}
                                <button
                                    type="button"
                                    onClick={() => setActiveIdx(leftIdx)}
                                    aria-label={`Preview ${leftScreen.tab}`}
                                    className="hidden sm:block absolute left-1 md:left-3 w-[188px] opacity-85 hover:opacity-100 -rotate-6 scale-[0.86] transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                                >
                                    <SamsungGalaxyFrame src={leftScreen.src} alt={leftScreen.alt} />
                                </button>

                                {/* Right peeking Galaxy S20 */}
                                <button
                                    type="button"
                                    onClick={() => setActiveIdx(rightIdx)}
                                    aria-label={`Preview ${rightScreen.tab}`}
                                    className="hidden sm:block absolute right-1 md:right-3 w-[188px] opacity-85 hover:opacity-100 rotate-6 scale-[0.86] transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                                >
                                    <SamsungGalaxyFrame src={rightScreen.src} alt={rightScreen.alt} />
                                </button>

                                {/* Primary centered Samsung Galaxy S20 */}
                                <div className="relative z-20 w-[232px] sm:w-[254px]">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={active.id}
                                            initial={{ opacity: 0, y: 12, scale: 0.97 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -10, scale: 0.98 }}
                                            transition={{ duration: 0.35, ease: EASE_ENTER }}
                                        >
                                            <SamsungGalaxyFrame src={active.src} alt={active.alt} priority />
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </div>

                            {/* Tactile Prev / Step Counter / Next Stepper */}
                            <div className="relative z-10 mt-3 inline-flex items-center gap-3 rounded-full bg-white dark:bg-surface-dark-card px-3 py-1.5 shadow-subtle">
                                <button
                                    type="button"
                                    onClick={stepPrev}
                                    aria-label="Previous app screen"
                                    className="w-7 h-7 rounded-full flex items-center justify-center text-ink-secondary dark:text-[#A3B2A9] hover:bg-surface-soft dark:hover:bg-surface-dark-elevated hover:text-ink dark:hover:text-white transition-colors cursor-pointer"
                                >
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                                    </svg>
                                </button>
                                <span className="text-[11.5px] font-semibold text-ink dark:text-white tabular-nums min-w-[115px] text-center">
                                    {activeIdx + 1} / {screens.length} · {active.badge}
                                </span>
                                <button
                                    type="button"
                                    onClick={stepNext}
                                    aria-label="Next app screen"
                                    className="w-7 h-7 rounded-full flex items-center justify-center text-ink-secondary dark:text-[#A3B2A9] hover:bg-surface-soft dark:hover:bg-surface-dark-elevated hover:text-ink dark:hover:text-white transition-colors cursor-pointer"
                                >
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                    </svg>
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
