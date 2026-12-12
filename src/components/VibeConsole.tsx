"use client";

import { motion, useReducedMotion } from "motion/react";
import { Figtree } from "next/font/google";
import { type CSSProperties, type KeyboardEvent, type ReactNode, useState } from "react";

import { Pixel, type PixelName } from "./about/pixel";
import { PixelArrow } from "./ProjectShowcase";
import { ToolIcons } from "./Tools";
import { useScrollSelect } from "./useScrollSelect";
import { Shot } from "./VibeBento";
import type { VibeProject } from "./VibeCard";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-read", display: "swap" });

const LINE = "#6b4a30";
const INK = "text-[#2b2a28]";
const SOFT = "text-[#6b655d]";
const WIDE = "(min-width: 1024px) and (min-height: 700px)";
const PAPER =
    "border-2 border-[#c9a988] bg-[#fdf8f1] [background-image:radial-gradient(circle,rgba(233,165,143,0.55)_0.9px,transparent_1px)] [background-size:7px_7px]";
const ICONS: Record<string, PixelName> = {
    "spider-verse": "mouse",
    "ux-laws": "book",
    "little-lights": "sparkle",
};

const SPIKES = Array.from({ length: 28 }, (_, i) => {
    const angle = (i * Math.PI * 2) / 28;
    const r = i % 2 ? 14 : 20;
    return `${(24 + Math.cos(angle) * r).toFixed(1)},${(40 + Math.sin(angle) * r).toFixed(1)}`;
}).join(" ");

