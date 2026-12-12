"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { type CSSProperties, type ReactNode, useState } from "react";

import { PixelArrow } from "./ProjectShowcase";
import { ToolIcons } from "./Tools";
import { useScrollSelect } from "./useScrollSelect";
import type { VibeProject } from "./VibeCard";
import { ctaText, DOTTED, figtree, FRAME, linkProps, READ, SUBTLE } from "./vibeShared";

const EASE = [0.23, 1, 0.32, 1] as const;

export function VibeList({
    projects,
    scroll = false,
    header,
}: {
    projects: VibeProject[];
    scroll?: boolean;
    header?: ReactNode;
}) {
    const [on, setOn] = useState(0);
    const { track, pinned, pick } = useScrollSelect(projects.length, setOn);
    const choose = scroll ? pick : setOn;
    const reduce = useReducedMotion();
    const active = projects[on];

    const body = (
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] md:gap-12">
            <ul className="grid min-w-0 md:order-2">
                {projects.map((p, i) => {
                    const open = i === on;
                    return (
                        <li key={p.slug} className={`${DOTTED} last:border-b-0`}>
                            <button
                                type="button"
                                aria-expanded={open}
                                aria-controls={`vibe-list-${p.slug}`}
                                onClick={() => choose(i)}
                                className="flex w-full items-center gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                            >
                                <span
                                    aria-hidden="true"
                                    className="grid w-6 shrink-0 place-items-center"
                                >
                                    {open ? (
                                        <PixelArrow className="block size-6" />
                                    ) : (
                                        <span className="label tabular-nums max-md:hidden">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                    )}
                                </span>
                                <span
                                    className={`font-serif leading-tight transition-colors duration-200 ${open ? "text-[24px] text-head md:text-[26px]" : "text-[20px] text-muted-foreground md:text-[21px]"}`}
                                >
                                    {p.name}
                                </span>
                            </button>
                            <div
                                id={`vibe-list-${p.slug}`}
                                className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                            >
                                <div className="overflow-hidden" inert={!open}>
                                    <div className="grid gap-4 pb-5 md:pl-10">
                                        <p className={`${figtree.variable} ${READ}`}>{p.line}</p>
                                        <ToolIcons tools={p.tools} />
                                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                                            <span className="label whitespace-nowrap">
                                                {p.tags[0]}
                                            </span>
                                            <a href={p.href} {...linkProps(p)} className={SUBTLE}>
                                                {ctaText(p)}
                                            </a>
                                        </div>
                                        <div className={`${FRAME} md:hidden`}>
                                            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                                                {open && (
                                                    <Image
                                                        src={p.img}
                                                        alt={`${p.name}: project preview`}
                                                        fill
                                                        sizes="100vw"
                                                        className="object-cover"
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>
            <div aria-hidden="true" className="relative hidden aspect-[4/3] md:order-1 md:block">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={active.slug}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="absolute inset-0 grid place-items-center"
                    >
                        <div className={`w-full ${FRAME}`}>
                            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                                <Image
                                    src={active.img}
                                    alt=""
                                    fill
                                    sizes="(min-width: 768px) 560px, 100vw"
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );

    if (!scroll)
        return (
            <div className="grid gap-10">
                {header}
                {body}
            </div>
        );

    return (
        <div
            ref={track}
            style={
                {
                    "--steps": projects.length,
                    "--body-h": "480px",
                    "--pin": "15svh",
                } as CSSProperties
            }
            className="md:h-[calc(var(--body-h)+var(--steps)*40svh)]"
        >
            <div ref={pinned} className="grid gap-10 md:sticky md:top-[var(--pin)]">
                {header}
                {body}
            </div>
        </div>
    );
}
