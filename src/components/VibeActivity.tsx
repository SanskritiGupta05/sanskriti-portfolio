"use client";

import { motion, useReducedMotion } from "motion/react";
import { type CSSProperties, type KeyboardEvent, type ReactNode, useState } from "react";

import { Pixel, type PixelName } from "./about/pixel";
import { ToolIcons } from "./Tools";
import { useScrollSelect } from "./useScrollSelect";
import type { VibeProject } from "./VibeCard";
import { ctaText, figtree, FRAME, linkProps, READ, SUBTLE } from "./vibeShared";
import { Shot } from "./VibeShot";

const EASE = [0.23, 1, 0.32, 1] as const;
const COLUMNS = 52;
const ROWS = 7;
const WIDE = "(min-width: 1024px) and (min-height: 700px)";
const CLUSTERS = [
    { start: 5, end: 15 },
    { start: 21, end: 31 },
    { start: 37, end: 47 },
];
const ACCENTS = ["#e0533f", "#7a5cf0", "#e29a1f"];
const ALPHA = ["00", "40", "73", "b3", "ff"];
const NEUTRAL = [
    "bg-black/[0.05] dark:bg-white/[0.07]",
    "bg-[#f8dfd6] dark:bg-[#4a2a24]",
    "bg-[#efb9a8] dark:bg-[#7a3a2c]",
];
const ICONS: Record<string, PixelName> = {
    "spider-verse": "mouse",
    "ux-laws": "book",
    "little-lights": "sparkle",
};

function seeded(seed: number) {
    let value = seed;
    return () => {
        value = (value * 1664525 + 1013904223) % 4294967296;
        return value / 4294967296;
    };
}

const CELLS = (() => {
    const next = seeded(7);
    const out: { cluster: number; level: number; delay: number }[] = [];
    for (let col = 0; col < COLUMNS; col++) {
        for (let row = 0; row < ROWS; row++) {
            const cluster = CLUSTERS.findIndex((c) => col >= c.start && col <= c.end);
            let level = 0;
            if (cluster >= 0) {
                const { start, end } = CLUSTERS[cluster];
                const mid = (start + end) / 2;
                const weight = 1 - Math.abs(col - mid) / ((end - start) / 2 + 1);
                const roll = next() * 0.55 + weight * 0.6;
                level = roll > 0.78 ? 4 : roll > 0.6 ? 3 : roll > 0.4 ? 2 : 1;
            } else {
                const roll = next();
                level = roll > 0.86 ? 2 : roll > 0.62 ? 1 : 0;
            }
            out.push({ cluster, level, delay: Math.round(col * 14 + next() * 60) });
        }
    }
    return out;
})();

