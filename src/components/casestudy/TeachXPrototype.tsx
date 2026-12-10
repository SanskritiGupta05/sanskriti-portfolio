"use client";

import {
    ArrowDownToLine,
    BarChart3,
    Bookmark,
    BookOpen,
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Copy,
    CreditCard,
    Database,
    Eye,
    FileText,
    Image as ImageIcon,
    Layers,
    LayoutGrid,
    Maximize2,
    MessageCircle,
    Monitor,
    Pause,
    PenLine,
    PenSquare,
    Play,
    Presentation,
    RefreshCw,
    ScanLine,
    Search,
    Send,
    Settings2,
    Shuffle,
    SquareCheckBig,
    Trash2,
    TrendingUp,
    Trophy,
    Type,
    Users,
    Video,
    X,
} from "lucide-react";
import { animate, AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import {
    Btn,
    CARD,
    CountUp,
    Crumbs,
    INK,
    kalam,
    manrope,
    Mark,
    MUTED,
    PRIMARY,
    Select,
    Tabs,
    Tile,
} from "./teachx/ui";

// An animated prototype of TeachX, rebuilt in code from the real screens in the TeachX Figma file
// (mLCor1xX7PyPfypXTMusHW: Home 2.1, AI Typist 4.x, Question Paper Generator 5.x, Library 19.4,
// PPT Maker 8.7, Super Checker 14.2). It follows the product's spine: a teacher's own material
// goes into a tool, the result lands in the Library, and any Library file opens in another tool.
// The whole app window sits on a stage; a "camera" moves the window itself (so its edges slide
// out of frame on a zoom) while a scripted cursor works the UI. Plays while on screen; the chips
// jump to a chapter. With reduced motion it shows still screens.

const W = 1280; // window and stage share one coordinate space
const H = 800;
const REST = 0.86;
const SIDEBAR = 232;
const TOPBAR = 64;

type View = "home" | "typist" | "setup" | "paper" | "library" | "deck" | "checker";

const CHAPTERS = [
    "One home, twelve tools",
    "Notes, typed",
    "A paper, set",
    "Library → slides",
    "Grading, checked",
];

type State = {
    ch: number;
    view: View;
    cur: string;
    cam: [string, number, "left"?] | null;
    press: number;
    hover: string | null;
    scan: boolean;
    typed: boolean;
    file: boolean;
    scroll: number;
    gen: boolean;
    q: number;
    key: boolean;
    menu: boolean;
    tab: string;
    saved: boolean;
    toast: string | null;
};

type Frame = Partial<Omit<State, "press">> & { press?: boolean; d: number };

const BASE: State = {
    ch: 0,
    view: "home",
    cur: "off",
    cam: null,
    press: 0,
    hover: null,
    scan: false,
    typed: false,
    file: false,
    scroll: 0,
    gen: false,
    q: 0,
    key: false,
    menu: false,
    tab: "All",
    saved: false,
    toast: null,
};

const FRAMES: Frame[] = [
    // 0 · one home, every tool in the sidebar
    { ch: 0, view: "home", d: 1100 },
    { cur: "nav-AI Typist", cam: ["sidebar", 1.55, "left"], hover: "AI Typist", d: 800 },
    { cur: "nav-Question Paper Generator", hover: "Question Paper Generator", d: 420 },
    { cur: "nav-PPT Maker", hover: "PPT Maker", d: 420 },
    { cur: "nav-Copy Checker", hover: "Copy Checker", d: 420 },
    { cur: "nav-Super Checker", hover: "Super Checker", d: 650 },
    { cur: "qa-typist", hover: null, cam: ["qa-typist", 1.3], d: 1100 },
    { press: true, d: 420 },
    // 1 · AI Typist: handwriting to clean, editable text
    { ch: 1, view: "typist", cur: "qa-typist", d: 700 },
    { cur: "extract", cam: ["typist-card", 1.1], d: 900 },
    { press: true, scan: true, cam: ["hand-page", 1.45], d: 1500 },
    { scan: false, typed: true, cam: ["typed", 1.45], d: 2300 },
    { cam: null, toast: "Saved to Library · Science › Photosynthesis", d: 1500 },
    // 2 · Question Paper Generator, built from the Library file
    { ch: 2, view: "typist", typed: true, cur: "extract", d: 300 },
    { cur: "nav-Question Paper Generator", hover: "Question Paper Generator", d: 850 },
    { press: true, view: "setup", hover: null, d: 800 },
    { cur: "from-library", cam: ["upload-box", 1.5, "left"], d: 900 },
    { press: true, file: true, d: 900 },
    { cur: "tab-MCQ", cam: ["qb-search", 1.45], d: 850 },
    { press: true, tab: "MCQ", d: 1500 },
    { cur: "sections", cam: ["sections", 1.35, "left"], scroll: 120, d: 1300 },
    { cur: "generate", cam: null, scroll: 170, d: 900 },
    { press: true, gen: true, d: 2900 },
    { gen: false, view: "paper", scroll: 0, q: 0, d: 450 },
    { q: 1, d: 320 },
    { q: 2, cam: ["questions", 1.22, "left"], d: 320 },
    { q: 3, d: 750 },
    { cur: "key-toggle", cam: ["key-row", 1.4, "left"], d: 800 },
    { press: true, key: true, cam: ["questions", 1.22, "left"], d: 1300 },
    { cur: "save-bank", cam: ["actions", 1.4], d: 850 },
    { press: true, saved: true, toast: "Saved to Bank · Science › Photosynthesis", d: 1500 },
    // 3 · Library: one place, open any file in another tool
    { ch: 3, view: "paper", q: 3, key: true, saved: true, cur: "save-bank", d: 300 },
    { cur: "nav-File Manager", hover: "File Manager", d: 900 },
    { press: true, view: "library", hover: null, d: 1000 },
    { cur: "use-tool", cam: ["lib-new", 1.3], d: 1000 },
    { press: true, menu: true, d: 650 },
    { cur: "menu-PPT Maker", d: 650 },
    { press: true, d: 350 },
    { menu: false, view: "deck", cam: null, d: 900 },
    { cur: "slide-1", cam: ["deck-body", 1.18], d: 2200 },
    { cam: null, d: 700 },
    // 4 · Super Checker: grading the teacher can check
    { ch: 4, view: "deck", cur: "slide-1", d: 300 },
    { cur: "nav-Super Checker", hover: "Super Checker", d: 900 },
    { press: true, view: "checker", hover: null, d: 1500 },
    { cur: "grade-card", cam: ["analytics", 1.22, "left"], d: 1900 },
    { cur: "sheet-1", cam: ["perf-table", 1.25], d: 1500 },
    { cur: "off", cam: null, d: 2200 },
];

const CH_START = CHAPTERS.map((_, c) => FRAMES.findIndex((f) => f.ch === c));
const CH_TOTAL = CHAPTERS.map((_, c) => {
    const end = c + 1 < CHAPTERS.length ? CH_START[c + 1] : FRAMES.length;
    return FRAMES.slice(CH_START[c], end).reduce((a, f) => a + f.d, 0);
});

function stateAt(i: number): State {
    let start = i;
    while (start > 0 && FRAMES[start].ch === undefined) start--;
    let s: State = { ...BASE };
    for (let j = start; j <= i; j++) {
        const { press, ...rest } = FRAMES[j];
        s = { ...s, ...rest, press: press ? s.press + 1 : s.press };
    }
    return s;
}

// the still shown for each chapter when motion is reduced
const STILL: State[] = [
    { ...BASE },
    { ...BASE, ch: 1, view: "typist", typed: true },
    { ...BASE, ch: 2, view: "paper", q: 3, key: true, saved: true },
    { ...BASE, ch: 3, view: "deck" },
    { ...BASE, ch: 4, view: "checker" },
];

/* ───────── sidebar + top bar (persistent, like the real app) ───────── */

const NAV: { name: string; icon: ReactNode }[] = [
    { name: "AI Typist", icon: <Type className="size-[17px]" /> },
    { name: "Question Paper Generator", icon: <FileText className="size-[17px]" /> },
    { name: "Bank", icon: <Layers className="size-[17px]" /> },
    { name: "Video to Notes", icon: <Video className="size-[17px]" /> },
    { name: "PPT Maker", icon: <Monitor className="size-[17px]" /> },
    { name: "Notes Maker", icon: <BookOpen className="size-[17px]" /> },
    { name: "Copy Checker", icon: <PenLine className="size-[17px]" /> },
    { name: "Video Solution Generator", icon: <Presentation className="size-[17px]" /> },
    { name: "Document Scanner", icon: <ScanLine className="size-[17px]" /> },
    { name: "Super Checker", icon: <SquareCheckBig className="size-[17px]" /> },
    { name: "Telegram", icon: <Send className="size-[17px]" /> },
    { name: "Settings", icon: <Settings2 className="size-[17px]" /> },
];
const NAV_BOTTOM: { name: string; icon: ReactNode }[] = [
    { name: "File Manager", icon: <Copy className="size-[17px]" /> },
    { name: "Toggle Full Screen", icon: <Maximize2 className="size-[17px]" /> },
    { name: "Chat Support", icon: <MessageCircle className="size-[17px]" /> },
];
const ACTIVE: Record<View, string> = {
    home: "Dashboard",
    typist: "AI Typist",
    setup: "Question Paper Generator",
    paper: "Question Paper Generator",
    library: "File Manager",
    deck: "PPT Maker",
    checker: "Super Checker",
};

function NavItem({
    name,
    icon,
    on,
    hover,
}: {
    name: string;
    icon: ReactNode;
    on: boolean;
    hover: boolean;
}) {
    return (
        <li
            data-t={`nav-${name}`}
            className={`relative flex items-center gap-3 rounded-[11px] px-3 py-[7px] text-[13.5px] transition-colors duration-300 ${
                on ? "font-semibold text-[#5a2fe0]" : hover ? INK : "text-[#3a3a44]"
            }`}
        >
            <span
                className={`absolute inset-0 rounded-[11px] transition-[opacity,background-color] duration-300 ${on ? "bg-[#ebe6fd] opacity-100" : hover ? "bg-[#f3f2f7] opacity-100" : "bg-[#f3f2f7] opacity-0"}`}
            />
            <span className="relative">{icon}</span>
            <span className="relative">{name}</span>
        </li>
    );
}

function Sidebar({ s }: { s: State }) {
    const active = ACTIVE[s.view];
    return (
        <aside
            data-t="sidebar"
            className="absolute top-0 bottom-0 left-0 flex flex-col border-r border-[#ececf1] bg-white px-3 pt-4 pb-3"
            style={{ width: SIDEBAR }}
        >
            <div className="mb-3 flex items-center gap-2.5 px-2">
                <Mark />
                <span className={`text-[19px] font-bold tracking-tight ${INK}`}>TeachX</span>
            </div>
            <ul className="grid gap-0.5">
                <NavItem
                    name="Dashboard"
                    icon={<LayoutGrid className="size-[17px]" />}
                    on={active === "Dashboard"}
                    hover={false}
                />
                {NAV.map((n) => (
                    <NavItem
                        key={n.name}
                        {...n}
                        on={active === n.name}
                        hover={s.hover === n.name}
                    />
                ))}
            </ul>
            <ul className="mt-auto grid gap-0.5">
                {NAV_BOTTOM.map((n) => (
                    <NavItem
                        key={n.name}
                        {...n}
                        on={active === n.name}
                        hover={s.hover === n.name}
                    />
                ))}
            </ul>
            <div className="mt-2 rounded-[14px] bg-[linear-gradient(160deg,#efeafe,#f7f5ff)] p-3">
                <span className="flex items-center gap-2 text-[13.5px] font-bold text-[#1d1d24]">
                    <Tile tone="bg-[#5a2fe0] text-white" className="size-6 rounded-md">
                        <BarChart3 className="size-3.5" />
                    </Tile>
                    TeachX Live
                    <span className="rounded-full bg-[#5a2fe0] px-1.5 py-px text-[9.5px] font-bold text-white">
                        NEW
                    </span>
                </span>
                <p className="mt-1.5 text-[11.5px] leading-snug text-[#6b6b78]">
                    Live polls & leaderboards for your class.
                </p>
            </div>
        </aside>
    );
}

function Topbar() {
    return (
        <header
            className="absolute top-0 right-0 flex items-center gap-3 border-b border-[#ececf1] bg-white px-6"
            style={{ left: SIDEBAR, height: TOPBAR }}
        >
            <span className="flex items-center gap-2 rounded-xl bg-[#f1f1f5] px-3.5 py-2 text-[13.5px] text-[#2a2a33]">
                <CreditCard className="size-4" strokeWidth={1.8} />
                Credits <b className="font-semibold text-[#5a2fe0]">195.00</b>
                <ChevronDown className="size-3.5 text-[#8a8a96]" />
            </span>
            <Btn className={`${PRIMARY} px-4 py-2 text-[13.5px] shadow-[0_6px_14px_-6px_#6a3cf0]`}>
                Buy Credits
            </Btn>
            <span className="ml-auto flex items-center gap-2.5 text-[14px] font-medium text-[#1d1d24]">
                <span className="grid size-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#6a3cf0,#8b5cf6)] text-[14px] font-semibold text-white">
                    A
                </span>
                Adam
            </span>
        </header>
    );
}

/* ───────── views ───────── */

const TOOLS = [
    {
        t: "qa-typist",
        name: "AI Typist",
        line: "Turn handwritten notes, scans or PDFs into clean, editable text.",
        cta: "Upload document",
        tone: "bg-[#efeafe] text-[#5a2fe0]",
        icon: <Type className="size-5" />,
    },
    {
        name: "Video to Notes",
        line: "Convert a lecture recording into structured, shareable notes.",
        cta: "Convert video",
        tone: "bg-[#e3f1fd] text-[#2f7fd8]",
        icon: <Video className="size-5" />,
    },
    {
        name: "PPT Maker",
        line: "Generate a lesson slide deck from a topic or your own notes.",
        cta: "Create slides",
        tone: "bg-[#dff5ec] text-[#1f9d6b]",
        icon: <Monitor className="size-5" />,
    },
    {
        name: "Notes Maker",
        line: "Summarize a chapter or topic into clean study notes instantly.",
        cta: "Create notes",
        tone: "bg-[#fdeed8] text-[#c27a12]",
        icon: <FileText className="size-5" />,
    },
];

function HomeView() {
    return (
        <div className="grid gap-4">
            <Crumbs items={["Dashboard"]} />
            <h3 className={`mt-1 text-[17px] font-bold ${INK}`}>Quick actions</h3>
            <div className="grid grid-cols-[1.1fr_1fr_1fr] grid-rows-2 gap-3.5">
                <div className="row-span-2 flex flex-col rounded-[18px] bg-[linear-gradient(160deg,#5b4bfb,#3f63fb)] p-6 text-white">
                    <Tile tone="bg-white/20">
                        <FileText className="size-5" />
                    </Tile>
                    <h4 className="mt-6 text-[23px] leading-tight font-bold">
                        Question Paper Generator
                    </h4>
                    <p className="mt-2 text-[13.5px] leading-[1.5] text-white/80">
                        Create exam-ready question papers with AI in minutes — pick topics,
                        difficulty, and format.
                    </p>
                    <Btn className="mt-auto h-11 w-full bg-white text-[14.5px] text-[#4a3be0]">
                        Create paper
                    </Btn>
                </div>
                {TOOLS.map((t) => (
                    <div key={t.name} className={`flex flex-col p-5 ${CARD}`}>
                        <Tile tone={t.tone}>{t.icon}</Tile>
                        <h4 className={`mt-4 text-[16.5px] font-bold ${INK}`}>{t.name}</h4>
                        <p className={`mt-1.5 text-[12.5px] leading-[1.5] ${MUTED}`}>{t.line}</p>
                        <Btn t={t.t} className={`${PRIMARY} mt-4 h-10 w-full text-[13.5px]`}>
                            {t.cta}
                        </Btn>
                    </div>
                ))}
            </div>
            <div className={`flex items-center gap-3.5 px-5 py-3.5 ${CARD}`}>
                <Tile tone="bg-[#e3f1fd] text-[#2f7fd8]">
                    <BookOpen className="size-5" />
                </Tile>
                <span className="grid">
                    <b className={`text-[14.5px] font-semibold ${INK}`}>
                        Your library has 24 files across 4 classes
                    </b>
                    <span className={`text-[12.5px] ${MUTED}`}>
                        Class 10 Science was updated most recently, 2 hours ago
                    </span>
                </span>
                <Btn className="ml-auto bg-[#efeafe] px-4 py-2 text-[13.5px] text-[#5a2fe0]">
                    Open library <ChevronRight className="size-4" />
                </Btn>
            </div>
        </div>
    );
}

const TYPED_WORDS =
    "is the process by which green plants prepare their own food using sunlight, water and CO₂.".split(
        " ",
    );

function TypistView({ s }: { s: State }) {
    return (
        <div className="grid gap-4">
            <Crumbs items={["AI Typist"]} />
            <div data-t="typist-card" className={`p-5 ${CARD}`}>
                <div className="flex items-center gap-3">
                    <b className={`truncate text-[14px] font-semibold ${INK}`}>
                        cfdcd2a1-7750-44be-939a-95974c273984_TeachX.pdf
                    </b>
                    <span className="ml-auto flex items-center gap-2 text-[13px] text-[#2a2a33]">
                        Page:{" "}
                        <span className="rounded-lg border border-[#dcdce3] px-3 py-1">1</span> /
                        519
                    </span>
                    <Btn className="h-8 border border-[#1d1d24] px-3.5 text-[12.5px] text-[#1d1d24]">
                        <ChevronLeft className="size-3.5" /> Previous
                    </Btn>
                    <Btn className="h-8 border border-[#1d1d24] px-3.5 text-[12.5px] text-[#1d1d24]">
                        Next <ChevronRight className="size-3.5" />
                    </Btn>
                </div>
                <div className="mt-4 grid grid-cols-[64px_1fr_1fr] gap-4 rounded-[16px] bg-[#f1f0f6] p-4">
                    <div className="grid content-start gap-2.5">
                        {[1, 2, 3, 4].map((n) => (
                            <span
                                key={n}
                                className={`grid h-[74px] place-items-center rounded-lg border-2 bg-white ${n === 1 ? "border-[#5a2fe0]" : "border-[#d9d8e2]"}`}
                            >
                                <ImageIcon className="size-4 text-[#b9b8c6]" />
                            </span>
                        ))}
                    </div>
                    <div
                        data-t="hand-page"
                        className="relative h-[372px] overflow-hidden rounded-xl bg-white px-7 py-8 shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
                    >
                        <div className={`${kalam.className} text-[#23214a]`}>
                            <p className="inline-block border-b-2 border-[#6a3cf0] text-[26px] leading-tight">
                                Photosynthesis
                            </p>
                            <p className="mt-4 text-[17px] leading-[1.7]">
                                is the process by which green plants prepare their own food using
                                sunlight, water and CO2.
                            </p>
                            <p className="mt-3 text-[17px]">
                                Equation: 6CO2 + 6H2O + light → C6H12O6 + 6O2
                            </p>
                        </div>
                        <AnimatePresence>
                            {s.scan && (
                                <motion.span
                                    className="pointer-events-none absolute right-0 left-0 h-16 bg-[linear-gradient(180deg,transparent,rgba(106,60,240,0.16),transparent)]"
                                    initial={{ top: "-15%" }}
                                    animate={{ top: "100%" }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 1.25, ease: "easeInOut" }}
                                >
                                    <span className="absolute top-1/2 right-0 left-0 h-px bg-[#6a3cf0]/70" />
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </div>
                    <div
                        data-t="typed"
                        className="relative h-[372px] rounded-xl border border-dashed border-[#cfcbe6] bg-white/70 px-7 py-8"
                    >
                        {!s.typed ? (
                            <div className="grid h-full place-items-center text-center text-[13px] text-[#9a9aa6]">
                                <span>
                                    <Type className="mx-auto mb-2 size-5" />
                                    Extracted text appears here
                                </span>
                            </div>
                        ) : (
                            <div className={INK}>
                                <span className="absolute top-3 right-3 rounded-full bg-[#dcf5e6] px-2.5 py-0.5 text-[11px] font-semibold text-[#1f9d55]">
                                    Editable
                                </span>
                                <motion.h4
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-[22px] font-bold"
                                >
                                    Photosynthesis
                                </motion.h4>
                                <p className="mt-3 text-[15px] leading-[1.7] text-[#2a2a33]">
                                    {TYPED_WORDS.map((w, i) => (
                                        <motion.span
                                            key={i}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.15 + i * 0.07, duration: 0.25 }}
                                        >
                                            {w}{" "}
                                        </motion.span>
                                    ))}
                                </p>
                                <motion.p
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.15 + TYPED_WORDS.length * 0.07 }}
                                    className="mt-3 rounded-lg bg-[#f4f2fd] px-3 py-2 text-[14px] font-medium text-[#3b2a9a]"
                                >
                                    6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂
                                </motion.p>
                            </div>
                        )}
                    </div>
                </div>
                <div className="mt-4 flex items-center gap-3">
                    <Btn t="extract" className={`${PRIMARY} h-10 px-5 text-[13.5px]`}>
                        Extract Current
                    </Btn>
                    <Btn className="h-10 border border-[#dcdce3] px-5 text-[13.5px] text-[#1d1d24]">
                        Extract All
                    </Btn>
                    <Btn className="h-10 border border-[#dcdce3] px-5 text-[13.5px] text-[#1d1d24]">
                        Extract Only Questions
                    </Btn>
                    <span className="ml-auto flex items-center gap-1.5 text-[13.5px] font-semibold text-[#5a2fe0]">
                        <Eye className="size-4" /> Show Results
                    </span>
                </div>
            </div>
        </div>
    );
}

