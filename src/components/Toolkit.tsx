"use client";

import { motion, useReducedMotion } from "motion/react";

import { TOOLS } from "@/components/Keyword";
import { PixelPencil } from "@/components/PixelPencil";
import { Reveal } from "@/components/Reveal";
import {
    BambooMotif,
    BlossomBranch,
    BrushLine,
    CloudScene,
    DOODLE,
    FujiScene,
    INK,
    KoiScene,
    LanternMotif,
    PAPER,
    Postmark,
    SakuraMotif,
    Seigaiha,
    SmallCloud,
    Sparkle,
    ToriiMotif,
} from "@/components/toolkit/art";

const TILE =
    "grid size-10 place-items-center rounded-[10px] shadow-[0_8px_18px_-8px_rgba(40,20,10,0.55),inset_0_0_0_1px_rgba(255,255,255,0.08)]";

const EXTRA = {
    claudeCode: { name: "Claude Code", icon: TOOLS.claude.icon },
    chatgpt: {
        name: "ChatGPT",
        icon: (
            <span className={TILE} style={{ background: "#0d0d0d" }}>
                <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
                    <path
                        fill="#fff"
                        d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
                    />
                </svg>
            </span>
        ),
    },
    notion: {
        name: "Notion",
        icon: (
            <span className={`${TILE} bg-white`}>
                <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
                    <path
                        fill="#0d0d0d"
                        d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"
                    />
                </svg>
            </span>
        ),
    },
    penPaper: {
        name: "Pen & paper",
        icon: (
            <span
                className={TILE}
                style={{ background: "linear-gradient(160deg,#ffb84d,#ff7a3d)" }}
            >
                <svg viewBox="0 0 40 40" className="size-9" aria-hidden="true">
                    <g transform="rotate(-8 18 21)">
                        <rect
                            x="8"
                            y="7.5"
                            width="19"
                            height="25"
                            rx="2.2"
                            fill="#000"
                            opacity=".14"
                            transform="translate(1 1.4)"
                        />
                        <rect x="8" y="7.5" width="19" height="25" rx="2.2" fill="#fffdf7" />
                        <path d="M12.2 7.5v25" stroke="#f26d6d" strokeWidth=".9" />
                        <g stroke="#7fb6ea" strokeWidth="1.1" strokeLinecap="round">
                            <path d="M14.5 13h9.5M14.5 17h9.5M14.5 21h9.5M14.5 25h6" />
                        </g>
                    </g>
                    <g transform="rotate(38 27 22)">
                        <rect x="24.2" y="6" width="6" height="20" rx="1.2" fill="#ffd23f" />
                        <rect x="27.2" y="6" width="3" height="20" fill="#f2b705" />
                        <rect x="24.2" y="4" width="6" height="3.4" rx="1.2" fill="#ff8fa3" />
                        <rect x="24.2" y="7" width="6" height="1.8" fill="#b9c0c9" />
                        <path d="M24.2 26h6l-3 6z" fill="#f6d7aa" />
                        <path d="M26.3 30.2h1.8l-.9 1.8z" fill="#2b2a28" />
                    </g>
                </svg>
            </span>
        ),
    },
    html: {
        name: "HTML",
        icon: (
            <span className={TILE} style={{ background: "#E34F26" }}>
                <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
                    <path
                        fill="#fff"
                        d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"
                    />
                </svg>
            </span>
        ),
    },
    css: {
        name: "CSS",
        icon: (
            <span className={TILE} style={{ background: "#1572B6" }}>
                <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
                    <path
                        fill="#fff"
                        d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"
                    />
                </svg>
            </span>
        ),
    },
    javascript: {
        name: "JavaScript",
        icon: (
            <span className={`${TILE} relative`} style={{ background: "#F7DF1E" }}>
                <span className="absolute right-1.5 bottom-1 font-[system-ui] text-[15px] leading-none font-bold tracking-tight text-[#1c1b19]">
                    JS
                </span>
            </span>
        ),
    },
    vercel: {
        name: "Vercel",
        icon: (
            <span className={TILE} style={{ background: "#000" }}>
                <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                    <path fill="#fff" d="M24 22.525H0l12-21.05 12 21.05z" />
                </svg>
            </span>
        ),
    },
    swift: {
        name: "Swift",
        icon: (
            <span className={`${TILE} overflow-hidden bg-white`}>
                <svg viewBox="0 0 24 24" className="size-10" aria-hidden="true">
                    <path
                        fill="#F05138"
                        d="M7.508 0c-.287 0-.573 0-.86.002-.241.002-.483.003-.724.01-.132.003-.263.009-.395.015A9.154 9.154 0 0 0 4.348.15 5.492 5.492 0 0 0 2.85.645 5.04 5.04 0 0 0 .645 2.848c-.245.48-.4.972-.495 1.5-.093.52-.122 1.05-.136 1.576a35.2 35.2 0 0 0-.012.724C0 6.935 0 7.221 0 7.508v8.984c0 .287 0 .575.002.862.002.24.005.481.012.722.014.526.043 1.057.136 1.576.095.528.25 1.02.495 1.5a5.03 5.03 0 0 0 2.205 2.203c.48.244.97.4 1.498.495.52.093 1.05.124 1.576.138.241.007.483.009.724.01.287.002.573.002.86.002h8.984c.287 0 .573 0 .86-.002.241-.001.483-.003.724-.01a10.523 10.523 0 0 0 1.578-.138 5.322 5.322 0 0 0 1.498-.495 5.035 5.035 0 0 0 2.203-2.203c.245-.48.4-.972.495-1.5.093-.52.124-1.05.138-1.576.007-.241.009-.481.01-.722.002-.287.002-.575.002-.862V7.508c0-.287 0-.573-.002-.86a33.662 33.662 0 0 0-.01-.724 10.5 10.5 0 0 0-.138-1.576 5.328 5.328 0 0 0-.495-1.5A5.039 5.039 0 0 0 21.152.645 5.32 5.32 0 0 0 19.654.15a10.493 10.493 0 0 0-1.578-.138 34.98 34.98 0 0 0-.722-.01C17.067 0 16.779 0 16.492 0H7.508zm6.035 3.41c4.114 2.47 6.545 7.162 5.549 11.131-.024.093-.05.181-.076.272l.002.001c2.062 2.538 1.5 5.258 1.236 4.745-1.072-2.086-3.066-1.568-4.088-1.043a6.803 6.803 0 0 1-.281.158l-.02.012-.002.002c-2.115 1.123-4.957 1.205-7.812-.022a12.568 12.568 0 0 1-5.64-4.838c.649.48 1.35.902 2.097 1.252 3.019 1.414 6.051 1.311 8.197-.002C9.651 12.730 7.101 9.67 5.146 7.191a10.628 10.628 0 0 1-1.005-1.384c2.34 2.142 6.038 4.830 7.365 5.576C8.69 8.408 6.208 4.743 6.324 4.86c4.436 4.47 8.528 6.996 8.528 6.996.154.085.27.154.36.213.085-.215.16-.437.224-.668.708-2.588-.09-5.548-1.893-7.992z"
                    />
                </svg>
            </span>
        ),
    },
};

