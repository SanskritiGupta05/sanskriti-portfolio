"use client";

import { motion, useReducedMotion } from "motion/react";
import { Figtree } from "next/font/google";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";

import { PixelArrow } from "./ProjectShowcase";
import { ToolIcons } from "./Tools";
import { useScrollSelect } from "./useScrollSelect";
import { drawPixels, type VibeProject } from "./VibeCard";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-read", display: "swap" });

const EASE = [0.23, 1, 0.32, 1] as const;
const COLUMNS = [6, 10, 17, 30, 60, 120];
const STEP = 60;
const DOTS = ["#e0533f", "#6a8cff", "#f2a83b"];
const FRAME =
    "rounded-[22px] bg-bg shadow-[0_18px_40px_-24px_rgba(60,40,20,0.35)] ring-1 ring-line";
const MUTED = "text-[#625c54] dark:text-[#b6b3ad]";
const WIDE = "(min-width: 1024px)";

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
            if (el?.naturalWidth && canvas.current) {
                for (const columns of COLUMNS) {
                    drawPixels(canvas.current, el, columns);
                    await wait(STEP);
                }
            }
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

export function VibeBento({
    projects,
    scroll = false,
}: {
    projects: VibeProject[];
    scroll?: boolean;
}) {
    const [active, setActive] = useState(0);
    const { track, pinned, pick } = useScrollSelect(projects.length, setActive, WIDE);
    const choose = scroll ? pick : setActive;
    const reduce = useReducedMotion();
    const p = projects[active];
    const external = p.href.startsWith("http");
    const link = external ? { target: "_blank", rel: "noreferrer" } : {};

    const body = (
        <div
            role="group"
            aria-label="Vibe-coded projects"
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-5"
        >
            <p className="sr-only" aria-live="polite">
                Showing {p.name}, project {active + 1} of {projects.length}
            </p>

            <article
                className={`flex flex-col p-1.5 max-md:order-1 md:col-span-2 md:mx-auto md:w-full md:max-w-[560px] lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:max-w-none ${FRAME}`}
            >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                    <Shot key={p.slug} p={p} reduce={reduce} />
                </div>
                <motion.div
                    key={p.slug}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="grid gap-3 p-4 pt-5"
                >
                    <span className={`font-mono text-[12px] ${MUTED}`}>
                        <span aria-hidden="true" className="text-[#c8553b] dark:text-[#7ee787]">
                            {"//"}
                        </span>{" "}
                        vibe-coded
                    </span>
                    <h3 className="font-serif text-h1m leading-tight text-head md:text-h1">
                        {p.name}
                    </h3>
                    <a
                        href={p.href}
                        {...link}
                        className="group/cta mt-1 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-full bg-[#b84a30] px-5 font-serif text-[15px] leading-none whitespace-nowrap text-[#fff6ea] transition-[scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.97] motion-reduce:active:scale-100"
                    >
                        {external ? "Open project" : "View case study"}
                        <span
                            aria-hidden="true"
                            className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/cta:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover/cta:translate-x-0.5"
                        >
                            ↗
                        </span>
                        {external && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                </motion.div>
            </article>

            <div className="flex flex-col gap-4 max-md:order-2 lg:col-start-1 lg:row-start-1 lg:justify-between">
                <div
                    className={`flex items-center justify-between gap-4 px-5 py-3 lg:w-fit lg:flex-col lg:items-start lg:gap-2 ${FRAME}`}
                >
                    <span
                        aria-hidden="true"
                        className="font-serif text-[28px] leading-none text-head tabular-nums"
                    >
                        {String(active + 1).padStart(2, "0")}
                        <span className={`text-[16px] ${MUTED}`}>
                            /{String(projects.length).padStart(2, "0")}
                        </span>
                    </span>
                    <span className="flex items-center">
                        {projects.map((project, i) => (
                            <button
                                key={project.slug}
                                type="button"
                                aria-label={`Show ${project.name}`}
                                aria-pressed={i === active}
                                onClick={() => choose(i)}
                                className="grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ink active:scale-[0.9] motion-reduce:active:scale-100"
                            >
                                <span
                                    aria-hidden="true"
                                    className={`block rounded-full transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${i === active ? "size-3.5" : "size-3 opacity-60"}`}
                                    style={{ backgroundColor: DOTS[i % DOTS.length] }}
                                />
                            </button>
                        ))}
                    </span>
                </div>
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

            <div className="flex flex-col gap-4 max-md:order-3 lg:col-start-3 lg:row-start-1 lg:justify-between">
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

    if (!scroll) return body;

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
            className="lg:h-[calc(var(--body-h)+var(--steps)*40svh)]"
        >
            <div ref={pinned} className="lg:sticky lg:top-[var(--pin)]">
                {body}
            </div>
        </div>
    );
}
