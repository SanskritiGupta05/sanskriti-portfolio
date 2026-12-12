"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Figtree } from "next/font/google";
import { useState } from "react";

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

export function Showcase() {
    const [on, setOn] = useState(0);
    const reduce = useReducedMotion();
    const active = PROJECTS[on];

    return (
        <section aria-labelledby="showcase-title" className="grid gap-10">
            <div className="grid gap-3">
                <span className="label">Primary case studies</span>
                <h2 id="showcase-title" className="font-serif text-h2m text-head md:text-h2">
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
                                className={`border-b transition-colors duration-200 ${open || i === on - 1 || i === PROJECTS.length - 1 ? "border-transparent" : "border-black/[0.07] dark:border-white/10"}`}
                            >
                                <div
                                    className={`my-1.5 rounded-2xl transition-colors duration-200 ${open ? "skeu-sunk" : ""}`}
                                >
                                    <button
                                        type="button"
                                        aria-expanded={open}
                                        aria-controls={`showcase-${i}`}
                                        onClick={() => setOn(i)}
                                        className="flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                                    >
                                        <span className="label w-6 shrink-0 tabular-nums max-md:hidden">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span
                                            className={`font-serif text-[24px] leading-tight transition-colors duration-200 md:text-[26px] ${open ? "text-head" : "text-muted-foreground"}`}
                                        >
                                            <Name name={p.name} />
                                        </span>
                                        <span
                                            className={`ml-auto flex shrink-0 origin-right scale-[0.7] transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}
                                        >
                                            <Logo name={p.logo} />
                                        </span>
                                    </button>
                                    <div
                                        id={`showcase-${i}`}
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
                                                <div className="overflow-hidden rounded-xl md:hidden">
                                                    {open && <Thumb logo={p.logo} sizes="100vw" />}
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
                            <div className="w-full overflow-hidden rounded-2xl shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_24px_48px_-24px_rgba(40,30,20,0.35)]">
                                <Thumb logo={active.logo} sizes="560px" />
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
