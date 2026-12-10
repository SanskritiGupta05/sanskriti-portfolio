"use client";

import { Figtree } from "next/font/google";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-read", display: "swap" });

const R = "/assets/cases/bounce/v5/riders";
const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";
const TYPING = 750;
const CHAR = 22;
const GAP = 380;
const NEXT = 650;

type Rider = {
    src: string;
    w: number;
    h: number;
    problem: string;
    lines: string[];
};

const RIDERS: Rider[] = [
    {
        src: `${R}/rider-1-v1.webp`,
        w: 413,
        h: 600,
        problem: "Onboarding",
        lines: [
            "Why do I need my Aadhaar, licence and a selfie before I can even see a scooter? 😩",
            "Seven steps just to sign up. I don't even know what the app looks like yet.",
        ],
    },
    {
        src: `${R}/rider-2-v1.webp`,
        w: 294,
        h: 317,
        problem: "Finding a hub",
        lines: [
            "The map shows hubs, but which one is closest to me? 📍",
            "I have to open every hub on the next screen to see if it has scooters.",
        ],
    },
    {
        src: `${R}/rider-3-v1.webp`,
        w: 384,
        h: 475,
        problem: "Scooter and plan",
        lines: [
            "Low speed, high speed, licence… which scooter can I even take? 🤔",
            "And I can't compare the plans before I pick one.",
        ],
    },
];

const MORE: string[] = [
    "I submitted my KYC. Now what? Is it done?",
    "My payment failed and the message disappeared before I could read it.",
    "My plan ended and I only found out at the hub.",
    "What are these dues for? It's just a list of numbers.",
    "Everything is red. Which button do I tap?",
];

type Step = { rider: number; line: number; typeAt: number; showAt: number; doneAt: number };

function schedule() {
    const steps: Step[] = [];
    const avatarAt: number[] = [];
    let t = 200;
    RIDERS.forEach((r, ri) => {
        avatarAt.push(t);
        t += 250;
        r.lines.forEach((line, li) => {
            const typeAt = t;
            const showAt = typeAt + TYPING;
            const doneAt = showAt + line.length * CHAR;
            steps.push({ rider: ri, line: li, typeAt, showAt, doneAt });
            t = doneAt + GAP;
        });
        t += NEXT - GAP;
    });
    const moreAt = MORE.map((_, i) => t + i * 420);
    const end = moreAt[moreAt.length - 1] + 400;
    return { steps, avatarAt, moreAt, end };
}

const PLAN = schedule();

function useClock(total: number) {
    const ref = useRef<HTMLDivElement>(null);
    const [t, setT] = useState(0);
    const raf = useRef<number | undefined>(undefined);
    const start = useRef(0);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const play = () => {
            if (raf.current) cancelAnimationFrame(raf.current);
            start.current = performance.now();
            const tick = (now: number) => {
                const e = now - start.current;
                const q = Math.floor(e / CHAR) * CHAR;
                setT((prev) => (q !== prev ? q : prev));
                if (e < total) raf.current = requestAnimationFrame(tick);
            };
            raf.current = requestAnimationFrame(tick);
        };
        let armed = true;
        const io = new IntersectionObserver(
            ([e]) => {
                if (reduce) {
                    if (e.isIntersecting) setT(total);
                    return;
                }
                if (e.isIntersecting) {
                    if (!armed) return;
                    armed = false;
                    play();
                } else if (performance.now() - start.current >= total) {
                    if (raf.current) cancelAnimationFrame(raf.current);
                    setT(0);
                    armed = true;
                }
            },
            { threshold: 0.35 },
        );
        io.observe(el);
        const r = raf;
        return () => {
            io.disconnect();
            if (r.current) cancelAnimationFrame(r.current);
        };
    }, [total]);
    return { ref, t };
}

const enter = (on: boolean, from = "translateY(6px) scale(0.97)") => ({
    opacity: on ? 1 : 0,
    transform: on ? "none" : from,
    transition: `opacity 240ms ${EASE}, transform 240ms ${EASE}`,
});

function Typing({ right }: { right: boolean }) {
    return (
        <span
            className={`inline-flex items-center gap-1 rounded-[18px] bg-[#e9e9eb] px-3.5 py-3 ${right ? "rounded-br-[6px]" : "rounded-bl-[6px]"}`}
            aria-hidden="true"
        >
            {[0, 1, 2].map((i) => (
                <span
                    key={i}
                    className="size-[7px] rounded-full bg-[#8e8e93] motion-safe:animate-[rv-dot_1s_ease-in-out_infinite]"
                    style={{ animationDelay: `${i * 150}ms` }}
                />
            ))}
        </span>
    );
}

