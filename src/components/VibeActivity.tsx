"use client";

import { motion, useReducedMotion } from "motion/react";
import { type CSSProperties, type KeyboardEvent, type ReactNode, useState } from "react";

import { ToolIcons } from "./Tools";
import { useScrollSelect } from "./useScrollSelect";
import type { VibeProject } from "./VibeCard";
import { VibePhone } from "./VibePhone";
import {
    ACCENTS,
    ctaText,
    EDGE,
    figtree,
    FILL,
    FRAME,
    linkProps,
    NEUTRAL,
    READ,
    seeded,
    SUBTLE,
} from "./vibeShared";
import { Shot } from "./VibeShot";

const EASE = [0.23, 1, 0.32, 1] as const;
const COLUMNS = 58;
const ROWS = 7;
const WIDE = "(max-width: 767px), (min-width: 1024px) and (min-height: 660px)";
const CLUSTERS = [
    { start: 6, end: 17 },
    { start: 23, end: 34 },
    { start: 41, end: 52 },
];
const BASE = "aspect-square md:border";
const HIGHLIGHT = "md:shadow-[inset_1px_1px_0_rgba(255,255,255,0.6)]";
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
    const { track, pinned, pick, progress } = useScrollSelect(projects.length, setActive, WIDE);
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
        <>
            <div className="md:hidden">
                <VibePhone
                    projects={projects}
                    active={active}
                    progress={progress}
                    onPick={choose}
                />
            </div>
            <div
                role="group"
                aria-label="Vibe-coded projects"
                onKeyDown={onKeyDown}
                className="grid gap-6 max-md:hidden lg:gap-7"
            >
                <p className="sr-only" aria-live="polite">
                    Showing {p.name}, project {active + 1} of {count}
                </p>
                <div className="[container-type:inline-size]">
                    <div className="relative">
                        <div
                            aria-hidden="true"
                            className="grid w-full grid-flow-col gap-[2px] md:gap-[3px]"
                            style={{
                                gridTemplateColumns: `repeat(${COLUMNS}, minmax(0, 1fr))`,
                                gridTemplateRows: `repeat(${ROWS}, auto)`,
                            }}
                        >
                            {CELLS.map((cell, i) => {
                                const lit = cell.cluster === active && cell.cluster >= 0;
                                return (
                                    <span
                                        key={i}
                                        className={`block transition-[background-color,border-color,opacity] duration-300 ease-[steps(4,end)] motion-reduce:transition-none ${BASE} ${cell.level > 0 ? HIGHLIGHT : ""} ${lit ? "" : NEUTRAL[Math.min(cell.level, 3)]}`}
                                        style={
                                            lit
                                                ? {
                                                      backgroundColor: `${accent}${FILL[cell.level]}`,
                                                      borderColor:
                                                          cell.level === 4
                                                              ? `color-mix(in srgb, ${accent}, #000 12%)`
                                                              : `${accent}${EDGE[cell.level]}`,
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
                        {projects.map((project, i) => (
                            <button
                                key={project.slug}
                                type="button"
                                aria-label={project.name}
                                aria-pressed={i === active}
                                onClick={() => choose(i)}
                                className="absolute -inset-y-1.5 -mx-0.5 rounded-md px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [@media(hover:hover)_and_(pointer:fine)]:hover:bg-black/[0.04] dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/[0.06]"
                                style={{
                                    left: `${(CLUSTERS[i].start / COLUMNS) * 100}%`,
                                    width: `${((CLUSTERS[i].end - CLUSTERS[i].start + 1) / COLUMNS) * 100}%`,
                                }}
                            />
                        ))}
                    </div>
                </div>

                <motion.div
                    key={p.slug}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="grid items-center gap-6 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-8"
                >
                    <a
                        href={p.href}
                        {...linkProps(p)}
                        tabIndex={-1}
                        aria-hidden="true"
                        className={`block transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 ${FRAME}`}
                    >
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                            <Shot key={p.slug} p={p} reduce={reduce} />
                        </div>
                    </a>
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
        </>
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
            className="max-md:h-[calc(var(--body-h)+var(--steps)*60svh)] [@media(min-width:1024px)_and_(min-height:660px)]:h-[calc(var(--body-h)+var(--steps)*40svh)]"
        >
            <div
                ref={pinned}
                className="grid gap-8 max-md:sticky max-md:top-[var(--pin)] [@media(min-width:1024px)_and_(min-height:660px)]:sticky [@media(min-width:1024px)_and_(min-height:660px)]:top-[var(--pin)]"
            >
                {header}
                {body}
            </div>
        </div>
    );
}
