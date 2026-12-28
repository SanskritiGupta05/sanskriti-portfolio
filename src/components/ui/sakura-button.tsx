"use client";

import { type HTMLMotionProps, motion } from "motion/react";
import { useId } from "react";

import { cn } from "@/lib/utils";

type Tone = "lacquer" | "paper";

const PAL = {
    lacquer: {
        edge: "#fff7f6",
        mid: "#fdd9de",
        base: "#f6a9b4",
        line: "#de828f",
        eye: "#ea5f70",
        pollen: "#ffd76a",
        branch: "#e3ad98",
        branchD: "#c48a74",
        bud: "#fdcbd2",
        budD: "#f0929f",
        sepal: "#a8473c",
    },
    paper: {
        edge: "#ffe3e7",
        mid: "#fab6c2",
        base: "#f08396",
        line: "#d45c72",
        eye: "#d23f58",
        pollen: "#f7c24c",
        branch: "#94604a",
        branchD: "#744636",
        bud: "#fab1bd",
        budD: "#e9798c",
        sepal: "#843a2e",
    },
};

const petalPath = (r: number, w: number) =>
    `M0 0C${-r * w * 1.05} ${-r * 0.12} ${-r * w * 1.2} ${-r * 0.9} ${-r * 0.24} ${-r * 1.04}Q${-r * 0.08} ${-r * 1.0} 0 ${-r * 0.88}Q${r * 0.08} ${-r * 1.0} ${r * 0.24} ${-r * 1.04}C${r * w * 1.2} ${-r * 0.9} ${r * w * 1.05} ${-r * 0.12} 0 0Z`;

const jitter = (i: number, seed: number) => Math.sin(i * 12.9898 + seed * 78.233) * 0.5;
const q = (n: number) => Math.round(n * 100) / 100;

function Blossom({
    x,
    y,
    r,
    rot = 0,
    seed,
    gid,
    tone,
    sway = 6,
}: {
    x: number;
    y: number;
    r: number;
    rot?: number;
    seed: number;
    gid: string;
    tone: Tone;
    sway?: number;
}) {
    const c = PAL[tone];
    return (
        <motion.g
            style={{ originX: 0.5, originY: 0.5 }}
            variants={{
                rest: { rotate: 0, scale: 1 },
                hover: { rotate: [0, sway, -sway * 0.5, 0], scale: [1, 1.06, 1] },
                press: { scale: 0.96 },
            }}
            transition={{ duration: 1.1, ease: "easeInOut", delay: seed * 0.05 }}
        >
            <g transform={`translate(${x} ${y}) rotate(${rot})`}>
                {[0, 1, 2, 3, 4].map((i) => {
                    const a = q(i * 72 + jitter(i, seed) * 16),
                        s = q(1 + jitter(i + 7, seed) * 0.16),
                        w = q(0.98 + jitter(i + 3, seed) * 0.16),
                        k = q(jitter(i + 11, seed) * 18);
                    return (
                        <g key={i} transform={`rotate(${a}) skewX(${k}) scale(${s})`}>
                            <path
                                d={petalPath(q(r), w)}
                                fill={`url(#${gid}-petal)`}
                                stroke={c.line}
                                strokeOpacity={0.35}
                                strokeWidth={0.45}
                            />
                            <path
                                d={`M0 ${-r * 0.28}Q${r * 0.16} ${-r * 0.55} ${r * 0.02} ${-r * 0.8}`}
                                stroke={c.line}
                                strokeOpacity={0.25}
                                strokeWidth={0.5}
                                fill="none"
                            />
                        </g>
                    );
                })}
                <circle r={r * 0.26} fill={c.eye} opacity={0.85} />
                {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                    const t = ((i * 51 + seed * 13) * Math.PI) / 180,
                        l = r * (0.42 + jitter(i, seed + 2) * 0.12),
                        sx = q(Math.cos(t) * l),
                        sy = q(Math.sin(t) * l);
                    return (
                        <g key={i}>
                            <line x2={sx} y2={sy} stroke={c.eye} strokeWidth={0.45} />
                            <circle cx={sx} cy={sy} r={0.75} fill={c.pollen} />
                        </g>
                    );
                })}
            </g>
        </motion.g>
    );
}

