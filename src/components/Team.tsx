"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { EASE_ENTER, VIEWPORT_CONFIG } from "./MotionPrimitives";

interface TeamMember {
    name: string;
    role: string;
    initials: string;
    bio: string;
    phone: string;
    avatarBg: string;
    linkedin?: string;
}

const teamMembers: TeamMember[] = [
    {
        name: "Project Lead",
        role: "Project Manager",
        initials: "PM",
        bio: "Leading field operations, haulage dispatch coordination, vendor onboarding, and rollout partnerships across Akwa Ibom State.",
        phone: "+234 708 720 5205",
        avatarBg: "bg-forest text-white",
        linkedin: "https://linkedin.com",
    },
    {
        name: "Co-Founder",
        role: "Co-Founder & Executive Lead",
        initials: "CF",
        bio: "Driving corporate strategy, institutional partnerships, software platform architecture, and investor relations.",
        phone: "+234 816 845 1258",
        avatarBg: "bg-forest-mid text-white",
        linkedin: "https://linkedin.com",
    },
];

export const Team = () => {
    return (
        <section id="team" className="py-24 sm:py-32 bg-surface-soft dark:bg-surface-dark-soft">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <SectionHeading
                    eyebrow="Leadership"
                    title="Meet the team behind the rollout"
                    description="A grounded Nigerian team solving recyclable recovery and logistics from the street level up."
                />

                <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-3xl mx-auto">
                    {teamMembers.map((member, i) => (
                        <motion.article
                            key={member.role}
                            initial={{ opacity: 0, y: 22 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_CONFIG}
                            transition={{ duration: 0.6, delay: i * 0.1, ease: EASE_ENTER }}
                            className="group rounded-[28px] p-8 sm:p-9 bg-white dark:bg-surface-dark-card dark-surface-sheen hover:shadow-card-hover transition-all duration-350 hover:-translate-y-1 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center gap-4">
                                    <div
                                        className={`w-14 h-14 rounded-2xl ${member.avatarBg} flex items-center justify-center font-display text-lg font-bold tracking-tight shrink-0 transition-transform duration-300 group-hover:scale-105`}
                                    >
                                        {member.initials}
                                    </div>
                                    <div>
                                        <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-ink dark:text-white">
                                            {member.name}
                                        </h3>
                                        <p className="text-[11px] font-semibold text-brand dark:text-brand-bright uppercase tracking-[0.14em] mt-0.5">
                                            {member.role}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-[15px] text-ink-secondary dark:text-[#9CAEA4] mt-6 leading-[1.68] prose-justify">
                                    {member.bio}
                                </p>
                            </div>

                            <div className="mt-7 pt-5 flex items-center justify-between gap-3 rounded-2xl bg-surface-soft dark:bg-surface-dark-elevated/70 px-4 py-3">
                                <a
                                    href={`tel:${member.phone.replace(/\s+/g, "")}`}
                                    className="text-xs font-semibold text-ink dark:text-[#DCE4DF] hover:text-forest dark:hover:text-brand-bright transition-colors tabular-nums"
                                >
                                    {member.phone}
                                </a>
                                {member.linkedin && (
                                    <a
                                        href={member.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${member.name} on LinkedIn`}
                                        className="text-ink-muted dark:text-[#7E9186] hover:text-forest dark:hover:text-brand-bright transition-colors"
                                    >
                                        <svg className="w-[17px] h-[17px]" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
                                        </svg>
                                    </a>
                                )}
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};
