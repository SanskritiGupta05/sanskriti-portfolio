"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useMemo, useRef } from "react";

import { ToolIcons } from "./Tools";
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
    READ,
    seeded,
    SUBTLE,
} from "./vibeShared";

const EASE = [0.23, 1, 0.32, 1] as const;
const RAIL_COLUMNS = 7;
const RAIL_ROWS = 64;
const RAIL_CELL = "block size-3 border shadow-[inset_1px_1px_0_rgba(255,255,255,0.6)]";

function makeRail(index: number) {
    const next = seeded(100 + index * 31);
    const out: { level: number; delay: number }[] = [];
    for (let row = 0; row < RAIL_ROWS; row++) {
        for (let col = 0; col < RAIL_COLUMNS; col++) {
            const roll = next() * 0.6 + Math.max(0, 1 - row / 38) * 0.55;
            const level = roll > 0.8 ? 4 : roll > 0.62 ? 3 : roll > 0.42 ? 2 : roll > 0.22 ? 1 : 0;
            out.push({ level, delay: Math.min(row, 40) * 12 });
        }
    }
    return out;
}

function Segment({
    p,
    index,
    lit,
    last,
}: {
    p: VibeProject;
    index: number;
    lit: boolean;
    last: boolean;
}) {
    const ref = useRef<HTMLLIElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const drift = useTransform(scrollYProgress, [0, 1], [30, -30]);
    const cells = useMemo(() => makeRail(index), [index]);
    const accent = ACCENTS[index % ACCENTS.length];

    return (
        <motion.li
            ref={ref}
            data-index={index}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.4, ease: EASE }}
            className={`relative pl-[60px] ${last ? "" : "pb-16"}`}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-6 w-16 overflow-hidden"
            >
                <motion.div
                    style={{ y: reduce ? 0 : drift }}
                    className="absolute top-[-30px] right-0 w-[102px]"
                >
                    <div
                        className="grid gap-[3px]"
                        style={{ gridTemplateColumns: `repeat(${RAIL_COLUMNS}, 12px)` }}
                    >
                        {cells.map((cell, i) => (
                            <span
                                key={i}
                                className={`${RAIL_CELL} transition-[background-color,border-color] duration-300 ease-[steps(4,end)] motion-reduce:transition-none ${lit ? "" : NEUTRAL[Math.min(cell.level, 3)]}`}
                                style={
                                    lit && cell.level > 0
                                        ? {
                                              backgroundColor: `${accent}${FILL[cell.level]}`,
                                              borderColor:
                                                  cell.level === 4
                                                      ? `color-mix(in srgb, ${accent}, #000 12%)`
                                                      : `${accent}${EDGE[cell.level]}`,
                                              transitionDelay: reduce ? "0ms" : `${cell.delay}ms`,
                                          }
                                        : { transitionDelay: reduce ? "0ms" : `${cell.delay}ms` }
                                }
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
            <div className="grid min-w-0 gap-4">
                <div className={FRAME}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                        <Image
                            src={p.img}
                            alt={`${p.name}: project preview`}
                            fill
                            sizes="(max-width: 767px) 270px, 1px"
                            className="object-cover"
                        />
                    </div>
                </div>
                <h3 className="font-serif text-[24px] leading-tight text-head">{p.name}</h3>
                <p className={`${figtree.variable} ${READ}`}>{p.line}</p>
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
                <div>
                    <a href={p.href} {...linkProps(p)} className={SUBTLE}>
                        {ctaText(p)}
                    </a>
                </div>
            </div>
        </motion.li>
    );
}

export function VibeTimeline({
    projects,
    active,
    onActive,
}: {
    projects: VibeProject[];
    active: number;
    onActive: (index: number) => void;
}) {
    useEffect(() => {
        const items = document.querySelectorAll<HTMLElement>("[data-vibe-timeline] > li");
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    onActive(Number((entry.target as HTMLElement).dataset.index));
                });
            },
            { rootMargin: "-40% 0px -40% 0px" },
        );
        items.forEach((item) => io.observe(item));
        return () => io.disconnect();
    }, [onActive]);

    return (
        <ol data-vibe-timeline="" className="grid">
            {projects.map((p, i) => (
                <Segment
                    key={p.slug}
                    p={p}
                    index={i}
                    lit={i === active}
                    last={i === projects.length - 1}
                />
            ))}
        </ol>
    );
}