function Bud({
    x,
    y,
    rot,
    s = 1,
    gid,
    tone,
}: {
    x: number;
    y: number;
    rot: number;
    s?: number;
    gid: string;
    tone: Tone;
}) {
    const c = PAL[tone];
    return (
        <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
            <path
                d="M0 0Q1.8-2.4 0.2-4.6"
                stroke={c.branch}
                strokeWidth={0.9}
                fill="none"
                strokeLinecap="round"
            />
            <path
                d="M0-4.2C-3-5-3.4-9.6 0.8-12.8C3.2-9.4 2.8-5.4 0-4.2Z"
                fill={`url(#${gid}-bud)`}
            />
            <path d="M-2.2-4.6Q-1.2-7 0-5.4Q1.2-7 2.2-4.6Q0-3.4-2.2-4.6Z" fill={c.sepal} />
        </g>
    );
}

function Sprig({ tone, gid }: { tone: Tone; gid: string }) {
    const c = PAL[tone],
        lacquer = tone === "lacquer";
    return (
        <>
            <defs>
                <radialGradient id={`${gid}-petal`} cx="0.5" cy="1" r="1" fx="0.5" fy="1">
                    <stop offset="0" stopColor={c.base} />
                    <stop offset="0.45" stopColor={c.mid} />
                    <stop offset="1" stopColor={c.edge} />
                </radialGradient>
                <linearGradient id={`${gid}-bud`} x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stopColor={c.budD} />
                    <stop offset="1" stopColor={c.bud} />
                </linearGradient>
                <filter id={`${gid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow
                        dx="0"
                        dy="0.6"
                        stdDeviation="0.6"
                        floodColor="#3a0f0a"
                        floodOpacity={lacquer ? 0.35 : 0.18}
                    />
                </filter>
            </defs>
            <g filter={`url(#${gid}-soft)`}>
                {[
                    ["M-3 61C3 53 6 47 14 42", 3.6],
                    ["M14 42C20 38.5 26 38 32 33", 2.8],
                    ["M32 33C37 29 38.5 24 46 20", 2.1],
                    ["M46 20C52 17 56 17.5 61 13", 1.5],
                    ["M61 13C65 9.5 69 7 75 5.5", 1],
                ].map(([d, w]) => (
                    <path
                        key={d}
                        d={d as string}
                        stroke={c.branch}
                        strokeWidth={w as number}
                        fill="none"
                        strokeLinecap="round"
                    />
                ))}
                <path
                    d="M-2 62C4 54 7 48.5 15 43.5C21 40 27 39.5 33 34.5"
                    stroke={c.branchD}
                    strokeWidth={0.7}
                    strokeOpacity={0.55}
                    fill="none"
                    strokeLinecap="round"
                />
                <path
                    d="M39 26.5C37 24.5 35.5 23 34.5 20.5M12.5 43.5C9 46.5 7.5 50.5 9.5 55M46 20C47.5 16.5 46 13.5 48 10.5M59.5 14.5C62.5 16 63.5 18.5 65.5 21M25 37.5C22 36 20 35 18 36.5"
                    stroke={c.branch}
                    strokeWidth={1.1}
                    fill="none"
                    strokeLinecap="round"
                />
                <Bud x={75} y={5.5} rot={66} s={0.95} gid={gid} tone={tone} />
                <Bud x={48} y={10.5} rot={14} s={0.85} gid={gid} tone={tone} />
                <Bud x={65.5} y={21} rot={150} s={0.8} gid={gid} tone={tone} />
                <Bud x={9.5} y={55} rot={196} s={0.8} gid={gid} tone={tone} />
                {lacquer ? (
                    <>
                        <Blossom x={34} y={20} r={10.5} rot={10} seed={1} gid={gid} tone={tone} />
                        <Blossom
                            x={17}
                            y={37}
                            r={7.5}
                            rot={-24}
                            seed={2}
                            gid={gid}
                            tone={tone}
                            sway={8}
                        />
                    </>
                ) : (
                    <>
                        <Blossom x={32} y={17} r={9} rot={4} seed={3} gid={gid} tone={tone} />
                        <Blossom
                            x={16}
                            y={33}
                            r={8.5}
                            rot={-30}
                            seed={4}
                            gid={gid}
                            tone={tone}
                            sway={8}
                        />
                        <Blossom
                            x={29}
                            y={41}
                            r={7}
                            rot={22}
                            seed={5}
                            gid={gid}
                            tone={tone}
                            sway={9}
                        />
                    </>
                )}
            </g>
        </>
    );
}

export type Finish = "flat" | "gloss" | "stitched" | "raised";

const SHELL: Record<Finish, Record<Tone, string>> = {
    flat: {
        lacquer:
            "shadow-[inset_0_1px_0_rgba(255,225,210,0.28),inset_0_-2px_3px_rgba(60,10,5,0.28),0_10px_20px_-10px_rgba(120,30,20,0.6)]",
        paper: "border-[1.5px] border-[#e2cdaf] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-2px_3px_rgba(140,80,40,0.12),0_10px_20px_-12px_rgba(120,60,30,0.4)]",
    },
    gloss: {
        lacquer:
            "border border-[#c2564a] shadow-[inset_0_1px_0_rgba(255,232,220,0.5),inset_0_-4px_8px_rgba(60,8,4,0.4),0_1px_1px_rgba(80,15,10,0.35),0_12px_24px_-10px_rgba(120,30,20,0.65)]",
        paper: "border-[1.5px] border-[#e6d2b4] shadow-[inset_0_1px_0_#ffffff,inset_0_-4px_8px_rgba(150,100,50,0.16),0_1px_1px_rgba(120,80,40,0.2),0_12px_24px_-12px_rgba(120,70,30,0.45)]",
    },
    stitched: {
        lacquer:
            "shadow-[inset_0_0_0_3px_#b2443a,inset_0_2px_0_3px_rgba(255,220,205,0.18),inset_0_-3px_6px_rgba(50,6,3,0.35),0_2px_2px_rgba(80,15,10,0.3),0_10px_20px_-10px_rgba(120,30,20,0.6)] [text-shadow:0_-1px_0_rgba(60,8,4,0.55)]",
        paper: "shadow-[inset_0_0_0_3px_#efe0c8,inset_0_0_0_4px_#e2cdab,inset_0_-3px_6px_rgba(150,100,50,0.14),0_2px_2px_rgba(120,80,40,0.18),0_10px_20px_-12px_rgba(120,70,30,0.4)] [text-shadow:0_1px_0_rgba(255,255,255,0.85)]",
    },
    raised: {
        lacquer:
            "shadow-[inset_0_1px_0_rgba(255,232,220,0.45),inset_0_-2px_4px_rgba(60,8,4,0.3),0_4px_0_#8f2618,0_12px_18px_-6px_rgba(124,32,15,0.45)] active:shadow-[inset_0_1px_0_rgba(255,232,220,0.3),inset_0_2px_5px_rgba(60,8,4,0.4),0_1px_0_#8f2618,0_4px_8px_-4px_rgba(90,20,12,0.5)]",
        paper: "border-[1.5px] border-[#f0dcbc] shadow-[inset_0_1px_0_#ffffff,inset_0_-2px_4px_rgba(150,100,50,0.1),0_4px_0_#ebd2a8,0_12px_18px_-8px_rgba(140,79,31,0.54)] active:shadow-[inset_0_1px_0_#ffffff,inset_0_2px_5px_rgba(150,100,50,0.16),0_1px_0_#ebd2a8,0_4px_8px_-4px_rgba(120,70,30,0.35)]",
    },
};

const RAISED_SMALL: Record<Tone, string> = {
    lacquer:
        "shadow-[inset_0_1px_0_rgba(255,232,220,0.4),inset_0_-1px_3px_rgba(60,8,4,0.25),0_2.5px_0_#8f2618,0_8px_12px_-6px_rgba(124,32,15,0.35)] active:shadow-[inset_0_1px_0_rgba(255,232,220,0.3),inset_0_2px_4px_rgba(60,8,4,0.35),0_1px_0_#8f2618,0_3px_6px_-4px_rgba(90,20,12,0.4)]",
    paper: "border border-[#f0dcbc] shadow-[inset_0_1px_0_#ffffff,inset_0_-1px_3px_rgba(150,100,50,0.08),0_2.5px_0_#ebd2a8,0_8px_12px_-7px_rgba(140,79,31,0.4)] active:shadow-[inset_0_1px_0_#ffffff,inset_0_2px_4px_rgba(150,100,50,0.14),0_1px_0_#ebd2a8,0_3px_6px_-4px_rgba(120,70,30,0.3)]",
};

type Props = HTMLMotionProps<"a"> & {
    tone?: Tone;
    arrow?: "up-right" | "down";
    finish?: Finish;
    small?: boolean;
};

export function SakuraButtonLink({
    className,
    children,
    tone = "lacquer",
    arrow,
    finish = "flat",
    small = false,
    ...props
}: Props) {
    const gid = `sk${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
    const c = PAL[tone],
        lacquer = tone === "lacquer";
    return (
        <motion.a
            data-slot="button"
            initial="rest"
            animate="rest"
            whileHover="hover"
            whileTap="press"
            variants={
                finish === "raised"
                    ? {
                          rest: { y: 0, scale: 1 },
                          hover: { y: -1, scale: 1 },
                          press: { y: small ? 1.5 : 3, scale: small ? 0.98 : 1 },
                      }
                    : {
                          rest: { y: 0, scale: 1 },
                          hover: { y: -2, scale: 1 },
                          press: { y: 0, scale: 0.97 },
                      }
            }
            transition={{ type: "spring", stiffness: 420, damping: 24, mass: 0.6 }}
            className={cn(
                "relative isolate inline-flex items-center overflow-hidden rounded-full font-serif outline-none",
                small
                    ? "h-[34px] justify-center px-[38px] text-sm leading-none"
                    : "h-12 gap-2.5 pl-[78px] text-base",
                !small && (lacquer ? "pr-[60px]" : "pr-7"),
                lacquer
                    ? "bg-[radial-gradient(140%_120%_at_25%_0%,#e3563f_0%,#cc4030_45%,#b0321f_100%)] text-[#fff6ea]"
                    : "bg-[radial-gradient(140%_120%_at_30%_0%,#fffcf6_0%,#fef4e4_60%,#fbead0_100%)] text-[#b53424]",
                small && finish === "raised" ? RAISED_SMALL[tone] : SHELL[finish][tone],
                "transition-shadow duration-150",
                "focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                className,
            )}
            {...props}
        >
            <svg
                className={cn(
                    "pointer-events-none absolute inset-0 -z-10 h-full w-full mix-blend-multiply",
                    lacquer ? "opacity-45" : "opacity-[0.18]",
                )}
                aria-hidden="true"
            >
                <filter id={`${gid}-felt`}>
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency={lacquer ? "0.9" : "0.65 1.4"}
                        numOctaves={3}
                        seed={lacquer ? 4 : 9}
                    />
                    <feColorMatrix
                        values={
                            lacquer
                                ? "0 0 0 0 0.42  0 0 0 0 0.1  0 0 0 0 0.07  0 0 0 0.85 0"
                                : "0 0 0 0 0.55  0 0 0 0 0.38  0 0 0 0 0.25  0 0 0 0.9 0"
                        }
                    />
                </filter>
                <rect width="100%" height="100%" filter={`url(#${gid}-felt)`} />
            </svg>

            <motion.svg
                viewBox="0 0 80 60"
                className={cn(
                    "pointer-events-none absolute",
                    small
                        ? lacquer
                            ? "-top-px -left-1 h-[33px] w-11"
                            : "-top-px -left-1 h-[28.5px] w-[38px]"
                        : "-top-0.5 left-1.5 h-[51px] w-[68px]",
                )}
                style={{ originX: 0, originY: 1 }}
                variants={{
                    rest: { rotate: 0 },
                    hover: { rotate: [0, -4, 2.5, -1, 0] },
                    press: { rotate: -2 },
                }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                aria-hidden="true"
            >
                <motion.g
                    style={{ originX: 0, originY: 1 }}
                    animate={{ rotate: [0, 1.4, 0, -1, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                    <Sprig tone={tone} gid={gid} />
                </motion.g>
            </motion.svg>

            <motion.svg
                viewBox="-6 -6 12 12"
                className={cn(
                    "pointer-events-none absolute",
                    small
                        ? lacquer
                            ? "bottom-[7px] left-[27px] size-[7px]"
                            : "bottom-[9px] left-[22px] size-[7px]"
                        : lacquer
                          ? "top-1 left-[70px] size-3"
                          : "bottom-2 left-[66px] size-3",
                )}
                variants={{
                    rest: { x: 0, y: 0, rotate: 25, opacity: 0.95 },
                    hover: {
                        x: [0, 7, 12],
                        y: [0, 6, 14],
                        rotate: [25, 90, 160],
                        opacity: [0.95, 0.95, 0],
                    },
                    press: { y: 2 },
                }}
                transition={{ duration: 1.4, ease: "easeIn" }}
                aria-hidden="true"
            >
                <path d={petalPath(5, 0.8)} fill={lacquer ? c.mid : c.base} opacity={0.9} />
            </motion.svg>

            {(lacquer || small) && (
                <motion.svg
                    viewBox="0 0 100 40"
                    className={cn(
                        "pointer-events-none absolute [mask-image:linear-gradient(to_right,transparent,#000_45%)]",
                        small
                            ? "-right-1.5 -bottom-0.5 h-[18px] w-[45px]"
                            : "-right-2 -bottom-1 h-[34px] w-[85px]",
                    )}
                    variants={{ rest: { x: 0 }, hover: { x: -6 }, press: { x: -3 } }}
                    transition={{ type: "spring", stiffness: 110, damping: 18 }}
                    aria-hidden="true"
                >
                    {[0, 1, 2].map((row) =>
                        [0, 1, 2, 3, 4].map((col) => {
                            const R = 13,
                                cx = col * 2 * R + (row % 2 ? R : 0) - 4,
                                cy = 22 + row * R * 0.62;
                            return (
                                <g
                                    key={`${row}-${col}`}
                                    fill={lacquer ? "#bf3a2a" : "#fdf0da"}
                                    stroke={lacquer ? "#f6c9a0" : "#dba96f"}
                                    strokeOpacity={lacquer ? 0.85 : 0.8}
                                    strokeWidth={1.25}
                                >
                                    <circle cx={cx} cy={cy} r={R} />
                                    <circle cx={cx} cy={cy} r={R * 0.7} fill="none" />
                                    <circle cx={cx} cy={cy} r={R * 0.42} fill="none" />
                                    <circle cx={cx} cy={cy} r={R * 0.15} fill="none" />
                                </g>
                            );
                        }),
                    )}
                </motion.svg>
            )}

            {finish === "gloss" && (
                <span
                    aria-hidden="true"
                    className={cn(
                        "pointer-events-none absolute inset-x-4 top-[3px] z-10 h-[46%] rounded-full bg-gradient-to-b to-transparent",
                        lacquer ? "from-white/25" : "from-white/80",
                    )}
                />
            )}
            {finish === "stitched" && (
                <span
                    aria-hidden="true"
                    className={cn(
                        "pointer-events-none absolute inset-[6px] z-10 rounded-full border border-dashed",
                        lacquer ? "border-[#eab59a]/55" : "border-[#c9a67c]/70",
                    )}
                />
            )}

            <span className="relative">{children as React.ReactNode}</span>
            {arrow && (
                <motion.span
                    className="relative leading-none"
                    variants={
                        arrow === "down"
                            ? { rest: { y: 0 }, hover: { y: [0, 3, 0, 3, 0] }, press: { y: 2 } }
                            : {
                                  rest: { x: 0, y: 0 },
                                  hover: { x: 2, y: -2 },
                                  press: { x: 1, y: -1 },
                              }
                    }
                    transition={arrow === "down" ? { duration: 0.9, ease: "easeInOut" } : undefined}
                    aria-hidden="true"
                >
                    {arrow === "down" ? "↓" : "↗"}
                </motion.span>
            )}
        </motion.a>
    );
}
