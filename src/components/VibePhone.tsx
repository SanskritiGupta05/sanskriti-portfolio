"use client";

import { motion, type MotionValue, useReducedMotion, useTransform } from "motion/react";
import Image from "next/image";
import { useMemo } from "react";

import type { VibeProject } from "./VibeCard";
import {
    ACCENTS,
    ctaText,
    EDGE,
    figtree,
    FILL,
    FRAME,
    linkProps,
    NEUTRAL,
    seeded,
    SUBTLE,
} from "./vibeShared";

const EASE = [0.23, 1, 0.32, 1] as const;
const COLUMNS = 7;
const ROWS = 78;
const PITCH = 15;
const WINDOW_H = 440;
const PLAYHEAD = 150;
const CLUSTERS = [
    { start: 6, end: 21 },
    { start: 30, end: 45 },
    { start: 54, end: 69 },
];
const CELL = "block size-3 border shadow-[inset_1px_1px_0_rgba(255,255,255,0.6)]";

const CELLS = (() => {
    const next = seeded(11);
    const out: { cluster: number; level: number; delay: number }[] = [];
    for (let row = 0; row < ROWS; row++) {
        const cluster = CLUSTERS.findIndex((c) => row >= c.start && row <= c.end);
        for (let col = 0; col < COLUMNS; col++) {
            let level = 0;
            if (cluster >= 0) {
                const { start, end } = CLUSTERS[cluster];
                const mid = (start + end) / 2;
                const weight = 1 - Math.abs(row - mid) / ((end - start) / 2 + 1);
                const roll = next() * 0.55 + weight * 0.6;
                level = roll > 0.78 ? 4 : roll > 0.6 ? 3 : roll > 0.4 ? 2 : 1;
            } else {
                const roll = next();
                level = roll > 0.86 ? 2 : roll > 0.62 ? 1 : 0;
            }
            out.push({ cluster, level, delay: Math.round(row * 6 + next() * 40) });
        }
    }
    return out;
})();

export function VibePhone({
    projects,
    active,
    progress,
    onPick,
}: {
    projects: VibeProject[];
    active: number;
    progress: MotionValue<number>;
    onPick: (index: number) => void;
}) {
    const reduce = useReducedMotion();
    const count = projects.length;
    const p = projects[active];
    const accent = ACCENTS[active % ACCENTS.length];
    const stops = useMemo(() => projects.map((_, i) => (i + 0.5) / count), [projects, count]);
    const offsets = useMemo(
        () =>
            projects.map((_, i) => {
                const c = CLUSTERS[i];
                return PLAYHEAD - ((c.start + c.end + 1) / 2) * PITCH;
            }),
        [projects],
    );
    const y = useTransform(progress, stops, offsets);

    return (
        <div className="grid grid-cols-[40px_minmax(0,1fr)] gap-6 -ml-6">
            <div
                aria-hidden="true"
                className="relative overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
                style={{ height: WINDOW_H }}
            >
                <motion.div
                    style={{ y: reduce ? offsets[active] : y }}
                    className="absolute top-0 right-0 w-[102px]"
                >
                    <div
                        className="grid gap-[3px]"
                        style={{ gridTemplateColumns: `repeat(${COLUMNS}, 12px)` }}
                    >
                        {CELLS.map((cell, i) => {
                            const lit = cell.cluster === active && cell.cluster >= 0;
                            return (
                                <span
                                    key={i}
                                    className={`${CELL} transition-[background-color,border-color] duration-300 ease-[steps(4,end)] motion-reduce:transition-none ${lit ? "" : NEUTRAL[Math.min(cell.level, 3)]}`}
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
                                                      : `${cell.delay}ms`,
                                              }
                                            : undefined
                                    }
                                />
                            );
                        })}
                    </div>
                </motion.div>
            </div>
            <motion.div
                key={p.slug}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="grid min-w-0 content-start gap-3"
            >
                <a
                    href={p.href}
                    {...linkProps(p)}
                    tabIndex={-1}
                    aria-hidden="true"
                    className={`block transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 ${FRAME}`}
                >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                        <Image
                            src={p.img}
                            alt={`${p.name}: project preview`}
                            fill
                            sizes="(max-width: 767px) 250px, 1px"
                            className="object-cover"
                        />
                    </div>
                </a>
                <h3 className="font-serif text-[22px] leading-tight tracking-[-0.015em] text-head">
                    {p.name}
                </h3>
                <p
                    className={`${figtree.variable} text-[14px] leading-[1.45] text-pretty text-ink [font-family:var(--font-read),system-ui,sans-serif]`}
                >
                    {p.line}
                </p>
                <ul className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                        <li
                            key={t}
                            className="border border-dashed border-line bg-surface px-2 py-0.5 text-[12px] text-[#625c54] dark:text-[#b6b3ad]"
                        >
                            {t}
                        </li>
                    ))}
                </ul>
                <div>
                    <a href={p.href} {...linkProps(p)} className={SUBTLE}>
                        {ctaText(p)}
                    </a>
                </div>
            </motion.div>
            <div className="sr-only">
                {projects.map((project, i) => (
                    <button
                        key={project.slug}
                        type="button"
                        aria-pressed={i === active}
                        onClick={() => onPick(i)}
                    >
                        Show {project.name}
                    </button>
                ))}
            </div>
        </div>
    );
}
