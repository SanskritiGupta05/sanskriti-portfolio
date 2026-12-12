"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { TOOLS } from "./Tools";
import { SakuraButtonLink } from "./ui/sakura-button";
import type { VibeProject } from "./VibeCard";

const EASE = [0.23, 1, 0.32, 1] as const;
const TYPE = 26;
const ACCENT = "text-[#c8553b] dark:text-[#7ee787]";

function Lights() {
    return (
        <span aria-hidden="true" className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
    );
}

function Cursor() {
    const reduce = useReducedMotion();
    return (
        <motion.span
            aria-hidden="true"
            className="ml-1 inline-block h-[0.8em] w-[0.42em] bg-[#c8553b] dark:bg-[#7ee787]"
            animate={reduce ? undefined : { opacity: [1, 0, 1] }}
            transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.5, 1], ease: "linear" }}
        />
    );
}

function WindowCard({ p, index }: { p: VibeProject; index: number }) {
    const card = useRef<HTMLElement>(null);
    const inView = useInView(card, { once: true, amount: 0.3 });
    const reduce = useReducedMotion();
    const [typed, setTyped] = useState(0);
    const external = p.href.startsWith("http");

    useEffect(() => {
        if (!inView) return;
        if (reduce) {
            const id = requestAnimationFrame(() => setTyped(p.name.length));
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
            await wait(380 + index * 160);
            for (let i = 1; i <= p.name.length; i++) {
                setTyped(i);
                await wait(TYPE);
            }
        };
        run();
        return () => {
            cancelled = true;
            timers.forEach((id) => window.clearTimeout(id));
        };
    }, [inView, index, p.name.length, reduce]);

    return (
        <motion.article
            ref={card}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: 0.3, ease: EASE, delay: index * 0.1 }}
            className="overflow-hidden rounded-xl bg-[#fbfaf7] shadow-[0_18px_40px_-26px_rgba(60,40,20,0.4)] ring-1 ring-black/10 dark:bg-[#1c1b1f] dark:ring-white/10"
        >
            <div className="relative flex h-9 items-center bg-[#efece6] px-4 dark:bg-[#141318]">
                <Lights />
                <span
                    aria-hidden="true"
                    className="absolute inset-x-0 truncate px-20 text-center font-mono text-[11px] text-muted-foreground"
                >
                    ~/vibe-coded/{p.slug}
                </span>
            </div>
            <div className="flex flex-col gap-5 p-4 sm:flex-row sm:items-stretch sm:p-5">
                <a
                    href={p.href}
                    tabIndex={-1}
                    aria-hidden="true"
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="relative block aspect-[4/3] shrink-0 overflow-hidden rounded-md bg-surface ring-1 ring-black/10 sm:w-[240px] dark:ring-white/10"
                >
                    <motion.span
                        className="absolute inset-0 block"
                        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
                        animate={inView ? { opacity: 1, scale: 1 } : undefined}
                        transition={{ duration: 0.4, ease: EASE, delay: index * 0.1 + 0.15 }}
                    >
                        <Image
                            src={p.img}
                            alt=""
                            fill
                            sizes="(min-width: 640px) 240px, 100vw"
                            className="object-cover"
                        />
                    </motion.span>
                </a>
                <div className="flex min-w-0 flex-1 flex-col gap-3 py-1">
                    <h3 className="font-serif text-h1m leading-tight text-head md:text-h1">
                        <span aria-hidden="true" className={`mr-2 font-mono ${ACCENT}`}>
                            {"//"}
                        </span>
                        <span className="sr-only">{p.name}</span>
                        <span aria-hidden="true" className="relative inline-block">
                            <span className="invisible">
                                {p.name}
                                <span className="ml-1 inline-block w-[0.42em]" />
                            </span>
                            <span className="absolute inset-0">
                                {p.name.slice(0, typed)}
                                {inView && <Cursor />}
                            </span>
                        </span>
                    </h3>
                    <p className="printed max-w-[52ch] text-sm leading-relaxed">{p.line}</p>
                    <div className="flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                            <span
                                key={t}
                                className="border border-dashed border-line bg-surface px-2.5 py-1 text-sm text-muted-foreground"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                    <p className="font-mono text-[12px] text-muted-foreground">
                        made with {p.tools.map((t) => TOOLS[t].name.toLowerCase()).join(", ")}
                    </p>
                    <div className="mt-auto pt-2">
                        <SakuraButtonLink
                            href={p.href}
                            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                            tone="lacquer"
                            arrow="up-right"
                            finish="raised"
                            className="whitespace-nowrap"
                        >
                            {external ? "Open project" : "View case study"}
                        </SakuraButtonLink>
                    </div>
                </div>
            </div>
        </motion.article>
    );
}

export function VibeWindows({ projects }: { projects: VibeProject[] }) {
    return (
        <ul className="grid gap-5">
            {projects.map((p, i) => (
                <li key={p.slug}>
                    <WindowCard p={p} index={i} />
                </li>
            ))}
        </ul>
    );
}
