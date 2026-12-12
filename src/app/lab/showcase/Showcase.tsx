"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Figtree } from "next/font/google";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { annotate } from "rough-notation";

import { shapes } from "@/components/about/pixel";
import { Logo, PROJECTS, WithYC } from "@/components/CaseStudies";
import { AppxThumb } from "@/components/casestudy/AppxThumb";
import { BounceThumb } from "@/components/casestudy/BounceThumb";
import { EightThumb } from "@/components/casestudy/EightThumb";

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

function PixelArrow() {
    return (
        <svg
            viewBox="0 0 8 8"
            shapeRendering="crispEdges"
            aria-hidden="true"
            className="block size-6"
        >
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

export function Showcase({ mark = "panel" }: { mark?: MarkStyle }) {
    const [on, setOn] = useState(0);
    const reduce = useReducedMotion();
    const uid = useId();
    const active = PROJECTS[on];

    return (
        <section aria-labelledby={`${uid}-title`} className="grid gap-10">
            <div className="grid gap-3">
                <span className="label">Primary case studies</span>
                <h2 id={`${uid}-title`} className="font-serif text-h2m text-head md:text-h2">
                    From problems to shipped products.
                </h2>
            </div>

            <div className="grid items-start gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
                <ul className="grid">
                    {PROJECTS.map((p, i) => {
                        const open = i === on;
                        return (
                            <li
                                key={p.name}
                                className={`border-b transition-colors duration-200 ${i === PROJECTS.length - 1 || (mark === "panel" && (open || i === on - 1)) ? "border-transparent" : "border-black/[0.07] dark:border-white/10"}`}
                            >
                                <div
                                    className={`my-1.5 rounded-2xl transition-colors duration-200 ${open && mark === "panel" ? "skeu-sunk" : ""}`}
                                >
                                    <button
                                        type="button"
                                        aria-expanded={open}
                                        aria-controls={`${uid}-${i}`}
                                        onClick={() => setOn(i)}
                                        className="flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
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
                                            className={`font-serif text-[24px] leading-tight transition-colors duration-200 md:text-[26px] ${open ? "text-head" : "text-muted-foreground"}`}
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
                                            <div className="grid gap-4 px-4 pb-5 md:pl-14">
                                                <p
                                                    className={`${figtree.variable} text-[15px] leading-relaxed text-pretty text-ink [font-family:var(--font-read),system-ui,sans-serif]`}
                                                >
                                                    {p.line}
                                                </p>
                                                <div className="flex items-center justify-between gap-3">
                                                    <span className="label">{p.label}</span>
                                                    {p.href ? (
                                                        <a
                                                            href={p.href}
                                                            className="label inline-flex items-center gap-1.5 rounded-sm !text-[#c8553b] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                                                        >
                                                            Read case study{" "}
                                                            <span aria-hidden="true">↗</span>
                                                        </a>
                                                    ) : null}
                                                </div>
                                                <div className="rounded-[18px] bg-bg p-1.5 shadow-[0_18px_40px_-24px_rgba(60,40,20,0.35)] ring-1 ring-line md:hidden">
                                                    <div className="overflow-hidden rounded-xl">
                                                        {open && (
                                                            <Thumb logo={p.logo} sizes="100vw" />
                                                        )}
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
        </section>
    );
}
