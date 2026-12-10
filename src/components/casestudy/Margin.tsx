"use client";

import { motion, type MotionValue, useScroll } from "motion/react";
import { Figtree } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";

import { Paperclip } from "@/components/PaperStack";
import { revealOnScroll } from "@/components/Reveal";

import { Folder, PaperEdge } from "./Folder";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-read", display: "swap" });

const HIDE_HEAD = "motion-safe:[&>*>*:not([data-shown])]:opacity-0";
const HIDE_BODY =
    "motion-safe:[&>section>*:not([data-shown])]:opacity-0 motion-safe:[&>:not(section):not([data-shown])]:opacity-0";

export type TocItem = {
    id: string;
    label: string;
    match?: string[];
    sub?: { id: string; label: string }[];
};

function BackToTop({
    progress,
    end,
}: {
    progress: MotionValue<number>;
    end: React.RefObject<HTMLDivElement | null>;
}) {
    const [show, setShow] = useState(false);
    useEffect(() => {
        const on = () => {
            const bottom = end.current?.getBoundingClientRect().bottom ?? Infinity;
            setShow(window.scrollY > 900 && bottom > window.innerHeight - 40);
        };
        on();
        window.addEventListener("scroll", on, { passive: true });
        window.addEventListener("resize", on);
        return () => {
            window.removeEventListener("scroll", on);
            window.removeEventListener("resize", on);
        };
    }, [end]);
    const toTop = () => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    };
    return (
        <button
            type="button"
            onClick={toTop}
            aria-label="Back to the top"
            tabIndex={show ? 0 : -1}
            className={`skeu group fixed right-5 bottom-5 z-40 grid size-12 place-items-center rounded-full transition-[translate,scale,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 active:scale-[0.97] md:right-8 md:bottom-8 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                className="absolute inset-0 size-full -rotate-90"
            >
                <circle cx="24" cy="24" r="21" fill="none" stroke="var(--line)" strokeWidth="2" />
                <motion.circle
                    cx="24"
                    cy="24"
                    r="21"
                    fill="none"
                    stroke="var(--cs-accent)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    style={{ pathLength: progress }}
                />
            </svg>
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="relative size-[18px] text-[var(--cs-accent)] transition-transform group-hover:-translate-y-0.5"
            >
                <path
                    d="M12 19V5M6 11l6-6 6 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <span className="pointer-events-none absolute right-[calc(100%+10px)] rounded-md bg-[#1e1e1e] px-2 py-1 text-[11px] whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                Back to top
            </span>
        </button>
    );
}

function BracketNav({
    toc,
    active,
    activeSub,
    back,
}: {
    toc: TocItem[];
    active?: string;
    activeSub?: string;
    back: { href: string; label: string; current: string };
}) {
    const list = useRef<HTMLOListElement>(null);
    const tops = useRef<number[]>([]);

    useLayoutEffect(() => {
        const rows = [...(list.current?.children ?? [])] as HTMLElement[];
        const next = rows.map((row) => row.offsetTop);
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!still) {
            rows.forEach((row, i) => {
                const shift = (tops.current[i] ?? next[i]) - next[i];
                if (!shift) return;
                row.animate(
                    [{ transform: `translateY(${shift}px)` }, { transform: "translateY(0)" }],
                    { duration: 220, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
                );
            });
        }
        tops.current = next;
    }, [active]);

    return (
        <nav
            aria-label="Contents"
            className={`font-mono hidden md:sticky md:top-0 md:block md:max-h-dvh md:overflow-y-auto md:pr-4 md:pb-12 [scrollbar-width:none] [-webkit-text-stroke:0.5px_currentColor] md:pl-[max(24px,3vw)] md:pt-12`}
        >
            <p className="mb-6 text-[13px] leading-6 tracking-[0.04em] text-head uppercase">
                <Link
                    href={back.href}
                    className="inline-block origin-left text-muted-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-head active:scale-[0.97] motion-reduce:transition-none"
                >
                    ← {back.label}
                </Link>{" "}
                / <span className="text-[var(--cs-text)]">{back.current}</span>
            </p>
            <ol ref={list} className="relative grid">
                {toc.map((s) => {
                    const on = active === s.id;
                    return (
                        <li key={s.id}>
                            <a
                                href={`#${s.id}`}
                                aria-current={on ? "location" : undefined}
                                className={`flex w-fit origin-left gap-2 text-[13px] leading-6 tracking-[0.04em] uppercase transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${on ? "text-head" : "text-muted-foreground hover:text-head"}`}
                            >
                                <span
                                    aria-hidden="true"
                                    className="relative flex w-[3ch] shrink-0 justify-between"
                                >
                                    <span>[</span>
                                    <span
                                        className={`absolute top-1/2 left-1/2 -mt-0.5 -ml-0.5 size-1 rounded-full bg-[var(--cs-text)] transition-[scale,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${on ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                                    />
                                    <span>]</span>
                                </span>
                                <span>{s.label}</span>
                            </a>
                            {on && s.sub && (
                                <ol className="grid gap-1 pt-1 pb-3 pl-[32px] text-[12px] leading-[18px] transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none starting:-translate-y-1 starting:opacity-0">
                                    {s.sub.map((p) => {
                                        const here = activeSub === p.id;
                                        const [, n, text] = p.label.match(/^#(\d+) (.+)$/) ?? [
                                            "",
                                            "+",
                                            p.label,
                                        ];
                                        return (
                                            <li key={p.id}>
                                                <a
                                                    href={`#${p.id}`}
                                                    aria-current={here ? "location" : undefined}
                                                    className={`grid origin-left grid-cols-[2ch_1fr] py-0.5 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${here ? "text-head" : "text-muted-foreground hover:text-head"}`}
                                                >
                                                    <span
                                                        className={
                                                            here ? "text-[var(--cs-text)]" : ""
                                                        }
                                                    >
                                                        {n}
                                                    </span>
                                                    <span>{text}</span>
                                                </a>
                                            </li>
                                        );
                                    })}
                                </ol>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}