function Bubble({
    text,
    typed,
    right,
    last,
}: {
    text: string;
    typed: number;
    right: boolean;
    last: boolean;
}) {
    return (
        <span
            className={`relative inline-block max-w-[360px] rounded-[18px] bg-[#e9e9eb] px-3.5 py-2 text-left text-[15px] leading-[1.35] text-[#1c1c1e] ${last ? (right ? "rounded-br-[6px]" : "rounded-bl-[6px]") : ""}`}
        >
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
                {text.slice(0, typed)}
                <span className="opacity-0">{text.slice(typed)}</span>
            </span>
        </span>
    );
}

export function RiderVoices() {
    const { ref, t } = useClock(PLAN.end);
    return (
        <div
            ref={ref}
            className={`${figtree.variable} grid gap-10 [font-family:var(--font-read),system-ui,sans-serif]`}
        >
            <style>{`@keyframes rv-dot{0%,60%,100%{transform:translateY(0);opacity:.55}30%{transform:translateY(-3px);opacity:1}}`}</style>
            {RIDERS.map((r, ri) => {
                const right = ri % 2 === 1;
                const steps = PLAN.steps.filter((s) => s.rider === ri);
                const avatarOn = t >= PLAN.avatarAt[ri];
                return (
                    <div
                        key={r.src}
                        className={`flex items-end gap-3 sm:gap-4 ${right ? "flex-row-reverse" : ""}`}
                    >
                        <div
                            className="grid w-14 shrink-0 place-items-center sm:w-[72px]"
                            style={{
                                ...enter(avatarOn, "translateY(8px) scale(0.95)"),
                                transformOrigin: "bottom center",
                            }}
                        >
                            <Image
                                src={r.src}
                                alt=""
                                width={r.w}
                                height={r.h}
                                unoptimized
                                className="block h-auto max-h-[84px] w-auto"
                            />
                        </div>
                        <div
                            className={`grid min-w-0 gap-1.5 ${right ? "justify-items-end" : "justify-items-start"}`}
                        >
                            <span
                                className="font-mono text-[11px] tracking-[0.12em] text-[#c8553b] uppercase"
                                style={enter(avatarOn, "translateY(4px)")}
                            >
                                Key problem · {r.problem}
                            </span>
                            {steps.map((s) => {
                                const typing = t >= s.typeAt && t < s.showAt;
                                const shown = t >= s.showAt;
                                const typed = shown
                                    ? Math.min(
                                          r.lines[s.line].length,
                                          Math.floor((t - s.showAt) / CHAR),
                                      )
                                    : 0;
                                const last = s.line === r.lines.length - 1;
                                return (
                                    <div
                                        key={s.line}
                                        className={`relative flex ${right ? "justify-end" : "justify-start"}`}
                                    >
                                        <div
                                            style={{
                                                ...enter(shown),
                                                transformOrigin: right
                                                    ? "bottom right"
                                                    : "bottom left",
                                            }}
                                        >
                                            <Bubble
                                                text={r.lines[s.line]}
                                                typed={typed}
                                                right={right}
                                                last={last}
                                            />
                                        </div>
                                        <div
                                            className={`absolute bottom-0 ${right ? "right-0" : "left-0"}`}
                                            style={{
                                                ...enter(typing),
                                                transformOrigin: right
                                                    ? "bottom right"
                                                    : "bottom left",
                                            }}
                                        >
                                            <Typing right={right} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
            <div className="grid gap-3 border-t border-black/[0.07] pt-8">
                <span
                    className="font-mono text-[11px] tracking-[0.12em] text-[#c8553b] uppercase"
                    style={enter(t >= PLAN.moreAt[0], "translateY(4px)")}
                >
                    And the rest of the list
                </span>
                <div className="flex flex-wrap gap-2">
                    {MORE.map((m, i) => (
                        <span
                            key={m}
                            className="rounded-[18px] bg-[#e9e9eb] px-3.5 py-2 text-[14px] leading-[1.35] text-[#1c1c1e]"
                            style={{
                                ...enter(t >= PLAN.moreAt[i]),
                                transformOrigin: "bottom left",
                            }}
                        >
                            {m}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