type Tool = { name: string; icon: React.ReactNode };

// A sheet of postage stamps, one row per kind of work. One red ink on cream; logos print in that ink.
const HEAD = "#4a1d14";

type Row = {
    word: string;
    kanji: string;
    motif: React.ReactNode;
    tools: Tool[];
    scene?: React.ReactNode;
};

const ROWS: Row[] = [
    {
        word: "Design",
        kanji: "設計",
        motif: <SakuraMotif className="absolute top-1 right-1 w-20 opacity-50" />,
        tools: [TOOLS.figma, TOOLS.figjam, TOOLS.photoshop, TOOLS.illustrator, TOOLS.jitter],
    },
    {
        word: "AI",
        kanji: "知能",
        motif: <BambooMotif className="absolute top-0 right-0 h-full opacity-50" />,
        tools: [EXTRA.claudeCode, EXTRA.chatgpt],
        scene: <CloudScene className="h-full w-full" />,
    },
    {
        word: "Notes",
        kanji: "記録",
        motif: <SakuraMotif className="absolute right-1 bottom-6 w-20 -scale-y-100 opacity-50" />,
        tools: [EXTRA.notion, EXTRA.penPaper],
        scene: <KoiScene className="h-full w-full" />,
    },
    {
        word: "Development",
        kanji: "開発",
        motif: <ToriiMotif className="absolute right-3 bottom-5 w-16 opacity-50" />,
        tools: [EXTRA.html, EXTRA.css, EXTRA.javascript, EXTRA.swift, TOOLS.xcode],
    },
    {
        word: "Workflow",
        kanji: "運用",
        motif: <LanternMotif className="absolute right-4 bottom-5 w-6 opacity-50" />,
        tools: [TOOLS.github, EXTRA.vercel],
        scene: <FujiScene className="h-full w-full" />,
    },
];
const COUNT = ROWS.reduce((n, r) => n + r.tools.length, 0);

