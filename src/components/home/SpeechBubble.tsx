"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { NameSwap } from "@/components/NameSwap";

import { YCIcon } from "./SkillIcons";

const START_MS = 700;
const TYPE_MS = 55;
const DELETE_MS = 22;

const GREETING = ["Hey, i’m", "Sanskriti"];
const APPX = ["currently designing", "at AppX (YC’21)"];

type Phase = { lines: string[]; typed: boolean; ja?: boolean; hold: number };

const PHASES: Phase[] = [
    { lines: GREETING, typed: true, hold: 1300 },
    { lines: GREETING, typed: true, ja: true, hold: 2600 },
    { lines: GREETING, typed: true, hold: 1500 },
    { lines: GREETING, typed: false, hold: 250 },
    { lines: APPX, typed: true, hold: 3400 },
    { lines: APPX, typed: false, hold: 250 },
];

const size = (lines: string[]) => lines[0].length + lines[1].length;

export function SpeechBubble() {
    const still = useReducedMotion() ?? false;
    const [{ phase, count }, setState] = useState({ phase: 0, count: 0 });
    const { lines, typed, ja = false, hold } = PHASES[phase];
    const target = typed ? size(lines) : 0;

    useEffect(() => {
        const step = typed ? TYPE_MS : DELETE_MS;
        const first = phase === 0 && count === 0;
        const wait = count === target ? hold : still ? 0 : first ? START_MS : step;
        const timer = window.setTimeout(
            () =>
                setState(
                    count === target
                        ? { phase: (phase + 1) % PHASES.length, count }
                        : { phase, count: still ? target : count + (typed ? 1 : -1) },
                ),
            wait,
        );
        return () => window.clearTimeout(timer);
    }, [phase, count, target, typed, hold, still]);

    const top = lines[0].slice(0, count);
    const bottom = lines[1].slice(0, Math.max(0, count - lines[0].length));
    const full = count === size(lines);
    const caret = (
        <span
            aria-hidden="true"
            className={`ml-px inline-block h-[1.05em] w-px bg-current align-[-0.18em] ${full ? "animate-[blink_1.1s_steps(1)_infinite]" : ""}`}
        />
    );

    return (
        <div className="relative w-fit rounded-2xl border border-line bg-bg px-4 py-2 text-sm leading-5 whitespace-nowrap text-ink shadow-[0_6px_14px_-9px_rgba(60,40,20,0.35)] max-[359px]:px-3">
            <p className="sr-only">
                Hey, i&rsquo;m Sanskriti, currently designing at AppX (YC&rsquo;21)
            </p>
            <div aria-hidden="true">
                <span className="block h-5">
                    {top}
                    {!bottom && caret}
                </span>
                <span className="block h-5">
                    {full && lines === GREETING ? <NameSwap ja={ja && !still} /> : bottom}
                    {full && lines === APPX && <YCIcon />}
                    {bottom && caret}
                </span>
            </div>
            <span
                aria-hidden="true"
                className="absolute top-1/2 -left-[5px] size-2.5 -translate-y-1/2 rotate-45 border-b border-l border-line bg-bg"
            />
        </div>
    );
}
