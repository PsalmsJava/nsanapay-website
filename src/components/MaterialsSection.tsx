"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { EASE_ENTER, Parallax, VIEWPORT_CONFIG } from "./MotionPrimitives";
import { navigateToContactWithIntent } from "@/lib/contactIntent";

interface MaterialGuideItem {
    id: string;
    code: string;
    name: string;
    unit: string;
    tagline: string;
    examples: string[];
    prepTip: string;
    buyers: string;
    sampleLot: string;
}

const materialGuide: MaterialGuideItem[] = [
    {
        id: "plastic",
        code: "PET 01",
        name: "Plastic Bottles",
        unit: "Sold per kg or filled sack",
        tagline:
            "Water, carbonated soft-drink, and juice bottles that pile up every day across households, schools, offices, shops, and hospitality venues — sorted cleanly so they never clog urban drains.",
        examples: [
            "Table water & bottled water PET bottles",
            "Soda, malt & energy drink plastic bottles",
            "Clear and green juice bottles (caps stay on)",
        ],
        prepTip: "Pour out leftover liquid and bag them together — labels and caps can stay on.",
        buyers: "Plastic recyclers, flake processors, and local aggregators",
        sampleLot: "100–500 kg lots",
    },
    {
        id: "cans",
        code: "ALU",
        name: "Aluminium Cans",
        unit: "Sold per kg or compressed bag",
        tagline:
            "Beverage cans collected from homes, events, offices, restaurants, bars, and hotels. Aluminium can be recycled indefinitely without losing metal quality.",
        examples: [
            "Malt & carbonated soft-drink cans",
            "Energy drink, beer & stout cans",
            "Bulk event, shop & business can sacks",
        ],
        prepTip: "Empty remaining liquid and lightly flatten if you need extra storage space.",
        buyers: "Metal aggregators, foundries, and aluminium smelters",
        sampleLot: "50–200 kg lots",
    },
    {
        id: "paper",
        code: "PAP",
        name: "Paper & Cardboard",
        unit: "Sold per kg or tied bundle",
        tagline:
            "Dry corrugated delivery cartons and clean paper stacks from supermarkets, offices, warehouses, restaurants, schools, and homes — kept out of damp refuse heaps.",
        examples: [
            "Shop, office & warehouse delivery cartons",
            "E-commerce & supermarket packaging boxes",
            "Clean office sheets, old books & newspapers",
        ],
        prepTip: "Flatten boxes and store away from rain or food grease so fibers stay dry.",
        buyers: "Paper mills, egg-crate makers, and packaging recyclers",
        sampleLot: "50 kg+ bundles",
    },
    {
        id: "glass",
        code: "GLS",
        name: "Glass Bottles",
        unit: "Sold per unit count or crate",
        tagline:
            "Intact beverage, malt, wine, and condiment glass bottles that returnable bottle vendors buy for reuse or glass processors crush into fresh cullet.",
        examples: [
            "Returnable beverage, malt & stout bottles",
            "Wine, spirit & mixer glass bottles",
            "Clean condiment & beverage glass jars",
        ],
        prepTip: "Keep bottles intact in crates or sturdy cartons so reuse buyers pay top value.",
        buyers: "Beverage bottle reuse merchants and glass cullet processors",
        sampleLot: "100–250 unit lots",
    },
    {
        id: "hdpe",
        code: "HDPE / MIX",
        name: "Kegs, Plastics & Scrap",
        unit: "Sold per kg or bulk batch",
        tagline:
            "Thick household and business containers, plastic crates, clean shrink-wrap nylon, and light metal scrap that pile up in storerooms, kitchens, and workshops.",
        examples: [
            "Empty vegetable oil & detergent jerrycans",
            "Shampoo, bleach & toiletry HDPE bottles",
            "Clean shrink-wrap nylon & light metal scrap",
        ],
        prepTip: "Give oily or soapy containers a quick rinse and group hard plastics separately.",
        buyers: "Pellet manufacturers, plastic molders, and scrap buyers",
        sampleLot: "Bulk bags & mixed lots",
    },
];

