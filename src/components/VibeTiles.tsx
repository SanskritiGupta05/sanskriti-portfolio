"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

import type { VibeProject } from "./VibeCard";

const EASE = [0.23, 1, 0.32, 1] as const;

const ACCENTS: Record<string, [string, string]> = {
    "spider-verse": ["#e0533f", "#6a8cff"],
    "ux-laws": ["#7a5cf0", "#4fd1a5"],
    "little-lights": ["#f2a83b", "#e85d9b"],
};

function Lights() {
    return (
        <span aria-hidden="true" className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-[#ff5f57]" />
            <span className="size-1.5 rounded-full bg-[#febc2e]" />
            <span className="size-1.5 rounded-full bg-[#28c840]" />
        </span>
    );
}

function Tile({ p, index }: { p: VibeProject; index: number }) {
    const ref = useRef<HTMLLIElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.25 });
    const reduce = useReducedMotion();
    const [a, b] = ACCENTS[p.slug] ?? ["#c8553b", "#6a8cff"];
    const external = p.href.startsWith("http");

    return (
        <motion.li
            ref={ref}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.3, ease: EASE, delay: index * 0.08 }}
        >
            <a
                href={p.href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className={`group relative flex h-full flex-col overflow-hidden rounded-lg bg-surface ring-1 ring-line transition-[scale] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink active:scale-[0.97] motion-reduce:active:scale-100`}
            >
                <span
                    aria-hidden="true"
                    className="absolute top-0 right-0 z-10 size-5"
                    style={{ backgroundColor: a }}
                />
                <span className="flex flex-col gap-2 p-5 pr-9">
                    <span className="font-serif text-h1m leading-tight text-head md:text-h1">
                        {p.name}
                    </span>
                    <span className="printed text-sm leading-relaxed text-pretty">{p.line}</span>
                    <span className="pt-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c8553b] px-4 py-2 font-serif text-[15px] leading-none text-[#fff6ea] transition-[translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none">
                            {external ? "Open project" : "View case study"}
                            <span
                                aria-hidden="true"
                                className={`transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5`}
                            >
                                ↗
                            </span>
                        </span>
                    </span>
                </span>
                <span
                    aria-hidden="true"
                    className="relative mt-auto block h-[230px] overflow-hidden"
                    style={{
                        background: `radial-gradient(120% 90% at 15% 100%, ${a}b3, transparent 68%), radial-gradient(100% 80% at 95% 5%, ${b}a6, transparent 68%)`,
                    }}
                >
                    <span
                        className={`absolute inset-x-[11%] top-[16%] block overflow-hidden rounded-t-lg bg-[#fbfaf7] shadow-[0_18px_36px_-18px_rgba(30,20,10,0.55)] ring-1 ring-black/10 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none dark:bg-[#1c1b1f] dark:ring-white/10 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-1.5`}
                    >
                        <span className="flex h-6 items-center bg-[#efece6] px-2.5 dark:bg-[#141318]">
                            <Lights />
                        </span>
                        <span className="relative block aspect-[4/3]">
                            <Image
                                src={p.img}
                                alt=""
                                fill
                                sizes="(min-width: 768px) 220px, 80vw"
                                className="object-cover"
                            />
                        </span>
                    </span>
                </span>
            </a>
        </motion.li>
    );
}

export function VibeTiles({ projects }: { projects: VibeProject[] }) {
    return (
        <ul className="mx-auto grid max-w-sm gap-5 md:max-w-none md:grid-cols-3">
            {projects.map((p, i) => (
                <Tile key={p.slug} p={p} index={i} />
            ))}
        </ul>
    );
}
