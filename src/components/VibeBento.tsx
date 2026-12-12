"use client";

import { motion, useReducedMotion } from "motion/react";
import { Figtree } from "next/font/google";
import Image from "next/image";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

import { Pixel, type PixelName, shapes } from "./about/pixel";
import { PixelArrow } from "./ProjectShowcase";
import { ToolIcons } from "./Tools";
import { useScrollSelect } from "./useScrollSelect";
import { drawPixels, type VibeProject } from "./VibeCard";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-read", display: "swap" });

const EASE = [0.23, 1, 0.32, 1] as const;
const COLUMNS = [6, 10, 17, 30, 60, 120];
const STEP = 60;
const FRAME =
    "rounded-[22px] bg-bg shadow-[0_18px_40px_-24px_rgba(60,40,20,0.35)] ring-1 ring-line";
const MUTED = "text-[#625c54] dark:text-[#b6b3ad]";
const ARROW_R = [
    "kk......",
    "krk.....",
    "krrk....",
    "krrrk...",
    "krrrk...",
    "krrk....",
    "krk.....",
    "kk......",
];
const ARROW_L = ARROW_R.map((row) => [...row].reverse().join(""));
const ICONS: Record<string, PixelName> = {
    "spider-verse": "mouse",
    "ux-laws": "book",
    "little-lights": "sparkle",
};
const WIDE = "(min-width: 1024px) and (min-height: 700px)";
const GAP = 96;
const MINOR = 8;

function Shot({ p, reduce }: { p: VibeProject; reduce: boolean | null }) {
    const image = useRef<HTMLImageElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const [sharp, setSharp] = useState(false);

    useEffect(() => {
        if (reduce) {
            const id = requestAnimationFrame(() => setSharp(true));
            return () => cancelAnimationFrame(id);
        }
        let cancelled = false;
        const timers = new Set<number>();
        const wait = (ms: number) =>
            new Promise<void>((resolve) => {
                const id = window.setTimeout(() => {
                    timers.delete(id);
                    if (!cancelled) resolve();
                }, ms);
                timers.add(id);
            });
        const run = async () => {
            await wait(0);
            const el = image.current;
            if (el) await Promise.race([el.decode().catch(() => undefined), wait(1200)]);
            if (el?.naturalWidth) {
                for (const columns of COLUMNS) {
                    const surface = canvas.current;
                    if (!surface) return;
                    drawPixels(surface, el, columns);
                    await wait(STEP);
                }
            }
            if (cancelled) return;
            setSharp(true);
        };
        run();
        return () => {
            cancelled = true;
            timers.forEach((id) => window.clearTimeout(id));
        };
    }, [p.slug, reduce]);

    return (
        <>
            <Image
                ref={image}
                src={p.img}
                alt={`${p.name}: project preview`}
                fill
                sizes="(min-width: 1024px) 360px, (min-width: 768px) 560px, 100vw"
                className={`object-cover ${sharp ? "" : "opacity-0"}`}
            />
            <canvas
                ref={canvas}
                aria-hidden="true"
                className={`absolute inset-0 size-full [image-rendering:pixelated] ${sharp ? "opacity-0" : ""}`}
            />
        </>
    );
}

function Glyph({ rows }: { rows: string[] }) {
    return (
        <svg viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true" className="size-6">
            {shapes(rows)}
        </svg>
    );
}

function Doodle({ d, className }: { d: string; className?: string }) {
    const reduce = useReducedMotion();
    return (
        <motion.path
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
        />
    );
}