function Soot() {
    const reduce = useReducedMotion();
    return (
        <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute top-[38%] -left-2 lg:-left-9 z-10 block origin-top"
            animate={reduce ? undefined : { rotate: [-5, 5, -5] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        >
            <svg viewBox="0 0 48 66" className="h-[66px] w-12 overflow-visible">
                <path
                    d="M30 0 C16 4 12 14 24 26"
                    fill="none"
                    stroke={LINE}
                    strokeWidth="5.6"
                    strokeLinecap="round"
                />
                <path
                    d="M30 0 C16 4 12 14 24 26"
                    fill="none"
                    stroke="#e8782c"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                />
                <path
                    d="M30 0 C16 4 12 14 24 26"
                    fill="none"
                    stroke="#f6b06a"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                    strokeLinecap="round"
                />
                <rect
                    x="20"
                    y="22"
                    width="8"
                    height="7"
                    rx="2"
                    fill="#e2b04a"
                    stroke={LINE}
                    strokeWidth="1.4"
                />
                <polygon points={SPIKES} fill="#231d1b" />
                <circle cx="18" cy="40" r="4.4" fill="#fff" />
                <circle cx="30" cy="40" r="4.4" fill="#fff" />
                <circle cx="18.6" cy="40.4" r="2.2" fill="#231d1b" />
                <circle cx="30.6" cy="40.4" r="2.2" fill="#231d1b" />
            </svg>
        </motion.span>
    );
}

function Sparkle({ className }: { className: string }) {
    const reduce = useReducedMotion();
    return (
        <motion.span
            aria-hidden="true"
            className={`pointer-events-none absolute block ${className}`}
            animate={reduce ? undefined : { scale: [1, 1.18, 1], rotate: [0, 8, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
            <svg viewBox="0 0 24 24" className="size-7">
                <path
                    d="M12 1 Q13 10 23 12 Q13 14 12 23 Q11 14 1 12 Q11 10 12 1Z"
                    fill="#f4c04e"
                    stroke="#c9862c"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                />
            </svg>
        </motion.span>
    );
}

function Console({
    projects,
    active,
    onSelect,
}: {
    projects: VibeProject[];
    active: number;
    onSelect: (index: number) => void;
}) {
    const reduce = useReducedMotion();
    const count = projects.length;
    const p = projects[active];
    const external = p.href.startsWith("http");
    const go = (step: number) => onSelect((active + step + count) % count);
    const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "ArrowLeft") go(-1);
        else if (event.key === "ArrowRight") go(1);
    };
    const arm =
        "absolute z-10 grid size-7 place-items-center before:absolute before:-inset-2 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2b2a28] active:translate-y-px motion-reduce:active:translate-y-0";

    return (
        <div className="relative mx-auto w-full max-w-[360px] max-md:order-1 lg:col-start-2 lg:row-start-1 lg:max-w-none">
            <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-[5px] translate-y-[9px] rounded-[26px] border-[2.4px] border-[#6b4a30] bg-[#dcc3a0]"
            />
            <article
                aria-label="Project console"
                onKeyDown={onKeyDown}
                className={`relative rounded-[26px] border-[2.4px] border-[#6b4a30] bg-[#fbf2e4] p-4 shadow-[2px_6px_14px_-8px_rgba(106,68,36,0.3)] ${INK}`}
            >
                <span
                    aria-hidden="true"
                    className="absolute top-1.5 right-8 left-8 h-1 rounded-full bg-white/90"
                />
                <div className="mt-1 rounded-xl border-[1.6px] border-[#6b4a30] bg-[#4a4a40] p-2.5">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#86a06a]">
                        <Shot key={p.slug} p={p} reduce={reduce} />
                        <span
                            aria-hidden="true"
                            className="absolute top-0 left-0 size-12 bg-white/15 [clip-path:polygon(0_0,100%_0,0_100%)]"
                        />
                    </div>
                </div>
                <h3 className="sr-only">{p.name}</h3>
                <div className="flex items-center justify-between px-1 pt-5">
                    <div className="relative size-[84px]">
                        <svg
                            viewBox="0 0 84 84"
                            aria-hidden="true"
                            className="absolute inset-0 size-full"
                        >
                            <path
                                d="M28 2 h28 v26 h26 v28 h-26 v26 h-28 v-26 h-26 v-28 h26 z"
                                fill="#e0453a"
                                stroke={LINE}
                                strokeWidth="2"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M33 8 h18"
                                stroke="#fff"
                                strokeOpacity=".45"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                            />
                        </svg>
                        <button
                            type="button"
                            aria-label="Previous project"
                            onClick={() => go(-1)}
                            className={`${arm} top-7 left-0.5`}
                        >
                            <svg
                                viewBox="0 0 10 10"
                                aria-hidden="true"
                                className="size-3 fill-white"
                            >
                                <path d="M8 1 L2 5 L8 9 Z" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            aria-label="Next project"
                            onClick={() => go(1)}
                            className={`${arm} top-7 right-0.5`}
                        >
                            <svg
                                viewBox="0 0 10 10"
                                aria-hidden="true"
                                className="size-3 fill-white"
                            >
                                <path d="M2 1 L8 5 L2 9 Z" />
                            </svg>
                        </button>
                    </div>
                    <div className="flex -rotate-[24deg] items-center gap-1.5 self-end pb-2">
                        <span
                            aria-hidden="true"
                            className="block h-1.5 w-8 rounded-full border-[1.4px] border-[#6b4a30] bg-[#b39a7a]"
                        />
                        <span
                            aria-hidden="true"
                            className="block h-1.5 w-8 rounded-full border-[1.4px] border-[#6b4a30] bg-[#b39a7a]"
                        />
                    </div>
                    <div className="relative h-[64px] w-[78px]">
                        <span
                            aria-hidden="true"
                            className="absolute top-0 right-0 size-9 rounded-full border-[1.8px] border-[#6b4a30] bg-[#e0453a]"
                        />
                        <a
                            href={p.href}
                            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                            aria-label={`${external ? "Open project" : "View case study"}: ${p.name}`}
                            className="absolute bottom-0 left-0 z-10 grid size-9 place-items-center rounded-full border-[1.8px] border-[#6b4a30] bg-[#e0453a] font-mono text-[12px] text-white transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] before:absolute before:-inset-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b2a28] active:scale-[0.92] motion-reduce:active:scale-100"
                        >
                            <span aria-hidden="true">A</span>
                        </a>
                    </div>
                </div>
                <p aria-hidden="true" className={`pt-4 text-center font-mono text-[11px] ${SOFT}`}>
                    ← → switch · A {external ? "open project" : "view case study"}
                </p>
            </article>
            <Soot />
        </div>
    );
}

export function VibeConsole({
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
    const p = projects[active];

    const body = (
        <div
            role="group"
            aria-label="Vibe-coded projects"
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center lg:gap-10"
        >
            <p className="sr-only" aria-live="polite">
                Showing {p.name}, project {active + 1} of {projects.length}
            </p>

            <Console projects={projects} active={active} onSelect={choose} />

            <div className="relative max-md:order-2 lg:col-start-1 lg:row-start-1">
                <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-1 translate-y-1.5 -rotate-2 rounded-[10px] border-2 border-[#c9a988] bg-[#f4e6d4]"
                />
                <ul className={`relative -rotate-[1.5deg] rounded-[10px] p-3 ${PAPER}`}>
                    {projects.map((project, i) => {
                        const on = i === active;
                        return (
                            <li
                                key={project.slug}
                                className="border-b-2 border-dotted border-[#c9a988] last:border-b-0"
                            >
                                <button
                                    type="button"
                                    aria-pressed={on}
                                    onClick={() => choose(i)}
                                    className="flex min-h-14 w-full items-center gap-3 py-2.5 text-left transition-[scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b2a28] active:scale-[0.97] motion-reduce:active:scale-100"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="grid w-4 shrink-0 place-items-center"
                                    >
                                        {on && <PixelArrow className="block size-4" />}
                                    </span>
                                    <Pixel
                                        name={ICONS[project.slug] ?? "sparkle"}
                                        className={`block size-6 shrink-0 ${on ? "" : "opacity-60"}`}
                                    />
                                    <span
                                        className={`min-w-0 font-serif text-[16px] leading-tight ${on ? INK : SOFT}`}
                                    >
                                        {project.name}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div className="relative max-md:order-3 lg:col-start-3 lg:row-start-1">
                <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-1 translate-y-1.5 rotate-2 rounded-[10px] border-2 border-[#c9a988] bg-[#f4e6d4]"
                />
                <div
                    key={p.slug}
                    className={`relative rotate-[1.2deg] rounded-[10px] p-5 ${PAPER}`}
                >
                    <div className="grid gap-4">
                        <p
                            className={`${figtree.variable} text-[15px] leading-relaxed text-pretty ${INK} [font-family:var(--font-read),system-ui,sans-serif]`}
                        >
                            {p.line}
                        </p>
                        <ul className="flex flex-wrap gap-2">
                            {p.tags.map((t) => (
                                <li
                                    key={t}
                                    className={`border border-dashed border-[#c9a988] bg-[#fbf2e4] px-2.5 py-1 text-[13px] ${SOFT}`}
                                >
                                    {t}
                                </li>
                            ))}
                        </ul>
                        <ToolIcons tools={p.tools} />
                    </div>
                </div>
                <Sparkle className="-right-3 -bottom-4" />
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
                    "--body-h": "520px",
                    "--pin": "15svh",
                } as CSSProperties
            }
            className="[@media(min-width:1024px)_and_(min-height:700px)]:h-[calc(var(--body-h)+var(--steps)*40svh)]"
        >
            <div
                ref={pinned}
                className="grid gap-10 [@media(min-width:1024px)_and_(min-height:700px)]:sticky [@media(min-width:1024px)_and_(min-height:700px)]:top-[var(--pin)]"
            >
                {header}
                {body}
            </div>
        </div>
    );
}
