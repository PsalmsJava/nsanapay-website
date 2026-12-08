"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const footerLinks = {
    Platform: [
        { label: "How It Works", href: "#solution" },
        { label: "What We Trade", href: "#materials" },
        { label: "Who Uses It", href: "#ecosystem" },
        { label: "Mobile App", href: "#app-preview" },
    ],
    Company: [
        { label: "About Us", href: "#about" },
        { label: "Team", href: "#team" },
        { label: "FAQ", href: "#faq" },
        { label: "Partner With Us", href: "#partner" },
    ],
};

export const Footer = () => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
            const currentScroll = window.scrollY;
            setScrollProgress(totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-[#050E0A] text-[#95A79D] pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14">
                    <div className="md:col-span-5">
                        <Link href="/" className="flex items-center gap-2.5 w-fit group" aria-label="NsanaPay home">
                            <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-white flex items-center justify-center p-0.5 transition-transform duration-300 group-hover:scale-105">
                                <Image
                                    src="/logo.png"
                                    alt="NsanaPay Logo"
                                    width={36}
                                    height={36}
                                    className="object-contain w-full h-full"
                                />
                            </div>
                            <span className="font-display text-xl font-bold tracking-[-0.025em] text-white">
                                Nsana<span className="text-brand-bright">Pay</span>
                            </span>
                        </Link>
                        <p className="mt-5 text-[14.5px] max-w-sm leading-[1.7] text-[#8E9F95] prose-justify">
                            Turning everyday plastic bottles, cans, paper, and glass into verified income —
                            with escrow protection and integrated haulage across Nigeria.
                        </p>
                        <div className="mt-7 flex items-center gap-2.5">
                            <a
                                href="https://www.facebook.com/share/19VCg7nqsa/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="NsanaPay on Facebook"
                                className="w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center hover:bg-brand hover:text-white transition-colors duration-200"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07z" />
                                </svg>
                            </a>
                            <a
                                href="mailto:officialnsanapay@gmail.com"
                                aria-label="Email NsanaPay"
                                className="w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center hover:bg-brand hover:text-white transition-colors duration-200"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.9}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l9 6 9-6M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
                                </svg>
                            </a>
                            <a
                                href="tel:+2347087205205"
                                aria-label="Call NsanaPay"
                                className="w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center hover:bg-brand hover:text-white transition-colors duration-200"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.9}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.3a1 1 0 01.96.73l1 3.5a1 1 0 01-.45 1.06l-1.4.93a12.05 12.05 0 005.4 5.4l.93-1.4a1 1 0 011.06-.45l3.5 1a1 1 0 01.73.96V19a2 2 0 01-2 2h-1C9.16 21 3 14.84 3 7V5z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {Object.entries(footerLinks).map(([heading, links]) => (
                        <div key={heading} className="md:col-span-2">
                            <p className="font-semibold text-white uppercase text-[11px] tracking-[0.16em]">
                                {heading}
                            </p>
                            <ul className="mt-5 space-y-3 text-sm">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href} className="hover:text-white transition-colors duration-200">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    <div className="md:col-span-3">
                        <p className="font-semibold text-white uppercase text-[11px] tracking-[0.16em]">Contact</p>
                        <ul className="mt-5 space-y-3 text-sm">
                            <li>
                                <a href="mailto:officialnsanapay@gmail.com" className="hover:text-white transition-colors break-all">
                                    officialnsanapay@gmail.com
                                </a>
                            </li>
                            <li>
                                <a href="tel:+2347087205205" className="hover:text-white transition-colors tabular-nums">
                                    +234 708 720 5205
                                </a>
                            </li>
                            <li>
                                <a href="tel:+2348168451258" className="hover:text-white transition-colors tabular-nums">
                                    +234 816 845 1258
                                </a>
                            </li>
                            <li className="text-[#697B71]">Akwa Ibom State, Nigeria</li>
                        </ul>
                    </div>
                </div>

                <div className="h-px w-full bg-white/[0.07]" aria-hidden />

                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#73857B]">
                    <p>&copy; 2026 NsanaPay Technologies. All rights reserved.</p>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        aria-label="Back to top"
                        className="flex items-center gap-2.5 text-[#C3CFC8] hover:text-white transition-colors group cursor-pointer"
                    >
                        <span>Back to top</span>
                        <div className="relative w-8 h-8">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36" aria-hidden>
                                <path
                                    className="text-white/10"
                                    strokeWidth="2.6"
                                    stroke="currentColor"
                                    fill="none"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                />
                                <path
                                    className="text-brand-bright transition-all duration-150"
                                    strokeDasharray={`${scrollProgress}, 100`}
                                    strokeWidth="2.6"
                                    strokeLinecap="round"
                                    stroke="currentColor"
                                    fill="none"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                />
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-[10px] group-hover:-translate-y-0.5 transition-transform">
                                &uarr;
                            </span>
                        </div>
                    </button>
                </div>
            </div>
        </footer>
    );
};
