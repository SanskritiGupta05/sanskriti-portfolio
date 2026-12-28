"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Figtree } from "next/font/google";
import Image from "next/image";
import { type CSSProperties, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { annotate } from "rough-notation";

import { shapes } from "@/components/about/pixel";
import { AppxThumb } from "@/components/casestudy/AppxThumb";
import { BounceThumb } from "@/components/casestudy/BounceThumb";
import { EightThumb } from "@/components/casestudy/EightThumb";
import { useScrollSelect } from "@/components/useScrollSelect";

const PIN_QUERY = "all";

export const PROJECTS: {
    name: string;
    line: string;
    label: string;
    logo: "bounce" | "appx" | "eight" | "keploy";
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
    {
        name: "Keploy",
        line: "Open-source test-case generation for developers: the VS Code extension UI, the sign-up flow, illustrations, social and event graphics.",
        label: "Freelance",
        logo: "keploy",
        img: "/assets/cases/early-keploy.webp",
        size: [1800, 1324],
        href: "/work/keploy",
    },
];

const figtree = Figtree({ subsets: ["latin"], variable: "--font-read", display: "swap" });

const EASE = [0.23, 1, 0.32, 1] as const;

const FRAME = {
    outer: "rounded-[18px] md:rounded-[22px]",
    inner: "rounded-xl md:rounded-2xl",
};
const KEPLOY_FRAME = {
    outer: "rounded-[calc((100cqw-12px)*0.0589+6px)]",
    inner: "rounded-[calc((100cqw-12px)*0.0589)]",
};
const frameOf = (logo: string) => (logo === "keploy" ? KEPLOY_FRAME : FRAME);

function Thumb({ logo, sizes }: { logo: string; sizes: string }) {
    if (logo === "bounce") return <BounceThumb sizes={sizes} />;
    if (logo === "appx") return <AppxThumb sizes={sizes} />;
    if (logo === "keploy")
        return (
            <span className="relative block aspect-[1800/1324] w-full">
                <Image
                    src="/assets/cases/early-keploy.webp"
                    alt=""
                    fill
                    sizes={sizes}
                    className="object-cover"
                />
            </span>
        );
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

function Preview({
    href,
    className,
    children,
}: {
    href?: string;
    className: string;
    children: ReactNode;
}) {
    if (!href) return <div className={className}>{children}</div>;
    return (
        <a
            href={href}
            tabIndex={-1}
            aria-hidden="true"
            className={`${className} block transition-[translate,scale] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5`}
        >
            {children}
        </a>
    );
}

export function ProjectShowcase({
    mark = "pixel",
    className = "",
    scroll = false,
    header,
    headerPhone,
}: {
    mark?: MarkStyle;
    className?: string;
    scroll?: boolean;
    header?: ReactNode;
    headerPhone?: ReactNode;
}) {
    const [on, setOn] = useState(0);
    const reduce = useReducedMotion();
    const uid = useId();
    const active = PROJECTS[on];
    const { track, pinned, pick } = useScrollSelect(PROJECTS.length, setOn, PIN_QUERY);
    const choose = scroll ? pick : setOn;
    const list = useRef<HTMLUListElement>(null);
    const stage = useRef<HTMLDivElement>(null);
    const [shift, setShift] = useState(0);

    useEffect(() => {
        const ul = list.current;
        const box = stage.current;
        if (!ul || !box) return;
        const measure = () => {
            const row = ul.children[on] as HTMLElement | undefined;
            if (!row) return;
            const listRoom = ul.offsetHeight - box.offsetHeight;
            const viewRoom =
                window.innerHeight - 32 - ul.getBoundingClientRect().top - box.offsetHeight;
            setShift(
                Math.max(0, Math.min(row.offsetTop - ul.offsetTop, Math.max(listRoom, viewRoom))),
            );
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(ul);
        ro.observe(box);
        return () => ro.disconnect();
    }, [on]);

    const body = (
        <div
            className={`grid items-start gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 ${className}`}
        >
            <ul ref={list} className="grid">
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
                                    onClick={() => choose(i)}
                                    className={`flex w-full items-center gap-4 rounded-2xl py-2.5 text-left md:py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${mark === "panel" ? "px-4" : ""}`}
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
                                        className={`font-serif leading-tight tracking-[-0.015em] transition-colors duration-200 ${open ? "text-[24px] text-head md:text-[26px]" : "text-[20px] text-muted-foreground md:text-[21px]"}`}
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
                                    <div
                                        className={`-mx-5 -mb-5 overflow-hidden px-5 pb-5 transition-[visibility] duration-0 ${open ? "visible delay-0" : "invisible delay-300"}`}
                                        inert={!open}
                                    >
                                        <div
                                            className={`@container grid gap-3 pb-7 md:gap-4 md:pb-5 ${mark === "panel" ? "px-4 md:pl-14" : "md:pl-10"}`}
                                        >
                                            <p
                                                className={`${figtree.variable} text-[14px] leading-relaxed md:text-[15px] text-pretty text-ink [font-family:var(--font-read),system-ui,sans-serif]`}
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
                                            <Preview
                                                href={p.href}
                                                className={`${frameOf(p.logo).outer} bg-bg p-1.5 shadow-[0_18px_40px_-24px_rgba(60,40,20,0.35)] ring-1 ring-line md:hidden`}
                                            >
                                                <div
                                                    className={`overflow-hidden ${frameOf(p.logo).inner}`}
                                                >
                                                    {open && <Thumb logo={p.logo} sizes="100vw" />}
                                                </div>
                                            </Preview>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>

            <motion.div
                ref={stage}
                aria-hidden="true"
                animate={{ y: shift }}
                transition={reduce ? { duration: 0 } : { duration: 0.35, ease: EASE }}
                className="relative hidden aspect-[1440/1024] md:block"
            >
                <AnimatePresence initial={false}>
                    <motion.div
                        key={active.name}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="@container absolute inset-0 grid content-start"
                    >
                        <Preview
                            href={active.href}
                            className={`${frameOf(active.logo).outer} w-full bg-bg p-1.5 shadow-[0_18px_40px_-24px_rgba(60,40,20,0.35)] ring-1 ring-line`}
                        >
                            <div className={`overflow-hidden ${frameOf(active.logo).inner}`}>
                                <Thumb logo={active.logo} sizes="560px" />
                            </div>
                        </Preview>
                    </motion.div>
                </AnimatePresence>
            </motion.div>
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
        <>
            {headerPhone && <div className="md:hidden">{headerPhone}</div>}
            <div
                ref={track}
                style={
                    {
                        "--steps": PROJECTS.length,
                        "--body-h": "520px",
                        "--pin": "15svh",
                    } as CSSProperties
                }
                className="[overflow-anchor:none] h-[calc(var(--body-h)+var(--steps)*60svh)] md:h-[calc(var(--body-h)+var(--steps)*40svh)]"
            >
                <div ref={pinned} className="sticky top-[var(--pin)]">
                    <div className={headerPhone ? "max-md:hidden" : undefined}>{header}</div>
                    {body}
                </div>
            </div>
        </>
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

export function Logo({ name }: { name: "bounce" | "appx" | "eight" | "keploy" }) {
    if (name === "keploy")
        return (
            <Image
                src="/assets/cases/keploy/keploy-icon.webp"
                alt=""
                width={197}
                height={251}
                className="h-10 w-auto shrink-0"
            />
        );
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
