"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

const COLUMNS = 30;
const ROWS = 7;
const LEVELS = [
    "bg-black/[0.05] dark:bg-white/[0.07]",
    "bg-[#f8dfd6] dark:bg-[#4a2a24]",
    "bg-[#efb9a8] dark:bg-[#7a3a2c]",
    "bg-[#e0866d] dark:bg-[#b0503a]",
    "bg-[#c8553b] dark:bg-[#e07a62]",
];

function seeded(seed: number) {
    let value = seed;
    return () => {
        value = (value * 1664525 + 1013904223) % 4294967296;
        return value / 4294967296;
    };
}

const CELLS = (() => {
    const next = seeded(2026);
    const out: { level: number; delay: number; pulse: number | null }[] = [];
    let pulses = 0;
    for (let col = 0; col < COLUMNS; col++) {
        for (let row = 0; row < ROWS; row++) {
            const recent = 0.3 + (col / COLUMNS) * 0.7;
            const roll = next() * recent;
            const level = roll > 0.62 ? 4 : roll > 0.46 ? 3 : roll > 0.3 ? 2 : roll > 0.16 ? 1 : 0;
            const delay = Math.round(col * 20 + next() * 90);
            const pulse =
                level === 4 && col > COLUMNS / 2 && pulses < 7 && next() > 0.5 ? pulses++ : null;
            out.push({ level, delay, pulse });
        }
    }
    return out;
})();

export function ContribGrid({ className = "" }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.3 });
    const reduce = useReducedMotion();
    const shown = inView || reduce;

    return (
        <div ref={ref} aria-hidden="true" className={className}>
            <div className="grid grid-flow-col grid-rows-7 gap-[3px] [mask-image:linear-gradient(to_left,black_35%,transparent)]">
                {CELLS.map((cell, i) => (
                    <span
                        key={i}
                        className={`block size-3 rounded-[2px] transition-[opacity,transform,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.35] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#c8553b] ${LEVELS[cell.level]} ${shown ? "scale-100 opacity-100" : "scale-50 opacity-0"} ${cell.pulse !== null ? "motion-safe:animate-pulse" : ""}`}
                        style={{
                            transitionDelay: shown && !reduce ? `${cell.delay}ms` : "0ms",
                            animationDelay:
                                cell.pulse !== null ? `${cell.pulse * 520}ms` : undefined,
                            animationDuration: cell.pulse !== null ? "2.6s" : undefined,
                        }}
                    />
                ))}
            </div>
            <div className="mt-2 flex items-center justify-end gap-[3px] font-mono text-[10px] text-[#625c54] dark:text-[#b6b3ad]">
                <span className="mr-1">Less</span>
                {LEVELS.map((level) => (
                    <span key={level} className={`block size-2.5 rounded-[2px] ${level}`} />
                ))}
                <span className="ml-1">More</span>
            </div>
        </div>
    );
}
