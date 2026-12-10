"use client";

import { useInView } from "motion/react";
import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { ToolIcons, type ToolId, TOOLS } from "./Tools";

export type VibeProject = {
    name: string;
    slug: string;
    line: string;
    tags: string[];
    img: string;
    href: string;
    tools: ToolId[];
};

type Phase = "idle" | "wire" | "build" | "done";

const EASE = "ease-[cubic-bezier(0.23,1,0.32,1)]";
const GLYPHS = "<>/_-=+*01";
const PIXEL_COLUMNS = [6, 10, 17, 30, 60, 120];
const PIXEL_STEP = 110;
const DECODE_TIME = 600;
const IMAGE_TIMEOUT = 1500;

function drawPixels(canvas: HTMLCanvasElement, img: HTMLImageElement, columns: number) {
    const ratio = canvas.clientWidth / canvas.clientHeight || 4 / 3;
    canvas.width = columns;
    canvas.height = Math.max(1, Math.round(columns / ratio));
    const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    canvas.getContext("2d")?.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
}

function scramble(text: string, settled: number) {
    return Array.from(text, (c, i) =>
        i < settled || c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
    ).join("");
}

function Part({
    phase,
    order,
    label,
    className = "",
    children,
}: {
    phase: Phase;
    order: number;
    label: string;
    className?: string;
    children: ReactNode;
}) {
    const built = phase === "build" || phase === "done";
    const delay = { transitionDelay: `${order * (built ? 90 : 70)}ms` };

    return (
        <span className={`relative block ${className}`}>
            <span
                style={delay}
                className={`block h-full transition-[opacity,translate] duration-250 ${EASE} ${
                    built ? "" : "translate-y-1 opacity-0 motion-reduce:translate-y-0"
                }`}
            >
                {children}
            </span>
            <span
                aria-hidden="true"
                style={delay}
                className={`pointer-events-none absolute inset-0 border border-dashed border-[#2f6fed] bg-[#2f6fed]/5 transition-opacity duration-200 ${EASE} ${
                    phase === "wire" ? "" : "opacity-0"
                }`}
            >
                <span className="absolute top-0 left-0 bg-[#2f6fed] px-1 text-[10px] leading-4 whitespace-nowrap text-white">
                    {label}
                </span>
            </span>
        </span>
    );
}

