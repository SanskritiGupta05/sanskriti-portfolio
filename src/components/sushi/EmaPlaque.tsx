"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

// The footer sign-off as an ema, a wooden wish plaque from a Japanese shrine (from Sanskriti's
// reference): a light wood board with a pentagon top and a roof cap, hung from a braided red cord
// with a knot, two tassels and a little gold bell. On it, written like a wish: "One last wish",
// the headline with "Japan trip" in red over a brush underline, a line in Japanese, a sakura sprig,
// a 旅 ("trip") hanko, and clouds with a small Fuji painted along the bottom. Two red posts hold the
// Calendly button underneath like a hanging sign. Everything is drawn in code (SVG + Tailwind).

const INK = "#4a2d1c"; // brush-ink brown for writing on the wood
const RED = "#c23a2b";

// the roof cap and the gable of the board (the body below continues the same wood)
function Roof() {
    return (
        <svg viewBox="0 0 640 116" aria-hidden="true" className="block w-full overflow-visible">
            <defs>
                <linearGradient id="ema-gable" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#f9e9c9" />
                    <stop offset="1" stopColor="#f6e2bc" />
                </linearGradient>
                <linearGradient id="ema-cap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#e2b57a" />
                    <stop offset="0.55" stopColor="#c98f52" />
                    <stop offset="1" stopColor="#a8703c" />
                </linearGradient>
            </defs>
            {/* the gable: the board's own pointed top */}
            <path d="M28 117 V90 L320 30 L612 90 V117 Z" fill="url(#ema-gable)" />
            {/* the cap's shadow on the board */}
            <path
                d="M30 112 L320 48 L610 112"
                fill="none"
                stroke="rgba(110,70,30,0.16)"
                strokeWidth="8"
                strokeLinejoin="round"
            />
            {/* the roof cap: a thick wooden strip along both slopes, overhanging the sides */}
            <path
                d="M0 92 L320 2 L640 92 L634 112 L320 28 L6 112 Z"
                fill="url(#ema-cap)"
                stroke="#93602f"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
            <path
                d="M10 93 L320 8 L630 93"
                fill="none"
                stroke="rgba(255,240,210,0.55)"
                strokeWidth="1.5"
            />
        </svg>
    );
}

// braided red cord with a knot and two tassels, and a gold bell, at the peak. The cord is drawn soft
// and a little uneven (real cord never hangs perfectly), the whole knot sways slightly from where it
// hangs, the tassels ripple along their length in the breeze, and the bell swings a touch from the knot.
const WIND = {
    duration: 5.2,
    repeat: Infinity,
    repeatType: "mirror" as const,
    ease: "easeInOut" as const,
};

function Braid({
    d,
    to,
    w = 6,
    delay = 0,
}: {
    d: string;
    to?: string;
    w?: number;
    delay?: number;
}) {
    const still = useReducedMotion();
    const layers = [
        { stroke: "#c23128", width: w, dash: undefined, opacity: 1 },
        { stroke: "#8c1d17", width: w, dash: "1.6 3.2", opacity: 0.55 },
        { stroke: "#f08a73", width: 1.2, dash: "2 4.4", opacity: 0.6 },
    ];
    return (
        <>
            {layers.map((l, i) => (
                <motion.path
                    key={i}
                    d={d}
                    animate={to && !still ? { d: [d, to] } : undefined}
                    transition={{ ...WIND, duration: 3.4, delay }}
                    fill="none"
                    stroke={l.stroke}
                    strokeWidth={l.width}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={l.dash}
                    opacity={l.opacity}
                />
            ))}
        </>
    );
}

function Tassel({
    from,
    to,
    angle,
    delay,
}: {
    from: [number, number];
    to: [number, number];
    angle: [number, number];
    delay: number;
}) {
    const still = useReducedMotion();
    return (
        <motion.g
            initial={{ x: from[0], y: from[1], rotate: angle[0] }}
            animate={
                still
                    ? undefined
                    : { x: [from[0], to[0]], y: [from[1], to[1]], rotate: [angle[0], angle[1]] }
            }
            transition={{ ...WIND, duration: 3.4, delay }}
        >
            <rect x="-3" y="-5" width="9" height="10" rx="2.5" fill="#8c1d17" />
            {[-4, -2, 0, 2, 4].map((dy) => (
                <path
                    key={dy}
                    d={`M5 ${dy} Q 13 ${dy * 1.3 + 1}, 21 ${dy * 1.8}`}
                    stroke="#c23128"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    fill="none"
                />
            ))}
        </motion.g>
    );
}