function Featured({
    projects,
    active,
    onSelect,
    className,
    hint,
}: {
    projects: VibeProject[];
    active: number;
    onSelect: (index: number) => void;
    className: string;
    hint: boolean;
}) {
    const reduce = useReducedMotion();
    const count = projects.length;
    const p = projects[active];
    const external = p.href.startsWith("http");
    const ticks: number[] = [];
    for (let x = -2 * GAP; x <= (count + 1) * GAP; x += GAP / MINOR) ticks.push(x);
    const go = (step: number) => onSelect((active + step + count) % count);
    const key =
        "grid size-11 shrink-0 place-items-center rounded-full border-2 border-dotted border-black/25 transition-[scale,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.95] motion-reduce:active:scale-100 dark:border-white/30 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-surface";

    return (
        <div className={className}>
            <article
                aria-label="Project tuner"
                onKeyDown={(event) => {
                    if (event.key === "ArrowLeft") go(-1);
                    else if (event.key === "ArrowRight") go(1);
                }}
                className="relative rounded-[22px] bg-bg p-1.5 shadow-[0_10px_28px_-18px_rgba(60,40,20,0.22)] ring-1 ring-line"
            >
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-9 left-8 z-10"
                >
                    <svg
                        key={p.slug}
                        viewBox="0 0 28 14"
                        className="absolute -top-1 left-1/2 h-3.5 w-7 -translate-x-1/2 -translate-y-full text-[#c8553b]"
                    >
                        <Doodle d="M14 12 Q13 8 14.5 3" />
                        <Doodle d="M6 12 Q4 9 2.5 6" />
                        <Doodle d="M22 12 Q24 9 25.5 6" />
                    </svg>
                    <Pixel name="face" className="block size-12" />
                </span>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface ring-1 ring-black/5">
                    <Shot key={p.slug} p={p} reduce={reduce} />
                </div>
                <motion.div
                    key={p.slug}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="flex items-center gap-2 px-3 py-3.5"
                >
                    <Pixel name={ICONS[p.slug] ?? "sparkle"} className="block size-6 shrink-0" />
                    <span aria-hidden="true" className={`font-mono text-[12px] ${MUTED}`}>
                        {String(active + 1).padStart(2, "0")}/{String(count).padStart(2, "0")}
                    </span>
                    <h3 className="sr-only">{p.name}</h3>
                </motion.div>
                <div
                    aria-hidden="true"
                    className="relative mx-1.5 h-12 overflow-hidden border-t-2 border-dotted border-black/15 [mask-image:linear-gradient(to_right,transparent,black_16%,black_84%,transparent)] dark:border-white/20"
                >
                    <motion.div
                        className="absolute top-0 left-1/2 h-full w-0"
                        animate={{ x: -active * GAP }}
                        transition={reduce ? { duration: 0 } : { duration: 0.3, ease: EASE }}
                    >
                        {ticks.map((x) => {
                            const major = Math.round(x) % GAP === 0;
                            return (
                                <span
                                    key={x}
                                    className={`absolute top-2 w-px ${major ? "h-5 bg-[#2b2a28] dark:bg-white/80" : "h-2.5 bg-[#2b2a28]/35 dark:bg-white/35"}`}
                                    style={{ left: x }}
                                />
                            );
                        })}
                        {projects.map((project, i) => (
                            <span
                                key={project.slug}
                                className={`absolute top-[30px] -translate-x-1/2 font-mono text-[11px] ${MUTED}`}
                                style={{ left: i * GAP }}
                            >
                                {String(i + 1).padStart(2, "0")}
                                {i === active && (
                                    <svg
                                        viewBox="0 0 34 22"
                                        className="absolute top-1/2 left-1/2 h-[22px] w-[34px] -translate-x-1/2 -translate-y-1/2 text-[#c8553b]"
                                    >
                                        <Doodle d="M17 2.5 C26 2 32.5 6 31.5 11.5 C30.5 17.5 23 20 15.5 19.5 C8 19 2.5 15 3.5 9.5 C4.5 4.5 11 2.5 19 3" />
                                    </svg>
                                )}
                            </span>
                        ))}
                    </motion.div>
                    <span className="absolute top-0 left-1/2 h-9 w-0.5 -translate-x-1/2 bg-[#c8553b]" />
                </div>
                <div className="flex items-center gap-2 p-1.5 pt-1">
                    <button
                        type="button"
                        aria-label="Previous project"
                        onClick={() => go(-1)}
                        className={key}
                    >
                        <Glyph rows={ARROW_L} />
                    </button>
                    <a
                        href={p.href}
                        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border-2 border-dotted border-black/25 px-3 font-serif text-[15px] leading-none whitespace-nowrap text-head transition-[scale,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.97] motion-reduce:active:scale-100 dark:border-white/30 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-surface"
                    >
                        {external ? "Open project" : "View case study"}
                        <span className="sr-only">: {p.name}</span>
                        {external && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                    <button
                        type="button"
                        aria-label="Next project"
                        onClick={() => go(1)}
                        className={key}
                    >
                        <Glyph rows={ARROW_R} />
                    </button>
                </div>
            </article>
            {hint && (
                <p
                    aria-hidden="true"
                    className={`mt-3 hidden text-center font-mono text-[11px] lg:block ${MUTED}`}
                >
                    scroll to tune · or use ← →
                </p>
            )}
        </div>
    );
}

export function VibeBento({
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
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center lg:gap-5"
        >
            <p className="sr-only" aria-live="polite">
                Showing {p.name}, project {active + 1} of {projects.length}
            </p>

            <Featured
                projects={projects}
                active={active}
                onSelect={choose}
                hint={scroll}
                className="max-md:order-1 md:col-span-2 md:mx-auto md:w-full md:max-w-[560px] lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:max-w-none"
            />

            <div className="flex flex-col gap-4 max-md:order-2 lg:col-start-1 lg:row-start-1">
                <ul className={`grid p-2.5 ${FRAME}`}>
                    {projects.map((project, i) => {
                        const on = i === active;
                        return (
                            <li
                                key={project.slug}
                                className="border-b-2 border-dotted border-black/15 last:border-b-0 dark:border-white/20"
                            >
                                <button
                                    type="button"
                                    aria-pressed={on}
                                    onClick={() => choose(i)}
                                    className="flex min-h-14 w-full items-center gap-3 py-2.5 text-left transition-[scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.97] motion-reduce:active:scale-100"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="grid w-4 shrink-0 place-items-center"
                                    >
                                        {on && <PixelArrow className="block size-4" />}
                                    </span>
                                    <span className="relative size-11 shrink-0 overflow-hidden rounded-[3px] bg-[#141318]">
                                        <Image
                                            src={project.img}
                                            alt=""
                                            fill
                                            sizes="44px"
                                            className="object-cover"
                                        />
                                    </span>
                                    <span
                                        className={`min-w-0 font-serif text-[16px] leading-tight ${on ? "text-head" : MUTED}`}
                                    >
                                        {project.name}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div className="flex flex-col gap-4 max-md:order-3 lg:col-start-3 lg:row-start-1">
                <div key={p.slug} className={`grid gap-4 p-5 ${FRAME}`}>
                    <p
                        className={`${figtree.variable} text-[15px] leading-relaxed text-pretty text-ink [font-family:var(--font-read),system-ui,sans-serif]`}
                    >
                        {p.line}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                            <li
                                key={t}
                                className={`border border-dashed border-line bg-surface px-2.5 py-1 text-[13px] ${MUTED}`}
                            >
                                {t}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className={`grid gap-2 px-5 py-4 lg:w-fit ${FRAME}`}>
                    <span className={`font-mono text-[12px] ${MUTED}`}>made with</span>
                    <ToolIcons tools={p.tools} />
                </div>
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
