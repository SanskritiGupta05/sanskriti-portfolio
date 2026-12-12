"use client";

import { Eye } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { annotate } from "rough-notation";

import { PixelArrow } from "@/components/ProjectShowcase";
import { figtree, READ } from "@/components/vibeShared";

const ITEMS = ["Home", "Work", "About", "Playground"];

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
            <div className="overflow-hidden rounded-2xl border border-dashed border-black/10 bg-bg dark:border-white/10">
                {children}
                <div className="grid gap-3 px-6 pt-10 pb-12" aria-hidden="true">
                    <div className="h-5 w-2/5 rounded bg-black/[0.04]" />
                    <div className="h-3 w-3/5 rounded bg-black/[0.03]" />
                    <div className="h-3 w-1/2 rounded bg-black/[0.03]" />
                </div>
            </div>
        </section>
    );
}

function MonoStrip() {
    const [on, setOn] = useState("Home");
    return (
        <div className="flex items-center justify-between gap-4 border-b-2 border-dotted border-black/15 px-6">
            <ul className="flex items-stretch">
                {ITEMS.map((name, i) => (
                    <li
                        key={name}
                        className={`flex ${i > 0 ? "border-l-2 border-dotted border-black/15" : ""}`}
                    >
                        <button
                            type="button"
                            aria-pressed={on === name}
                            onClick={() => setOn(name)}
                            className={`label min-h-14 px-4 !text-ink transition-[opacity,transform] duration-150 ${EASE} active:scale-[0.97] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ink max-sm:px-2.5 ${on === name ? "" : "opacity-55 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-100"}`}
                        >
                            <span
                                className={`border-b-2 border-dotted pb-1 ${on === name ? "border-ink" : "border-transparent"}`}
                            >
                                {name}
                            </span>
                        </button>
                    </li>
                ))}
            </ul>
            <Count />
        </div>
    );
}

function Wordmark() {
    const [on, setOn] = useState("Home");
    return (
        <div
            className={`${figtree.variable} flex items-center justify-between gap-4 border-b-2 border-dotted border-black/15 px-6 py-3`}
        >
            <span className="font-serif text-[24px] leading-none text-head italic">Sanskriti</span>
            <div className="flex items-center gap-6">
                <ul className="flex items-center gap-1">
                    {ITEMS.map((name) => (
                        <li key={name}>
                            <button
                                type="button"
                                aria-pressed={on === name}
                                onClick={() => setOn(name)}
                                className={`${READ} relative inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 transition-[opacity,transform] duration-150 ${EASE} active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${on === name ? "" : "opacity-60 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-100"}`}
                            >
                                <span
                                    className={`overflow-hidden transition-[width,opacity] duration-200 ${EASE} ${on === name ? "w-4 opacity-100" : "w-0 opacity-0"}`}
                                >
                                    <PixelArrow className="block size-4" />
                                </span>
                                {name}
                            </button>
                        </li>
                    ))}
                </ul>
                <Count />
            </div>
        </div>
    );
}

function DottedPill() {
    const [on, setOn] = useState("Home");
    return (
        <div
            className={`${figtree.variable} flex flex-wrap items-center justify-center gap-5 px-6 pt-5`}
        >
            <ul className="flex items-center gap-1 rounded-full border-2 border-dotted border-black/25 bg-bg p-1.5">
                {ITEMS.map((name) => (
                    <li key={name}>
                        <button
                            type="button"
                            aria-pressed={on === name}
                            onClick={() => setOn(name)}
                            className={`${READ} inline-flex min-h-10 items-center rounded-full px-4 transition-[background-color,transform] duration-150 ${EASE} active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${on === name ? "bg-[#fbe4dc]" : "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-black/[0.04]"}`}
                        >
                            {name}
                        </button>
                    </li>
                ))}
            </ul>
            <Count />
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
        <div className="flex flex-wrap items-center justify-center gap-8 px-6 pt-5">
            <ul className="flex flex-wrap items-center justify-center gap-7">
                {ITEMS.map((name) => (
                    <li key={name}>
                        <button
                            type="button"
                            aria-pressed={on === name}
                            onClick={() => setOn(name)}
                            className={`inline-flex min-h-11 items-center rounded-sm font-serif text-[20px] text-head transition-[opacity,transform] duration-150 ${EASE} active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${on === name ? "" : "opacity-55 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-100"}`}
                        >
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
                title="Mono strip"
                note="Courier labels in a thin bar with dotted dividers and a dotted bottom line. The current page gets a dotted underline. Reads like an index."
            >
                <MonoStrip />
            </Demo>
            <Demo
                letter="B"
                title="Wordmark and links"
                note="Italic Redaction name on the left, Figtree links on the right, the same pixel arrow as the case studies before the current page. Dotted bottom line. The calmest option."
            >
                <Wordmark />
            </Demo>
            <Demo
                letter="C"
                title="Dotted pill"
                note="A small floating pill with a dotted outline, like the quiet buttons. The current page gets a soft peach chip. No icons."
            >
                <DottedPill />
            </Demo>
            <Demo
                letter="D"
                title="Hand-drawn underline"
                note="Just serif words. The current page gets a hand-drawn underline that draws itself. Nothing else on the page competes."
            >
                <HandDrawn />
            </Demo>
        </div>
    );
}
