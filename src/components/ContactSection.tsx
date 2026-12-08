"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { EASE_ENTER, VIEWPORT_CONFIG } from "./MotionPrimitives";
import {
    CONTACT_INTENTS,
    CONTACT_INTENT_EVENT,
    type ContactIntent,
} from "@/lib/contactIntent";

/* Borderless soft-filled fields that lift cleanly to white with an ambient glow on focus */
const fieldClass =
    "w-full px-4 py-3.5 rounded-2xl bg-field dark:bg-surface-dark-elevated text-ink dark:text-white text-[14.5px] placeholder:text-ink-muted/70 dark:placeholder:text-[#687A70] focus:bg-white dark:focus:bg-[#1A2D23] focus:shadow-[0_0_0_3px_rgba(0,168,107,0.16),0_6px_20px_-8px_rgba(4,28,16,0.1)] focus:outline-none transition-all duration-200";

const labelClass =
    "block text-xs font-semibold text-ink-secondary dark:text-[#A9B9B0] mb-2";

export const ContactSection = () => {
    const [copied, setCopied] = useState<boolean>(false);
    const [submitted, setSubmitted] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [prefillBadge, setPrefillBadge] = useState<string>("");

    const [formData, setFormData] = useState<{
        name: string;
        email: string;
        organization: string;
        intent: ContactIntent;
        message: string;
    }>({
        name: "",
        email: "",
        organization: "",
        intent: "Strategic Partnership",
        message: "",
    });

    useEffect(() => {
        const handleIntentEvent = (event: Event) => {
            const custom = event as CustomEvent<{ intent: ContactIntent; note?: string }>;
            if (custom.detail?.intent) {
                setSubmitted(false);
                setFormData((prev) => ({ ...prev, intent: custom.detail.intent }));
                setPrefillBadge(custom.detail.note || custom.detail.intent);
                window.setTimeout(() => setPrefillBadge(""), 3500);
            }
        };
        window.addEventListener(CONTACT_INTENT_EVENT, handleIntentEvent);
        return () => window.removeEventListener(CONTACT_INTENT_EVENT, handleIntentEvent);
    }, []);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText("officialnsanapay@gmail.com");
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setErrorMessage("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error("Failed to send message.");
            }

            setSubmitted(true);
        } catch {
            const subject = `[${formData.intent}] Inquiry from ${formData.name}`;
            const body = `Name: ${formData.name}\nEmail: ${formData.email}\nOrganization: ${formData.organization}\n\nMessage: ${formData.message}`;
            window.location.href = `mailto:officialnsanapay@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            setErrorMessage("Could not send directly via server; opened your email client instead.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="py-24 sm:py-32 bg-surface-soft dark:bg-surface-dark-soft">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
                    <div className="lg:col-span-5">
                        <SectionHeading
                            align="left"
                            eyebrow="Connect Directly"
                            title="Get in touch"
                            description="Have recyclables to list at scale, want to join as a vendor or haulage partner, or discuss investment? Our desk responds within one business day."
                        />

                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_CONFIG}
                            transition={{ duration: 0.6, delay: 0.1, ease: EASE_ENTER }}
                            className="mt-9 space-y-4"
                        >
                            <div className="p-6 rounded-3xl bg-white dark:bg-surface-dark-card dark-surface-sheen flex items-center justify-between gap-4">
                                <div className="min-w-0">
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted dark:text-[#7E9186]">
                                        Official Email
                                    </p>
                                    <a
                                        href="mailto:officialnsanapay@gmail.com"
                                        className="mt-1 inline-block text-sm sm:text-[15px] font-semibold text-ink dark:text-white hover:text-forest dark:hover:text-brand-bright transition-colors break-all"
                                    >
                                        officialnsanapay@gmail.com
                                    </a>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                                        copied
                                            ? "bg-brand text-white"
                                            : "bg-surface-soft dark:bg-surface-dark-elevated text-ink dark:text-[#DCE4DF] hover:bg-forest hover:text-white dark:hover:bg-brand"
                                    }`}
                                >
                                    {copied ? "Copied ✓" : "Copy"}
                                </button>
                            </div>

                            <div className="p-6 rounded-3xl bg-white dark:bg-surface-dark-card dark-surface-sheen space-y-4">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted dark:text-[#7E9186]">
                                    Direct Telephone
                                </p>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-ink-secondary dark:text-[#9CAEA4]">Project Manager</span>
                                    <a
                                        href="tel:+2347087205205"
                                        className="font-semibold text-forest dark:text-brand-bright hover:underline tabular-nums"
                                    >
                                        +234 708 720 5205
                                    </a>
                                </div>
                                <div className="flex items-center justify-between text-sm pt-2">
                                    <span className="text-ink-secondary dark:text-[#9CAEA4]">Co-Founder</span>
                                    <a
                                        href="tel:+2348168451258"
                                        className="font-semibold text-forest dark:text-brand-bright hover:underline tabular-nums"
                                    >
                                        +234 816 845 1258
                                    </a>
                                </div>
                            </div>

                            <div className="p-6 rounded-3xl bg-white dark:bg-surface-dark-card dark-surface-sheen flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted dark:text-[#7E9186]">
                                        Headquarters
                                    </p>
                                    <p className="mt-1 text-sm sm:text-[15px] font-semibold text-ink dark:text-white">
                                        Akwa Ibom State, Nigeria
                                    </p>
                                </div>
                                <a
                                    href="https://www.facebook.com/share/19VCg7nqsa/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 rounded-full bg-surface-soft dark:bg-surface-dark-elevated text-xs font-semibold text-forest dark:text-brand-bright hover:bg-forest hover:text-white dark:hover:bg-brand transition-colors whitespace-nowrap"
                                >
                                    Facebook &rarr;
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.65, delay: 0.08, ease: EASE_ENTER }}
                        className="lg:col-span-7"
                    >
                        <div className="bg-white dark:bg-surface-dark-card dark-surface-sheen p-7 sm:p-10 lg:p-11 rounded-[32px]">
                            <AnimatePresence mode="wait">
                                {submitted ? (
                                    <motion.div
                                        key="submitted"
                                        initial={{ opacity: 0, scale: 0.96 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.96 }}
                                        transition={{ duration: 0.35, ease: EASE_ENTER }}
                                        className="py-16 text-center"
                                    >
                                        <div className="w-16 h-16 rounded-full bg-brand-light dark:bg-brand/20 text-forest dark:text-brand-bright flex items-center justify-center mx-auto mb-5">
                                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <h3 className="font-display text-2xl font-bold text-ink dark:text-white">
                                            Message received
                                        </h3>
                                        <p className="text-[15px] text-ink-secondary dark:text-[#9CAEA4] mt-2.5 max-w-sm mx-auto leading-relaxed">
                                            Thank you for reaching out. Someone from the NsanaPay team will reply
                                            within one business day.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setSubmitted(false)}
                                            className="mt-7 px-6 py-3 rounded-full text-xs font-semibold bg-surface-soft dark:bg-surface-dark-elevated text-ink dark:text-white hover:bg-forest hover:text-white dark:hover:bg-brand transition-colors cursor-pointer"
                                        >
                                            Send Another Inquiry
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onSubmit={handleSubmit}
                                        className="space-y-6"
                                    >
                                        {/* Interactive borderless pill intent selector */}
                                        <div>
                                            <div className="flex items-center justify-between gap-2 mb-2.5">
                                                <span className="text-xs font-semibold text-ink-secondary dark:text-[#A9B9B0]">
                                                    What can we help you with?
                                                </span>
                                                <AnimatePresence>
                                                    {prefillBadge && (
                                                        <motion.span
                                                            initial={{ opacity: 0, y: -4 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            exit={{ opacity: 0 }}
                                                            className="text-[11px] font-semibold text-brand dark:text-brand-bright"
                                                        >
                                                            Selected: {prefillBadge}
                                                        </motion.span>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Inquiry type">
                                                {CONTACT_INTENTS.map((item) => {
                                                    const active = formData.intent === item.value;
                                                    return (
                                                        <button
                                                            key={item.value}
                                                            type="button"
                                                            role="radio"
                                                            aria-checked={active}
                                                            onClick={() =>
                                                                setFormData({ ...formData, intent: item.value })
                                                            }
                                                            className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                                                                active
                                                                    ? "bg-forest dark:bg-brand text-white shadow-subtle"
                                                                    : "bg-field dark:bg-surface-dark-elevated text-ink-secondary dark:text-[#A0B1A7] hover:text-ink dark:hover:text-white"
                                                            }`}
                                                        >
                                                            {item.label}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label htmlFor="contact-name" className={labelClass}>
                                                    Full Name *
                                                </label>
                                                <input
                                                    id="contact-name"
                                                    type="text"
                                                    required
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    placeholder="e.g. Victor Ekanem"
                                                    className={fieldClass}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="contact-email" className={labelClass}>
                                                    Email Address *
                                                </label>
                                                <input
                                                    id="contact-email"
                                                    type="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    placeholder="name@company.com"
                                                    className={fieldClass}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="contact-org" className={labelClass}>
                                                Business or Organization (optional)
                                            </label>
                                            <input
                                                id="contact-org"
                                                type="text"
                                                value={formData.organization}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, organization: e.target.value })
                                                }
                                                placeholder="Company, shop, hotel, restaurant, or individual"
                                                className={fieldClass}
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="contact-message" className={labelClass}>
                                                Message *
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                rows={4}
                                                required
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                placeholder="Tell us about your materials, pickup needs, or partnership idea..."
                                                className={`${fieldClass} resize-none`}
                                            />
                                        </div>

                                        {errorMessage && (
                                            <p className="text-xs font-medium text-accent-amber dark:text-accent-amber-bright">
                                                {errorMessage}
                                            </p>
                                        )}

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full py-4 rounded-full text-[15px] font-semibold bg-forest hover:bg-forest-deep dark:bg-brand dark:hover:bg-brand-dark disabled:opacity-50 text-white shadow-card hover:shadow-card-hover transition-all duration-250 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                                        >
                                            {loading ? (
                                                <>
                                                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                    Sending...
                                                </>
                                            ) : (
                                                "Submit Inquiry"
                                            )}
                                        </button>
                                        <p className="text-[11.5px] text-ink-muted dark:text-[#7E9186] text-center">
                                            We reply within one business day. Your details stay confidential.
                                        </p>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
