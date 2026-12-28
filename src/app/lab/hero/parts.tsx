import Link from "next/link";
import type { ReactNode } from "react";

import { NameSwap } from "@/components/NameSwap";
import { SakuraButtonLink } from "@/components/ui/sakura-button";

const RESUME = "https://drive.google.com/file/d/1ZYIcYRnJme61YLq6v73zbSp33Q6j36El/view?usp=sharing";
const PILL =
    "inline-flex h-9 items-center rounded-full px-4 font-serif text-base leading-none outline-none transition-[translate,box-shadow] duration-150 hover:-translate-y-px active:translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const LACQUER =
    "bg-[linear-gradient(#d84c37,#bb3826)] text-[#fff6ea] shadow-[inset_0_1px_0_rgba(255,232,220,0.4),0_2px_0_#8f2618,0_8px_14px_-8px_rgba(124,32,15,0.5)]";
const PAPER =
    "border border-[#f0dcbc] bg-[#fffaf1] text-[#b53424] shadow-[0_2px_0_#ebd2a8,0_8px_14px_-10px_rgba(140,79,31,0.5)]";
const KEYCAP = [
    "inline-flex h-9 items-center gap-2 rounded-[10px] pr-3.5 pl-2.5 text-base leading-none whitespace-nowrap select-none",
    "transition-[rotate,translate,box-shadow,color,background-color] duration-200 ease-out group-hover/key:-translate-y-0.5 group-hover/key:-rotate-3 motion-reduce:group-hover/key:translate-y-0 motion-reduce:group-hover/key:rotate-0",
    "bg-[#fbfaf8] text-[#1c1b19] shadow-[inset_0_1px_0_#ffffff,0_0_0_1px_rgba(70,55,40,0.08),0_2px_0_#e3ded6,0_6px_10px_-6px_rgba(60,45,30,0.2)]",
    "group-hover/key:shadow-[inset_0_1px_0_#ffffff,0_0_0_1px_rgba(70,55,40,0.08),0_2px_0_#e3ded6,0_12px_16px_-8px_rgba(60,45,30,0.26)]",
    "dark:bg-[#312c38] dark:text-[#faf3e6] dark:shadow-[inset_0_1.5px_0_rgba(255,255,255,0.18),inset_0_-8px_10px_-8px_rgba(0,0,0,0.5),0_0_0_0.5px_rgba(0,0,0,0.5),0_3px_0_#17141b,0_5px_5px_-1px_rgba(0,0,0,0.4),0_14px_18px_-10px_rgba(0,0,0,0.7)]",
    "dark:group-hover/key:bg-[#f1eeea] dark:group-hover/key:text-[#1c1b19] dark:group-hover/key:shadow-[inset_0_1.5px_0_#ffffff,0_3px_0_#b9b2a8,0_9px_9px_-2px_rgba(0,0,0,0.4),0_22px_24px_-12px_rgba(0,0,0,0.8)]",
].join(" ");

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

export function AppXChip() {
    return (
        <span className="group/key inline-flex cursor-default">
            <span className={KEYCAP}>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 rounded-[3.5px]">
                    <path
                        fill="#F26522"
                        d="M0 24V0h24v24H0zM6.951 5.896l4.112 7.708v5.064h1.583v-4.972l4.148-7.799h-1.749l-2.457 4.875c-.372.745-.688 1.434-.688 1.434s-.297-.708-.651-1.434L8.831 5.896h-1.88z"
                    />
                </svg>
                <span className="[-webkit-text-stroke:0.3px_currentColor]">AppX (YC&apos;21)</span>
            </span>
        </span>
    );
}

export function BlossomButtons() {
    return (
        <div className="flex items-center gap-3 [zoom:0.8]">
            <SakuraButtonLink
                href={RESUME}
                target="_blank"
                rel="noopener noreferrer"
                finish="raised"
            >
                Résumé
            </SakuraButtonLink>
            <SakuraButtonLink href="/#work" tone="paper" finish="raised">
                See work
            </SakuraButtonLink>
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