const secondaryVisualCards = [
    {
        id: "paper",
        code: "PAP",
        title: "Paper & Cardboard",
        unit: "Per kg or tied bundle",
        bg: "bg-[#F4EFE4] dark:bg-[#161B15]",
        desc: "Delivery cartons, packaging trays, shipping boxes, and clean office paper from shops, offices, warehouses, and homes.",
        chips: ["Keep dry", "Flatten cartons", "50 kg+ bundles"],
        visual: (
            <svg viewBox="0 0 240 150" className="w-48 h-32 mx-auto" fill="none" aria-hidden>
                <ellipse cx="120" cy="134" rx="74" ry="7" fill="#132018" fillOpacity="0.08" />
                <rect x="48" y="96" width="144" height="32" rx="4" fill="#C9A87C" />
                <rect x="48" y="96" width="144" height="7" rx="2" fill="#B59163" />
                <path d="M56 112h128" stroke="#A68255" strokeWidth="1.5" strokeDasharray="4 4" />
                <rect x="58" y="68" width="124" height="28" rx="4" fill="#D9BD96" />
                <rect x="58" y="68" width="124" height="6" rx="2" fill="#C6A67D" />
                <rect x="70" y="42" width="100" height="26" rx="4" fill="#ECE7DC" />
                <rect x="70" y="42" width="100" height="5" rx="2" fill="#DED7C8" />
                <path d="M120 38v92" stroke="#0B4228" strokeWidth="2.2" />
                <circle cx="120" cy="40" r="4" fill="#0B4228" />
            </svg>
        ),
    },
    {
        id: "glass",
        code: "GLS",
        title: "Glass Bottles",
        unit: "Per crate or unit count",
        bg: "bg-[#E9EFE9] dark:bg-[#111D17]",
        desc: "Intact beverage, malt, wine, and sauce bottles saved for bottle reuse buyers and glass processors.",
        chips: ["Keep intact", "In crates", "100–250 units"],
        visual: (
            <svg viewBox="0 0 240 150" className="w-48 h-32 mx-auto" fill="none" aria-hidden>
                <ellipse cx="120" cy="134" rx="70" ry="7" fill="#132018" fillOpacity="0.08" />
                <path
                    d="M78 34h12v14l9 15v56a4 4 0 01-4 4H73a4 4 0 01-4-4V63l9-15V34z"
                    fill="#B97B35"
                    fillOpacity="0.88"
                />
                <rect x="77" y="30" width="14" height="5" rx="2" fill="#7D4F1D" />
                <path d="M75 68v46" stroke="#FDF3DC" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
                <path
                    d="M113 24h14v16l10 17v62a4 4 0 01-4 4h-26a4 4 0 01-4-4V57l10-17V24z"
                    fill="#145937"
                    fillOpacity="0.92"
                />
                <rect x="112" y="20" width="16" height="5" rx="2" fill="#072919" />
                <path d="M110 62v52" stroke="#E8F5EE" strokeOpacity="0.42" strokeWidth="2.8" strokeLinecap="round" />
                <path
                    d="M150 38h12v13l8 14v54a4 4 0 01-4 4h-20a4 4 0 01-4-4V65l8-14V38z"
                    fill="#5F8D74"
                    fillOpacity="0.82"
                />
                <rect x="149" y="34" width="14" height="5" rx="2" fill="#325542" />
                <path d="M148 70v43" stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="2.2" strokeLinecap="round" />
                <rect x="56" y="102" width="128" height="28" rx="4" fill="#D5C6AE" />
                <path d="M56 116h128" stroke="#BBA98D" strokeWidth="2" />
            </svg>
        ),
    },
    {
        id: "hdpe",
        code: "HDPE",
        title: "Kegs, Plastics & Scrap",
        unit: "Per kg or bulk lot",
        bg: "bg-[#EFECE4] dark:bg-[#171B17]",
        desc: "Empty cooking oil & detergent jerrycans, plastic crates, clean nylon wraps, and light metal scrap.",
        chips: ["Quick rinse", "Caps ok", "Bulk bags"],
        visual: (
            <svg viewBox="0 0 240 150" className="w-48 h-32 mx-auto" fill="none" aria-hidden>
                <ellipse cx="120" cy="134" rx="68" ry="7" fill="#132018" fillOpacity="0.08" />
                <path
                    d="M72 46a10 10 0 0110-10h42a10 10 0 0110 10v72a8 8 0 01-8 8H80a8 8 0 01-8-8V46z"
                    fill="#D49A3A"
                />
                <rect x="104" y="46" width="18" height="24" rx="6" fill="#EFECE4" />
                <rect x="78" y="28" width="16" height="8" rx="2.5" fill="#0B4228" />
                <path d="M80 88h46M80 102h46" stroke="#BA8125" strokeWidth="2.2" strokeLinecap="round" />
                <path
                    d="M148 56a6 6 0 016-6h20a6 6 0 016 6v62a6 6 0 01-6 6h-20a6 6 0 01-6-6V56z"
                    fill="#00A86B"
                    fillOpacity="0.82"
                />
                <rect x="157" y="42" width="14" height="8" rx="2" fill="#072919" />
            </svg>
        ),
    },
];