function Cord() {
    const still = useReducedMotion();
    return (
        <svg viewBox="0 0 220 150" aria-hidden="true" className="block size-full overflow-visible">
            <defs>
                <radialGradient id="ema-bell" cx="0.38" cy="0.32" r="0.75">
                    <stop offset="0" stopColor="#fff1b8" />
                    <stop offset="0.45" stopColor="#e9b53d" />
                    <stop offset="1" stopColor="#a8701a" />
                </radialGradient>
            </defs>
            {/* everything sways a little from the top of the hanging loop */}
            <motion.g
                style={{ originX: "110px", originY: "8px" }}
                animate={still ? undefined : { rotate: [-1.4, 1.2] }}
                transition={WIND}
            >
                {/* the hanging loop over the top, a little lopsided */}
                <Braid d="M100 82 C 84 56, 88 14, 107 8 C 126 3, 138 40, 121 82" />
                {/* the two bows of the knot, soft and uneven */}
                <Braid d="M104 88 C 84 72, 52 62, 45 82 C 39 102, 68 112, 104 94" />
                <Braid d="M116 88 C 132 68, 166 64, 173 85 C 179 106, 148 114, 116 95" />
                {/* the tassels ripple along their length */}
                <Braid
                    w={5}
                    d="M118 90 C 140 98, 154 78, 172 82 C 182 84, 190 90, 198 88"
                    to="M118 90 C 138 92, 156 88, 172 94 C 182 97, 190 94, 198 98"
                />
                <Braid
                    w={5}
                    delay={0.6}
                    d="M113 94 C 124 112, 146 110, 158 120 C 166 126, 172 132, 182 136"
                    to="M113 94 C 128 106, 140 118, 154 124 C 164 128, 173 129, 185 130"
                />
                <Tassel from={[198, 88]} to={[198, 98]} angle={[-14, 6]} delay={0} />
                <Tassel from={[182, 136]} to={[185, 130]} angle={[24, 8]} delay={0.6} />
                {/* the bell, tied on with a short piece of the same cord that runs up into the knot; it
                    swings a touch from the knot's centre, and is drawn under the knot so it always looks tied */}
                <motion.g
                    style={{ originX: "110px", originY: "89px" }}
                    animate={still ? undefined : { rotate: [-6, 5] }}
                    transition={{ ...WIND, duration: 2.8, delay: 0.3 }}
                >
                    <Braid w={4.5} d="M110 88 C 108 93, 112 97, 110 102" />
                    {/* the little ring on top of the bell the cord is tied through */}
                    <circle
                        cx="110"
                        cy="102.5"
                        r="3.4"
                        fill="none"
                        stroke="#b07c22"
                        strokeWidth="2.2"
                    />
                    <circle
                        cx="110"
                        cy="118"
                        r="15"
                        fill="url(#ema-bell)"
                        stroke="#8a5a12"
                        strokeWidth="1.2"
                    />
                    <path d="M96 116 H124" stroke="#9a6614" strokeWidth="1.4" />
                    <circle cx="110" cy="123" r="3" fill="#5a3a0c" />
                    <path
                        d="M110 124 V132"
                        stroke="#5a3a0c"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                </motion.g>
                {/* the knot */}
                <circle cx="110" cy="89" r="10" fill="#b12a22" />
                <path
                    d="M101 85 Q110 79 119 85 M101 93 Q110 99 119 93"
                    stroke="#e0685a"
                    strokeWidth="1.6"
                    fill="none"
                    opacity="0.7"
                />
            </motion.g>
        </svg>
    );
}

