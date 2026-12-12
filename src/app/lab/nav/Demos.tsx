"use client";

import { Eye } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { annotate } from "rough-notation";

import { Pixel, type PixelName } from "@/components/about/pixel";

const ITEMS: { name: string; icon: PixelName }[] = [
    { name: "Home", icon: "house" },
    { name: "Work", icon: "briefcase" },
    { name: "About", icon: "face" },
    { name: "Playground", icon: "sparkle" },
];

const EASE = "ease-[cubic-bezier(0.23,1,0.32,1)]";

function Count() {
    return (
        <span className="label inline-flex items-center gap-1.5 !text-ink">
            <Eye aria-hidden="true" className="size-4" strokeWidth={1.6} />
            <span className="tabular-nums">1,204</span>
        </span>
    );
}

function Demo({
    letter,
    title,
    note,
    children,
}: {
    letter: string;
    title: string;
    note: string;
    children: ReactNode;
}) {
    return (
        <section className="grid gap-5">
            <div className="grid gap-1.5">
                <span className="label">Option {letter}</span>
                <h2 className="font-serif text-[28px] leading-[1.2] text-head">{title}</h2>
                <p className="max-w-[62ch] text-[15px] text-muted-foreground">{note}</p>
            </div>
            <div className="grid min-h-40 place-items-center overflow-hidden rounded-2xl border border-dashed border-black/10 bg-[#fbfaf7] px-4 py-10 dark:border-white/10 dark:bg-white/[0.03]">
                {children}
            </div>
        </section>
    );
}

function PaperPill() {
    const [on, setOn] = useState("Home");
    return (
        <div className="flex flex-wrap items-center justify-center gap-5">
            <ul className="skeu flex items-center gap-1 rounded-full p-1.5">
                {ITEMS.map(({ name, icon }) => (
                    <li key={name}>
                        <button
                            type="button"
                            aria-pressed={on === name}
                            onClick={() => setOn(name)}
                            className={`label inline-flex min-h-10 items-center gap-2 rounded-full px-4 !text-ink transition-transform duration-150 ${EASE} active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${on === name ? "skeu-sunk" : "hover:bg-black/[0.03]"}`}
                        >
                            <Pixel name={icon} className="size-5" />
                            {name}
                        </button>
                    </li>
                ))}
            </ul>
            <Count />
        </div>
    );
}