// Perforated outer edge: holes on a 14px grid whose centres sit on the edge, unioned with the content box.
const PERF =
    "p-[7px] [mask:radial-gradient(circle_4.5px_at_center,#0000_96%,#000)_-7px_-7px/14px_14px_round,linear-gradient(#000_0_0)_content-box]";

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .32 0 0 0 0 .2 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E")`;

function Grain({ className = "opacity-60" }: { className?: string }) {
    return (
        <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 mix-blend-multiply ${className}`}
            style={{ backgroundImage: GRAIN }}
        />
    );
}

function InkFilter() {
    // Screen-print look: flatten each logo to three tones of one ink (solid, tint, bare paper).
    const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
    const ink = hex(INK);
    const paper = hex(PAPER);
    const tint = ink.map((v, i) => v * 0.45 + paper[i] * 0.55);
    // 10 luminance bins: darkest half prints solid, the next two print as tint, the lightest stay paper.
    const ramp = (c: number) =>
        [...Array(5).fill(ink[c]), tint[c], tint[c], paper[c], paper[c], paper[c]]
            .map((v) => v.toFixed(3))
            .join(" ");
    return (
        <svg aria-hidden="true" className="absolute size-0">
            <filter id="stamp-ink" colorInterpolationFilters="sRGB">
                <feColorMatrix type="saturate" values="0" />
                <feComponentTransfer>
                    <feFuncR type="discrete" tableValues={ramp(0)} />
                    <feFuncG type="discrete" tableValues={ramp(1)} />
                    <feFuncB type="discrete" tableValues={ramp(2)} />
                </feComponentTransfer>
            </filter>
        </svg>
    );
}

// Each stamp lands like it was just pressed onto the sheet.
const land = (i: number, reduce: boolean | null) =>
    reduce
        ? {}
        : {
              initial: { opacity: 0, scale: 1.15, rotate: i % 2 ? 4 : -4 },
              whileInView: { opacity: 1, scale: 1, rotate: 0 },
              viewport: { once: true, amount: 0.4 },
              transition: {
                  type: "spring" as const,
                  stiffness: 420,
                  damping: 24,
                  delay: 0.1 + (i % 6) * 0.06,
              },
          };

const CELL = "relative border-[#d9b9a8] border-dotted border-b-2 sm:border-r-2";

function Category({ row }: { row: Row }) {
    return (
        <div className={`${CELL} col-span-3 p-1.5 sm:col-span-1`}>
            <div
                className="relative flex h-16 items-center gap-3 overflow-hidden px-3 sm:h-full sm:min-h-36 sm:flex-col sm:items-start sm:justify-center sm:gap-2"
                style={{ background: INK }}
            >
                <Seigaiha className="absolute inset-x-0 bottom-0 h-5 w-full sm:h-7" />
                <span className="hidden sm:contents">{row.motif}</span>
                <Grain className="opacity-40" />
                <span
                    aria-hidden="true"
                    className="relative border border-[#f7efe3]/70 px-0.5 py-1 font-[family-name:var(--font-jp)] text-xs leading-tight text-[#f7efe3] [writing-mode:vertical-rl] sm:text-sm"
                >
                    {row.kanji}
                </span>
                <h3 className="relative font-[family-name:var(--font-serif)] text-xl leading-none text-[#f7efe3] italic sm:text-lg lg:text-[21px]">
                    {row.word}
                </h3>
            </div>
        </div>
    );
}

function Stamp({ tool, n }: { tool: Tool; n: number }) {
    const reduce = useReducedMotion();
    const doodle = DOODLE[tool.name];
    return (
        <motion.li {...land(n, reduce)} className={`${CELL} group`}>
            <div className="flex h-full min-h-32 flex-col items-center justify-between px-2 pt-2 pb-2.5 transition-transform duration-300 ease-out group-hover:-translate-y-1 sm:min-h-36">
                <span
                    className="self-start font-[family-name:var(--font-serif)] text-[11px]"
                    style={{ color: INK }}
                >
                    № {String(n).padStart(3, "0")}
                </span>
                <span className="relative flex items-end gap-1" style={{ color: INK }}>
                    <span className="relative size-10 [&_*]:!shadow-none">
                        <span className="absolute inset-0 grid scale-[1.2] place-items-center transition-opacity duration-300 [filter:url(#stamp-ink)] group-hover:opacity-0">
                            {tool.icon}
                        </span>
                        <span className="absolute inset-0 grid scale-[1.2] place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            {tool.icon}
                        </span>
                    </span>
                    {doodle && <span className="-mb-1 hidden lg:block">{doodle}</span>}
                    <Sparkle className="absolute -top-3 -right-3 size-2.5 opacity-80 transition-transform duration-500 group-hover:rotate-90" />
                </span>
                <span
                    className="font-[family-name:var(--font-serif)] text-sm font-bold whitespace-nowrap sm:text-[15px]"
                    style={{ color: HEAD }}
                >
                    {tool.name}
                </span>
            </div>
        </motion.li>
    );
}

const FILL_SM: Record<number, string> = {
    0: "sm:hidden",
    3: "sm:col-span-3",
};

function Board() {
    let n = 0;
    return (
        <div
            className="relative isolate overflow-hidden rounded-[22px] px-3 pt-5 pb-4 sm:px-8 sm:pt-7 sm:pb-8"
            style={{ background: "#f6ebdd" }}
        >
            <InkFilter />
            <Grain />
            <BlossomBranch className="pointer-events-none absolute -top-2 -left-3 w-28 sm:w-40" />
            <BlossomBranch
                flip
                className="pointer-events-none absolute -right-3 -bottom-2 w-28 sm:w-40"
            />

            <header className="relative mb-6 flex items-center gap-3 pl-20 sm:mb-8 sm:gap-4 sm:pl-32">
                <span
                    aria-hidden="true"
                    className="hidden shrink-0 border-2 px-1.5 py-0.5 font-[family-name:var(--font-jp)] text-sm sm:block"
                    style={{ color: INK, borderColor: INK }}
                >
                    道具箱
                </span>
                <p
                    className="relative font-[family-name:var(--font-serif)] text-[26px] leading-[1.1] font-bold tracking-tight italic sm:text-[30px] lg:text-[34px]"
                    style={{ color: HEAD }}
                >
                    The things I make things with.
                    <BrushLine className="absolute -bottom-2.5 left-[30%] h-2.5 w-1/2" />
                </p>
                <Postmark count={COUNT} className="ml-auto hidden w-40 shrink-0 md:block" />
            </header>

            <div className={`relative ${PERF}`} style={{ background: PAPER }}>
                <Grain className="opacity-40" />
                <div className="relative grid grid-cols-3 border-t-2 border-l-0 border-dotted border-[#d9b9a8] sm:grid-cols-[minmax(0,1.25fr)_repeat(5,minmax(0,1fr))] sm:border-l-2">
                    {ROWS.map((row) => {
                        const left = 5 - row.tools.length;
                        return (
                            <div key={row.word} className="contents">
                                <Category row={row} />
                                <ul
                                    role="list"
                                    aria-label={`${row.word} tools`}
                                    className="contents"
                                >
                                    {row.tools.map((tool) => (
                                        <Stamp key={tool.name} tool={tool} n={++n} />
                                    ))}
                                    <li
                                        aria-hidden="true"
                                        className={`${CELL} grid place-items-center p-2 ${FILL_SM[left]}`}
                                        style={{ color: INK }}
                                    >
                                        <span className="hidden h-full max-h-36 w-full sm:block">
                                            {row.scene}
                                        </span>
                                        <SmallCloud className="w-14 sm:hidden" />
                                    </li>
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export function Toolkit() {
    return (
        <section aria-labelledby="toolkit-title" className="pt-20">
            <Reveal className="mb-8 flex items-center gap-3">
                <span
                    aria-hidden="true"
                    className="grid h-11 w-13 rotate-6 place-items-center overflow-hidden rounded-lg border border-[#cfe0ef] bg-[#eef5fb] shadow-[0_3px_0_#cfe0ef] dark:border-[#2f4a63] dark:bg-[#1b2836] dark:shadow-[0_3px_0_#2f4a63]"
                >
                    <PixelPencil />
                </span>
                <h2
                    id="toolkit-title"
                    className="label rounded-sm bg-[#e8f1f9] px-2.5 py-1 !text-[#2b5f8c] dark:bg-[#1b2836] dark:!text-[#9fc6ea]"
                >
                    My toolkit
                </h2>
            </Reveal>
            <Reveal>
                <Board />
            </Reveal>
        </section>
    );
}