function Sakura({ className = "" }: { className?: string }) {
    const flower = (x: number, y: number, r: number, turn = 0) => (
        <g transform={`translate(${x} ${y}) rotate(${turn})`}>
            {[0, 72, 144, 216, 288].map((a) => (
                <ellipse
                    key={a}
                    cx="0"
                    cy={-r * 0.62}
                    rx={r * 0.5}
                    ry={r * 0.66}
                    transform={`rotate(${a})`}
                    fill="#f6c3cc"
                    stroke="#e597a6"
                    strokeWidth="0.8"
                />
            ))}
            <circle r={r * 0.28} fill="#e0798e" />
            {[0, 72, 144, 216, 288].map((a) => (
                <circle
                    key={a}
                    cx="0"
                    cy={-r * 0.36}
                    r="0.9"
                    fill="#c9566c"
                    transform={`rotate(${a + 36})`}
                />
            ))}
        </g>
    );
    return (
        <svg viewBox="0 0 90 90" aria-hidden="true" className={className}>
            <path
                d="M14 86 C 22 66, 30 48, 46 30 M30 52 C 40 50, 52 54, 60 50"
                fill="none"
                stroke="#7a4f37"
                strokeWidth="3"
                strokeLinecap="round"
            />
            <path d="M24 64 C 16 60, 12 54, 14 46 C 22 50, 26 56, 24 64Z" fill="#9bb37a" />
            {flower(46, 30, 14, 10)}
            {flower(64, 48, 12, -20)}
            <ellipse cx="20" cy="22" rx="5" ry="7" fill="#f2a8b7" transform="rotate(-30 20 22)" />
            <path d="M23 28 L30 40" stroke="#7a4f37" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

// a red hanko with 旅 ("trip") and a band of waves, stamped a little crooked
function Hanko({ className = "" }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 64 64"
            aria-hidden="true"
            className={`rotate-[4deg] mix-blend-multiply ${className}`}
        >
            <rect
                x="4"
                y="4"
                width="56"
                height="56"
                rx="9"
                fill="none"
                stroke={RED}
                strokeWidth="3.2"
                opacity="0.9"
            />
            <text
                x="32"
                y="37"
                textAnchor="middle"
                fill={RED}
                fontSize="27"
                fontWeight="700"
                className="font-jp"
                opacity="0.92"
            >
                旅
            </text>
            {/* seigaiha waves */}
            {[16, 26, 36, 46].map((x) => (
                <path
                    key={x}
                    d={`M${x - 6} 52 A6 6 0 0 1 ${x + 6} 52`}
                    fill="none"
                    stroke={RED}
                    strokeWidth="1.8"
                    opacity="0.85"
                />
            ))}
            {[21, 31, 41].map((x) => (
                <path
                    key={x}
                    d={`M${x - 4} 52 A4 4 0 0 1 ${x + 4} 52`}
                    fill="none"
                    stroke={RED}
                    strokeWidth="1.4"
                    opacity="0.7"
                />
            ))}
        </svg>
    );
}

// soft swirly clouds, painted on the wood
function Clouds({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 200 64" aria-hidden="true" className={className}>
            <path
                d="M4 62 C 6 46, 22 40, 34 46 C 36 30, 58 24, 70 36 C 78 22, 104 22, 110 40 C 124 34, 142 42, 140 56 C 154 52, 168 56, 172 62 Z"
                fill="#fbf1df"
                stroke="#d6b386"
                strokeWidth="1.6"
                strokeLinejoin="round"
            />
            <path
                d="M40 50 C 44 42, 54 42, 56 50 M78 44 C 82 34, 96 34, 98 46 M116 50 C 120 44, 130 46, 128 54"
                fill="none"
                stroke="#d6b386"
                strokeWidth="1.4"
                strokeLinecap="round"
            />
        </svg>
    );
}

// a small Fuji with a red sun, painted on the wood
function Fuji({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 220 84" aria-hidden="true" className={className}>
            <circle cx="164" cy="30" r="22" fill="#ec8a6f" opacity="0.75" />
            <path
                d="M4 84 C 40 80, 74 60, 104 30 L 112 24 Q 122 20 132 24 L 140 30 C 166 56, 196 76, 220 82 V84 Z"
                fill="#a8957f"
                opacity="0.9"
            />
            <path
                d="M104 30 L112 24 Q122 20 132 24 L140 30 L134 38 L128 32 L122 42 L116 33 L110 40 Z"
                fill="#fdf8f0"
            />
            <path
                d="M122 24 L118 56 M124 26 L132 60"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="2"
            />
            <path d="M40 76 C 56 72, 70 74, 84 70" stroke="#d6b386" strokeWidth="1.4" fill="none" />
        </svg>
    );
}

export function EmaPlaque({ calendly }: { calendly: string | null }) {
    const ref = useRef<HTMLSpanElement>(null);
    const seen = useInView(ref, { once: true, margin: "-60px" });
    const still = useReducedMotion();

    const sign =
        "group relative inline-flex items-center gap-2 rounded-[10px] bg-[linear-gradient(180deg,#d44a3a_0%,#b5301f_100%)] px-5 py-3 text-[13px] whitespace-nowrap text-[#fff6ec] md:text-[15px] shadow-[inset_0_1px_0_rgba(255,220,200,0.55),inset_0_-2px_0_rgba(90,15,8,0.35),0_10px_18px_-10px_rgba(120,30,15,0.7),0_0_0_1px_#9e2a1c] transition-transform md:px-8";
    const label = (
        <>
            Let&apos;s make something good
            <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
                ↗
            </span>
        </>
    );

    return (
        <div className="relative z-10 mx-auto w-[calc(100%-24px)] max-w-[560px]">
            {/* the plaque, hanging from its cord */}
            <div className="relative drop-shadow-[0_18px_22px_rgba(90,55,25,0.22)]">
                <div className="absolute top-0 left-1/2 w-[40%] -translate-x-[48%] -translate-y-[56%] md:w-[36%]">
                    <div className="aspect-[220/150]">
                        <Cord />
                    </div>
                </div>
                <Roof />
                {/* the board below the gable: same wood, faint grain, a soft bevel */}
                <div className="relative mx-[4.375%] -mt-px rounded-b-[18px] bg-[repeating-linear-gradient(179deg,rgba(150,100,55,0.05)_0_2px,transparent_2px_13px),linear-gradient(180deg,#f6e2bc_0%,#efd3a4_100%)] px-6 pt-1 pb-14 text-center shadow-[inset_0_-3px_0_rgba(170,115,60,0.35),inset_2px_0_0_rgba(255,245,225,0.5),inset_-2px_0_0_rgba(170,115,60,0.2),0_0_0_1px_#c99a64] md:px-[7%] md:pb-12">
                    <Sakura className="absolute top-[-10px] left-[3%] w-[52px] md:w-[60px]" />
                    <Hanko className="absolute top-[-4px] right-[3%] w-[32px] md:top-0 md:right-[4%] md:w-[46px]" />

                    <p className="px-8 font-serif text-[10px] tracking-[0.1em] text-[#5b3b26] uppercase md:px-0 md:text-[11px] md:tracking-[0.16em]">
                        One last wish
                        <span aria-hidden="true" className="mx-2">
                            ·
                        </span>
                        <span className="font-jp tracking-[0.08em] normal-case">最後のお願い</span>
                    </p>
                    <h2
                        className="mt-2 font-serif text-[22px] leading-[1.2] tracking-[-0.02em] md:text-[28px] xl:text-[30px]"
                        style={{ color: INK }}
                    >
                        <span className="block italic">Help me make my dream</span>
                        <span ref={ref} className="relative inline-block">
                            <span style={{ color: RED }}>Japan trip</span> come true.
                            {/* a red brush stroke under the line, fading off at its tail */}
                            <svg
                                viewBox="0 0 300 14"
                                preserveAspectRatio="none"
                                aria-hidden="true"
                                className="absolute -bottom-3 left-[-4%] h-[11px] w-[96%] overflow-visible"
                            >
                                <defs>
                                    <linearGradient id="ema-brush" x1="0" x2="1">
                                        <stop offset="0" stopColor={RED} stopOpacity="0.95" />
                                        <stop offset="0.7" stopColor={RED} stopOpacity="0.85" />
                                        <stop offset="1" stopColor={RED} stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <motion.path
                                    d="M3 10 C 80 4, 190 3, 298 6"
                                    fill="none"
                                    stroke="url(#ema-brush)"
                                    strokeWidth="3.4"
                                    strokeLinecap="round"
                                    initial={{ pathLength: still ? 1 : 0 }}
                                    animate={seen ? { pathLength: 1 } : undefined}
                                    transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
                                />
                            </svg>
                        </span>
                    </h2>
                    <p className="mt-5 font-jp text-[14px] tracking-[0.06em] text-[#5b3b26] md:text-[15px]">
                        日本に行く夢を叶えたい{" "}
                        <span aria-hidden="true" className="font-serif">
                            ♡
                        </span>
                    </p>

                    <Clouds className="pointer-events-none absolute bottom-[6px] left-[2%] w-[34%] max-w-[150px] opacity-90" />
                    <Fuji className="pointer-events-none absolute right-[2%] bottom-[4px] w-[38%] max-w-[165px] opacity-90" />
                </div>
            </div>

            {/* two red posts down to the button, which hangs like a sign under the plaque */}
            <div className="relative mx-auto flex w-[64%] min-w-[260px] justify-center md:w-[54%]">
                {["left-[14%]", "right-[14%]"].map((side) => (
                    <span
                        key={side}
                        aria-hidden="true"
                        className={`absolute top-0 ${side} h-[30px] w-[9px] bg-[linear-gradient(90deg,#9e2a1c_0%,#d2493a_45%,#a72d1f_100%)] shadow-[0_2px_3px_rgba(90,20,10,0.3)]`}
                    />
                ))}
                <div className="pt-[28px]">
                    {calendly ? (
                        <a
                            href={calendly}
                            target="_blank"
                            rel="noreferrer"
                            className={`${sign} hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c23a2b] active:translate-y-px active:shadow-[inset_0_2px_5px_rgba(70,10,5,0.45),0_0_0_1px_#9e2a1c]`}
                        >
                            {label}
                        </a>
                    ) : (
                        <span className={sign}>{label}</span>
                    )}
                </div>
            </div>
        </div>
    );
}
