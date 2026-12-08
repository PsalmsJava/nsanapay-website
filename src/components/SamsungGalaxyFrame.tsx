"use client";

import React from "react";
import Image from "next/image";

interface SamsungGalaxyFrameProps {
    src: string;
    alt: string;
    priority?: boolean;
    className?: string;
}

/**
 * Realistic Samsung Galaxy S20 hardware chassis (Infinity-O centered punch-hole,
 * ultra-thin curved glass bezels, brushed Cosmic Graphite frame, and right-edge buttons).
 */
export function SamsungGalaxyFrame({
    src,
    alt,
    priority = false,
    className = "",
}: SamsungGalaxyFrameProps) {
    return (
        <div className={`relative select-none ${className}`}>
            {/* Right-side Samsung volume rocker & power key */}
            <div
                className="pointer-events-none absolute -right-[3px] top-[20%] w-[3.5px] h-14 rounded-r-[3px] bg-gradient-to-b from-[#49524D] via-[#2C332F] to-[#49524D]"
                aria-hidden
            />
            <div
                className="pointer-events-none absolute -right-[3px] top-[34%] w-[3.5px] h-7 rounded-r-[3px] bg-gradient-to-b from-[#49524D] via-[#2C332F] to-[#49524D]"
                aria-hidden
            />

            {/* Brushed Graphite Aluminum Frame */}
            <div
                className="relative rounded-[32px] sm:rounded-[34px] p-[6px] sm:p-[7px] shadow-phone"
                style={{
                    background:
                        "linear-gradient(145deg, #323935 0%, #161B18 35%, #111513 70%, #2C332F 100%)",
                    boxShadow:
                        "0 24px 52px -14px rgba(6, 28, 16, 0.34), 0 6px 16px -4px rgba(6, 28, 16, 0.14), inset 0 0 0 1px rgba(255,255,255,0.13)",
                }}
            >
                <div className="relative rounded-[26px] sm:rounded-[28px] overflow-hidden bg-[#060908] p-[2px]">
                    {/* Micro earpiece slit */}
                    <div
                        className="absolute top-[2px] left-1/2 -translate-x-1/2 z-30 w-10 h-[2px] rounded-full bg-[#242B27]"
                        aria-hidden
                    />

                    {/* Dynamic AMOLED 20:9 Display */}
                    <div className="relative rounded-[24px] sm:rounded-[26px] overflow-hidden bg-[#0A110E] aspect-[497/982]">
                        {/* Centered Infinity-O circular punch-hole camera */}
                        <div
                            className="absolute top-[9px] left-1/2 -translate-x-1/2 z-30 w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] rounded-full bg-[#050807] flex items-center justify-center"
                            style={{
                                boxShadow:
                                    "0 0 0 1.5px rgba(28, 36, 32, 0.9), inset 0 1px 1px rgba(255,255,255,0.12)",
                            }}
                            aria-hidden
                        >
                            <span className="w-[4px] h-[4px] rounded-full bg-[#1C3847]" />
                        </div>

                        {/* Subtle curved-edge display specular highlights */}
                        <div
                            className="pointer-events-none absolute inset-y-0 left-0 w-3 z-20"
                            style={{
                                background:
                                    "linear-gradient(to right, rgba(255,255,255,0.09), transparent)",
                            }}
                            aria-hidden
                        />
                        <div
                            className="pointer-events-none absolute inset-y-0 right-0 w-3 z-20"
                            style={{
                                background:
                                    "linear-gradient(to left, rgba(255,255,255,0.07), transparent)",
                            }}
                            aria-hidden
                        />

                        <Image
                            src={src}
                            alt={alt}
                            width={497}
                            height={982}
                            priority={priority}
                            sizes="(max-width: 768px) 62vw, 270px"
                            className="w-full h-full object-cover object-top"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
