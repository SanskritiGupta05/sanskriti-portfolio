import { Figtree } from "next/font/google";

import type { VibeProject } from "./VibeCard";

export const figtree = Figtree({ subsets: ["latin"], variable: "--font-read", display: "swap" });

export const READ =
    "text-[15px] leading-relaxed text-pretty text-ink [font-family:var(--font-read),system-ui,sans-serif]";

export const SUBTLE =
    "inline-flex min-h-11 items-center rounded-full border-2 border-dotted border-black/25 px-5 font-serif text-[15px] leading-none whitespace-nowrap text-head transition-[scale,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.97] motion-reduce:active:scale-100 dark:border-white/30 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-surface";

export const FRAME =
    "rounded-[22px] bg-bg p-1.5 shadow-[0_18px_40px_-24px_rgba(60,40,20,0.35)] ring-1 ring-line";

export const DOTTED = "border-b-2 border-dotted border-black/15 dark:border-white/20";

export function ctaText(p: VibeProject) {
    return p.href.startsWith("http") ? "Open project" : "Read case study";
}

export function linkProps(p: VibeProject) {
    return p.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {};
}

export const ACCENTS = ["#e0533f", "#7a5cf0", "#e29a1f"];
export const FILL = ["00", "30", "5c", "96", "e0"];
export const EDGE = ["00", "58", "8c", "c4", "ff"];
export const NEUTRAL = [
    "border-[#f4f4f6] bg-[#f4f4f6] dark:border-[#1f2329] dark:bg-[#1f2329]",
    "border-[#f6d3c7] bg-[#fdeee8] dark:border-[#5a342b] dark:bg-[#3a2420]",
    "border-[#eeb09c] bg-[#f9d6c8] dark:border-[#8a4434] dark:bg-[#5e3027]",
    "border-[#dd8068] bg-[#f0ae98] dark:border-[#c05f47] dark:bg-[#8f4535]",
];

export function seeded(seed: number) {
    let value = seed;
    return () => {
        value = (value * 1664525 + 1013904223) % 4294967296;
        return value / 4294967296;
    };
}
