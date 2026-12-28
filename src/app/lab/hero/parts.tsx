import Link from "next/link";
import type { ReactNode } from "react";

import { NameSwap } from "@/components/NameSwap";

const RESUME = "https://drive.google.com/file/d/1ZYIcYRnJme61YLq6v73zbSp33Q6j36El/view?usp=sharing";
const PILL =
    "inline-flex h-9 items-center rounded-full px-4 font-serif text-base leading-none outline-none transition-[translate,box-shadow] duration-150 hover:-translate-y-px active:translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const LACQUER =
    "bg-[linear-gradient(#d84c37,#bb3826)] text-[#fff6ea] shadow-[inset_0_1px_0_rgba(255,232,220,0.4),0_2px_0_#8f2618,0_8px_14px_-8px_rgba(124,32,15,0.5)]";
const PAPER =
    "border border-[#f0dcbc] bg-[#fffaf1] text-[#b53424] shadow-[0_2px_0_#ebd2a8,0_8px_14px_-10px_rgba(140,79,31,0.5)]";
export function Bubble({ className = "", tail }: { className?: string; tail: string }) {
    return (
        <div
            className={`relative w-fit rounded-2xl border border-line bg-bg px-4 py-2 text-sm leading-5 whitespace-nowrap text-ink shadow-[0_6px_14px_-9px_rgba(60,40,20,0.35)] ${className}`}
        >
            Hey, i&apos;m
            <br />
            <NameSwap />
            <span
                aria-hidden="true"
                className={`absolute size-2.5 rotate-45 border-line bg-bg ${tail}`}
            />
        </div>
    );
}

export function PlainButtons() {
    return (
        <div className="flex items-center gap-2.5">
            <a
                href={RESUME}
                target="_blank"
                rel="noopener noreferrer"
                className={`${PILL} ${LACQUER}`}
            >
                Résumé
            </a>
            <Link href="/#work" className={`${PILL} ${PAPER}`}>
                See work
            </Link>
        </div>
    );
}

export function ButtonAndLink() {
    return (
        <div className="flex items-center gap-5">
            <Link href="/#work" className={`${PILL} ${LACQUER}`}>
                See work
            </Link>
            <a
                href={RESUME}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm py-2 font-serif text-base leading-none text-[#b53424] underline decoration-[#e8a596] decoration-dashed underline-offset-[6px] outline-none hover:decoration-solid focus-visible:ring-2 focus-visible:ring-ring/60 dark:text-[#f2a08c]"
            >
                Résumé
            </a>
        </div>
    );
}

export function Row({ title, children }: { title: ReactNode; children: ReactNode }) {
    return (
        <div className="grid gap-1.5 border-t border-dashed border-line py-3.5 first:border-t-0 first:pt-0 dark:border-white/20">
            <span className="font-serif text-h1m text-head md:text-h1">{title}</span>
            <span className="text-base text-pretty text-ink">{children}</span>
        </div>
    );
}