export function CaseStudyFrame({
    toc,
    header,
    children,
    accent = "#c8553b",
    accentText = accent,
    back,
}: {
    toc: TocItem[];
    header: ReactNode;
    children: ReactNode;
    accent?: string;
    accentText?: string;
    back: { href: string; label: string; current: string };
}) {
    const box = useRef<HTMLDivElement>(null);
    const head = useRef<HTMLDivElement>(null);
    const body = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: box,
        offset: ["start start", "end end"],
    });
    const [active, setActive] = useState(toc[0]?.id);
    const [activeSub, setActiveSub] = useState<string | undefined>();

    useEffect(() => {
        const owner = new Map<string, string>();
        const subs = new Set<string>();
        toc.forEach((t) => {
            (t.match ?? [t.id]).forEach((id) => owner.set(id, t.id));
            t.sub?.forEach((s) => {
                owner.set(s.id, t.id);
                subs.add(s.id);
            });
        });
        const io = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (!e.isIntersecting) return;
                    setActive(owner.get(e.target.id) ?? e.target.id);
                    setActiveSub(subs.has(e.target.id) ? e.target.id : undefined);
                }),
            { rootMargin: "-35% 0px -60% 0px" },
        );
        owner.forEach((_, id) => {
            const el = document.getElementById(id);
            if (el) io.observe(el);
        });
        return () => io.disconnect();
    }, [toc]);

    useEffect(() => {
        const intro = head.current;
        const article = body.current;
        if (!intro || !article) return;
        return revealOnScroll([intro, article], () => [
            ...[...intro.querySelectorAll<HTMLElement>(":scope > * > *")].map((el, i) => ({
                el,
                order: i,
            })),
            ...[...article.children]
                .flatMap((c) => (c.tagName === "SECTION" ? [...c.children] : [c]))
                .map((el) => ({ el: el as HTMLElement })),
        ]);
    }, []);

    const intro = (
        <div ref={head} className={`contents ${HIDE_HEAD}`}>
            {header}
        </div>
    );

    const bar = (
        <>
            <motion.div
                aria-hidden="true"
                className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[var(--cs-accent)]"
                style={{ scaleX: scrollYProgress }}
            />
            <BackToTop progress={scrollYProgress} end={box} />
        </>
    );

    return (
        <div
            ref={box}
            className="relative [--cs-text:var(--cs-brand)] dark:[--cs-text:color-mix(in_oklab,var(--cs-brand),white_40%)]"
            style={{ "--cs-accent": accent, "--cs-brand": accentText } as React.CSSProperties}
        >
            {bar}
            <div className="md:grid md:grid-cols-[minmax(220px,22vw)_1fr] md:items-start">
                <BracketNav toc={toc} active={active} activeSub={activeSub} back={back} />
                <div className="relative mt-6 ml-3 md:mt-5 md:ml-[60px]">
                    <Folder />
                    <div className="relative">
                        <PaperEdge />
                        <Paperclip className="absolute -top-6 z-10 !h-[70px] !w-6 rotate-[18deg] left-2 sm:-left-1.5" />
                        <span
                            aria-hidden="true"
                            className="absolute top-0 z-10 hidden w-[34px] rotate-180 rounded-t-[2px] px-[9px] py-5 font-mono text-[12px] font-bold tracking-[0.2em] text-[#f6e4d8] uppercase [writing-mode:vertical-rl] [text-shadow:0_1px_0_rgba(90,20,15,0.45)] sm:block left-[18px]"
                            style={{
                                backgroundColor: "#c64a40",
                                backgroundImage:
                                    "repeating-linear-gradient(0deg, rgba(255,255,255,0.07) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 3px)",
                                boxShadow:
                                    "inset 0 0 0 2px rgba(120,25,20,0.25), inset 0 0 0 3px rgba(255,235,225,0.12), 0 8px 14px -8px rgba(110,30,20,0.55)",
                            }}
                        >
                            Case study
                        </span>
                        <div
                            className={`relative ${figtree.variable} [font-family:var(--font-read),system-ui,sans-serif] [&_:where(.label)]:[font-family:var(--font-mono)] [&_:where(.label)]:[-webkit-text-stroke:0.5px_currentColor] max-w-[1040px] px-6 pt-12 pb-24 sm:pr-10 sm:pl-[68px] [&_h2]:max-w-[44ch] [&_p.printed]:max-w-[82ch] [&_.printed]:[filter:none] [&_.printed]:[text-shadow:none] [&_.printed]:[-webkit-text-stroke:0]`}
                        >
                            {intro}
                            <article
                                ref={body}
                                className={`mt-12 grid min-w-0 gap-16 ${HIDE_BODY}`}
                            >
                                {children}
                            </article>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function Shot({
    src,
    w,
    h,
    alt,
    caption,
}: {
    src: string;
    w: number;
    h: number;
    alt: string;
    caption?: string;
}) {
    return (
        <figure className="grid gap-2">
            <div className="overflow-hidden rounded-[16px] border border-line bg-surface/40">
                <Image
                    src={src}
                    alt={alt}
                    width={w}
                    height={h}
                    sizes="(min-width: 1080px) 820px, 100vw"
                    className="block h-auto w-full"
                />
            </div>
            {caption && <figcaption className="label">{caption}</figcaption>}
        </figure>
    );
}

export function BeforeAfter({
    before,
    after,
}: {
    before: { src: string; w: number; h: number };
    after: { src: string; w: number; h: number };
}) {
    const [showAfter, setShowAfter] = useState(true);
    const cur = showAfter ? after : before;
    return (
        <div className="grid gap-3">
            <div className="flex w-fit gap-1 rounded-full border border-line bg-surface/60 p-1">
                {(["Before", "After"] as const).map((t) => (
                    <button
                        key={t}
                        type="button"
                        aria-pressed={(t === "After") === showAfter}
                        onClick={() => setShowAfter(t === "After")}
                        className={`rounded-full px-4 py-1 text-sm transition ${(t === "After") === showAfter ? "bg-bg text-head shadow-sm" : "text-muted-foreground"}`}
                    >
                        {t}
                    </button>
                ))}
            </div>
            <div className="overflow-hidden rounded-[16px] border border-line bg-surface/40">
                <Image
                    key={cur.src}
                    src={cur.src}
                    alt={showAfter ? "After" : "Before"}
                    width={cur.w}
                    height={cur.h}
                    sizes="(min-width: 1080px) 820px, 100vw"
                    className="block h-auto w-full"
                />
            </div>
        </div>
    );
}

export function Note({
    label,
    children,
    tilt = -1.2,
}: {
    label?: string;
    children: ReactNode;
    tilt?: number;
}) {
    return (
        <div
            className="relative w-fit max-w-[48ch] bg-[#fff7dc] px-5 pt-6 pb-4 shadow-[0_10px_20px_-14px_rgba(80,60,20,0.5)] dark:bg-[#2a2517] dark:shadow-[0_12px_24px_-14px_rgba(0,0,0,0.8)]"
            style={{ rotate: `${tilt}deg` }}
        >
            <span
                aria-hidden="true"
                className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-3deg] bg-[#f4c7bd]/80 dark:bg-[#f4c7bd]/35"
            />
            {label && <span className="label mb-1 block">{label}</span>}
            <p className="font-serif text-[16px] leading-[1.5] text-ink">{children}</p>
        </div>
    );
}

export function Flow({ steps }: { steps: string[] }) {
    return (
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-2">
            {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                    <span className="rounded-full border border-line bg-surface/60 px-3 py-1 text-sm text-ink">
                        {s}
                    </span>
                    {i < steps.length - 1 && (
                        <span aria-hidden="true" className="text-muted-foreground">
                            →
                        </span>
                    )}
                </li>
            ))}
        </ol>
    );
}