function MiniNoren() {
    const [on, setOn] = useState("Home");
    return (
        <div className="flex flex-wrap items-start justify-center gap-6">
            <div className="relative px-3">
                <div className="absolute inset-x-0 top-0 z-10 h-2.5 rounded-full bg-[linear-gradient(180deg,#8a5a2b,#5e3b1c)] shadow-[0_2px_3px_rgba(0,0,0,0.25)]">
                    <span className="absolute -left-1 top-1/2 size-3.5 -translate-y-1/2 rounded-full bg-[#4a2e15]" />
                    <span className="absolute -right-1 top-1/2 size-3.5 -translate-y-1/2 rounded-full bg-[#4a2e15]" />
                </div>
                <ul className="flex gap-1 pt-1.5">
                    {ITEMS.map(({ name, icon }) => (
                        <li key={name}>
                            <button
                                type="button"
                                aria-pressed={on === name}
                                onClick={() => setOn(name)}
                                className={`group flex w-[104px] origin-top flex-col items-center gap-2 rounded-b-[4px] bg-[linear-gradient(90deg,rgba(0,0,0,0.14),transparent_18%_48%,rgba(255,255,255,0.08)_60%,transparent_78%,rgba(0,0,0,0.14)),#b83a28] px-2 pt-4 text-[#fbf2e0] transition-[padding,transform] duration-200 ${EASE} active:scale-[0.97] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#fbf2e0] hover:rotate-[1.5deg] ${on === name ? "pb-7" : "pb-4"}`}
                            >
                                <span className="grid size-8 place-items-center rounded-full bg-[#fbf2e0]">
                                    <Pixel name={icon} className="size-5" />
                                </span>
                                <span className="font-serif text-[17px] leading-none">{name}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="pt-6">
                <Count />
            </div>
        </div>
    );
}

function Dock() {
    const [on, setOn] = useState("Home");
    return (
        <div className="relative h-64 w-full max-w-[640px] overflow-y-auto rounded-xl bg-white shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)] dark:bg-black/20">
            <div className="sticky top-3 z-10 flex justify-center px-3">
                <ul className="flex items-center gap-1 rounded-[20px] bg-[#fffdf8]/90 px-2 py-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_10px_28px_-12px_rgba(40,30,20,0.35)] backdrop-blur-md dark:bg-[#2a262f]/90">
                    {ITEMS.map(({ name, icon }) => (
                        <li key={name}>
                            <button
                                type="button"
                                aria-pressed={on === name}
                                onClick={() => setOn(name)}
                                className={`group flex min-w-[76px] flex-col items-center gap-1 rounded-[14px] px-2 pt-1.5 pb-2 transition-transform duration-150 ${EASE} active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-ink ${on === name ? "bg-black/[0.04] dark:bg-white/[0.06]" : ""}`}
                            >
                                <Pixel
                                    name={icon}
                                    className={`size-6 transition-transform duration-200 ${EASE} motion-safe:group-hover:-translate-y-0.5`}
                                />
                                <span className="text-[11px] tracking-[0.06em] text-ink uppercase">
                                    {name}
                                </span>
                                <span
                                    className={`size-1 rounded-full bg-[#c8553b] transition-opacity duration-200 ${on === name ? "opacity-100" : "opacity-0"}`}
                                />
                            </button>
                        </li>
                    ))}
                    <li className="ml-1 border-l border-black/10 pl-3 dark:border-white/10">
                        <Count />
                    </li>
                </ul>
            </div>
            <div className="grid gap-3 px-6 pt-8 pb-10">
                <p className="label text-center">Scroll inside this box: the dock stays put</p>
                {Array.from({ length: 9 }, (_, i) => (
                    <div
                        key={i}
                        className="h-10 rounded-lg bg-black/[0.035] dark:bg-white/[0.05]"
                    />
                ))}
            </div>
        </div>
    );
}

function Scribble({ show, children }: { show: boolean; children: ReactNode }) {
    const ref = useRef<HTMLSpanElement>(null);
    useEffect(() => {
        if (!show || !ref.current) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const a = annotate(ref.current, {
            type: "underline",
            color:
                getComputedStyle(document.documentElement).getPropertyValue("--scribble") ||
                "#c8553b",
            strokeWidth: 1.6,
            padding: 2,
            animate: !reduce,
            animationDuration: 280,
        });
        a.show();
        return () => a.remove();
    }, [show]);
    return <span ref={ref}>{children}</span>;
}

function HandDrawn() {
    const [on, setOn] = useState("Home");
    return (
        <div className="flex flex-wrap items-center justify-center gap-7">
            <ul className="flex flex-wrap items-center justify-center gap-6">
                {ITEMS.map(({ name, icon }, i) => (
                    <li key={name}>
                        <button
                            type="button"
                            aria-pressed={on === name}
                            onClick={() => setOn(name)}
                            className={`group label inline-flex min-h-11 items-center gap-2.5 rounded-sm !text-ink transition-transform duration-150 ${EASE} active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink`}
                        >
                            <span
                                className={`grid size-8 place-items-center rounded-[3px] border-[1.5px] border-[#c8553b]/70 bg-[#fff7f5] transition-transform duration-200 ${EASE} motion-safe:group-hover:rotate-0 dark:bg-[#3a2622] ${i % 2 ? "rotate-3" : "-rotate-3"}`}
                            >
                                <Pixel name={icon} className="size-5" />
                            </span>
                            <Scribble show={on === name}>{name}</Scribble>
                        </button>
                    </li>
                ))}
            </ul>
            <Count />
        </div>
    );
}

export function NavDemos() {
    return (
        <div className="grid gap-16">
            <Demo
                letter="A"
                title="Paper pill bar"
                note="All links in one raised paper pill, the same finish as the See work button. The current page looks pressed in."
            >
                <PaperPill />
            </Demo>
            <Demo
                letter="B"
                title="Mini noren"
                note="A short wooden rod with red cloth tabs, echoing the mobile curtain. The current tab hangs longer; tabs sway a touch on hover."
            >
                <MiniNoren />
            </Demo>
            <Demo
                letter="C"
                title="Floating paper dock"
                note="A slim cream bar that stays pinned at the top while you scroll, icons above small labels, a red dot under the current page."
            >
                <Dock />
            </Demo>
            <Demo
                letter="D"
                title="Hand-drawn marks"
                note="The light row stays, each icon sits in a tilted stamped square, and the current page gets a hand-drawn underline."
            >
                <HandDrawn />
            </Demo>
        </div>
    );
}
