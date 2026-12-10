"use client";

import { ChevronDown, ChevronLeft, Home } from "lucide-react";
import { animate, motion } from "motion/react";
import { Kalam, Manrope } from "next/font/google";
import { type ReactNode, useEffect, useState } from "react";

// Shared TeachX UI, matched to the real screens in the TeachX Figma file (mLCor1xX7PyPfypXTMusHW).
// Used by the animated walkthrough and the per-decision interactive prototypes.

export const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
export const kalam = Kalam({ subsets: ["latin"], weight: ["400"] });

/* ───────── shared bits, matched to the TeachX screens ───────── */

export const INK = "text-[#16151d]";
export const MUTED = "text-[#6b6b78]";
export const PRIMARY = "bg-[linear-gradient(90deg,#5a2fe0,#7a4cf6)] text-white";
export const CARD = "rounded-[18px] bg-white shadow-[0_1px_2px_rgba(20,16,50,0.04)]";

export function Btn({
    t,
    className = "",
    children,
}: {
    t?: string;
    className?: string;
    children: ReactNode;
}) {
    return (
        <span
            data-t={t}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl font-semibold ${className}`}
        >
            {children}
        </span>
    );
}

export function Crumbs({ items }: { items: string[] }) {
    return (
        <div className="flex items-center gap-2.5 text-[13.5px] text-[#6b6b78]">
            <span className="grid size-7 place-items-center rounded-lg bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                <ChevronLeft className="size-4 text-[#5a2fe0]" />
            </span>
            <Home className="size-4" strokeWidth={1.8} />
            {items.map((c, i) => (
                <span key={c} className="flex items-center gap-2.5">
                    <span>/</span>
                    <span className={i === items.length - 1 ? `font-semibold ${INK}` : ""}>
                        {c}
                    </span>
                </span>
            ))}
        </div>
    );
}

export function Tile({
    tone,
    children,
    className = "size-10",
}: {
    tone: string;
    children: ReactNode;
    className?: string;
}) {
    return (
        <span className={`grid shrink-0 place-items-center rounded-xl ${tone} ${className}`}>
            {children}
        </span>
    );
}

export function Mark({ className = "size-8" }: { className?: string }) {
    return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
            <defs>
                <linearGradient id="tx-mark" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#8b5cf6" />
                    <stop offset="1" stopColor="#5a2fe0" />
                </linearGradient>
            </defs>
            <rect x="9" y="2" width="29" height="29" rx="8" fill="#c4b5fd" />
            <rect x="2" y="9" width="29" height="29" rx="8" fill="url(#tx-mark)" />
            <path
                d="M10 17 L23 30 M23 17 L10 30"
                stroke="#fff"
                strokeWidth="4.2"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function CountUp({
    to,
    decimals = 0,
    delay = 0,
    duration = 1.2,
}: {
    to: number;
    decimals?: number;
    delay?: number;
    duration?: number;
}) {
    const [v, setV] = useState(0);
    useEffect(() => {
        const c = animate(0, to, { duration, delay, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
        return () => c.stop();
    }, [to, delay, duration]);
    return <>{v.toFixed(decimals)}</>;
}

export function Select({ label, value }: { label: string; value: string }) {
    return (
        <div className="grid gap-1.5">
            <span className={`text-[13px] font-semibold ${INK}`}>{label}</span>
            <span className="flex h-10 items-center rounded-xl border border-[#dcdce3] bg-white px-3.5 text-[13.5px] text-[#1d1d24]">
                {value}
                <ChevronDown className="ml-auto size-4" />
            </span>
        </div>
    );
}

// segmented tabs; the white indicator slides by transform (no layout measuring inside the zooming window)
export function Tabs({
    items,
    value,
    prefix,
    className = "",
}: {
    items: string[];
    value: string;
    prefix: string;
    className?: string;
}) {
    const i = Math.max(0, items.indexOf(value));
    return (
        <div
            className={`relative grid rounded-xl bg-[#f1f1f5] p-1 text-center text-[12.5px] ${className}`}
            style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}
        >
            <motion.span
                className="absolute top-1 bottom-1 left-1 rounded-lg bg-white shadow-[0_1px_3px_rgba(20,16,50,0.12)]"
                style={{ width: `calc((100% - 8px) / ${items.length})` }}
                initial={false}
                animate={{ x: `${i * 100}%` }}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
            {items.map((t) => (
                <span
                    key={t}
                    data-t={`${prefix}-${t}`}
                    className={`relative py-1.5 transition-colors duration-200 ${t === value ? `font-semibold ${INK}` : "text-[#6b6b78]"}`}
                >
                    {t}
                </span>
            ))}
        </div>
    );
}