function SetupView({ s }: { s: State }) {
    return (
        <div className="grid gap-4">
            <Crumbs items={["Question Paper Generator"]} />
            <div className="grid grid-cols-[1fr_300px] items-start gap-4">
                <div className={`p-6 ${CARD}`}>
                    <h3 className={`text-[18px] font-bold ${INK}`}>Question Paper Setup</h3>
                    <p className={`text-[13px] ${MUTED}`}>
                        Choose a source, then configure the paper in one place.
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#ececf1] pt-4">
                        {(
                            [
                                [
                                    "Custom Setup",
                                    "Use syllabus details or upload your own material",
                                    true,
                                ],
                                [
                                    "AI Bot",
                                    "Use an existing bot and everything it already knows",
                                    false,
                                ],
                            ] as const
                        ).map(([t, l, on]) => (
                            <div
                                key={t}
                                className={`flex gap-3 rounded-xl border-2 p-3.5 ${on ? "border-[#6a3cf0]" : "border-[#e6e6ec]"}`}
                            >
                                <span
                                    className={`mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full border-2 ${on ? "border-[#6a3cf0]" : "border-[#c9c9d2]"}`}
                                >
                                    {on && <span className="size-2 rounded-full bg-[#6a3cf0]" />}
                                </span>
                                <span>
                                    <b className={`text-[13.5px] font-semibold ${INK}`}>{t}</b>
                                    <span className={`block text-[11.5px] ${MUTED}`}>{l}</span>
                                </span>
                            </div>
                        ))}
                    </div>
                    <div data-t="upload-box" className="mt-3 rounded-xl bg-[#f4f4f7] p-4">
                        <b className={`text-[13.5px] font-semibold ${INK}`}>
                            Upload Student Paper (PDF){" "}
                            <span className="font-normal text-[#8a8a96]">(Optional)</span>
                        </b>
                        <div className="mt-2.5 flex items-center gap-2.5">
                            <Btn className="h-9 bg-[#e6e1fb] px-4 text-[13px] text-[#4a2fd0]">
                                Choose file
                            </Btn>
                            <Btn
                                t="from-library"
                                className="h-9 border border-[#6a3cf0] bg-white px-4 text-[13px] text-[#4a2fd0]"
                            >
                                From Library
                            </Btn>
                            <AnimatePresence mode="wait" initial={false}>
                                {s.file ? (
                                    <motion.span
                                        key="file"
                                        initial={{ opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 text-[12.5px] font-semibold text-[#1d1d24] shadow-[0_0_0_1px_#e2e0ee]"
                                    >
                                        <Tile
                                            tone="bg-[#efeafe] text-[#5a2fe0]"
                                            className="size-5 rounded-md"
                                        >
                                            <FileText className="size-3" />
                                        </Tile>
                                        Photosynthesis · from AI Typist
                                        <Check className="size-3.5 text-[#1f9d55]" />
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="none"
                                        exit={{ opacity: 0 }}
                                        className="text-[13px] text-[#6b6b78]"
                                    >
                                        No file chosen
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                        <p className={`mt-2.5 text-[11.5px] leading-snug ${MUTED}`}>
                            Upload a chapter or notes (PDF, max 10MB). AI will generate questions
                            strictly from this content, using the exact vocabulary and terminology
                            from the document.
                        </p>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                        <Select label="Subject" value="Science" />
                        <Select label="Topic" value="Photosynthesis" />
                        <Select label="Class" value="Class 9" />
                        <Select label="Difficulty" value="Medium" />
                    </div>
                    <div data-t="sections" className="mt-4 grid gap-2.5">
                        <span className={`text-[13px] font-semibold ${INK}`}>Sections</span>
                        {[
                            ["Section A", "MCQ", "10", "1", "10 marks"],
                            ["Section B", "LAQ", "3", "5", "15 marks"],
                        ].map(([sec, type, q, m, sub]) => (
                            <div
                                key={sec}
                                className="grid grid-cols-[1.2fr_1fr_1fr_1fr] items-end gap-3 rounded-xl bg-[#f4f4f7] p-3.5 text-[12.5px]"
                            >
                                {[
                                    [sec, type],
                                    ["Questions", q],
                                    ["Marks each", m],
                                ].map(([k, v]) => (
                                    <span key={k} className="grid gap-1.5">
                                        <b className={`font-semibold ${INK}`}>{k}</b>
                                        <span className="rounded-lg border border-[#dcdce3] bg-white px-3 py-2 text-[13px]">
                                            {v}
                                        </span>
                                    </span>
                                ))}
                                <span className="grid gap-1.5">
                                    <b className={`font-semibold ${INK}`}>Subtotal</b>
                                    <b className={`py-2 text-[13.5px] font-bold ${INK}`}>{sub}</b>
                                </span>
                            </div>
                        ))}
                        <span className="rounded-xl border border-dashed border-[#cfcfd8] py-2.5 text-center text-[13px] text-[#4a4a55]">
                            + Add Section
                        </span>
                    </div>
                    <div className="mt-5 flex items-center border-t border-[#ececf1] pt-4">
                        <span className={`text-[13px] ${MUTED}`}>
                            Estimated generation time: ~10-15 seconds
                        </span>
                        <Btn t="generate" className={`${PRIMARY} ml-auto h-11 px-6 text-[14px]`}>
                            Generate Question Paper
                        </Btn>
                    </div>
                </div>
                <div data-t="qb-search" className={`p-5 ${CARD}`}>
                    <b className={`flex items-center gap-2 text-[15px] font-bold ${INK}`}>
                        <Database className="size-4 text-[#5a2fe0]" /> Question Bank Search
                    </b>
                    <Tabs items={QB_TABS} value={s.tab} prefix="tab" className="mt-4" />
                    {s.tab === "All" ? (
                        <div
                            className={`mt-8 grid justify-items-center gap-2 pb-6 text-center text-[12.5px] ${MUTED}`}
                        >
                            <Search className="size-6 text-[#4a4a55]" />
                            Type a subject and topic to view matching questions from your bank.
                        </div>
                    ) : (
                        <div className="mt-3 grid gap-2">
                            <span className={`text-[11.5px] ${MUTED}`}>
                                Science › Photosynthesis · 2 MCQs in your bank
                            </span>
                            {BANK_MCQ.map((q, i) => (
                                <motion.div
                                    key={q.q}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: 0.1 + i * 0.12,
                                        duration: 0.35,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="rounded-xl border border-[#ececf1] p-3"
                                >
                                    <span className="flex items-center gap-2 text-[11px] font-bold text-[#5a2fe0]">
                                        MCQ{" "}
                                        <span className="rounded-full bg-[#dcf5e6] px-2 py-px font-semibold text-[#1f9d55]">
                                            Generator
                                        </span>
                                    </span>
                                    <p
                                        className={`mt-1.5 text-[12.5px] leading-snug font-semibold ${INK}`}
                                    >
                                        {q.q}
                                    </p>
                                    <p className={`mt-1 text-[11px] ${MUTED}`}>
                                        Difficulty: {q.d} · Marks: 1
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

const QB_TABS = ["All", "MCQ", "SAQ", "LAQ"];
const BANK_MCQ = [
    { q: "Which organelle is responsible for photosynthesis?", d: "Easy" },
    { q: "Which pigment absorbs sunlight during photosynthesis?", d: "Easy" },
];

const STEPS = ["AI questions drafting", "PDF formatting", "Completion"];

function Generating() {
    const [p, setP] = useState(0);
    useEffect(() => {
        const c = animate(0, 100, { duration: 2.4, ease: [0.4, 0, 0.2, 1], onUpdate: setP });
        return () => c.stop();
    }, []);
    const step = p < 45 ? 0 : p < 85 ? 1 : 2;
    const title = ["Initiating Generation…", "Formatting the paper…", "Paper ready"][step];
    return (
        <motion.div
            className="absolute inset-0 z-30 grid place-items-center bg-[#1b1640]/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                className="w-[500px] rounded-[20px] bg-white p-6 shadow-[0_30px_60px_-20px_rgba(30,20,80,0.45)]"
            >
                <div className="flex items-center gap-3.5">
                    <Tile tone="bg-[#efeafe] text-[#5a2fe0]">
                        <motion.span
                            className="grid"
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
                        >
                            <RefreshCw className="size-4.5" />
                        </motion.span>
                    </Tile>
                    <span className="grid">
                        <b className={`text-[16px] font-bold ${INK}`}>{title}</b>
                        <span className={`text-[12.5px] ${MUTED}`}>
                            Questions come strictly from the chosen file.
                        </span>
                    </span>
                    <b className="ml-auto text-[18px] font-bold text-[#5a2fe0] tabular-nums">
                        {Math.round(p)}%
                    </b>
                </div>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#ececf3]">
                    <div
                        className="h-full rounded-full bg-[linear-gradient(90deg,#5a2fe0,#8b5cf6)]"
                        style={{ width: `${p}%` }}
                    />
                </div>
                <div className="mt-4 flex justify-between border-t border-[#ececf1] pt-4">
                    {STEPS.map((t, i) => {
                        const done = i < step || p >= 99.5;
                        return (
                            <span
                                key={t}
                                className={`flex items-center gap-2 text-[11px] font-semibold tracking-wide uppercase transition-colors duration-300 ${i <= step ? "text-[#5a2fe0]" : "text-[#a3a3ae]"}`}
                            >
                                <span
                                    className={`grid size-6 place-items-center rounded-full border-[1.5px] text-[11px] transition-colors duration-300 ${done ? "border-[#5a2fe0] bg-[#5a2fe0] text-white" : i === step ? "border-[#5a2fe0]" : "border-[#c9c9d2]"}`}
                                >
                                    {done ? <Check className="size-3" strokeWidth={3} /> : i + 1}
                                </span>
                                {t}
                            </span>
                        );
                    })}
                </div>
            </motion.div>
        </motion.div>
    );
}

const QUESTIONS = [
    {
        q: "Which pigment absorbs sunlight during photosynthesis?",
        o: ["Chlorophyll", "Hemoglobin", "Melanin", "Keratin"],
    },
    {
        q: "Photosynthesis mainly occurs in which part of the plant cell?",
        o: ["Chloroplast", "Mitochondria", "Nucleus", "Ribosome"],
    },
    {
        q: "What gas is released as a byproduct of photosynthesis?",
        o: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    },
];

function PaperView({ s }: { s: State }) {
    return (
        <div className="grid gap-4">
            <Crumbs items={["Question Paper Generator", "Test Paper"]} />
            <div className="flex items-start">
                <div>
                    <h3 className={`text-[25px] font-bold ${INK}`}>Science — Photosynthesis</h3>
                    <p className="mt-0.5 text-[12.5px] text-[#8a8a96]">
                        Total Marks: 25 · Estimated Time: ~40 mins · autosaved
                    </p>
                </div>
                <div
                    data-t="actions"
                    className="ml-auto flex items-center gap-4 pt-2 text-[13px] font-semibold text-[#2a2a33]"
                >
                    <span
                        data-t="save-bank"
                        className={`flex items-center gap-1.5 rounded-lg px-2 py-1 transition-colors duration-300 ${s.saved ? "bg-[#efeafe] text-[#5a2fe0]" : ""}`}
                    >
                        <motion.span
                            className="grid"
                            animate={s.saved ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                            transition={{ duration: 0.4 }}
                        >
                            <Bookmark
                                className={`size-4 transition-colors duration-300 ${s.saved ? "fill-[#5a2fe0]" : ""}`}
                            />
                        </motion.span>
                        {s.saved ? "Saved to Bank" : "Save to Bank"}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Bookmark className="size-4" /> Save to Library
                    </span>
                    <span className="flex items-center gap-1.5">
                        <ArrowDownToLine className="size-4" /> Export
                    </span>
                    <span className="flex items-center gap-1.5">
                        <FileText className="size-4" /> Export Answer Key
                    </span>
                </div>
            </div>
            <div
                data-t="key-row"
                className="flex items-center gap-3 text-[13.5px] font-semibold text-[#2a2a33]"
            >
                <span
                    data-t="key-toggle"
                    className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${s.key ? "bg-[#5a2fe0]" : "bg-[#e2e2e8]"}`}
                >
                    <motion.span
                        className="absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow"
                        initial={false}
                        animate={{ x: s.key ? 20 : 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 32 }}
                    />
                </span>
                Show answer key (highlights correct MCQ options)
            </div>
            <div data-t="questions" className={CARD}>
                <div className="flex gap-6 border-b border-[#ececf1] px-5 py-3.5 text-[13.5px] font-semibold text-[#2a2a33]">
                    <span className="flex items-center gap-2">
                        <Shuffle className="size-4" /> Shuffle Order
                    </span>
                    <span className="flex items-center gap-2">
                        <RefreshCw className="size-4" /> Regenerate All
                    </span>
                </div>
                <div className="grid gap-3 p-5">
                    <span className="text-[12.5px] font-bold tracking-wide text-[#5a2fe0] uppercase">
                        Section A — MCQ · 10 × 1 mark = 10 marks
                    </span>
                    {QUESTIONS.map((item, i) =>
                        i < s.q ? (
                            <motion.div
                                key={item.q}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                className="relative rounded-xl border border-[#ececf1] px-5 py-3.5"
                            >
                                <p className="text-[14.5px] text-[#1d1d24]">
                                    <b className="mr-3">{i + 1}.</b>
                                    {item.q}
                                </p>
                                <ul className="mt-1.5 grid grid-cols-4 pl-7 text-[13.5px] text-[#3a3a44]">
                                    {item.o.map((o, j) => (
                                        <li
                                            key={o}
                                            className={`transition-colors duration-500 ${s.key && j === 0 ? "font-semibold text-[#1f9d55]" : ""}`}
                                        >
                                            {"ABCD"[j]}) {o}
                                        </li>
                                    ))}
                                </ul>
                                <span className="absolute top-3 right-4 flex gap-1.5 text-[#4a4a55]">
                                    {[Bookmark, PenSquare, X].map((I, k) => (
                                        <span
                                            key={k}
                                            className={`grid size-7 place-items-center rounded-lg border transition-colors duration-300 ${k === 0 && s.saved ? "border-[#c9bdf9] bg-[#efeafe] text-[#5a2fe0]" : "border-[#e2e2e8]"}`}
                                        >
                                            <I
                                                className={`size-3.5 ${k === 0 && s.saved ? "fill-[#5a2fe0]" : ""}`}
                                            />
                                        </span>
                                    ))}
                                </span>
                            </motion.div>
                        ) : (
                            <div key={item.q} className="h-[76px] rounded-xl bg-[#f3f3f7]" />
                        ),
                    )}
                </div>
            </div>
        </div>
    );
}

const FILES = [
    {
        t: "lib-new",
        name: "Photosynthesis.pdf",
        meta: "1.2 MB · just now · via Question Paper Generator",
        tag: "Question Paper Generator",
        tone: "bg-[#fde8e8] text-[#d23b3b]",
        icon: <FileText className="size-4.5" />,
    },
    {
        name: "Photosynthesis-Worksheet.jpg",
        meta: "640 KB · 10 Jul 2026 · via AI Typist",
        tag: "AI Typist",
        tone: "bg-[#fdeed8] text-[#c27a12]",
        icon: <ImageIcon className="size-4.5" />,
    },
    {
        name: "Photosynthesis-Lecture.mp4",
        meta: "86 MB · 8 Jul 2026 · via Video to Notes",
        tag: "Video to Notes",
        tone: "bg-[#efeafe] text-[#5a2fe0]",
        icon: <Video className="size-4.5" />,
    },
];
const OPEN_IN = ["AI Typist", "Question Paper Generator", "PPT Maker", "Notes Maker"];

function LibraryView({ s }: { s: State }) {
    return (
        <div className="grid gap-3.5">
            <Crumbs items={["Library"]} />
            <div className="flex items-start">
                <div>
                    <h3 className={`text-[25px] font-bold ${INK}`}>Library</h3>
                    <p className={`text-[13px] ${MUTED}`}>
                        Everything you’ve uploaded, organized by subject and chapter — reuse it in
                        any tool without re-uploading.
                    </p>
                </div>
                <Btn className={`${PRIMARY} ml-auto h-10 px-4 text-[13.5px]`}>+ Upload File</Btn>
            </div>
            <span className="rounded-xl border border-[#e2e2e8] bg-white px-4 py-2.5 text-[13px] text-[#9a9aa6]">
                Search files across every subject and chapter…
            </span>
            <span className="text-[13.5px] text-[#6b6b78]">
                Library / Science / <b className={`font-semibold ${INK}`}>Photosynthesis</b>
            </span>
            <span className="text-[11.5px] font-semibold tracking-wide text-[#6b6b78] uppercase">
                Generated files
            </span>
            <div className="grid gap-2.5">
                {FILES.map((f, i) => (
                    <motion.div
                        key={f.name}
                        data-t={f.t}
                        initial={i === 0 ? { opacity: 0, y: -10, scale: 0.98 } : false}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: 0.25, type: "spring", stiffness: 260, damping: 26 }}
                        className={`relative flex items-center gap-3.5 rounded-[16px] border bg-white px-4 py-3 ${i === 0 ? "z-10 border-[#c9bdf9] shadow-[0_0_0_3px_rgba(106,60,240,0.08)]" : "border-[#ececf1]"}`}
                    >
                        <Tile tone={f.tone}>{f.icon}</Tile>
                        <span className="grid gap-0.5">
                            <b className={`text-[14.5px] font-semibold ${INK}`}>{f.name}</b>
                            <span className={`flex items-center gap-2 text-[12px] ${MUTED}`}>
                                {f.meta}
                                <span className="rounded-md bg-[#efeafe] px-2 py-0.5 text-[11px] font-semibold text-[#5a2fe0]">
                                    {f.tag}
                                </span>
                            </span>
                        </span>
                        <span className="ml-auto flex items-center gap-1.5 text-[#4a4a55]">
                            {[Eye, ArrowDownToLine, PenSquare, Trash2].map((I, k) => (
                                <span
                                    key={k}
                                    className="grid size-8 place-items-center rounded-lg border border-[#e2e2e8]"
                                >
                                    <I className="size-3.5" />
                                </span>
                            ))}
                            <span
                                data-t={i === 0 ? "use-tool" : undefined}
                                className="ml-1 flex h-8 items-center gap-2 rounded-lg border border-[#dcdce3] px-3 text-[12.5px] font-semibold text-[#1d1d24]"
                            >
                                Use in a tool <ChevronDown className="size-3.5" />
                            </span>
                        </span>
                        {i === 0 && (
                            <AnimatePresence>
                                {s.menu && (
                                    <motion.ul
                                        initial={{ opacity: 0, y: -6, scale: 0.97 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -6, scale: 0.97 }}
                                        transition={{ duration: 0.18 }}
                                        className="absolute top-[calc(100%-6px)] right-4 z-20 w-[230px] origin-top-right rounded-xl bg-white py-1.5 shadow-[0_18px_40px_-12px_rgba(40,30,90,0.35),0_0_0_1px_#ececf1]"
                                    >
                                        <li className="px-3.5 pt-1.5 pb-1 text-[11px] font-semibold tracking-wide text-[#8a8a96] uppercase">
                                            Open this file in…
                                        </li>
                                        {OPEN_IN.map((o) => (
                                            <li
                                                key={o}
                                                data-t={`menu-${o}`}
                                                className={`mx-1.5 rounded-lg px-2.5 py-2 text-[13px] transition-colors ${s.cur === `menu-${o}` ? "bg-[#efeafe] font-semibold text-[#5a2fe0]" : "text-[#1d1d24]"}`}
                                            >
                                                {o}
                                            </li>
                                        ))}
                                    </motion.ul>
                                )}
                            </AnimatePresence>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

const SLIDES = [
    { t: "Photosynthesis", l: "How Plants Make Their Own Food — Class 9 Science" },
    { t: "What You Will Learn Today" },
    { t: "What Is Photosynthesis?" },
    { t: "The Chemical Equation" },
];

function DeckView() {
    return (
        <div className="grid gap-4">
            <Crumbs items={["PPT Maker", "Photosynthesis deck"]} />
            <div className="flex items-start">
                <div>
                    <h3 className={`text-[25px] font-bold ${INK}`}>
                        Photosynthesis — Class 9 Science
                    </h3>
                    <p className="text-[12.5px] text-[#8a8a96]">8 slides · autosaved</p>
                </div>
                <span className="ml-auto flex items-center gap-5 pt-2 text-[13px] font-semibold text-[#2a2a33]">
                    <span className="flex items-center gap-1.5">
                        <Bookmark className="size-4" /> Save to Library
                    </span>
                    <span className="flex items-center gap-1.5">
                        <ArrowDownToLine className="size-4" /> Export PPTX
                    </span>
                </span>
            </div>
            <div className={`flex justify-center gap-6 py-3 text-[#5a2fe0] ${CARD}`}>
                {[Search, Type, ImageIcon, LayoutGrid, Layers, BarChart3, PenSquare].map((I, k) => (
                    <I key={k} className="size-4.5" />
                ))}
            </div>
            <div data-t="deck-body" className="grid grid-cols-[190px_1fr] gap-4">
                <div className="grid content-start gap-2.5">
                    {SLIDES.map((sl, i) => (
                        <motion.div
                            key={sl.t}
                            data-t={`slide-${i + 1}`}
                            initial={{ opacity: 0, x: -14 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                delay: 0.15 + i * 0.22,
                                type: "spring",
                                stiffness: 240,
                                damping: 26,
                            }}
                            className={`relative h-[92px] rounded-[14px] bg-white px-4 pt-4 ${i === 0 ? "ring-2 ring-[#6a3cf0]" : ""}`}
                        >
                            <b className={`block text-[12.5px] leading-tight font-semibold ${INK}`}>
                                {sl.t}
                            </b>
                            {sl.l && (
                                <span className="mt-1 block text-[9.5px] leading-tight text-[#6b6b78]">
                                    {sl.l}
                                </span>
                            )}
                            <span className="absolute bottom-2 left-2.5 grid size-5 place-items-center rounded-full border border-[#c9c9d2] text-[10px]">
                                {i + 1}
                            </span>
                        </motion.div>
                    ))}
                </div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.35, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="grid h-[398px] place-items-center rounded-[16px] bg-white text-center"
                >
                    <span>
                        <motion.b
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                            className={`block text-[46px] font-extrabold tracking-tight ${INK}`}
                        >
                            Photosynthesis
                        </motion.b>
                        <motion.span
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9 }}
                            className="mt-2 block text-[18px] text-[#6b6b78]"
                        >
                            How Plants Make Their Own Food — Class 9 Science
                        </motion.span>
                    </span>
                </motion.div>
            </div>
        </div>
    );
}

const GRADES = [
    { g: "A", n: 3, c: "#1f8f3a" },
    { g: "B+", n: 1, c: "#7cc043" },
    { g: "B", n: 2, c: "#b9d63a" },
    { g: "C+", n: 2, c: "#e8b93a" },
    { g: "D", n: 2, c: "#e8853a" },
    { g: "F", n: 1, c: "#e04848" },
];
const TOP = [
    ["89%", "35.5/40"],
    ["88%", "35/40"],
    ["83%", "33/40"],
];

function Donut() {
    const offsets = GRADES.reduce<number[]>(
        (acc, g, i) => [...acc, i === 0 ? 0 : acc[i - 1] + GRADES[i - 1].n / 11],
        [],
    );
    return (
        <svg viewBox="0 0 120 120" className="size-[132px] -rotate-90">
            {GRADES.map((g, i) => (
                <motion.circle
                    key={g.g}
                    cx="60"
                    cy="60"
                    r="46"
                    fill="none"
                    stroke={g.c}
                    strokeWidth="22"
                    initial={{ pathLength: 0, pathOffset: offsets[i] }}
                    animate={{ pathLength: g.n / 11, pathOffset: offsets[i] }}
                    transition={{ delay: 0.25 + i * 0.12, duration: 0.5, ease: "easeOut" }}
                />
            ))}
        </svg>
    );
}

function CheckerView() {
    const stats: [string, ReactNode][] = [
        [
            "Average Score",
            <>
                <CountUp to={24} delay={0.3} />{" "}
                <span className="text-[12px] font-medium text-[#8a8a96]">/ 40</span>
            </>,
        ],
        [
            "Average Percentage",
            <span key="pct" className="text-[#5a2fe0]">
                <CountUp to={60} delay={0.4} />%
            </span>,
        ],
        ["Total Students", <CountUp key="total" to={11} delay={0.5} />],
    ];
    return (
        <div className="grid gap-4">
            <Crumbs items={["Super Checker"]} />
            <div>
                <h3 className={`text-[27px] font-bold ${INK}`}>Performance Analytics</h3>
                <p className={`text-[13.5px] ${MUTED}`}>
                    Live grading results for Set A · Software Design Paper 1st Term
                </p>
            </div>
            <div data-t="analytics" className="grid grid-cols-3 gap-3.5">
                <div data-t="grade-card" className={`p-5 ${CARD}`}>
                    <b className={`flex items-center gap-2.5 text-[15px] font-semibold ${INK}`}>
                        <Tile tone="bg-[#efeafe] text-[#5a2fe0]" className="size-7 rounded-lg">
                            <TrendingUp className="size-3.5" />
                        </Tile>
                        Grade Distribution
                    </b>
                    <div className="relative mt-3 grid place-items-center">
                        <Donut />
                        <span className="absolute grid text-center">
                            <b className={`text-[22px] font-bold ${INK}`}>
                                <CountUp to={11} />
                            </b>
                            <span className={`text-[10.5px] ${MUTED}`}>students</span>
                        </span>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 border-t border-[#ececf1] pt-3 text-[12px]">
                        {GRADES.map((g) => (
                            <span key={g.g} className="flex items-center gap-2">
                                <span className="size-2 rounded-full" style={{ background: g.c }} />
                                {g.g}
                                <b className="ml-auto font-semibold">{g.n}</b>
                            </span>
                        ))}
                    </div>
                </div>
                <div className={`flex flex-col p-5 ${CARD}`}>
                    <b className={`flex items-center gap-2.5 text-[15px] font-semibold ${INK}`}>
                        <Tile tone="bg-[#efeafe] text-[#5a2fe0]" className="size-7 rounded-lg">
                            <Users className="size-3.5" />
                        </Tile>
                        Performance Stats
                    </b>
                    {stats.map(([k, v]) => (
                        <div
                            key={k}
                            className="flex items-center border-b border-[#ececf1] py-3.5 last:border-0"
                        >
                            <span className="text-[13px] text-[#3a3a44]">{k}</span>
                            <b className={`ml-auto text-[21px] font-bold tabular-nums ${INK}`}>
                                {v}
                            </b>
                        </div>
                    ))}
                    <Btn className="mt-auto h-10 w-full bg-[#efeafe] text-[13px] text-[#5a2fe0]">
                        <Eye className="size-4" /> More Details
                    </Btn>
                </div>
                <div className={`p-5 ${CARD}`}>
                    <b className={`flex items-center gap-2.5 text-[15px] font-semibold ${INK}`}>
                        <Tile tone="bg-[#fdf1d8] text-[#c28a12]" className="size-7 rounded-lg">
                            <Trophy className="size-3.5" />
                        </Tile>
                        Top 3 Students
                    </b>
                    <div className="mt-2 grid">
                        {TOP.map(([pc, sc], i) => (
                            <motion.div
                                key={pc}
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + i * 0.12 }}
                                className="flex items-center gap-3 border-b border-[#ececf1] py-3 last:border-0"
                            >
                                <span
                                    className={`grid size-7 place-items-center rounded-full text-[12px] font-semibold ${i === 0 ? "bg-[#fdf1d8] text-[#c28a12]" : "bg-[#f1f1f5] text-[#4a4a55]"}`}
                                >
                                    {i + 1}
                                </span>
                                <span className="grid">
                                    <b className={`text-[13.5px] font-semibold ${INK}`}>Unknown</b>
                                    <span className={`text-[11px] ${MUTED}`}>
                                        Unknown · Grade A
                                    </span>
                                </span>
                                <span className="ml-auto grid text-right">
                                    <b className="text-[14px] font-bold text-[#1f9d55]">{pc}</b>
                                    <span className={`text-[10.5px] ${MUTED}`}>{sc}</span>
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
            <div data-t="perf-table" className={CARD}>
                <div className="flex items-center px-5 py-3.5">
                    <b className={`text-[16px] font-semibold ${INK}`}>
                        Student Performance <span className="font-normal text-[#8a8a96]">(11)</span>
                    </b>
                    <span className="ml-auto flex items-center gap-1.5 rounded-lg bg-[#f1f1f5] px-3 py-1.5 text-[12.5px]">
                        Set A <ChevronDown className="size-3.5" />
                    </span>
                </div>
                {[1, 2].map((r) => (
                    <div
                        key={r}
                        className="flex items-center gap-4 border-t border-[#ececf1] px-5 py-3 text-[12.5px]"
                    >
                        <span className="grid size-7 place-items-center rounded-lg bg-[#efeafe] text-[11px] font-semibold text-[#5a2fe0]">
                            U
                        </span>
                        <span className="grid w-[150px]">
                            <b className={`text-[13px] font-semibold ${INK}`}>Unknown Student</b>
                            <span className={MUTED}>Set A</span>
                        </span>
                        <span className="w-[160px] text-[10.5px] font-semibold tracking-wide text-[#4a4a55]">
                            PROCESSING_COMPLETED
                        </span>
                        <span className="grid">
                            <b className="font-semibold text-[#1d1d24]">9. 23BCON1993.pdf</b>
                            <span className={`text-[11px] ${MUTED}`}>
                                Uploaded Oct 23, 2025 18:58
                            </span>
                        </span>
                        <span
                            data-t={`sheet-${r}`}
                            className="ml-auto rounded-lg border border-[#c9bdf9] px-3 py-1.5 font-semibold text-[#4a2fd0]"
                        >
                            Answer Sheet
                        </span>
                        <span className="rounded-lg border border-[#f3d6a6] px-3 py-1.5 font-semibold text-[#c27a12]">
                            Assign Student
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ───────── stage, camera, cursor ───────── */

function Cursor() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="size-[26px] drop-shadow-[0_3px_4px_rgba(0,0,0,0.28)]"
            aria-hidden="true"
        >
            <path
                d="M4 2.5 L19 13 L12 14.2 L8.6 21 Z"
                fill="#111"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinejoin="round"
            />
        </svg>
    );
}

// layout box of an element in window coordinates (offsets ignore transforms, so running animations don't skew it)
function boxOf(root: HTMLElement, el: HTMLElement, scroll: number) {
    let x = 0;
    let y = 0;
    let n: HTMLElement | null = el;
    while (n && n !== root) {
        x += n.offsetLeft;
        y += n.offsetTop;
        n = n.offsetParent as HTMLElement | null;
    }
    if (el.closest("[data-scroll]")) y -= scroll;
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

const REST_CAM = { x: (W - W * REST) / 2, y: (H - H * REST) / 2, scale: REST };
const CAM_SPRING = { type: "spring" as const, stiffness: 42, damping: 16, mass: 1 };
const CUR_SPRING = { type: "spring" as const, stiffness: 75, damping: 17, mass: 0.9 };

export function TeachXPrototype() {
    const reduce = useReducedMotion();
    const [paused, setPaused] = useState(false);
    const stage = useRef<HTMLDivElement>(null);
    const win = useRef<HTMLDivElement>(null);
    const inView = useInView(stage, { amount: 0.4 });
    const [fit, setFit] = useState(1);
    const [i, setI] = useState(0);
    const [still, setStill] = useState(0);
    const s = useMemo(() => (reduce ? STILL[still] : stateAt(i)), [i, reduce, still]);
    const [cur, setCur] = useState({ x: W - 70, y: H - 50 });
    const [cam, setCam] = useState(REST_CAM);

    useEffect(() => {
        const el = stage.current;
        if (!el) return;
        const ro = new ResizeObserver(([e]) => setFit(e.contentRect.width / W));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    useEffect(() => {
        if (reduce || !inView || paused) return;
        const id = setTimeout(() => setI((n) => (n + 1) % FRAMES.length), FRAMES[i].d);
        return () => clearTimeout(id);
    }, [i, inView, reduce, paused]);

    // aim the cursor and camera at the named elements once the new state has rendered
    useLayoutEffect(() => {
        const root = win.current;
        if (!root || reduce) return;
        const id = requestAnimationFrame(() => {
            const find = (name: string) =>
                root.querySelector<HTMLElement>(`[data-t="${CSS.escape(name)}"]`);
            if (s.cur === "off") setCur({ x: W - 70, y: H - 50 });
            else {
                const el = find(s.cur);
                if (el) {
                    const b = boxOf(root, el, s.scroll);
                    setCur({ x: b.x + Math.min(b.w / 2, 70), y: b.y + b.h / 2 });
                }
            }
            if (!s.cam) {
                setCam(REST_CAM);
                return;
            }
            const el = find(s.cam[0]);
            if (!el) return;
            const b = boxOf(root, el, s.scroll);
            const z = s.cam[1];
            const cx = s.cam[2] === "left" ? b.x - 28 + W / (2 * z) : b.x + b.w / 2;
            const cy = b.y + b.h / 2;
            setCam({
                scale: z,
                x: Math.min(0, Math.max(W - W * z, W / 2 - cx * z)),
                y: Math.min(0, Math.max(H - H * z, H / 2 - cy * z)),
            });
        });
        return () => cancelAnimationFrame(id);
    }, [s, reduce]);

    const view =
        s.view === "home" ? (
            <HomeView />
        ) : s.view === "typist" ? (
            <TypistView s={s} />
        ) : s.view === "setup" ? (
            <SetupView s={s} />
        ) : s.view === "paper" ? (
            <PaperView s={s} />
        ) : s.view === "library" ? (
            <LibraryView s={s} />
        ) : s.view === "deck" ? (
            <DeckView />
        ) : (
            <CheckerView />
        );

    // how far through the active chapter we are, for the chip fill
    const done = FRAMES.slice(CH_START[s.ch], i + 1).reduce((a, f) => a + f.d, 0);
    const progress = reduce ? 1 : Math.min(1, done / CH_TOTAL[s.ch]);

    return (
        <figure className="grid gap-4">
            <div
                ref={stage}
                className="relative overflow-hidden rounded-[18px] border border-line bg-[radial-gradient(120%_90%_at_50%_0%,#f3f0ff_0%,#ecebf3_55%,#e6e5ee_100%)]"
                style={{ height: H * fit }}
            >
                <div
                    className="absolute inset-0"
                    role="img"
                    aria-label="Animated prototype of TeachX: the dashboard and its twelve tools, AI Typist turning a handwritten page into editable text, the Question Paper Generator building a paper from that Library file, opening the paper in PPT Maker from the Library, and Super Checker's grading analytics."
                />
                <div
                    aria-hidden
                    className="absolute inset-0 bg-[radial-gradient(#d9d6e8_1px,transparent_1px)] [background-size:18px_18px] opacity-60"
                />
                <div
                    className={`${manrope.className} absolute top-0 left-0 origin-top-left`}
                    style={{ width: W, height: H, transform: `scale(${fit})` }}
                >
                    <motion.div
                        ref={win}
                        className="absolute top-0 left-0 overflow-hidden rounded-[18px] bg-[#f4f4f7] shadow-[0_40px_80px_-30px_rgba(40,25,110,0.45),0_0_0_1px_rgba(30,20,80,0.08)]"
                        style={{ width: W, height: H, originX: 0, originY: 0 }}
                        initial={false}
                        animate={cam}
                        transition={reduce ? { duration: 0 } : CAM_SPRING}
                    >
                        <Sidebar s={s} />
                        <Topbar />
                        <div
                            className="absolute right-0 bottom-0 overflow-hidden"
                            style={{ left: SIDEBAR, top: TOPBAR }}
                        >
                            <motion.div
                                data-scroll
                                className="relative px-7 pt-5 pb-8"
                                initial={false}
                                animate={{ y: -s.scroll }}
                                transition={{ type: "spring", stiffness: 60, damping: 18 }}
                            >
                                {/* old screen stays fully drawn underneath while the new one dissolves in on top: no ghosting, no blank frame */}
                                <div className="grid">
                                    <AnimatePresence initial={false}>
                                        <motion.div
                                            key={s.view}
                                            initial={{ opacity: 0 }}
                                            animate={{
                                                opacity: 1,
                                                zIndex: 1,
                                                transition: { duration: 0.22, ease: "easeOut" },
                                            }}
                                            exit={{
                                                zIndex: 0,
                                                opacity: 0,
                                                transition: {
                                                    opacity: { delay: 0.24, duration: 0 },
                                                },
                                            }}
                                            className="bg-[#f4f4f7] [grid-area:1/1]"
                                        >
                                            {view}
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        </div>
                        <AnimatePresence>{s.gen && <Generating key="gen" />}</AnimatePresence>
                        <AnimatePresence>
                            {s.toast && (
                                <motion.div
                                    key={s.toast}
                                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 12 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 26 }}
                                    className="absolute right-7 bottom-7 z-40 flex items-center gap-2.5 rounded-[14px] bg-[#16151d] px-4 py-3 text-[14px] font-medium text-white shadow-[0_18px_36px_-12px_rgba(0,0,0,0.5)]"
                                >
                                    <span className="grid size-5 place-items-center rounded-full bg-[#22c55e]">
                                        <Check className="size-3.5" strokeWidth={3} />
                                    </span>
                                    {s.toast}
                                </motion.div>
                            )}
                        </AnimatePresence>
                        {!reduce && (
                            <motion.div
                                className="pointer-events-none absolute top-0 left-0 z-50"
                                initial={false}
                                animate={{ x: cur.x - 5, y: cur.y - 3, scale: 1 / cam.scale }}
                                transition={{ x: CUR_SPRING, y: CUR_SPRING, scale: CAM_SPRING }}
                                style={{ originX: "5px", originY: "3px" }}
                            >
                                {s.press > 0 && (
                                    <motion.span
                                        key={s.press}
                                        className="absolute -top-4 -left-4 size-10 rounded-full border-2 border-[#6a3cf0]/60 bg-[#6a3cf0]/15"
                                        initial={{ scale: 0.3, opacity: 1 }}
                                        animate={{ scale: 1.3, opacity: 0 }}
                                        transition={{ duration: 0.55, ease: "easeOut" }}
                                    />
                                )}
                                <motion.span
                                    key={`c${s.press}`}
                                    className="block"
                                    initial={{ scale: s.press ? 0.8 : 1 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    <Cursor />
                                </motion.span>
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            </div>
            <figcaption className="flex items-center gap-4">
                <ol className="flex items-center">
                    {CHAPTERS.map((label, n) => {
                        const on = s.ch === n;
                        const past = n < s.ch;
                        return (
                            <li key={label} className="flex items-center">
                                {n > 0 && (
                                    <span aria-hidden className="h-px w-5 bg-line sm:w-6">
                                        <span
                                            className={`block h-full bg-[#5a2fe0] transition-[width] duration-500 ${n <= s.ch ? "w-full" : "w-0"}`}
                                        />
                                    </span>
                                )}
                                <button
                                    type="button"
                                    onClick={() => (reduce ? setStill(n) : setI(CH_START[n]))}
                                    aria-label={`Chapter ${n + 1}: ${label}`}
                                    aria-current={on ? "step" : undefined}
                                    className={`relative grid size-6 cursor-pointer place-items-center rounded-full font-mono text-[10.5px] transition-colors duration-300 ${
                                        on
                                            ? "bg-[#5a2fe0] text-white"
                                            : past
                                              ? "bg-[#5a2fe0]/12 text-[#5a2fe0] hover:bg-[#5a2fe0]/20"
                                              : "bg-white text-muted-foreground ring-1 ring-line hover:ring-[#5a2fe0]/40"
                                    }`}
                                >
                                    {on && (
                                        <svg
                                            aria-hidden
                                            viewBox="0 0 28 28"
                                            className="absolute -inset-[3px] -rotate-90"
                                        >
                                            <circle
                                                cx="14"
                                                cy="14"
                                                r="13"
                                                fill="none"
                                                stroke="#5a2fe0"
                                                strokeOpacity="0.15"
                                                strokeWidth="1.5"
                                            />
                                            <motion.circle
                                                key={`ring-${n}`}
                                                cx="14"
                                                cy="14"
                                                r="13"
                                                fill="none"
                                                stroke="#5a2fe0"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeDasharray={81.7}
                                                initial={{ strokeDashoffset: 81.7 }}
                                                animate={{
                                                    strokeDashoffset: 81.7 * (1 - progress),
                                                }}
                                                transition={{
                                                    duration:
                                                        reduce || paused ? 0 : FRAMES[i].d / 1000,
                                                    ease: "linear",
                                                }}
                                            />
                                        </svg>
                                    )}
                                    {n + 1}
                                </button>
                            </li>
                        );
                    })}
                </ol>
                <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                        key={s.ch}
                        initial={{ opacity: 0, x: 6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-[14px] text-foreground"
                    >
                        {CHAPTERS[s.ch]}
                    </motion.span>
                </AnimatePresence>
                {!reduce && (
                    <button
                        type="button"
                        onClick={() => setPaused((p) => !p)}
                        aria-label={paused ? "Play the walkthrough" : "Pause the walkthrough"}
                        aria-pressed={paused}
                        className="ml-auto grid shrink-0 size-7 cursor-pointer place-items-center rounded-full bg-white/70 text-[#5a2fe0] shadow-[0_4px_12px_-4px_rgba(60,40,140,0.35),0_0_0_1px_rgba(90,60,200,0.14)] backdrop-blur-md transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-white focus-visible:ring-2 focus-visible:ring-[#6439F7]/50 focus-visible:outline-none active:scale-95"
                    >
                        <AnimatePresence mode="popLayout" initial={false}>
                            <motion.span
                                key={paused ? "play" : "pause"}
                                initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                exit={{ opacity: 0, scale: 0.6, rotate: 30 }}
                                transition={{ duration: 0.18 }}
                                className="grid place-items-center"
                            >
                                {paused ? (
                                    <Play className="ml-px size-3 fill-current" strokeWidth={0} />
                                ) : (
                                    <Pause className="size-3 fill-current" strokeWidth={0} />
                                )}
                            </motion.span>
                        </AnimatePresence>
                    </button>
                )}
            </figcaption>
        </figure>
    );
}
