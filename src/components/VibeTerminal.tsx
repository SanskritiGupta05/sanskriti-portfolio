"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";

import { TOOLS } from "./Tools";
import { SakuraButtonLink } from "./ui/sakura-button";
import { drawPixels, type VibeProject } from "./VibeCard";

type Stage = "idle" | "typing" | "building" | "done";

const EASE = [0.23, 1, 0.32, 1] as const;
const COLUMNS = [6, 10, 17, 30, 60, 120];
const STEP = 90;
const TYPE = 24;
const IMAGE_TIMEOUT = 1500;

const GREY = "text-[#8a8794]";
const GREEN = "text-[#7ee787]";
const LIME = "text-[#c6e04b]";
const PURPLE = "text-[#d19aff]";
const BLUE = "text-[#8ab4f8]";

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
            className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-[#e8e6e1]"
            animate={reduce ? undefined : { opacity: [1, 0, 1] }}
            transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.5, 1], ease: "linear" }}
        />
    );
}

function Line({ order, children }: { order: number; children: React.ReactNode }) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EASE, delay: order * 0.07 }}
        >
            {children}
        </motion.div>
    );
}

export function VibeTerminal({ projects }: { projects: VibeProject[] }) {
    const root = useRef<HTMLDivElement>(null);
    const list = useRef<HTMLUListElement>(null);
    const image = useRef<HTMLImageElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const inView = useInView(root, { once: true, amount: 0.35 });
    const reduce = useReducedMotion();
    const [active, setActive] = useState(0);
    const [stage, setStage] = useState<Stage>("idle");
    const [typed, setTyped] = useState("");
    const [dots, setDots] = useState(0);
    const [took, setTook] = useState(0);
    const [sharp, setSharp] = useState(false);
    const p = projects[active];

    useEffect(() => {
        if (!inView) return;
        let cancelled = false;
        let ticker = 0;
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
            const command = `open ${p.slug}`;
            setSharp(false);
            setTook(0);
            setDots(0);
            if (reduce) {
                setTyped(command);
                setSharp(true);
                setStage("done");
                return;
            }
            setStage("typing");
            setTyped("");
            await wait(220);
            for (let i = 1; i <= command.length; i++) {
                setTyped(command.slice(0, i));
                await wait(TYPE);
            }
            await wait(180);
            setStage("building");
            const start = performance.now();
            ticker = window.setInterval(() => setDots((d) => (d + 1) % 4), 180);
            const img = image.current;
            if (img) {
                await Promise.race([img.decode().catch(() => undefined), wait(IMAGE_TIMEOUT)]);
            }
            if (img?.naturalWidth && canvas.current) {
                for (const columns of COLUMNS) {
                    drawPixels(canvas.current, img, columns);
                    await wait(STEP);
                }
            }
            window.clearInterval(ticker);
            setTook(Math.round(performance.now() - start));
            setSharp(true);
            setStage("done");
        };

        run();

        return () => {
            cancelled = true;
            window.clearInterval(ticker);
            timers.forEach((id) => window.clearTimeout(id));
        };
    }, [inView, p.slug, reduce]);

    const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
        const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        const next = (active + step + projects.length) % projects.length;
        setActive(next);
        list.current?.querySelectorAll("button")[next]?.focus();
    };

    const external = p.href.startsWith("http");

    return (
        <div ref={root} className="relative grid gap-6 md:block md:min-h-[480px]">
            <div className="overflow-hidden rounded-xl bg-[#0c0c0d] font-mono shadow-[0_0_0_1px_rgba(0,0,0,0.35),0_28px_60px_-28px_rgba(30,20,10,0.55)] md:w-[70%]">
                <div className="relative flex h-10 items-center bg-[#2b2b2d] px-4">
                    <Lights />
                    <span className="absolute inset-x-0 text-center text-[12px] text-[#c9c7c2]">
                        sanskriti · vibe-coded
                    </span>
                </div>
                <div className="min-h-[380px] px-5 py-5 text-[13px] leading-[1.75] text-[#e8e6e1] md:pr-[23%] md:pl-7 md:text-[14px]">
                    <p aria-hidden="true">
                        <span className={GREY}>~/sanskriti</span> <span className={PURPLE}>$</span>{" "}
                        ls vibe-coded/
                    </p>
                    <ul ref={list} onKeyDown={onKeyDown} className="mt-1 mb-4">
                        {projects.map((project, i) => {
                            const on = i === active;
                            return (
                                <li key={project.slug}>
                                    <button
                                        type="button"
                                        aria-pressed={on}
                                        onClick={() => setActive(i)}
                                        className={`flex w-full items-center gap-3 rounded-sm px-2 py-0.5 text-left transition-[background-color,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#c6e04b] active:scale-[0.98] motion-reduce:active:scale-100 ${
                                            on
                                                ? "bg-white/10 text-white"
                                                : "text-[#b6b3ad] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/5"
                                        }`}
                                    >
                                        <span aria-hidden="true" className={on ? LIME : GREY}>
                                            {on ? ">" : "·"}
                                        </span>
                                        <span aria-hidden="true" className={GREY}>
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span className={on ? BLUE : ""}>{project.slug}/</span>
                                        <span
                                            aria-hidden="true"
                                            className={`ml-auto hidden truncate sm:block ${GREY}`}
                                        >
                                            {project.tags[0]}
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>

                    <p aria-hidden="true">
                        <span className={GREY}>~/sanskriti</span> <span className={PURPLE}>$</span>{" "}
                        {typed}
                        {stage !== "building" && stage !== "done" && <Cursor />}
                    </p>

                    {(stage === "building" || stage === "done") && (
                        <p aria-hidden="true" className="pl-4">
                            {stage === "building" ? (
                                <span className={LIME}>building{".".repeat(dots)}</span>
                            ) : (
                                <span className={GREEN}>✓ built in {took}ms</span>
                            )}
                        </p>
                    )}

                    {stage === "done" && (
                        <div key={p.slug} className="mt-3 grid gap-1 pl-4">
                            <Line order={0}>
                                <span className="text-[#e8e6e1]">{p.line}</span>
                            </Line>
                            <Line order={1}>
                                <span className={GREY}>tags </span>
                                <span className={PURPLE}>
                                    {p.tags
                                        .map((t) => `#${t.toLowerCase().replace(/ /g, "-")}`)
                                        .join(" ")}
                                </span>
                            </Line>
                            <Line order={2}>
                                <span className={GREY}>made with </span>
                                <span className={BLUE}>
                                    {p.tools.map((id) => TOOLS[id].name.toLowerCase()).join(", ")}
                                </span>
                            </Line>
                            <Line order={3}>
                                <div className="pt-2">
                                    <SakuraButtonLink
                                        href={p.href}
                                        {...(external
                                            ? { target: "_blank", rel: "noreferrer" }
                                            : {})}
                                        tone="lacquer"
                                        arrow="up-right"
                                        finish="raised"
                                        className="whitespace-nowrap"
                                    >
                                        {external ? "Open project" : "View case study"}
                                    </SakuraButtonLink>
                                </div>
                            </Line>
                        </div>
                    )}
                </div>
            </div>

            <div className="overflow-hidden rounded-xl bg-bg shadow-[0_18px_40px_-24px_rgba(60,40,20,0.35)] ring-1 ring-line md:absolute md:top-16 md:right-0 md:w-[44%]">
                <div className="relative flex h-9 items-center bg-surface px-3.5">
                    <Lights />
                    <span className="absolute inset-x-0 truncate px-16 text-center text-[11px] text-muted-foreground">
                        preview · {p.slug}
                    </span>
                </div>
                <div key={p.slug} className="relative aspect-[4/3] bg-[#141318]">
                    <Image
                        ref={image}
                        src={p.img}
                        alt={`${p.name} preview`}
                        fill
                        sizes="(min-width: 768px) 380px, 100vw"
                        className={`object-cover transition-opacity duration-200 ${sharp ? "" : "opacity-0"}`}
                    />
                    <canvas
                        ref={canvas}
                        aria-hidden="true"
                        className={`absolute inset-0 size-full [image-rendering:pixelated] ${sharp ? "opacity-0" : ""}`}
                    />
                </div>
            </div>
        </div>
    );
}