const loadMatches = [
    {
        id: "home",
        label: "Home bags (~15–40 kg)",
        vehicle: "Dispatch Bike or Keke",
        note: "Quick doorstep pickup right from your compound or hostel.",
    },
    {
        id: "business",
        label: "Business batch (~100–250 kg)",
        vehicle: "Keke Cargo or Pickup Van",
        note: "Scheduled weekly or post-weekend collection from offices, shops & venues.",
    },
    {
        id: "bulk",
        label: "Warehouse / Bulk (500 kg+)",
        vehicle: "Dedicated Haulage Truck",
        note: "Direct bulk haulage straight to verified regional off-takers.",
    },
];

export const MaterialsSection = () => {
    const [selectedId, setSelectedId] = useState<string>("plastic");
    const [loadIdx, setLoadIdx] = useState<number>(1);
    const activeMat = materialGuide.find((m) => m.id === selectedId) ?? materialGuide[0];
    const activeLoad = loadMatches[loadIdx];

    const jumpToGuide = (id: string) => {
        setSelectedId(id);
        const guideEl = document.getElementById("listing-guide");
        guideEl?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    return (
        <section id="materials" className="py-24 sm:py-32 bg-canvas dark:bg-surface-dark">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <SectionHeading
                        align="left"
                        eyebrow="What You Can List"
                        title="Almost everything dry in your bin has a buyer waiting."
                        description="Instead of dumping bottles, cans, cartons, and glass into drains or paying to haul them away, sort them in minutes and list them directly on NsanaPay."
                    />
                    <motion.button
                        type="button"
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.5, delay: 0.15, ease: EASE_ENTER }}
                        onClick={() => navigateToContactWithIntent("Vendor / Off-taker")}
                        className="group self-start lg:self-end inline-flex items-center gap-2 text-sm font-semibold text-forest dark:text-brand-bright hover:text-brand transition-colors cursor-pointer shrink-0 pb-1"
                    >
                        Source bulk materials as a buyer
                        <svg
                            className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                    </motion.button>
                </div>

                {/* Row 1: Two flagship photography showcases */}
                <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
                    {/* Aluminium Cans */}
                    <motion.article
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.65, ease: EASE_ENTER }}
                        onClick={() => jumpToGuide("cans")}
                        className={`group lg:col-span-7 rounded-[32px] overflow-hidden bg-cream dark:bg-surface-dark-card dark-surface-sheen transition-all duration-400 flex flex-col justify-between cursor-pointer ${
                            selectedId === "cans" ? "shadow-card-hover -translate-y-0.5" : "hover:shadow-card-hover hover:-translate-y-0.5"
                        }`}
                    >
                        <div className="relative bg-cream h-68 sm:h-76 lg:h-[21rem] w-full overflow-hidden">
                            <Image
                                src="/images/aluminium-can.jpg"
                                alt="Close-up of a recyclable metallic aluminium beverage can with condensation droplets"
                                fill
                                sizes="(max-width: 1024px) 100vw, 58vw"
                                className="object-cover object-[36%_center] transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                            />
                            <span className="absolute top-6 left-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-ink text-[11px] font-semibold tracking-wide shadow-subtle">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent-amber-bright" aria-hidden />
                                ALU · High recovery value
                            </span>
                        </div>

                        <div className="p-8 sm:p-10 bg-cream dark:bg-surface-dark-card">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-[-0.025em] text-ink dark:text-white">
                                    Aluminium Cans
                                </h3>
                                <span className="text-xs font-semibold text-forest dark:text-brand-bright">
                                    Per kg or compressed bag
                                </span>
                            </div>
                            <p className="mt-3 text-[15px] text-ink-secondary dark:text-[#9CAEA4] leading-[1.7] max-w-xl prose-justify">
                                Drink, malt, energy, and beer cans collected from homes, offices, events, and
                                hospitality businesses. Infinitely recyclable with steady daily demand from aggregators.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-2">
                                {["Malt & drink cans", "Empty & drained", "50–200 kg lots"].map((chip) => (
                                    <span
                                        key={chip}
                                        className="px-3 py-1 rounded-full bg-white/75 dark:bg-white/[0.06] text-xs font-medium text-ink-secondary dark:text-[#B5C4BB]"
                                    >
                                        {chip}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.article>

                    {/* PET Plastic Bottles */}
                    <motion.article
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.65, delay: 0.1, ease: EASE_ENTER }}
                        onClick={() => jumpToGuide("plastic")}
                        className={`group lg:col-span-5 rounded-[32px] overflow-hidden bg-sage dark:bg-[#102018] dark-surface-sheen transition-all duration-400 flex flex-col justify-between cursor-pointer ${
                            selectedId === "plastic" ? "shadow-card-hover -translate-y-0.5" : "hover:shadow-card-hover hover:-translate-y-0.5"
                        }`}
                    >
                        <div className="relative h-68 sm:h-76 lg:h-[21rem] w-full flex items-center justify-center px-8 pt-10 pb-6 overflow-hidden">
                            <span className="absolute top-6 left-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-surface-dark-card/90 backdrop-blur-sm text-ink dark:text-[#F4F6F3] text-[11px] font-semibold tracking-wide shadow-subtle">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand" aria-hidden />
                                PET 01 · Clear &amp; green
                            </span>

                            <div className="hidden sm:flex flex-col gap-2 absolute right-6 bottom-7 text-right text-[11px] font-medium text-ink-secondary dark:text-[#A3B5AA]">
                                <span className="px-3 py-1 rounded-full bg-white/80 dark:bg-white/[0.06] backdrop-blur-sm">
                                    Drained &amp; bagged
                                </span>
                                <span className="px-3 py-1 rounded-full bg-white/80 dark:bg-white/[0.06] backdrop-blur-sm">
                                    Caps accepted
                                </span>
                            </div>

                            <Parallax offset={10} className="relative h-full flex items-center justify-center">
                                <div className="relative h-54 sm:h-60 lg:h-[16.5rem] flex items-center justify-center">
                                    <Image
                                        src="/images/pet-bottle.png"
                                        alt="Clear empty PET plastic bottle ready for recycling"
                                        width={260}
                                        height={689}
                                        sizes="160px"
                                        className="h-full w-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.05] group-hover:-translate-y-1 drop-shadow-[0_18px_24px_rgba(4,34,18,0.16)]"
                                    />
                                    <div
                                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-3 rounded-full bg-forest/16 dark:bg-black/45 blur-[5px]"
                                        aria-hidden
                                    />
                                </div>
                            </Parallax>
                        </div>

                        <div className="p-8 sm:p-10 bg-sage dark:bg-[#102018]">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-[-0.025em] text-ink dark:text-white">
                                    Plastic Bottles
                                </h3>
                                <span className="text-xs font-semibold text-forest dark:text-brand-bright">
                                    Per kg or filled sack
                                </span>
                            </div>
                            <p className="mt-3 text-[15px] text-ink-secondary dark:text-[#9CAEA4] leading-[1.7] prose-justify">
                                Water, soda, and juice bottles that pile up daily across homes, schools,
                                eateries, and workplaces — kept out of canals and turned into clean payout batches.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-2">
                                {["Water & soda PET", "Caps stay on", "100–500 kg lots"].map((chip) => (
                                    <span
                                        key={chip}
                                        className="px-3 py-1 rounded-full bg-white/75 dark:bg-white/[0.06] text-xs font-medium text-ink-secondary dark:text-[#B5C4BB]"
                                    >
                                        {chip}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.article>
                </div>

                {/* Row 2: Dedicated visual cards for Paper, Glass, and HDPE Kegs */}
                <div className="mt-6 lg:mt-7 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
                    {secondaryVisualCards.map((card, i) => {
                        const isPicked = selectedId === card.id;
                        return (
                            <motion.article
                                key={card.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={VIEWPORT_CONFIG}
                                transition={{ duration: 0.55, delay: i * 0.08, ease: EASE_ENTER }}
                                onClick={() => jumpToGuide(card.id)}
                                className={`group rounded-[28px] overflow-hidden ${card.bg} dark-surface-sheen transition-all duration-350 hover:-translate-y-1 flex flex-col justify-between cursor-pointer ${
                                    isPicked ? "shadow-card-hover -translate-y-1" : "hover:shadow-card-hover"
                                }`}
                            >
                                <div className="relative pt-7 px-6 pb-3 flex flex-col items-center">
                                    <div className="w-full flex items-center justify-between mb-2">
                                        <span className="px-3 py-1 rounded-full bg-white/85 dark:bg-white/[0.07] text-[11px] font-semibold tracking-wider text-ink dark:text-[#DCE4DF]">
                                            {card.code}
                                        </span>
                                        <span className="text-[11px] font-medium text-ink-muted dark:text-[#84968C]">
                                            {card.unit}
                                        </span>
                                    </div>
                                    <div className="w-full py-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                                        {card.visual}
                                    </div>
                                </div>

                                <div className="px-7 pb-7 pt-2">
                                    <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-ink dark:text-white">
                                        {card.title}
                                    </h3>
                                    <p className="mt-2.5 text-[14.5px] text-ink-secondary dark:text-[#9CAEA4] leading-[1.68] prose-justify">
                                        {card.desc}
                                    </p>
                                    <div className="mt-5 flex flex-wrap gap-1.5">
                                        {card.chips.map((c) => (
                                            <span
                                                key={c}
                                                className="px-2.5 py-1 rounded-full bg-white/75 dark:bg-white/[0.06] text-[11px] font-medium text-ink-secondary dark:text-[#B5C4BB]"
                                            >
                                                {c}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                {/* Row 3: Unified Interactive Batch Readiness & Pickup Matcher */}
                <motion.div
                    id="listing-guide"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.65, ease: EASE_ENTER }}
                    className="mt-8 rounded-[32px] bg-surface-soft dark:bg-surface-dark-soft p-6 sm:p-10"
                >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest dark:text-brand-bright">
                                Batch Readiness &amp; Pickup Guide
                            </p>
                            <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-white">
                                Select a material &amp; volume to see prep tips and vehicle match
                            </h3>
                        </div>

                        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Material listing guide">
                            {materialGuide.map((mat) => {
                                const isActive = mat.id === activeMat.id;
                                return (
                                    <motion.button
                                        key={mat.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={() => setSelectedId(mat.id)}
                                        className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer ${
                                            isActive
                                                ? "text-white"
                                                : "bg-white dark:bg-surface-dark-card text-ink-secondary dark:text-[#9CAEA4] hover:text-ink dark:hover:text-white"
                                        }`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="materials-guide-pill"
                                                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                                className="absolute inset-0 rounded-full bg-forest dark:bg-brand shadow-subtle"
                                            />
                                        )}
                                        <span className="relative z-10">{mat.name}</span>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="mt-7 rounded-[26px] bg-white dark:bg-surface-dark-card dark-surface-sheen p-6 sm:p-9">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeMat.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.28, ease: EASE_ENTER }}
                                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                            >
                                <div className="lg:col-span-5">
                                    <div className="flex items-center gap-3">
                                        <span className="px-3 py-1 rounded-full bg-brand-light dark:bg-brand/15 text-forest dark:text-brand-bright text-[11px] font-semibold tracking-wider">
                                            {activeMat.code}
                                        </span>
                                        <span className="text-xs font-medium text-ink-muted dark:text-[#7E9186]">
                                            {activeMat.unit}
                                        </span>
                                    </div>
                                    <h4 className="mt-4 font-display text-2xl font-bold text-ink dark:text-white">
                                        {activeMat.name}
                                    </h4>
                                    <p className="mt-2.5 text-[15px] text-ink-secondary dark:text-[#9CAEA4] leading-[1.7] prose-justify">
                                        {activeMat.tagline}
                                    </p>

                                    <div className="mt-6 rounded-2xl bg-surface-soft dark:bg-surface-dark-elevated p-4">
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted dark:text-[#7E9186]">
                                            Simple Prep Tip
                                        </p>
                                        <p className="mt-1 text-sm text-ink dark:text-[#DCE4DF] leading-relaxed prose-justify">
                                            {activeMat.prepTip}
                                        </p>
                                    </div>
                                </div>

                                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="rounded-2xl bg-surface-soft dark:bg-surface-dark-elevated p-5">
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-forest dark:text-brand-bright">
                                            Common Items Accepted
                                        </p>
                                        <ul className="mt-3.5 space-y-2.5 text-sm text-ink dark:text-[#E1E8E4]">
                                            {activeMat.examples.map((ex) => (
                                                <li key={ex} className="flex items-start gap-2.5">
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" aria-hidden />
                                                    <span>{ex}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="flex flex-col gap-4">
                                        <div className="rounded-2xl bg-surface-soft dark:bg-surface-dark-elevated p-5">
                                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted dark:text-[#7E9186]">
                                                Who Buys This
                                            </p>
                                            <p className="mt-2 text-sm font-medium text-ink dark:text-[#E1E8E4] leading-relaxed prose-justify">
                                                {activeMat.buyers}
                                            </p>
                                        </div>

                                        <div className="rounded-2xl bg-surface-soft dark:bg-surface-dark-elevated p-5 flex items-center justify-between gap-3">
                                            <div>
                                                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted dark:text-[#7E9186]">
                                                    Typical Lot Sizes
                                                </p>
                                                <p className="mt-1 font-display text-base font-bold text-ink dark:text-white">
                                                    {activeMat.sampleLot}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => navigateToContactWithIntent("Businesses & Venues", activeMat.name)}
                                                className="px-4 py-2 rounded-full bg-forest hover:bg-forest-deep dark:bg-brand text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                                            >
                                                List batch
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Pickup & Vehicle Matcher */}
                    <div className="mt-5 rounded-[26px] bg-forest-deep text-white p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
                                Pickup &amp; Vehicle Matcher
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {loadMatches.map((lm, idx) => (
                                    <button
                                        key={lm.id}
                                        type="button"
                                        onClick={() => setLoadIdx(idx)}
                                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                                            loadIdx === idx
                                                ? "bg-white text-forest-deep"
                                                : "bg-white/10 text-white/80 hover:bg-white/15"
                                        }`}
                                    >
                                        {lm.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeLoad.id}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.22, ease: EASE_ENTER }}
                                className="lg:text-right"
                            >
                                <p className="text-[11px] uppercase tracking-[0.12em] text-white/60">
                                    Matched Haulage Class
                                </p>
                                <p className="mt-1 font-display text-lg font-bold text-accent-amber-bright">
                                    {activeLoad.vehicle}
                                </p>
                                <p className="mt-0.5 text-xs text-white/75">{activeLoad.note}</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