export function VibeCard({ project: p, index }: { project: VibeProject; index: number }) {
    const card = useRef<HTMLAnchorElement>(null);
    const image = useRef<HTMLImageElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const title = useRef<HTMLSpanElement>(null);
    const code = useRef<HTMLSpanElement>(null);
    const command = useRef<HTMLSpanElement>(null);
    const result = useRef<HTMLSpanElement>(null);
    const inView = useInView(card, { once: true, amount: 0.3 });
    const [phase, setPhase] = useState<Phase>("idle");
    const [sharp, setSharp] = useState(false);
    const [decoded, setDecoded] = useState(false);
    const [logging, setLogging] = useState(false);
    const [size, setSize] = useState({ card: "", image: "", title: "" });

    const measure = () => {
        if (!card.current || !canvas.current || !title.current) return;
        const { offsetWidth, offsetHeight } = card.current;
        const { clientWidth, clientHeight } = canvas.current;
        setSize({
            card: `${offsetWidth} × ${offsetHeight}`,
            image: `${clientWidth} × ${clientHeight}`,
            title: String(Math.round(parseFloat(getComputedStyle(title.current).fontSize))),
        });
    };

    useEffect(() => {
        if (!inView) return;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const timers = new Set<number>();
        let cancelled = false;
        let frame = 0;

        const wait = (ms: number) =>
            new Promise<void>((resolve) => {
                const id = window.setTimeout(() => {
                    timers.delete(id);
                    if (!cancelled) resolve();
                }, ms);
                timers.add(id);
            });

        const decodeTitle = async () => {
            await wait(90);
            const start = performance.now();
            const tick = (now: number) => {
                const t = Math.min(1, Math.max(0, (now - start) / DECODE_TIME));
                if (t === 1) {
                    setDecoded(true);
                    return;
                }
                if (code.current) {
                    code.current.textContent = scramble(p.name, Math.floor(t * p.name.length));
                }
                frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
        };

        const typeCommand = async () => {
            const text = `build ${p.slug}`;
            for (let i = 1; i <= text.length; i++) {
                if (command.current) command.current.textContent = text.slice(0, i);
                await wait(22);
            }
        };

        const sharpen = async () => {
            const img = image.current;
            if (img) {
                await Promise.race([img.decode().catch(() => undefined), wait(IMAGE_TIMEOUT)]);
            }
            if (cancelled) return;
            if (img?.naturalWidth && canvas.current) {
                for (const columns of PIXEL_COLUMNS) {
                    drawPixels(canvas.current, img, columns);
                    await wait(PIXEL_STEP);
                }
            }
            setSharp(true);
        };

        const play = async () => {
            await wait(still ? 0 : index * 140);
            if (still) {
                setSharp(true);
                setDecoded(true);
                setPhase("done");
                return;
            }
            measure();
            setPhase("wire");
            await wait(560);
            const start = performance.now();
            if (code.current) code.current.textContent = scramble(p.name, 0);
            setPhase("build");
            setLogging(true);
            decodeTitle();
            await Promise.all([typeCommand(), sharpen()]);
            if (cancelled) return;
            if (result.current) {
                result.current.textContent = `✓ ready in ${Math.round(performance.now() - start)}ms`;
            }
            setPhase("done");
            await wait(1100);
            setLogging(false);
        };

        play();

        return () => {
            cancelled = true;
            cancelAnimationFrame(frame);
            timers.forEach((id) => window.clearTimeout(id));
        };
    }, [inView, index, p.name, p.slug]);

    const blueprint = phase === "wire" || phase === "build";

    return (
        <li className="relative hover:z-10">
            <a
                ref={card}
                href={p.href}
                {...(p.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                onPointerEnter={measure}
                className={`group relative flex flex-col gap-5 rounded-[20px] border bg-bg p-3 text-head transition-[scale,border-color,box-shadow] duration-200 active:scale-[0.97] motion-reduce:active:scale-100 sm:flex-row sm:items-stretch ${EASE} ${
                    phase === "done"
                        ? "border-line shadow-[0_18px_36px_-26px_rgba(60,40,20,0.35)]"
                        : "border-transparent"
                }`}
            >
                <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-px rounded-[20px] border border-dashed border-[#2f6fed]/55 bg-[linear-gradient(rgb(47_111_237/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(47_111_237/0.08)_1px,transparent_1px)] bg-size-[12px_12px] transition-opacity duration-200 ${EASE} ${
                        blueprint ? "" : "opacity-0"
                    }`}
                />
                <Part
                    phase={phase}
                    order={0}
                    label={`img · ${size.image}`}
                    className="aspect-[4/3] shrink-0 sm:w-[240px]"
                >
                    <span className="relative block h-full overflow-hidden rounded-[14px]">
                        <Image
                            ref={image}
                            src={p.img}
                            alt=""
                            fill
                            sizes="(min-width: 640px) 240px, 100vw"
                            className={`object-cover ${sharp ? "" : "opacity-0"}`}
                        />
                        <canvas
                            ref={canvas}
                            aria-hidden="true"
                            className={`absolute inset-0 size-full [image-rendering:pixelated] ${
                                sharp ? "opacity-0" : ""
                            }`}
                        />
                        <span
                            aria-hidden="true"
                            className={`absolute inset-x-2 bottom-2 overflow-hidden rounded-md bg-[#141318]/90 px-2 py-1.5 text-[11px] leading-snug whitespace-nowrap text-[#e8e6e1] transition-opacity duration-200 ${EASE} ${
                                logging ? "" : "opacity-0"
                            }`}
                        >
                            <span className="block">
                                <span className="text-[#8a8794]">$ </span>
                                <span ref={command} />
                            </span>
                            <span ref={result} className="block min-h-[1lh] text-[#7ee787]" />
                        </span>
                    </span>
                </Part>
                <span className="flex min-w-0 flex-1 flex-col gap-3 py-1 pr-2">
                    <Part phase={phase} order={1} label={`title · Redaction ${size.title}`}>
                        <span className="flex items-start justify-between gap-3">
                            <span
                                ref={title}
                                className="relative font-serif text-h1m leading-tight md:text-h1"
                            >
                                <span className={decoded ? "" : "opacity-0"}>{p.name}</span>
                                <span
                                    ref={code}
                                    aria-hidden="true"
                                    className={`absolute inset-0 overflow-hidden ${
                                        decoded ? "hidden" : ""
                                    }`}
                                />
                            </span>
                            <span
                                aria-hidden="true"
                                className={`mt-1 text-base text-[#c8553b] transition-transform duration-200 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 ${EASE}`}
                            >
                                ↗
                            </span>
                        </span>
                    </Part>
                    <Part phase={phase} order={2} label="text · Courier New">
                        <span className="printed block max-w-[52ch] text-sm leading-relaxed">
                            {p.line}
                        </span>
                    </Part>
                    <Part phase={phase} order={3} label="tags · tools" className="mt-auto">
                        <span className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            <span className="flex flex-wrap gap-2">
                                {p.tags.map((t) => (
                                    <span
                                        key={t}
                                        className="rounded-full bg-[#fde7e1] px-3 py-1 text-sm text-[#b53424] dark:bg-[#3a201d] dark:text-[#f2a593] dark:shadow-[inset_0_0_0_1px_#7a3a2e]"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </span>
                            <ToolIcons tools={p.tools} />
                        </span>
                    </Part>
                </span>
                {phase === "done" && (
                    <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -inset-px rounded-[20px] border-[13px] border-[#93c47d]/40 bg-[#6fa8dc]/15 bg-clip-padding opacity-0 transition-opacity duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 ${EASE}`}
                    >
                        <span className="absolute bottom-[calc(100%+19px)] -left-[13px] rounded-md bg-[#1c1b19] px-2.5 py-1.5 text-[11px] leading-normal whitespace-nowrap text-[#e8e6e1]">
                            <span className="block">
                                <span className="text-[#d19aff]">a.vibe-card</span> {size.card}
                            </span>
                            <span className="block">
                                <span className="text-[#8ab4f8]">font</span> Redaction, Courier New
                            </span>
                            <span className="block">
                                <span className="text-[#8ab4f8]">made with</span>{" "}
                                {p.tools.map((id) => TOOLS[id].name).join(", ")}
                            </span>
                        </span>
                    </span>
                )}
            </a>
        </li>
    );
}
