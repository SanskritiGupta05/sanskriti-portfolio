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
