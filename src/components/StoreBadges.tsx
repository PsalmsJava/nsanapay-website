"use client";

import React from "react";

interface StoreBadgesProps {
    tone?: "dark" | "light";
    href?: string;
    onBadgeClick?: () => void;
    compact?: boolean;
}

export const StoreBadges = ({
    tone = "dark",
    href = "#app-preview",
    onBadgeClick,
    compact = false,
}: StoreBadgesProps) => {
    const isDark = tone === "dark";
    const cardCls = isDark
        ? "bg-[#132018] hover:bg-[#192B21] text-white shadow-subtle"
        : "bg-white hover:bg-surface-soft text-ink shadow-subtle";
    const subCls = isDark ? "text-white/65" : "text-ink-muted";
    const badgeTagCls = isDark
        ? "bg-white/10 text-brand-bright"
        : "bg-brand-light text-forest";

    const padCls = compact ? "px-4 py-2.5 gap-3" : "px-5 py-3 gap-3.5";

    const content = (store: "play" | "apple") => (
        <>
            {store === "play" ? (
                <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" aria-hidden>
                    <path
                        fill="#34A853"
                        d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 01-.41-1.132V2.946c0-.43.153-.83.41-1.132z"
                    />
                    <path
                        fill="#FBBC04"
                        d="M17.204 8.589L13.793 12l3.411 3.411 3.854-2.189c.69-.392.69-1.052 0-1.444l-3.854-3.189z"
                    />
                    <path
                        fill="#EA4335"
                        d="M17.204 15.411L13.793 12 3.61 22.186c.38.436.995.595 1.663.216l11.931-6.991z"
                    />
                    <path
                        fill="#4285F4"
                        d="M3.61 1.814L13.793 12l3.411-3.411L5.273 1.598c-.668-.379-1.283-.22-1.663.216z"
                    />
                </svg>
            ) : (
                <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                </svg>
            )}
            <div className="text-left leading-tight">
                <span className={`block text-[10px] font-medium uppercase tracking-[0.09em] ${subCls}`}>
                    Coming soon on
                </span>
                <span className="block font-display text-[15px] font-bold tracking-tight mt-0.5">
                    {store === "play" ? "Google Play" : "App Store"}
                </span>
            </div>
            <span
                className={`ml-1 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide ${badgeTagCls}`}
            >
                Soon
            </span>
        </>
    );

    if (onBadgeClick) {
        return (
            <div className="flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    onClick={onBadgeClick}
                    className={`inline-flex items-center rounded-2xl transition-all duration-250 hover:-translate-y-0.5 cursor-pointer ${padCls} ${cardCls}`}
                >
                    {content("play")}
                </button>
                <button
                    type="button"
                    onClick={onBadgeClick}
                    className={`inline-flex items-center rounded-2xl transition-all duration-250 hover:-translate-y-0.5 cursor-pointer ${padCls} ${cardCls}`}
                >
                    {content("apple")}
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-wrap items-center gap-3">
            <a
                href={href}
                className={`inline-flex items-center rounded-2xl transition-all duration-250 hover:-translate-y-0.5 ${padCls} ${cardCls}`}
            >
                {content("play")}
            </a>
            <a
                href={href}
                className={`inline-flex items-center rounded-2xl transition-all duration-250 hover:-translate-y-0.5 ${padCls} ${cardCls}`}
            >
                {content("apple")}
            </a>
        </div>
    );
};
