"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { TOOLS } from "@/components/Tools";
import { SakuraButtonLink } from "@/components/ui/sakura-button";
import type { VibeProject } from "@/components/VibeCard";

const EASE = [0.23, 1, 0.32, 1] as const;

function Lights() {
    return (
        <span aria-hidden="true" className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
    );
}

function Reveal({ order, children }: { order: number; children: ReactNode }) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EASE, delay: order * 0.06 }}
        >
            {children}
        </motion.div>
    );
}

export function ctaLabel(p: VibeProject) {
    return p.href.startsWith("http") ? "Open project" : "View case study";
}

function Cta({ p }: { p: VibeProject }) {
    return (
        <SakuraButtonLink
            href={p.href}
            {...(p.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
            tone="lacquer"
            arrow="up-right"
            finish="raised"
            className="whitespace-nowrap"
        >
            {ctaLabel(p)}
        </SakuraButtonLink>
    );
}

const K = "text-[#d19aff]";
const S = "text-[#7ee787]";
const B = "text-[#8ab4f8]";
const G = "text-[#8a8794]";

export function EditorDemo({ projects }: { projects: VibeProject[] }) {
    const [active, setActive] = useState(0);
    const p = projects[active];
    const q = (v: string) => <span className={S}>&quot;{v}&quot;</span>;
    const code: ReactNode[] = [
        <>
            <span className={K}>export const</span> <span className={B}>project</span> = {"{"}
        </>,
        <>
            {"  "}name: {q(p.name)},
        </>,
        <>
            {"  "}line: {q(p.line)},
        </>,
        <>
            {"  "}tags: [
            {p.tags.map((t, i) => (
                <span key={t}>
                    {i ? ", " : ""}
                    {q(t)}
                </span>
            ))}
            ],
        </>,
        <>
            {"  "}tools: [
            {p.tools.map((t, i) => (
                <span key={t}>
                    {i ? ", " : ""}
                    {q(TOOLS[t].name.toLowerCase())}
                </span>
            ))}
            ],
        </>,
        <>
            {"  "}href: {q(p.href)},
        </>,
        <>
            {"}"} <span className={K}>as const</span>;
        </>,
    ];

    return (
        <div className="overflow-hidden rounded-xl bg-[#1b1a1f] font-mono text-[13px] text-[#e8e6e1] shadow-[0_0_0_1px_rgba(0,0,0,0.35),0_28px_60px_-28px_rgba(30,20,10,0.55)]">
            <div className="relative flex h-10 items-center bg-[#2b2b2d] px-4">
                <Lights />
                <span className="absolute inset-x-0 text-center text-[12px] text-[#c9c7c2]">
                    sanskriti · editor
                </span>
            </div>
            <div className="grid md:grid-cols-[190px_1fr]">
                <div className="border-b border-white/10 bg-[#161519] py-3 md:border-r md:border-b-0">
                    <p
                        aria-hidden="true"
                        className={`px-4 pb-2 text-[11px] tracking-[0.12em] ${G}`}
                    >
                        EXPLORER
                    </p>
                    <p aria-hidden="true" className="px-4 pb-1 text-[#b6b3ad]">
                        ▾ vibe-coded
                    </p>
                    <ul className="flex gap-1 overflow-x-auto px-2 md:block md:overflow-visible">
                        {projects.map((project, i) => (
                            <li key={project.slug} className="shrink-0">
                                <button
                                    type="button"
                                    aria-pressed={i === active}
                                    onClick={() => setActive(i)}
                                    className={`w-full rounded-sm px-2 py-1 text-left transition-[background-color,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#c6e04b] active:scale-[0.97] motion-reduce:active:scale-100 md:pl-5 ${
                                        i === active
                                            ? "bg-white/10 text-white"
                                            : `text-[#b6b3ad] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/5`
                                    }`}
                                >
                                    <span className={B}>{project.slug}</span>.ts
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_250px]">
                    <div className="min-w-0">
                        <div className="flex h-9 items-end border-b border-white/10 bg-[#161519] px-2">
                            <span className="rounded-t-sm border-t-2 border-[#c6e04b] bg-[#1b1a1f] px-3 py-1.5">
                                {p.slug}.ts
                            </span>
                        </div>
                        <div key={p.slug} className="grid gap-0.5 px-4 py-4 leading-[1.7]">
                            {code.map((line, i) => (
                                <Reveal key={i} order={i}>
                                    <div className="flex gap-4">
                                        <span
                                            aria-hidden="true"
                                            className={`w-4 shrink-0 text-right ${G}`}
                                        >
                                            {i + 1}
                                        </span>
                                        <span className="min-w-0 break-words whitespace-pre-wrap">
                                            {line}
                                        </span>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                        <div className="px-4 pb-5 md:pl-12">
                            <Cta p={p} />
                        </div>
                    </div>
                    <div className="border-t border-white/10 bg-[#161519] p-3 lg:border-t-0 lg:border-l">
                        <p aria-hidden="true" className={`pb-2 text-[11px] tracking-[0.12em] ${G}`}>
                            PREVIEW
                        </p>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#141318]">
                            <motion.div
                                key={p.slug}
                                className="absolute inset-0"
                                initial={{ opacity: 0, scale: 1.04 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.28, ease: EASE }}
                            >
                                <Image
                                    src={p.img}
                                    alt={`${p.name} preview`}
                                    fill
                                    sizes="250px"
                                    className="object-cover"
                                />
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-between gap-3 bg-[#c8553b] px-4 py-1.5 text-[12px] text-white">
                <span>
                    ✓ saved · made with {p.tools.map((t) => TOOLS[t].name.toLowerCase()).join(", ")}
                </span>
            </div>
        </div>
    );
}

const DURATION = 1100;
const GAP = 380;

export function InstallDemo({ projects }: { projects: VibeProject[] }) {
    const root = useRef<HTMLUListElement>(null);
    const inView = useInView(root, { once: true, amount: 0.4 });
    const reduce = useReducedMotion();
    const [progress, setProgress] = useState<number[]>(() => projects.map(() => 0));

    useEffect(() => {
        if (!inView) return;
        if (reduce) {
            const id = requestAnimationFrame(() => setProgress(projects.map(() => 100)));
            return () => cancelAnimationFrame(id);
        }
        let frame = 0;
        const start = performance.now();
        const tick = (now: number) => {
            const next = projects.map((_, i) => {
                const t = Math.min(1, Math.max(0, (now - start - 300 - i * GAP) / DURATION));
                return Math.round((1 - Math.pow(1 - t, 3)) * 100);
            });
            setProgress(next);
            if (next.some((v) => v < 100)) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [inView, projects, reduce]);

    return (
        <ul ref={root} className="grid gap-3">
            {projects.map((p, i) => {
                const pct = progress[i];
                const done = pct === 100;
                const external = p.href.startsWith("http");
                return (
                    <li key={p.slug}>
                        <a
                            href={p.href}
                            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                            className={`group flex items-center gap-4 rounded-2xl bg-surface p-3 font-mono ring-1 ring-line transition-[scale] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5`}
                        >
                            <span className="relative size-16 shrink-0 overflow-hidden rounded-[18px] bg-[#141318] shadow-[0_8px_18px_-10px_rgba(40,30,20,0.5)] ring-1 ring-black/10">
                                <Image
                                    src={p.img}
                                    alt=""
                                    fill
                                    sizes="64px"
                                    className={`object-cover transition-opacity duration-300 ${done ? "" : "opacity-25"}`}
                                />
                            </span>
                            <span className="grid min-w-0 flex-1 gap-1.5">
                                <span className="font-serif text-h1m leading-tight text-head md:text-h1">
                                    {p.name}
                                </span>
                                {done ? (
                                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted-foreground">
                                        <span className="text-[#2f9e55]">✓ installed</span>
                                        <span>
                                            made with{" "}
                                            {p.tools
                                                .map((t) => TOOLS[t].name.toLowerCase())
                                                .join(", ")}
                                        </span>
                                    </span>
                                ) : (
                                    <span className="grid gap-1.5">
                                        <span className="text-[12px] text-muted-foreground">
                                            {pct === 0
                                                ? "waiting…"
                                                : `installing ${p.slug}… ${pct}%`}
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className="block h-1.5 overflow-hidden rounded-full bg-black/10 dark:bg-white/15"
                                        >
                                            <span
                                                className="block h-full w-full origin-left rounded-full bg-[#c8553b]"
                                                style={{ transform: `scaleX(${pct / 100})` }}
                                            />
                                        </span>
                                    </span>
                                )}
                            </span>
                            <span
                                className={`shrink-0 rounded-full bg-[#c8553b] px-4 py-1.5 text-[12px] tracking-[0.08em] whitespace-nowrap text-white uppercase max-sm:px-3 transition-opacity duration-200 ${done ? "" : "opacity-0"}`}
                            >
                                <span className="max-sm:hidden">{ctaLabel(p)} </span>↗
                            </span>
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}

type Part = "img" | "title" | "text" | "tags";

export function InspectorDemo({ projects }: { projects: VibeProject[] }) {
    const [active, setActive] = useState(0);
    const [part, setPart] = useState<Part | null>(null);
    const [size, setSize] = useState("");
    const refs = useRef<Partial<Record<Part, HTMLElement | null>>>({});
    const p = projects[active];

    const aim = (next: Part | null) => {
        setPart(next);
        const el = next ? refs.current[next] : null;
        setSize(el ? `${el.offsetWidth} × ${el.offsetHeight}` : "");
    };

    const lit = (name: Part) =>
        part === name
            ? "outline-2 outline-[#2f6fed] bg-[#2f6fed]/15 relative z-10"
            : "outline-2 outline-transparent";

    const row = (name: Part, label: ReactNode) => (
        <button
            type="button"
            onPointerEnter={() => aim(name)}
            onPointerLeave={() => aim(null)}
            onFocus={() => aim(name)}
            onBlur={() => aim(null)}
            className={`block w-full rounded-sm py-0.5 pl-10 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#c6e04b] ${
                part === name ? "bg-[#2f6fed]/30 text-white" : "text-[#b6b3ad]"
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="grid overflow-hidden rounded-xl bg-[#1b1a1f] font-mono text-[12.5px] text-[#e8e6e1] shadow-[0_0_0_1px_rgba(0,0,0,0.35),0_28px_60px_-28px_rgba(30,20,10,0.55)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div className="border-b border-white/10 md:border-r md:border-b-0">
                <div className="flex h-10 items-center gap-3 bg-[#2b2b2d] px-4">
                    <Lights />
                    <span className="text-[12px] text-[#c9c7c2]">Elements</span>
                </div>
                <div className="py-3 leading-[1.75]">
                    <p aria-hidden="true" className="px-3">
                        <span className={G}>{"<"}</span>
                        <span className={K}>ul</span> <span className={B}>class</span>=
                        <span className={S}>&quot;vibe-projects&quot;</span>
                        <span className={G}>{">"}</span>
                    </p>
                    {projects.map((project, i) => {
                        const on = i === active;
                        return (
                            <div key={project.slug}>
                                <button
                                    type="button"
                                    aria-pressed={on}
                                    onClick={() => {
                                        setActive(i);
                                        aim(null);
                                    }}
                                    className={`block w-full rounded-sm py-0.5 pl-6 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#c6e04b] ${
                                        on
                                            ? "bg-white/10"
                                            : `[@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/5`
                                    }`}
                                >
                                    <span className={G}>{on ? "▾ " : "▸ "}</span>
                                    <span className={G}>{"<"}</span>
                                    <span className={K}>li</span>{" "}
                                    <span className={B}>data-project</span>=
                                    <span className={S}>&quot;{project.slug}&quot;</span>
                                    <span className={G}>{">"}</span>
                                </button>
                                {on && (
                                    <div>
                                        {row(
                                            "img",
                                            <>
                                                <span className={G}>{"<"}</span>
                                                <span className={K}>img</span>{" "}
                                                <span className={B}>src</span>=
                                                <span className={S}>
                                                    &quot;{project.img.split("/").pop()}&quot;
                                                </span>
                                                <span className={G}>{" />"}</span>
                                            </>,
                                        )}
                                        {row(
                                            "title",
                                            <>
                                                <span className={G}>{"<"}</span>
                                                <span className={K}>h3</span>
                                                <span className={G}>{">"}</span>
                                                {project.name}
                                                <span className={G}>{"</h3>"}</span>
                                            </>,
                                        )}
                                        {row(
                                            "text",
                                            <>
                                                <span className={G}>{"<"}</span>
                                                <span className={K}>p</span>
                                                <span className={G}>{">"}</span>…
                                                <span className={G}>{"</p>"}</span>
                                            </>,
                                        )}
                                        {row(
                                            "tags",
                                            <>
                                                <span className={G}>{"<"}</span>
                                                <span className={K}>ul</span>{" "}
                                                <span className={B}>class</span>=
                                                <span className={S}>&quot;tags&quot;</span>
                                                <span className={G}>{">…</ul>"}</span>
                                            </>,
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                    <p aria-hidden="true" className="px-3">
                        <span className={G}>{"</ul>"}</span>
                    </p>
                </div>
            </div>
            <div className="bg-bg p-5 text-head md:p-6">
                <div key={p.slug} className="grid gap-3">
                    <div
                        ref={(el) => {
                            refs.current.img = el;
                        }}
                        className={`relative aspect-[4/3] w-full overflow-hidden rounded-md transition-colors duration-150 ${lit("img")}`}
                    >
                        <Image
                            src={p.img}
                            alt={`${p.name} preview`}
                            fill
                            sizes="(min-width: 768px) 360px, 100vw"
                            className="object-cover"
                        />
                    </div>
                    <h3
                        ref={(el) => {
                            refs.current.title = el;
                        }}
                        className={`w-fit font-serif text-h1m leading-tight transition-colors duration-150 md:text-h1 ${lit("title")}`}
                    >
                        {p.name}
                    </h3>
                    <p
                        ref={(el) => {
                            refs.current.text = el;
                        }}
                        className={`printed text-sm leading-relaxed transition-colors duration-150 ${lit("text")}`}
                    >
                        {p.line}
                    </p>
                    <ul
                        ref={(el) => {
                            refs.current.tags = el;
                        }}
                        className={`flex w-fit flex-wrap gap-2 transition-colors duration-150 ${lit("tags")}`}
                    >
                        {p.tags.map((t) => (
                            <li
                                key={t}
                                className="border border-dashed border-line bg-surface px-2.5 py-1 text-sm text-muted-foreground"
                            >
                                {t}
                            </li>
                        ))}
                    </ul>
                    <div className="grid justify-items-start gap-3 text-[12px]">
                        <span
                            className={`min-h-7 bg-[#1c1b19] px-2.5 py-1 whitespace-nowrap text-[#e8e6e1] transition-opacity duration-150 ${part ? "" : "opacity-0"}`}
                        >
                            <span className={K}>{part ?? "element"}</span> {size}
                        </span>
                        <Cta p={p} />
                    </div>
                </div>
            </div>
        </div>
    );
}
