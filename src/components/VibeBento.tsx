"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Figtree } from "next/font/google";
import Image from "next/image";
import { type CSSProperties, useState } from "react";

import { ToolIcons } from "./Tools";
import { useScrollSelect } from "./useScrollSelect";
import type { VibeProject } from "./VibeCard";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-read", display: "swap" });

const EASE = [0.23, 1, 0.32, 1] as const;
const HOVER = "[@media(hover:hover)_and_(pointer:fine)]";
const DOTS = ["#e0533f", "#6a8cff", "#f2a83b"];
const GLASS =
    "bg-bg shadow-[0_18px_40px_-26px_rgba(60,40,20,0.35)] ring-1 ring-line dark:bg-white/[0.06] dark:shadow-none dark:ring-white/10";

export function VibeBento({
    projects,
    scroll = false,
}: {
    projects: VibeProject[];
    scroll?: boolean;
}) {
    const [active, setActive] = useState(0);
    const { track, pinned, pick } = useScrollSelect(projects.length, setActive);
    const choose = scroll ? pick : setActive;
    const reduce = useReducedMotion();
    const p = projects[active];
    const external = p.href.startsWith("http");
    const link = external ? { target: "_blank", rel: "noreferrer" } : {};

    const body = (
        <div className="grid gap-4 md:grid-cols-[236px_minmax(0,1fr)_224px] md:gap-5">
            <div className="relative min-h-[360px] overflow-hidden rounded-[10px] bg-[#141318] shadow-[0_24px_50px_-26px_rgba(30,20,50,0.7)] max-md:order-1 md:col-start-2 md:row-start-1 md:min-h-[420px]">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={p.slug}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={p.img}
                            alt={`${p.name} preview`}
                            fill
                            sizes="(min-width: 768px) 340px, 100vw"
                            className="object-cover"
                        />
                        <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/35"
                        />
                        <span className="absolute inset-x-5 bottom-5 grid gap-4">
                            <span className="font-serif text-[30px] leading-[1.05] text-white md:text-[34px]">
                                {p.name}
                            </span>
                            <a
                                href={p.href}
                                {...link}
                                className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#c8553b] px-4 py-2.5 font-serif text-[15px] leading-none whitespace-nowrap text-[#fff6ea] transition-[scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.97] motion-reduce:active:scale-100"
                            >
                                {external ? "Open project" : "View case study"}
                                <span aria-hidden="true">↗</span>
                            </a>
                        </span>
                    </motion.div>
                </AnimatePresence>
                <span
                    aria-hidden="true"
                    className="absolute top-4 left-4 rounded-sm bg-black/45 px-2.5 py-1 font-mono text-[11px] text-white/85 backdrop-blur-sm"
                >
                    {"// vibe-coded"}
                </span>
            </div>

            <div className="flex flex-col justify-between gap-4 max-md:order-2 md:col-start-1 md:row-start-1">
                <a
                    href={p.href}
                    {...link}
                    tabIndex={-1}
                    aria-hidden="true"
                    className={`relative ml-auto hidden size-[92px] overflow-hidden rounded-[10px] md:block ${GLASS} p-2`}
                >
                    <AnimatePresence initial={false}>
                        <motion.span
                            key={p.slug}
                            className="absolute inset-2 block overflow-hidden rounded-md"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25, ease: EASE }}
                        >
                            <Image src={p.img} alt="" fill sizes="80px" className="object-cover" />
                        </motion.span>
                    </AnimatePresence>
                </a>
                <ul className={`grid gap-1.5 rounded-[10px] p-2.5 ${GLASS}`}>
                    {projects.map((project, i) => {
                        const on = i === active;
                        return (
                            <li key={project.slug}>
                                <button
                                    type="button"
                                    aria-pressed={on}
                                    onClick={() => choose(i)}
                                    className={`flex w-full items-center gap-3 rounded-md p-2 text-left transition-[background-color,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.97] motion-reduce:active:scale-100 ${
                                        on
                                            ? "bg-white/90 shadow-[0_6px_14px_-10px_rgba(60,40,80,0.5)] dark:bg-white/10 dark:shadow-none"
                                            : `${HOVER}:hover:bg-white/50 dark:${HOVER}:hover:bg-white/5`
                                    }`}
                                >
                                    <span className="relative size-11 shrink-0 overflow-hidden rounded-md bg-[#141318]">
                                        <Image
                                            src={project.img}
                                            alt=""
                                            fill
                                            sizes="44px"
                                            className="object-cover"
                                        />
                                    </span>
                                    <span className="grid min-w-0">
                                        <span className="truncate font-serif text-[16px] leading-tight text-head">
                                            {project.name}
                                        </span>
                                        <span className="truncate font-mono text-[11px] text-muted-foreground">
                                            {project.tags[0]}
                                        </span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div className="flex flex-col justify-between gap-4 max-md:order-3 md:col-start-3 md:row-start-1">
                <div className={`grid gap-4 rounded-[10px] p-5 ${GLASS}`}>
                    <p
                        key={p.slug}
                        className={`${figtree.variable} text-[15px] leading-relaxed text-pretty text-ink [font-family:var(--font-read),system-ui,sans-serif]`}
                    >
                        {p.line}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                            <span
                                key={t}
                                className="rounded-sm bg-black/5 px-3 py-1 text-[13px] text-muted-foreground dark:bg-white/10"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                    <ToolIcons tools={p.tools} />
                </div>
                <div
                    className={`flex items-center justify-between gap-3 rounded-[10px] px-5 py-4 md:w-fit md:flex-col md:items-start md:self-start ${GLASS}`}
                >
                    <span className="font-serif text-[28px] leading-none text-head tabular-nums">
                        {String(active + 1).padStart(2, "0")}
                        <span className="text-[16px] text-muted-foreground">
                            /{String(projects.length).padStart(2, "0")}
                        </span>
                    </span>
                    <span className="flex items-center gap-2">
                        {projects.map((project, i) => (
                            <button
                                key={project.slug}
                                type="button"
                                aria-label={`Show ${project.name}`}
                                aria-pressed={i === active}
                                onClick={() => choose(i)}
                                className="grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink active:scale-[0.9] motion-reduce:active:scale-100"
                            >
                                <span
                                    className={`block rounded-full transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${i === active ? "size-3.5" : "size-3 opacity-60"}`}
                                    style={{ backgroundColor: DOTS[i % DOTS.length] }}
                                />
                            </button>
                        ))}
                    </span>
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
            className="md:h-[calc(var(--body-h)+var(--steps)*40svh)]"
        >
            <div ref={pinned} className="md:sticky md:top-[var(--pin)]">
                {body}
            </div>
        </div>
    );
}