export function VibeActivity({
    projects,
    scroll = false,
    header,
}: {
    projects: VibeProject[];
    scroll?: boolean;
    header?: ReactNode;
}) {
    const [active, setActive] = useState(0);
    const { track, pinned, pick } = useScrollSelect(projects.length, setActive, WIDE);
    const choose = scroll ? pick : setActive;
    const reduce = useReducedMotion();
    const p = projects[active];
    const accent = ACCENTS[active % ACCENTS.length];
    const count = projects.length;
    const go = (step: number) => choose((active + step + count) % count);
    const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "ArrowLeft") go(-1);
        else if (event.key === "ArrowRight") go(1);
    };

    const body = (
        <div
            role="group"
            aria-label="Vibe-coded projects"
            onKeyDown={onKeyDown}
            className="grid gap-6 lg:gap-7"
        >
            <p className="sr-only" aria-live="polite">
                Showing {p.name}, project {active + 1} of {count}
            </p>
            <div className="[container-type:inline-size]">
                <div
                    aria-hidden="true"
                    className="grid aspect-[52/7] w-full grid-flow-col gap-[2px] md:gap-[3px]"
                    style={{
                        gridTemplateColumns: `repeat(${COLUMNS}, minmax(0, 1fr))`,
                        gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
                    }}
                >
                    {CELLS.map((cell, i) => {
                        const lit = cell.cluster === active && cell.cluster >= 0;
                        const accentCell = cell.cluster >= 0 && cell.level > 0;
                        return (
                            <span
                                key={i}
                                className={`block rounded-[2px] transition-[background-color,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${lit ? "" : NEUTRAL[Math.min(cell.level, 2)]} ${accentCell && !lit ? "opacity-70" : ""}`}
                                style={
                                    lit
                                        ? {
                                              backgroundColor: `${accent}${ALPHA[cell.level]}`,
                                              transitionDelay: reduce
                                                  ? "0ms"
                                                  : `${cell.delay % 120}ms`,
                                          }
                                        : undefined
                                }
                            />
                        );
                    })}
                </div>
                <div className="relative mt-2 h-[76px]">
                    {projects.map((project, i) => {
                        const cluster = CLUSTERS[i];
                        const center = ((cluster.start + cluster.end + 1) / 2 / COLUMNS) * 100;
                        const on = i === active;
                        return (
                            <button
                                key={project.slug}
                                type="button"
                                aria-pressed={on}
                                onClick={() => choose(i)}
                                className="absolute top-0 flex w-[30cqw] -translate-x-1/2 flex-col items-center gap-1.5 px-1 pt-3 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:w-[22cqw]"
                                style={{ left: `${center}%` }}
                            >
                                {on && (
                                    <motion.span
                                        layoutId="vibe-playhead"
                                        aria-hidden="true"
                                        transition={
                                            reduce ? { duration: 0 } : { duration: 0.3, ease: EASE }
                                        }
                                        className="absolute bottom-full left-1/2 h-[calc(100cqw*7/52+8px)] w-0.5 -translate-x-1/2 rounded-full"
                                        style={{ backgroundColor: accent }}
                                    />
                                )}
                                <Pixel
                                    name={ICONS[project.slug] ?? "sparkle"}
                                    className={`block size-6 shrink-0 transition-opacity duration-200 ${on ? "" : "opacity-55"}`}
                                />
                                <span
                                    className={`font-serif text-[14px] leading-tight transition-colors duration-200 md:text-[17px] ${on ? "text-head" : "text-[#625c54] dark:text-[#b6b3ad]"}`}
                                >
                                    {project.name}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <motion.div
                key={p.slug}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="grid items-center gap-6 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-10"
            >
                <div className={FRAME}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                        <Shot key={p.slug} p={p} reduce={reduce} />
                    </div>
                </div>
                <div className="grid min-w-0 justify-items-start gap-4">
                    <h3 className="font-serif text-[24px] leading-tight text-head md:text-[28px]">
                        {p.name}
                    </h3>
                    <p className={`${figtree.variable} ${READ} max-w-[46ch]`}>{p.line}</p>
                    <ul className="flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                            <li
                                key={t}
                                className="border border-dashed border-line bg-surface px-2.5 py-1 text-[13px] text-[#625c54] dark:text-[#b6b3ad]"
                            >
                                {t}
                            </li>
                        ))}
                    </ul>
                    <ToolIcons tools={p.tools} />
                    <a href={p.href} {...linkProps(p)} className={SUBTLE}>
                        {ctaText(p)}
                    </a>
                </div>
            </motion.div>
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
                    "--body-h": "560px",
                    "--pin": "15svh",
                } as CSSProperties
            }
            className="[@media(min-width:1024px)_and_(min-height:700px)]:h-[calc(var(--body-h)+var(--steps)*40svh)]"
        >
            <div
                ref={pinned}
                className="grid gap-8 [@media(min-width:1024px)_and_(min-height:700px)]:sticky [@media(min-width:1024px)_and_(min-height:700px)]:top-[var(--pin)]"
            >
                {header}
                {body}
            </div>
        </div>
    );
}
