"use client";

import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
} from "motion/react";
import { Figtree } from "next/font/google";
import Image from "next/image";
import { type CSSProperties, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { annotate } from "rough-notation";

import { shapes } from "@/components/about/pixel";
import { AppxThumb } from "@/components/casestudy/AppxThumb";
import { BounceThumb } from "@/components/casestudy/BounceThumb";
import { EightThumb } from "@/components/casestudy/EightThumb";

export const PROJECTS: {
    name: string;
    line: string;
    label: string;
    logo: "bounce" | "appx" | "eight";
    img: string;
    size: [number, number];
    href?: string;
}[] = [
    {
        name: "Bounce Daily",
        line: "Rethinking the end-to-end scooter rental experience, making it easier for people to discover, book and get moving.",
        label: "2025",
        logo: "bounce",
        img: "/assets/cases/bounce-daily-v2.webp",
        size: [2880, 2048],
        href: "/work/bounce-daily",
    },
    {
        name: "AppX (YC'21)",
        line: "Building and refining digital experiences across the AppX ecosystem, from product interfaces to design systems and brand experiences.",
        label: "Case study coming soon",
        logo: "appx",
        img: "/assets/cases/appx-banner.webp",
        size: [1440, 868],
    },
    {
        name: "eight.money",
        line: "Exploring the digital experience of a fintech product through thoughtful interfaces and product design.",
        label: "0 → 1",
        logo: "eight",
        img: "/assets/cases/eight-banner.webp",
        size: [1440, 976],
        href: "/work/eight-money",
    },
];

const figtree = Figtree({ subsets: ["latin"], variable: "--font-read", display: "swap" });

const EASE = [0.23, 1, 0.32, 1] as const;

function Thumb({ logo, sizes }: { logo: string; sizes: string }) {
    if (logo === "bounce") return <BounceThumb sizes={sizes} />;
    if (logo === "appx") return <AppxThumb sizes={sizes} />;
    return <EightThumb sizes={sizes} />;
}

function Name({ name }: { name: string }) {
    return name.includes("YC") ? <WithYC name={name} /> : <>{name}</>;
}

export type MarkStyle = "panel" | "underline" | "pixel";

const ARROW = [
    "kk......",
    "krk.....",
    "krrk....",
    "krrrk...",
    "krrrk...",
    "krrk....",
    "krk.....",
    "kk......",
];

export function PixelArrow({ className = "block size-6" }: { className?: string }) {
    return (
        <svg viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true" className={className}>
            {shapes(ARROW)}
        </svg>
    );
}

function Scribble({ show, children }: { show: boolean; children: ReactNode }) {
    const ref = useRef<HTMLSpanElement>(null);
    useEffect(() => {
        if (!show || !ref.current) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const color =
            getComputedStyle(document.documentElement).getPropertyValue("--scribble").trim() ||
            "#c8553b";
        const a = annotate(ref.current, {
            type: "underline",
            color,
            strokeWidth: 1.8,
            padding: 1,
            iterations: 2,
            animate: !reduce,
            animationDuration: 320,
        });
        a.show();
        return () => a.remove();
    }, [show]);
    return <span ref={ref}>{children}</span>;
}

export function ProjectShowcase({
    mark = "pixel",
    className = "",
    scroll = false,
    header,
}: {
    mark?: MarkStyle;
    className?: string;
    scroll?: boolean;
    header?: ReactNode;
}) {
    const [on, setOn] = useState(0);
    const reduce = useReducedMotion();
    const uid = useId();
    const active = PROJECTS[on];
    const track = useRef<HTMLDivElement>(null);
    const hold = useRef<number | null>(null);
    const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

    const pinned = useRef<HTMLDivElement>(null);

    const wide = () => window.matchMedia("(min-width: 768px)").matches;

    useEffect(() => {
        const el = pinned.current;
        const box = track.current;
        if (!scroll || !el || !box) return;
        const size = () => box.style.setProperty("--body-h", `${el.offsetHeight}px`);
        const centre = () =>
            box.style.setProperty(
                "--pin",
                `${Math.max(24, (window.innerHeight - el.offsetHeight) / 2)}px`,
            );
        size();
        centre();
        const ro = new ResizeObserver(size);
        ro.observe(el);
        const onResize = () => {
            size();
            centre();
        };
        window.addEventListener("resize", onResize);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", onResize);
        };
    }, [scroll]);

    useMotionValueEvent(scrollYProgress, "change", (v) => {
        if (!scroll || !wide()) return;
        const i = Math.min(PROJECTS.length - 1, Math.max(0, Math.floor(v * PROJECTS.length)));
        if (hold.current !== null) {
            if (i !== hold.current) return;
            hold.current = null;
        }
        setOn(i);
    });

    const pick = (i: number) => {
        setOn(i);
        const el = track.current;
        if (!scroll || !el || !wide()) return;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const span = el.offsetHeight - window.innerHeight;
        if (span <= 0) return;
        hold.current = i;
        window.addEventListener(
            "scrollend",
            () => {
                hold.current = null;
            },
            { once: true },
        );
        window.scrollTo({
            top: top + ((i + 0.5) / PROJECTS.length) * span,
            behavior: reduce ? "auto" : "smooth",
        });
    };

    const body = (
        <div
            className={`grid items-start gap-10 md:items-center md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 ${className}`}
        >
            <ul className="grid">
                {PROJECTS.map((p, i) => {
                    const open = i === on;
                    return (
                        <li
                            key={p.name}
                            className={`border-b-2 border-dotted transition-colors duration-200 ${i === PROJECTS.length - 1 || (mark === "panel" && (open || i === on - 1)) ? "border-transparent" : "border-black/15 dark:border-white/20"}`}
                        >
                            <div
                                className={`my-1.5 rounded-2xl transition-colors duration-200 ${open && mark === "panel" ? "skeu-sunk" : ""}`}
                            >
                                <button
                                    type="button"
                                    aria-expanded={open}
                                    aria-controls={`${uid}-${i}`}
                                    onClick={() => pick(i)}
                                    className={`flex w-full items-center gap-4 rounded-2xl py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${mark === "panel" ? "px-4" : ""}`}
                                >
                                    {mark === "pixel" ? (
                                        <span
                                            className={`grid w-6 shrink-0 place-items-start ${open ? "" : "max-md:hidden"}`}
                                        >
                                            {open ? (
                                                <motion.span
                                                    key={`m${i}`}
                                                    initial={
                                                        reduce
                                                            ? { opacity: 0 }
                                                            : { opacity: 0, x: -6 }
                                                    }
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ duration: 0.22, ease: EASE }}
                                                >
                                                    <PixelArrow />
                                                </motion.span>
                                            ) : (
                                                <span className="label tabular-nums">
                                                    {String(i + 1).padStart(2, "0")}
                                                </span>
                                            )}
                                        </span>
                                    ) : (
                                        <span className="label w-6 shrink-0 tabular-nums max-md:hidden">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                    )}
                                    <span
                                        className={`font-serif leading-tight transition-colors duration-200 ${open ? "text-[24px] text-head md:text-[26px]" : "text-[20px] text-muted-foreground md:text-[21px]"}`}
                                    >
                                        {mark === "underline" ? (
                                            <Scribble show={open}>
                                                <Name name={p.name} />
                                            </Scribble>
                                        ) : (
                                            <Name name={p.name} />
                                        )}
                                    </span>
                                    <span
                                        className={`ml-auto flex shrink-0 origin-right scale-[0.7] transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}
                                    >
                                        <Logo name={p.logo} />
                                    </span>
                                </button>
                                <div
                                    id={`${uid}-${i}`}
                                    className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                                >
                                    <div className="overflow-hidden" inert={!open}>
                                        <div
                                            className={`grid gap-4 pb-5 ${mark === "panel" ? "px-4 md:pl-14" : "md:pl-10"}`}
                                        >
                                            <p
                                                className={`${figtree.variable} text-[15px] leading-relaxed text-pretty text-ink [font-family:var(--font-read),system-ui,sans-serif]`}
                                            >
                                                {p.line}
                                            </p>
                                            <div className="flex items-center justify-between gap-3">
                                                <span className="label whitespace-nowrap">
                                                    {p.label}
                                                </span>
                                                {p.href ? (
                                                    <a
                                                        href={p.href}
                                                        className="inline-flex min-h-11 shrink-0 items-center rounded-full border-2 border-dotted border-black/25 px-5 font-serif text-[15px] leading-none whitespace-nowrap text-head transition-[scale,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.97] motion-reduce:active:scale-100 dark:border-white/30 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-surface"
                                                    >
                                                        Read case study
                                                    </a>
                                                ) : null}
                                            </div>
                                            <div className="rounded-[18px] bg-bg p-1.5 shadow-[0_18px_40px_-24px_rgba(60,40,20,0.35)] ring-1 ring-line md:hidden">
                                                <div className="overflow-hidden rounded-xl">
                                                    {open && <Thumb logo={p.logo} sizes="100vw" />}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>

            <div aria-hidden="true" className="relative hidden aspect-[1440/1024] md:block">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={active.name}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="absolute inset-0 grid place-items-center"
                    >
                        <div className="w-full rounded-[22px] bg-bg p-1.5 shadow-[0_18px_40px_-24px_rgba(60,40,20,0.35)] ring-1 ring-line">
                            <div className="overflow-hidden rounded-2xl">
                                <Thumb logo={active.logo} sizes="560px" />
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );

    if (!scroll)
        return (
            <>
                {header}
                {body}
            </>
        );

    return (
        <div
            ref={track}
            style={
                {
                    "--steps": PROJECTS.length,
                    "--body-h": "520px",
                    "--pin": "15svh",
                } as CSSProperties
            }
            className="md:h-[calc(var(--body-h)+var(--steps)*40svh)]"
        >
            <div ref={pinned} className="md:sticky md:top-[var(--pin)]">
                {header}
                {body}
            </div>
        </div>
    );
}

export function WithYC({ name }: { name: string }) {
    const [before, after] = name.split("YC");
    return (
        <span className="whitespace-nowrap">
            {before}
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="mr-1 inline-block size-[0.82em] -translate-y-[0.06em] rounded-[2px] align-middle"
            >
                <path
                    fill="#F26522"
                    d="M0 24V0h24v24H0zM6.951 5.896l4.112 7.708v5.064h1.583v-4.972l4.148-7.799h-1.749l-2.457 4.875c-.372.745-.688 1.434-.688 1.434s-.297-.708-.651-1.434L8.831 5.896h-1.88z"
                />
            </svg>
            YC{after}
        </span>
    );
}

export function Logo({ name }: { name: "bounce" | "appx" | "eight" }) {
    if (name === "bounce")
        return (
            <Image
                src="/assets/cases/logos/bounce.svg"
                alt=""
                width={43}
                height={37}
                className="h-[37.48px] w-[42.63px]"
            />
        );
    if (name === "appx")
        return (
            <span className="relative block h-10 w-[85px] shrink-0 overflow-hidden">
                <Image
                    src="/assets/cases/logos/appx.png"
                    alt=""
                    width={439}
                    height={216}
                    className="absolute top-[-16.67%] left-[-12.05%] h-[133.33%] w-[126.7%] max-w-none"
                />
            </span>
        );
    return (
        <span className="grid size-10 shrink-0 place-items-center rounded-[6.2px] bg-linear-to-b from-[#784bea] to-[#4620a5]">
            <span className="relative block h-[20.26px] w-[12.93px]">
                <Image
                    src="/assets/cases/logos/eight-mark.svg"
                    alt=""
                    width={63}
                    height={96}
                    className="absolute top-[-0.22%] left-[-3.78%] h-[104.83%] w-[107.56%] max-w-none"
                />
            </span>
        </span>
    );
}
