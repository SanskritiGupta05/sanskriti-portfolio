"use client";

import {
    AlertTriangle,
    ArrowDownToLine,
    Bookmark,
    BookOpen,
    Brain,
    CheckCircle2,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Clock,
    Copy,
    CreditCard,
    Database,
    Eye,
    FileText,
    Folder,
    FolderInput,
    Home,
    Image as ImageIcon,
    Monitor,
    MoreHorizontal,
    Pause,
    PenSquare,
    Play,
    Plus,
    RefreshCw,
    Search,
    Shuffle,
    Trash2,
    Type,
    Upload,
    Video,
    X,
} from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { TYPE } from "../type";
import { CARD, INK, manrope, MUTED, PRIMARY, Tile } from "./ui";

// Animated prototypes for the five key decisions on the TeachX case study. Every screen and state
// is rebuilt in code from a frame in the TeachX Figma file (mLCor1xX7PyPfypXTMusHW): Home 2.1,
// pickers 3.1–3.6, Question Paper Generator 5.1 and 5.5–5.10, Library 19.4, Bank 6.2–6.8,
// Super Checker 13.5–13.7. A scripted cursor moves between those states; nothing in between is
// invented. Each plays while on screen and loops; with reduced motion it shows the first state.

/* ───────── player: a scripted cursor over a sequence of Figma states ───────── */

const DW = 920;
const FIT = 0.88; // the window's share of the stage width; the rest is lavender margin
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Frame<S> = Partial<S> & { d: number; cur?: string | null; press?: boolean };

const CUR_SPRING = { type: "spring" as const, stiffness: 80, damping: 17, mass: 0.9 };

function Player<S extends object>({
    h,
    caption,
    base,
    frames,
    render,
}: {
    h: number;
    caption: string;
    base: S;
    frames: Frame<S>[];
    render: (s: S) => ReactNode;
}) {
    const box = useRef<HTMLDivElement>(null);
    const root = useRef<HTMLDivElement>(null);
    const kRef = useRef(0.75);
    const [k, setK] = useState(0.75);
    const [i, setI] = useState(-1);
    const [pos, setPos] = useState({ x: DW * 0.74, y: h * 0.84 });
    const inView = useInView(box, { amount: 0.45 });
    const reduce = useReducedMotion();
    const [paused, setPaused] = useState(false);

    const s = useMemo(
        () => frames.slice(0, i + 1).reduce<S>((a, f) => ({ ...a, ...f }), base),
        [frames, base, i],
    );
    const cur = useMemo(() => {
        let c: string | null = null;
        for (let j = 0; j <= i; j++) if (frames[j].cur !== undefined) c = frames[j].cur ?? null;
        return c;
    }, [frames, i]);
    const press = i >= 0 && frames[i].press ? i : null;

    useEffect(() => {
        const el = box.current;
        if (!el) return;
        const ro = new ResizeObserver(([e]) => {
            kRef.current = (e.contentRect.width * FIT) / DW;
            setK(kRef.current);
        });
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    useEffect(() => {
        if (!inView || reduce || paused) return;
        let off = false;
        (async () => {
            await sleep(i < 0 ? 1100 : frames[i].d);
            if (off) return;
            setI((n) => (n + 1 >= frames.length ? -1 : n + 1));
        })();
        return () => {
            off = true;
        };
    }, [inView, reduce, paused, i, frames]);

    // move the cursor to the target's box (read after the new state renders)
    useLayoutEffect(() => {
        if (!cur) return;
        const t = setTimeout(() => {
            const R = root.current;
            const el = R?.querySelector<HTMLElement>(`[data-t="${cur}"]`);
            if (!R || !el) return;
            const r = el.getBoundingClientRect();
            const o = R.getBoundingClientRect();
            setPos({
                x: (r.left + r.width / 2 - o.left) / kRef.current,
                y: (r.top + r.height / 2 - o.top) / kRef.current,
            });
        }, 40);
        return () => clearTimeout(t);
    }, [cur, i]);

    return (
        <figure className="grid gap-2">
            <div
                ref={box}
                className="relative overflow-hidden rounded-[18px] border border-line bg-[radial-gradient(120%_90%_at_50%_0%,#f3f0ff_0%,#ecebf3_55%,#e6e5ee_100%)]"
                style={{ height: h * k + (DW * k * (1 - FIT)) / FIT }}
            >
                <div
                    aria-hidden
                    className="absolute inset-0 bg-[radial-gradient(#d9d6e8_1px,transparent_1px)] [background-size:18px_18px] opacity-60"
                />
                <div
                    ref={root}
                    role="img"
                    aria-label={`Animated prototype: ${caption}`}
                    className={`${manrope.className} pointer-events-none absolute top-0 left-0 origin-top-left overflow-hidden rounded-[18px] bg-[#f4f4f7] text-left shadow-[0_40px_80px_-30px_rgba(40,25,110,0.45),0_0_0_1px_rgba(30,20,80,0.08)] select-none`}
                    style={{
                        width: DW,
                        height: h,
                        transform: `translate(${(DW * k * (1 - FIT)) / FIT / 2}px, ${(DW * k * (1 - FIT)) / FIT / 2}px) scale(${k})`,
                    }}
                >
                    {render(s)}
                    {!reduce && (
                        <motion.div
                            className="absolute top-0 left-0 z-50"
                            initial={false}
                            animate={{ x: pos.x, y: pos.y }}
                            transition={CUR_SPRING}
                        >
                            {press !== null && (
                                <motion.span
                                    key={press}
                                    className="absolute -top-4 -left-4 size-8 rounded-full bg-[#6a3cf0]/30"
                                    initial={{ scale: 0.3, opacity: 0.9 }}
                                    animate={{ scale: 1.7, opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                />
                            )}
                            <motion.svg
                                key={`c${press}`}
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                className="relative drop-shadow-[0_2px_3px_rgba(0,0,0,0.3)]"
                                initial={{ scale: press !== null ? 0.8 : 1 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 0.25 }}
                            >
                                <path
                                    d="M4 2l15 9.5-6.6 1.4L9 19.5z"
                                    fill="#16151d"
                                    stroke="#fff"
                                    strokeWidth="1.6"
                                    strokeLinejoin="round"
                                />
                            </motion.svg>
                        </motion.div>
                    )}
                </div>
                {!reduce && (
                    <button
                        type="button"
                        onClick={() => setPaused((p) => !p)}
                        aria-label={paused ? "Play the animation" : "Pause the animation"}
                        aria-pressed={paused}
                        className="group absolute z-10 grid size-7 cursor-pointer place-items-center rounded-full bg-white/70 text-[#5a2fe0] shadow-[0_4px_12px_-4px_rgba(60,40,140,0.35),0_0_0_1px_rgba(90,60,200,0.14)] backdrop-blur-md transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-white focus-visible:ring-2 focus-visible:ring-[#6439F7]/50 focus-visible:outline-none active:scale-95"
                        style={{
                            top: Math.max(6, (DW * k * (1 - FIT)) / FIT / 2 / 2 - 14),
                            right: Math.max(6, (DW * k * (1 - FIT)) / FIT / 2 / 2 - 14),
                        }}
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
            </div>
            <figcaption className="flex flex-wrap items-center gap-3">
                <span className={TYPE.label}>{caption}</span>
            </figcaption>
        </figure>
    );
}

/* ───────── shared chrome ───────── */

function Topbar() {
    return (
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-[#ececf1] bg-white px-5">
            <span className="flex items-center gap-2 rounded-xl bg-[#f1f1f5] px-3 py-1.5 text-[13px] text-[#2a2a33]">
                <CreditCard className="size-4" strokeWidth={1.8} />
                Credits <b className="font-semibold text-[#5a2fe0]">195.00</b>
            </span>
            <span className={`rounded-xl px-3.5 py-1.5 text-[13px] font-semibold ${PRIMARY}`}>
                Buy Credits
            </span>
            <span className="ml-auto flex items-center gap-2 text-[13.5px] font-medium text-[#1d1d24]">
                <span className="grid size-8 place-items-center rounded-xl bg-[linear-gradient(135deg,#6a3cf0,#8b5cf6)] text-[13px] font-semibold text-white">
                    A
                </span>
                Adam
            </span>
        </header>
    );
}

function Crumb({ items, back }: { items: string[]; back?: string }) {
    return (
        <div className="flex items-center gap-2.5 text-[13px] text-[#6b6b78]">
            <span
                data-t={back}
                className="grid size-7 place-items-center rounded-lg bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
            >
                <ChevronLeft className="size-4 text-[#5a2fe0]" />
            </span>
            <Home className="size-4" strokeWidth={1.8} />
            {items.map((c, n) => (
                <span key={c} className="flex items-center gap-2.5">
                    <span>/</span>
                    <span className={n === items.length - 1 ? `font-semibold ${INK}` : ""}>
                        {c}
                    </span>
                </span>
            ))}
        </div>
    );
}

// one screen at a time. Both screens sit in the same grid cell on an opaque background: the new one
// dissolves in on top while the old one stays fully drawn underneath, so text never ghosts through
// and there is never a blank frame.
function Scene({
    id,
    children,
    className = "",
    bg = "bg-[#f4f4f7]",
}: {
    id: string;
    children: ReactNode;
    className?: string;
    bg?: string;
}) {
    return (
        <div className="grid h-full">
            <AnimatePresence initial={false}>
                <motion.div
                    key={id}
                    initial={{ opacity: 0 }}
                    animate={{
                        opacity: 1,
                        zIndex: 1,
                        transition: { duration: 0.22, ease: "easeOut" },
                    }}
                    exit={{
                        zIndex: 0,
                        opacity: 0,
                        transition: { opacity: { delay: 0.24, duration: 0 } },
                    }}
                    className={`[grid-area:1/1] min-h-0 ${bg} ${className}`}
                >
                    {children}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

function Modal({ show, children, w = 420 }: { show: boolean; children: ReactNode; w?: number }) {
    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    className="absolute inset-0 z-30 grid place-items-center bg-[#1b1640]/30"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="rounded-[20px] bg-white p-6 shadow-[0_30px_60px_-20px_rgba(30,20,80,0.45)]"
                        style={{ width: w }}
                        initial={{ y: 16, scale: 0.97, opacity: 0 }}
                        animate={{ y: 0, scale: 1, opacity: 1 }}
                        exit={{ y: 10, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    >
                        {children}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

function Field({
    label,
    value,
    t,
    open,
    compact,
}: {
    label?: string;
    value: string;
    t?: string;
    open?: boolean;
    compact?: boolean;
}) {
    return (
        <div className="grid gap-1.5">
            {label && <span className={`text-[12.5px] font-semibold ${INK}`}>{label}</span>}
            <span
                data-t={t}
                className={`flex ${compact ? "h-[34px] text-[13px]" : "h-10 text-[13.5px]"} items-center rounded-xl border bg-white px-3.5 text-[#1d1d24] transition-shadow ${open ? "border-[#6a3cf0] ring-3 ring-[#6a3cf0]/15" : "border-[#dcdce3]"}`}
            >
                {value}
                <ChevronDown className="ml-auto size-4" />
            </span>
        </div>
    );
}

// Figma 3.1–3.3: the picker menu, with "+ Add new …" at the end
function PickerMenu({
    show,
    options,
    value,
    label,
    prefix,
}: {
    show: boolean;
    options: string[];
    value: string;
    label: string;
    prefix: string;
}) {
    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full right-0 left-0 z-20 mt-1.5 origin-top rounded-xl bg-white py-1.5 shadow-[0_18px_40px_-12px_rgba(40,30,90,0.35),0_0_0_1px_#ececf1]"
                >
                    {options.map((o) => (
                        <span
                            key={o}
                            data-t={`${prefix}-${o}`}
                            className="flex items-center gap-2.5 px-3.5 py-2 text-[13.5px] text-[#1d1d24]"
                        >
                            <span className={`text-[#5a2fe0] ${o === value ? "" : "opacity-0"}`}>
                                ✓
                            </span>
                            {o}
                        </span>
                    ))}
                    <span
                        data-t={`${prefix}-add`}
                        className="block px-3.5 pt-1.5 pb-1 text-[13.5px] font-semibold text-[#5a2fe0]"
                    >
                        + Add new {label}
                    </span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

/* ───────── 1 · a menu of jobs (Home 2.1 → QPG Setup 5.1 → Library 19.4) ───────── */

type JobsState = { view: "home" | "setup" | "library" };

const JOBS_FRAMES: Frame<JobsState>[] = [
    { cur: "qa-typist", d: 800 },
    { cur: "qa-video", d: 700 },
    { cur: "qa-ppt", d: 700 },
    { cur: "qa-notes", d: 700 },
    { cur: "qa-qpg", d: 900 },
    { press: true, d: 260 },
    { view: "setup", cur: "setup-subject", d: 2600 },
    { cur: "back", d: 900 },
    { press: true, d: 260 },
    { view: "home", cur: "open-library", d: 1000 },
    { press: true, d: 260 },
    { view: "library", cur: "lib-use", d: 3200 },
];

function HomeScreen() {
    const tools = [
        {
            t: "qa-typist",
            name: "AI Typist",
            line: "Turn handwritten notes, scans or PDFs into clean, editable text.",
            cta: "Upload document",
            tone: "bg-[#efeafe] text-[#5a2fe0]",
            icon: <Type className="size-4.5" />,
        },
        {
            t: "qa-video",
            name: "Video to Notes",
            line: "Convert a lecture recording into structured, shareable notes.",
            cta: "Convert video",
            tone: "bg-[#e3f1fd] text-[#2f7fd8]",
            icon: <Video className="size-4.5" />,
        },
        {
            t: "qa-ppt",
            name: "PPT Maker",
            line: "Generate a lesson slide deck from a topic or your own notes.",
            cta: "Create slides",
            tone: "bg-[#dff5ec] text-[#1f9d6b]",
            icon: <Monitor className="size-4.5" />,
        },
        {
            t: "qa-notes",
            name: "Notes Maker",
            line: "Summarize a chapter or topic into clean study notes instantly.",
            cta: "Create notes",
            tone: "bg-[#fdeed8] text-[#c27a12]",
            icon: <FileText className="size-4.5" />,
        },
    ];
    return (
        <div className="grid content-start gap-3.5 p-6">
            <Crumb items={["Dashboard"]} />
            <h3 className={`text-[16px] font-bold ${INK}`}>Quick actions</h3>
            <div className="grid grid-cols-[1.1fr_1fr_1fr] grid-rows-2 gap-3">
                <div className="row-span-2 flex flex-col rounded-[18px] bg-[linear-gradient(160deg,#5b4bfb,#3f63fb)] p-5 text-white shadow-[0_14px_30px_-18px_#4a3be0]">
                    <Tile tone="bg-white/20 text-white">
                        <FileText className="size-5" />
                    </Tile>
                    <b className="mt-5 text-[21px] leading-tight font-bold">
                        Question Paper Generator
                    </b>
                    <span className="mt-2 text-[13px] leading-[1.5] text-white/80">
                        Create exam-ready question papers with AI in minutes — pick topics,
                        difficulty, and format.
                    </span>
                    <span
                        data-t="qa-qpg"
                        className="mt-auto grid h-10 place-items-center rounded-xl bg-white text-[14px] font-semibold text-[#4a3be0]"
                    >
                        Create paper
                    </span>
                </div>
                {tools.map((j) => (
                    <div key={j.t} data-t={j.t} className={`flex flex-col p-4 ${CARD}`}>
                        <Tile tone={j.tone} className="size-9">
                            {j.icon}
                        </Tile>
                        <b className={`mt-3 text-[15px] font-bold ${INK}`}>{j.name}</b>
                        <span className={`mt-1 text-[11.5px] leading-[1.45] ${MUTED}`}>
                            {j.line}
                        </span>
                        <span
                            className={`mt-3 grid h-9 place-items-center rounded-xl text-[12.5px] font-semibold ${PRIMARY}`}
                        >
                            {j.cta}
                        </span>
                    </div>
                ))}
            </div>
            <div className={`flex items-center gap-3 px-4 py-3 ${CARD}`}>
                <Tile tone="bg-[#e3f1fd] text-[#2f7fd8]" className="size-9">
                    <BookOpen className="size-4.5" />
                </Tile>
                <span className="grid">
                    <b className={`text-[13.5px] font-semibold ${INK}`}>
                        Your library has 24 files across 4 classes
                    </b>
                    <span className={`text-[12px] ${MUTED}`}>
                        Class 10 Science was updated most recently, 2 hours ago
                    </span>
                </span>
                <span
                    data-t="open-library"
                    className="ml-auto flex items-center gap-1 rounded-full bg-[#efeafe] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#5a2fe0]"
                >
                    Open library <ChevronRight className="size-3.5" />
                </span>
            </div>
        </div>
    );
}

function SetupForm({
    cls = "Class 12",
    open,
}: {
    cls?: string;
    open?: "class" | "subject" | "topic" | null;
}) {
    return (
        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            <div className="relative">
                <Field
                    label="Subject"
                    value="Science"
                    t="setup-subject"
                    open={open === "subject"}
                />
                <PickerMenu
                    show={open === "subject"}
                    options={["Science", "Math", "English"]}
                    value="Science"
                    label="Subject"
                    prefix="o-subject"
                />
            </div>
            <div className="relative">
                <Field
                    label="Topic"
                    value="Photosynthesis"
                    t="setup-topic"
                    open={open === "topic"}
                />
                <PickerMenu
                    show={open === "topic"}
                    options={["Photosynthesis", "Cell Structure"]}
                    value="Photosynthesis"
                    label="Topic"
                    prefix="o-topic"
                />
            </div>
            <div className="relative">
                <Field label="Class" value={cls} t="setup-class" open={open === "class"} />
                <PickerMenu
                    show={open === "class"}
                    options={["Class 9", "Class 10", "Class 11"]}
                    value={cls}
                    label="Class"
                    prefix="o-class"
                />
            </div>
            <Field label="Difficulty" value="Medium" />
        </div>
    );
}

function SetupHead() {
    return (
        <>
            <b className={`text-[17px] font-bold ${INK}`}>Question Paper Setup</b>
            <p className={`text-[12.5px] ${MUTED}`}>
                Choose a source, then configure the paper in one place.
            </p>
        </>
    );
}

function SetupScreen() {
    return (
        <div className="grid content-start gap-4 p-6">
            <Crumb items={["Question Paper Generator"]} back="back" />
            <div className="grid grid-cols-[1fr_250px] items-start gap-4">
                <div className={`p-5 ${CARD}`}>
                    <SetupHead />
                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#ececf1] pt-4">
                        <div className="flex gap-2.5 rounded-xl border-2 border-[#6a3cf0] p-3">
                            <span className="mt-0.5 grid size-4 place-items-center rounded-full border-2 border-[#6a3cf0]">
                                <span className="size-1.5 rounded-full bg-[#6a3cf0]" />
                            </span>
                            <span className="grid">
                                <b className={`text-[13.5px] font-semibold ${INK}`}>Custom Setup</b>
                                <span className={`text-[11.5px] ${MUTED}`}>
                                    Use syllabus details or upload your own material
                                </span>
                            </span>
                        </div>
                        <div className="flex gap-2.5 rounded-xl border border-[#e2e2e8] p-3">
                            <span className="mt-0.5 size-4 rounded-full border-2 border-[#c9c9d2]" />
                            <span className="grid">
                                <b className={`text-[13.5px] font-semibold ${INK}`}>AI Bot</b>
                                <span className={`text-[11.5px] ${MUTED}`}>
                                    Use an existing bot and everything it already knows
                                </span>
                            </span>
                        </div>
                    </div>
                    <div className="mt-3 rounded-xl bg-[#f4f4f7] p-3.5">
                        <b className={`text-[13.5px] font-semibold ${INK}`}>
                            Upload Student Paper (PDF){" "}
                            <span className="font-normal text-[#8a8a96]">(Optional)</span>
                        </b>
                        <div className="mt-2 flex items-center gap-2.5 text-[12.5px]">
                            <span className="rounded-lg bg-[#e6e0fb] px-3 py-1.5 font-semibold text-[#4a2fc0]">
                                Choose file
                            </span>
                            <span className="rounded-lg border border-[#6a3cf0] bg-white px-3 py-1.5 font-semibold text-[#4a2fc0]">
                                From Library
                            </span>
                            <span className={MUTED}>No file chosen</span>
                        </div>
                    </div>
                    <div className="mt-4">
                        <SetupForm />
                    </div>
                </div>
                <div className={`p-4 ${CARD}`}>
                    <b className={`flex items-center gap-2 text-[14px] font-bold ${INK}`}>
                        <Database className="size-4 text-[#5a2fe0]" /> Question Bank Search
                    </b>
                    <div className="mt-3 grid grid-cols-4 rounded-xl bg-[#f1f1f5] p-1 text-center text-[11.5px] text-[#4a4a55]">
                        {["All", "MCQ", "SAQ", "LAQ"].map((t, n) => (
                            <span
                                key={t}
                                className={`rounded-lg py-1.5 ${n === 0 ? "bg-white font-semibold shadow-sm" : ""}`}
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                    <div
                        className={`mt-6 grid justify-items-center gap-2 pb-3 text-center text-[11.5px] ${MUTED}`}
                    >
                        <Search className="size-5 text-[#4a4a55]" />
                        Type a subject and topic to view matching questions from your bank.
                    </div>
                </div>
            </div>
        </div>
    );
}

const LIB_FILES = [
    {
        n: "Photosynthesis.pdf",
        m: "1.2 MB · 12 Jul 2026 · via Question Paper Generator",
        tags: ["Question Paper Generator", "PPT Maker"],
        tone: "bg-[#fde8e8] text-[#d23b3b]",
        icon: <FileText className="size-4" />,
    },
    {
        n: "Photosynthesis-Worksheet.jpg",
        m: "640 KB · 10 Jul 2026 · via AI Typist",
        tags: ["AI Typist"],
        tone: "bg-[#fdeed8] text-[#c27a12]",
        icon: <ImageIcon className="size-4" />,
    },
    {
        n: "Photosynthesis-Lecture.mp4",
        m: "86 MB · 8 Jul 2026 · via Video to Notes",
        tags: ["Video to Notes"],
        tone: "bg-[#efeafe] text-[#5a2fe0]",
        icon: <Video className="size-4" />,
    },
];

function LibraryScreen() {
    return (
        <div className="grid content-start gap-3 p-6">
            <Crumb items={["Library"]} />
            <div className="flex items-start">
                <div>
                    <h3 className={`text-[22px] font-bold ${INK}`}>Library</h3>
                    <p className={`text-[12.5px] ${MUTED}`}>
                        Everything you&apos;ve uploaded, organized by subject and chapter — reuse it
                        in any tool without re-uploading.
                    </p>
                </div>
                <span
                    className={`ml-auto flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-semibold ${PRIMARY}`}
                >
                    <Plus className="size-4" /> Upload File
                </span>
            </div>
            <span className="rounded-xl border border-[#e2e2e8] bg-white px-3.5 py-2.5 text-[12.5px] text-[#9a9aa6]">
                Search files across every subject and chapter...
            </span>
            <span className="text-[12.5px] text-[#6b6b78]">
                Library / Science / <b className={INK}>Photosynthesis</b>
            </span>
            <span className="text-[11px] font-semibold tracking-wide text-[#4a4a55] uppercase">
                Original uploads
            </span>
            <div className="flex items-center gap-3 rounded-xl border border-[#ececf1] bg-white px-4 py-3">
                <Tile tone="bg-[#efeafe] text-[#5a2fe0]" className="size-9">
                    <FileText className="size-4" />
                </Tile>
                <span className="grid">
                    <span className={`flex items-center gap-2 text-[13px] font-semibold ${INK}`}>
                        cfdcd2a1-7750-44be-939a-95974c273984_TeachX.pdf
                        <span className="rounded bg-[#5a2fe0] px-1.5 py-px text-[9.5px] font-bold text-white">
                            ORIGINAL
                        </span>
                    </span>
                    <span className={`text-[11.5px] ${MUTED}`}>2.1 MB · uploaded just now</span>
                </span>
            </div>
            <span className="text-[11px] font-semibold tracking-wide text-[#4a4a55] uppercase">
                Generated files
            </span>
            {LIB_FILES.map((f, n) => (
                <div
                    key={f.n}
                    className="flex items-center gap-3 rounded-xl border border-[#ececf1] bg-white px-4 py-2.5"
                >
                    <Tile tone={f.tone} className="size-9">
                        {f.icon}
                    </Tile>
                    <span className="grid gap-0.5">
                        <b className={`text-[13.5px] font-semibold ${INK}`}>{f.n}</b>
                        <span className={`flex items-center gap-2 text-[11px] ${MUTED}`}>
                            {f.m}
                            {f.tags.map((t) => (
                                <span
                                    key={t}
                                    className="rounded-md bg-[#efeafe] px-1.5 py-px font-semibold text-[#5a2fe0]"
                                >
                                    {t}
                                </span>
                            ))}
                        </span>
                    </span>
                    <span className="ml-auto flex items-center gap-1.5 text-[#4a4a55]">
                        {[Eye, ArrowDownToLine, PenSquare, Trash2].map((I, m) => (
                            <span
                                key={m}
                                className="grid size-7 place-items-center rounded-lg border border-[#e2e2e8]"
                            >
                                <I className="size-3.5" />
                            </span>
                        ))}
                        <span
                            data-t={n === 0 ? "lib-use" : undefined}
                            className="flex items-center gap-1 rounded-lg border border-[#dcdce3] px-2.5 py-1.5 text-[12px] font-semibold text-[#1d1d24]"
                        >
                            Use in a tool <ChevronDown className="size-3.5" />
                        </span>
                    </span>
                </div>
            ))}
        </div>
    );
}

const JOBS_BASE: JobsState = { view: "home" };

export function DecisionJobs() {
    return (
        <Player
            h={600}
            caption="Home → Question Paper Generator → Library"
            base={JOBS_BASE}
            frames={JOBS_FRAMES}
            render={(s) => (
                <div className="flex h-full flex-col">
                    <Topbar />
                    <div className="relative flex-1">
                        <Scene id={s.view}>
                            {s.view === "home" ? (
                                <HomeScreen />
                            ) : s.view === "setup" ? (
                                <SetupScreen />
                            ) : (
                                <LibraryScreen />
                            )}
                        </Scene>
                    </div>
                </div>
            )}
        />
    );
}

/* ───────── 2 · the same three fields (pickers 3.1–3.3 in QPG, then Save to Library 3.4–3.6) ───────── */

type FieldsState = {
    view: "setup" | "dialog";
    open: "class" | "subject" | "topic" | null;
    cls: string;
    add: "class" | "subject" | "topic" | null;
};

const FIELDS_FRAMES: Frame<FieldsState>[] = [
    { cur: "setup-class", d: 900 },
    { press: true, open: "class", d: 1100 },
    { cur: "o-class-Class 9", d: 750 },
    { press: true, open: null, cls: "Class 9", d: 600 },
    { cur: "setup-subject", d: 750 },
    { press: true, open: "subject", d: 1100 },
    { cur: "o-subject-Science", d: 700 },
    { press: true, open: null, d: 500 },
    { cur: "setup-topic", d: 750 },
    { press: true, open: "topic", d: 1100 },
    { cur: "o-topic-Photosynthesis", d: 700 },
    { press: true, open: null, d: 900 },
    { view: "dialog", cur: "dlg-class", d: 1300 },
    { press: true, add: "class", d: 1700 },
    { cur: "dlg-x", d: 700 },
    { press: true, add: null, d: 500 },
    { cur: "dlg-subject", d: 700 },
    { press: true, add: "subject", d: 1700 },
    { cur: "dlg-x", d: 700 },
    { press: true, add: null, d: 500 },
    { cur: "dlg-topic", d: 700 },
    { press: true, add: "topic", d: 1700 },
    { cur: "dlg-x", d: 700 },
    { press: true, add: null, d: 500 },
    { cur: "dlg-save", d: 1600 },
];

function AddInput({ placeholder }: { placeholder: string }) {
    return (
        <div className="flex gap-2">
            <span className="flex h-10 min-w-0 flex-1 items-center rounded-xl border border-[#6a3cf0] px-3 text-[13px] text-[#9a9aa6]">
                {placeholder}
            </span>
            <span
                className={`grid h-10 place-items-center rounded-xl px-3.5 text-[13px] font-semibold ${PRIMARY}`}
            >
                Add
            </span>
            <span
                data-t="dlg-x"
                className="grid size-10 place-items-center rounded-xl border border-[#dcdce3] text-[#4a4a55]"
            >
                <X className="size-4" />
            </span>
        </div>
    );
}

function SaveDialog({ add }: { add: FieldsState["add"] }) {
    return (
        <motion.div
            initial={{ y: 18, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="w-[460px] rounded-[22px] bg-white p-6 shadow-[0_30px_60px_-24px_rgba(30,20,80,0.4)]"
        >
            <Tile tone="bg-[#efeafe] text-[#5a2fe0]" className="size-11">
                <Upload className="size-5" />
            </Tile>
            <b className={`mt-4 block text-[18px] font-bold ${INK}`}>
                Save the original to your Library?
            </b>
            <p className={`mt-1 text-[12.5px] leading-snug ${MUTED}`}>
                So you can reuse this file in other tools later. Choose a Subject and Topic to file
                it under.
            </p>
            <div className="mt-4 grid gap-1.5">
                <span className={`text-[12px] font-semibold ${MUTED}`}>Class</span>
                {add === "class" ? (
                    <AddInput placeholder="New class name" />
                ) : (
                    <Field value="Class 9" t="dlg-class" />
                )}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="grid gap-1.5">
                    <span className={`text-[12px] font-semibold ${MUTED}`}>Subject</span>
                    {add === "subject" ? (
                        <AddInput placeholder="New subject" />
                    ) : (
                        <Field value="Science" t="dlg-subject" />
                    )}
                </div>
                <div className="grid gap-1.5">
                    <span className={`text-[12px] font-semibold ${MUTED}`}>Topic</span>
                    {add === "topic" ? (
                        <AddInput placeholder="New topic" />
                    ) : (
                        <Field value="Photosynthesis" t="dlg-topic" />
                    )}
                </div>
            </div>
            <div className="mt-5 flex items-center justify-end gap-5">
                <span className="text-[13.5px] font-semibold text-[#4a4a55]">Skip</span>
                <span
                    data-t="dlg-save"
                    className={`rounded-xl px-5 py-2.5 text-[13.5px] font-semibold ${PRIMARY}`}
                >
                    Save to Library
                </span>
            </div>
        </motion.div>
    );
}

const FIELDS_BASE: FieldsState = { view: "setup", open: null, cls: "Class 12", add: null };

export function DecisionFields() {
    return (
        <Player
            h={540}
            caption="Question Paper Generator pickers → Save to Library"
            base={FIELDS_BASE}
            frames={FIELDS_FRAMES}
            render={(s) => (
                <div className="flex h-full flex-col">
                    <Topbar />
                    <div className="relative flex-1">
                        <Scene id={s.view} className="h-full">
                            {s.view === "setup" ? (
                                <div className="grid content-start gap-4 p-6">
                                    <Crumb items={["Question Paper Generator"]} />
                                    <div className={`p-6 ${CARD}`}>
                                        <SetupHead />
                                        <div className="mt-5 border-t border-[#ececf1] pt-5">
                                            <SetupForm cls={s.cls} open={s.open} />
                                        </div>
                                        <div className="mt-28" />
                                    </div>
                                </div>
                            ) : (
                                <div className="grid h-full place-items-center bg-[#e6e6ec]">
                                    <SaveDialog add={s.add} />
                                </div>
                            )}
                        </Scene>
                    </div>
                </div>
            )}
        />
    );
}

/* ───────── 3 · a paper you can print (QPG review 5.5–5.10) ───────── */

type PaperState = { key: boolean; edit: boolean; modal: "bank" | "export" | null; scroll: number };

const MCQ = [
    {
        q: "Which pigment absorbs sunlight during photosynthesis?",
        o: ["Chlorophyll", "Hemoglobin", "Melanin", "Keratin"],
        a: 0,
    },
    {
        q: "Photosynthesis mainly occurs in which part of the plant cell?",
        o: ["Chloroplast", "Mitochondria", "Nucleus", "Ribosome"],
        a: 0,
    },
    {
        q: "What gas is released as a byproduct of photosynthesis?",
        o: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        a: 0,
    },
    {
        q: "Which of these is NOT required for photosynthesis?",
        o: ["Oxygen", "Sunlight", "Water", "Carbon dioxide"],
        a: 0,
    },
    {
        q: "In which stage of photosynthesis is ATP produced?",
        o: ["Light reaction", "Dark reaction", "Respiration", "Fermentation"],
        a: 1,
    },
];
const SAQ = [
    "State the overall chemical equation for photosynthesis.",
    "Explain why photosynthesis is important for life on Earth.",
    "Differentiate between light reaction and dark reaction (any two points).",
    "Why are leaves usually green in colour?",
    "What role does stomata play in photosynthesis?",
];

const PAPER_FRAMES: Frame<PaperState>[] = [
    { cur: "key", d: 900 },
    { press: true, key: true, d: 1800 },
    { cur: "edit-1", d: 800 },
    { press: true, edit: true, d: 1900 },
    { cur: "edit-save", d: 750 },
    { press: true, edit: false, d: 500 },
    { cur: null, scroll: 470, d: 2000 },
    { scroll: 0, d: 900 },
    { cur: "save-bank", d: 800 },
    { press: true, modal: "bank", d: 2200 },
    { cur: "bank-save", d: 750 },
    { press: true, modal: null, d: 500 },
    { cur: "export", d: 800 },
    { press: true, modal: "export", d: 2000 },
    { cur: "export-cancel", d: 750 },
    { press: true, modal: null, d: 700 },
];

function SectionHead({ children }: { children: ReactNode }) {
    return (
        <div className="flex items-center text-[11.5px] font-bold tracking-wide text-[#5a2fe0] uppercase">
            {children}
            <span className="ml-auto flex items-center gap-1 text-[11px] font-semibold tracking-normal text-[#2a2a33] normal-case">
                <Bookmark className="size-3.5" /> Save to Bank
            </span>
        </div>
    );
}

function EditCard() {
    return (
        <div className="rounded-xl border-[1.5px] border-[#6a3cf0] bg-white p-4">
            <span className="text-[10.5px] font-semibold tracking-wide text-[#6b6b78] uppercase">
                Question 1
            </span>
            <span className="mt-1.5 block rounded-lg border border-[#e2e2e8] px-3 py-2.5 text-[13px] text-[#1d1d24]">
                {MCQ[0].q}
            </span>
            <span className="mt-3 block text-[10.5px] font-semibold tracking-wide text-[#6b6b78] uppercase">
                Options — select the correct one
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
                {MCQ[0].o.map((o, n) => (
                    <span
                        key={o}
                        className="flex items-center gap-2.5 rounded-lg border border-[#e2e2e8] px-3 py-2 text-[13px] text-[#1d1d24]"
                    >
                        <span
                            className={`grid size-4 place-items-center rounded-full border-2 ${n === 0 ? "border-[#6a3cf0]" : "border-[#c9c9d2]"}`}
                        >
                            {n === 0 && <span className="size-1.5 rounded-full bg-[#6a3cf0]" />}
                        </span>
                        {o}
                    </span>
                ))}
            </div>
            <div className="mt-3 flex justify-end gap-2">
                <span className="rounded-lg border border-[#dcdce3] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#1d1d24]">
                    Cancel
                </span>
                <span
                    data-t="edit-save"
                    className={`rounded-lg px-4 py-1.5 text-[12.5px] font-semibold ${PRIMARY}`}
                >
                    Save
                </span>
            </div>
        </div>
    );
}

function PaperBody({ s }: { s: PaperState }) {
    return (
        <div className={`px-5 pt-3 pb-6 ${CARD}`}>
            <div className="flex gap-5 border-b border-[#ececf1] pb-3 text-[12.5px] font-semibold text-[#2a2a33]">
                <span className="flex items-center gap-1.5">
                    <Shuffle className="size-4" /> Shuffle Order
                </span>
                <span className="flex items-center gap-1.5">
                    <RefreshCw className="size-4" /> Regenerate All
                </span>
            </div>
            <div className="mt-3">
                <SectionHead>Section A — MCQ · 10 × 1 mark = 10 marks</SectionHead>
            </div>
            <div className="mt-2.5 grid gap-2">
                {MCQ.map((item, n) =>
                    n === 0 && s.edit ? (
                        <EditCard key={item.q} />
                    ) : (
                        <div
                            key={item.q}
                            className="relative rounded-xl border border-[#ececf1] px-4 py-2.5"
                        >
                            <p className="flex gap-3 text-[13px] text-[#1d1d24]">
                                <b>{n + 1}.</b> {item.q}
                            </p>
                            <ul className="mt-1 grid grid-cols-4 pl-6 text-[12px] text-[#3a3a44]">
                                {item.o.map((o, m) => (
                                    <li
                                        key={o}
                                        className={`transition-colors duration-300 ${s.key && m === item.a ? "font-medium text-[#1f9d55]" : ""}`}
                                    >
                                        {"ABCD"[m]}) {o}
                                    </li>
                                ))}
                            </ul>
                            {n === 0 && (
                                <span className="absolute top-2.5 right-3 flex gap-1.5 text-[#4a4a55]">
                                    <span className="grid size-6 place-items-center rounded-md border border-[#e2e2e8]">
                                        <Bookmark className="size-3" />
                                    </span>
                                    <span
                                        data-t="edit-1"
                                        className="grid size-6 place-items-center rounded-md border border-[#e2e2e8]"
                                    >
                                        <PenSquare className="size-3" />
                                    </span>
                                    <span className="grid size-6 place-items-center rounded-md border border-[#e2e2e8]">
                                        <X className="size-3" />
                                    </span>
                                </span>
                            )}
                        </div>
                    ),
                )}
                <span className="rounded-xl border border-dashed border-[#cfcfd8] py-2 text-center text-[12px] font-semibold text-[#4a4a55]">
                    + Add Question to this section
                </span>
            </div>
            <div className="mt-4">
                <SectionHead>Section B — SAQ · 5 × 3 marks = 15 marks</SectionHead>
            </div>
            <div className="mt-2.5 grid gap-2">
                {SAQ.map((q, n) => (
                    <p
                        key={q}
                        className="flex gap-3 rounded-xl border border-[#ececf1] px-4 py-2.5 text-[13px] text-[#1d1d24]"
                    >
                        <b>{n + 1}.</b> {q}
                        <span className="ml-auto text-[#8a8a96]">[3]</span>
                    </p>
                ))}
            </div>
        </div>
    );
}

const PAPER_BASE: PaperState = { key: false, edit: false, modal: null, scroll: 0 };

export function DecisionPaper() {
    return (
        <Player
            h={680}
            caption="Question Paper Generator · review, edit, save to Bank, export"
            base={PAPER_BASE}
            frames={PAPER_FRAMES}
            render={(s) => (
                <div className="relative flex h-full flex-col">
                    <Topbar />
                    <div className="relative min-h-0 flex-1 overflow-hidden">
                        <motion.div
                            className="grid content-start gap-3 px-6 pt-5"
                            animate={{ y: -s.scroll }}
                            transition={{ type: "spring", stiffness: 60, damping: 18 }}
                        >
                            <Crumb items={["Question Paper Generator", "Test Paper"]} />
                            <div className="flex items-start">
                                <div>
                                    <h3 className={`text-[22px] font-bold ${INK}`}>
                                        Science — Photosynthesis
                                    </h3>
                                    <p className="text-[11.5px] text-[#8a8a96]">
                                        Total Marks: 40 · Estimated Time: ~40 mins · autosaved
                                    </p>
                                </div>
                                <span className="ml-auto flex items-center gap-4 pt-1.5 text-[12px] font-semibold text-[#2a2a33]">
                                    <span data-t="save-bank" className="flex items-center gap-1.5">
                                        <Bookmark className="size-3.5" /> Save to Bank
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <Bookmark className="size-3.5" /> Save to Library
                                    </span>
                                    <span data-t="export" className="flex items-center gap-1.5">
                                        <ArrowDownToLine className="size-3.5" /> Export
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <FileText className="size-3.5" /> Export Answer Key
                                    </span>
                                </span>
                            </div>
                            <span
                                data-t="key"
                                className="flex w-fit items-center gap-2.5 text-[12.5px] font-semibold text-[#2a2a33]"
                            >
                                <span
                                    className={`relative h-5 w-9 rounded-full transition-colors duration-300 ${s.key ? "bg-[#22c55e]" : "bg-[#e2e2e8]"}`}
                                >
                                    <motion.span
                                        className="absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow"
                                        animate={{ x: s.key ? 16 : 0 }}
                                        transition={{ type: "spring", stiffness: 500, damping: 32 }}
                                    />
                                </span>
                                Show answer key (highlights correct MCQ options)
                            </span>
                            <PaperBody s={s} />
                        </motion.div>
                    </div>
                    <Modal show={s.modal === "bank"} w={400}>
                        <b className={`text-[19px] font-bold ${INK}`}>Save to Bank</b>
                        <p className={`mt-1 text-[12.5px] ${MUTED}`}>
                            File this document so you can pull it into other tools later without
                            re-uploading.
                        </p>
                        <div className="mt-3 grid gap-2">
                            <div className="grid gap-1">
                                <span className="text-[11px] font-semibold tracking-wide text-[#4a4a55] uppercase">
                                    Set name
                                </span>
                                <span className="flex h-[34px] items-center rounded-xl border border-[#dcdce3] px-3.5 text-[13px] text-[#9a9aa6]">
                                    Mid terms , Chapter 4, Class 9....
                                </span>
                            </div>
                            {[
                                ["Class", "Class 9"],
                                ["Subject", "Science"],
                                ["Chapter / Topic", "Photosynthesis"],
                                ["All difficulty", "Moderate"],
                                ["Type", "MCQ"],
                            ].map(([k, v]) => (
                                <div key={k} className="grid gap-1">
                                    <span className="text-[11px] font-semibold tracking-wide text-[#4a4a55] uppercase">
                                        {k}
                                    </span>
                                    <Field value={v} compact />
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 flex justify-end gap-2.5">
                            <span className="rounded-xl border border-[#dcdce3] px-4 py-2 text-[13px] font-semibold text-[#1d1d24]">
                                Cancel
                            </span>
                            <span
                                data-t="bank-save"
                                className={`rounded-xl px-5 py-2 text-[13px] font-semibold ${PRIMARY}`}
                            >
                                Save
                            </span>
                        </div>
                    </Modal>
                    <Modal show={s.modal === "export"} w={340}>
                        <b className={`text-[17px] font-bold ${INK}`}>
                            Export &ldquo;Midterm 1&rdquo;
                        </b>
                        <p className={`text-[12px] ${MUTED}`}>12 questions · Biology</p>
                        <span className="mt-4 block text-[11px] font-semibold tracking-wide text-[#4a4a55] uppercase">
                            Export as
                        </span>
                        <div className="mt-1">
                            <Field value="Select a format" />
                        </div>
                        <div className="mt-4 flex justify-end gap-2.5">
                            <span
                                data-t="export-cancel"
                                className="rounded-xl border border-[#dcdce3] px-4 py-2 text-[13px] font-semibold text-[#1d1d24]"
                            >
                                Cancel
                            </span>
                            <span
                                className={`rounded-xl px-5 py-2 text-[13px] font-semibold ${PRIMARY}`}
                            >
                                Export
                            </span>
                        </div>
                    </Modal>
                </div>
            )}
        />
    );
}

/* ───────── 4 · make once, reuse every term (Bank 6.2 → 6.5 → 6.8) ───────── */

type BankState = { view: "sets" | "set" | "qb"; menu: boolean; sel: boolean };

type BQ = {
    type: string;
    src: "Generator" | "Manual" | "Extracted";
    q: string;
    o?: string[];
    a?: number;
    subject: string;
    topic: string;
    diff: string;
    marks: number;
    added: string;
};

const SET_QS: BQ[] = [
    {
        type: "SAQ",
        src: "Generator",
        q: "Define photosynthesis and write its balanced equation.",
        subject: "Science",
        topic: "Photosynthesis",
        diff: "Easy",
        marks: 3,
        added: "10 Jul 2026",
    },
    {
        type: "MCQ",
        src: "Generator",
        q: "Which organelle is responsible for photosynthesis?",
        o: ["Mitochondria", "Chloroplast", "Nucleus", "Ribosome"],
        a: 1,
        subject: "Science",
        topic: "Photosynthesis",
        diff: "Easy",
        marks: 1,
        added: "10 Jul 2026",
    },
    {
        type: "LAQ",
        src: "Generator",
        q: "Explain the significance of chlorophyll in photosynthesis.",
        subject: "Science",
        topic: "Photosynthesis",
        diff: "Medium",
        marks: 5,
        added: "10 Jul 2026",
    },
    {
        type: "MCQ",
        src: "Generator",
        q: "Which of these is an irrational number?",
        o: ["3/4", "√2", "0.25", "7"],
        a: 1,
        subject: "Mathematics",
        topic: "Algebra Basics",
        diff: "Medium",
        marks: 1,
        added: "8 Jul 2026",
    },
];
const QB_MORE: BQ[] = [
    {
        type: "SAQ",
        src: "Manual",
        q: "Solve for x: 2x + 5 = 17.",
        subject: "Mathematics",
        topic: "Algebra Basics",
        diff: "Easy",
        marks: 2,
        added: "7 Jul 2026",
    },
    {
        type: "SAQ",
        src: "Extracted",
        q: "List the differences between plant and animal cells (any three).",
        subject: "Science",
        topic: "Cell Structure",
        diff: "Medium",
        marks: 3,
        added: "3 Jul 2026",
    },
];

const SRC_TONE = {
    Generator: "bg-[#dcf5e6] text-[#1f9d55]",
    Manual: "bg-[#ececf1] text-[#4a4a55]",
    Extracted: "bg-[#fdeed8] text-[#c27a12]",
};

function BankRow({ b, checked, t }: { b: BQ; checked?: boolean; t?: string }) {
    return (
        <div className="relative rounded-[14px] bg-white px-4 py-3 pl-11">
            <span
                data-t={t}
                className={`absolute top-3.5 left-4 grid size-[15px] place-items-center rounded-[4px] border-[1.5px] transition-colors ${checked ? "border-[#3b82f6] bg-[#3b82f6] text-white" : "border-[#9a9aa6]"}`}
            >
                {checked && <span className="text-[9px] leading-none font-bold">✓</span>}
            </span>
            <span className="absolute top-3 right-3 flex gap-1.5 text-[#4a4a55]">
                <span className="grid size-6 place-items-center rounded-md border border-[#e2e2e8]">
                    <PenSquare className="size-3" />
                </span>
                <span className="grid size-6 place-items-center rounded-md border border-[#e2e2e8]">
                    <X className="size-3" />
                </span>
            </span>
            <span className="flex items-center gap-2 text-[11px] font-bold text-[#5a2fe0]">
                {b.type}
                <span className={`rounded-full px-2 py-px font-semibold ${SRC_TONE[b.src]}`}>
                    {b.src}
                </span>
            </span>
            <p className={`mt-1 text-[13px] font-semibold ${INK}`}>{b.q}</p>
            {b.o && (
                <p className="mt-1 flex gap-4 text-[11.5px] text-[#4a4a55]">
                    {b.o.map((o, n) => (
                        <span key={o} className={n === b.a ? "font-semibold text-[#1f9d55]" : ""}>
                            {"abcd"[n]}) {o}
                        </span>
                    ))}
                </p>
            )}
            <p className="mt-1 flex flex-wrap gap-x-3.5 text-[11px] text-[#6b6b78]">
                {[
                    ["Subject", b.subject],
                    ["Topic", b.topic],
                    ["Difficulty", b.diff],
                    ["Marks", String(b.marks)],
                    ["Added", b.added],
                ].map(([k, v]) => (
                    <span key={k}>
                        <b className="font-semibold text-[#2a2a33]">{k}:</b> {v}
                    </span>
                ))}
            </p>
        </div>
    );
}

const SETS = [
    { n: "Midterms", c: 4 },
    { n: "Class 9 Science", c: 12 },
    { n: "Class 10 Science", c: 12 },
    { n: "Class 10", c: 12 },
];

function BankTabs() {
    return (
        <div className="flex rounded-[14px] bg-white px-3 text-[13.5px] shadow-[0_1px_2px_rgba(20,16,50,0.05)]">
            <span className="relative px-3 py-2.5 font-semibold text-[#5a2fe0]">
                Sets
                <span className="absolute right-2 bottom-0 left-2 h-0.5 rounded-full bg-[#5a2fe0]" />
            </span>
            <span className="px-3 py-2.5 text-[#6b6b78]">Question Bank</span>
        </div>
    );
}

const MENU: [typeof PenSquare, string][] = [
    [PenSquare, "Rename"],
    [Copy, "Duplicate set"],
    [FolderInput, "Move questions to..."],
];

function SetsScreen({ menu }: { menu: boolean }) {
    return (
        <div className="grid content-start gap-3 p-6">
            <Crumb items={["Bank"]} />
            <BankTabs />
            <div className="flex items-start">
                <div>
                    <h3 className={`text-[22px] font-bold ${INK}`}>Sets</h3>
                    <p className={`max-w-[400px] text-[12px] ${MUTED}`}>
                        Every question you&apos;ve extracted, added, or saved from a generated paper
                        — searchable and ready to reuse
                    </p>
                </div>
                <span
                    className={`ml-auto flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-semibold ${PRIMARY}`}
                >
                    <Plus className="size-4" /> Add New Set
                </span>
            </div>
            <span className="rounded-xl bg-white px-3.5 py-2.5 text-[12.5px] text-[#9a9aa6] shadow-[0_0_0_1px_#e2e2e8]">
                Search questions...
            </span>
            <div className="relative grid grid-cols-4 gap-3">
                {SETS.map((st, n) => (
                    <div
                        key={st.n}
                        data-t={n === 0 ? "set-0" : undefined}
                        className={`p-4 ${CARD}`}
                    >
                        <Tile tone="bg-[#efeafe] text-[#5a2fe0]" className="size-8">
                            <Folder className="size-4" />
                        </Tile>
                        <b className={`mt-3 block text-[14px] font-bold ${INK}`}>{st.n}</b>
                        <span className={`text-[11.5px] ${MUTED}`}>{st.c} Questions</span>
                        <div className="mt-3 flex gap-1.5">
                            <span
                                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-[12px] font-semibold ${PRIMARY}`}
                            >
                                <Upload className="size-3.5" /> Export Set
                            </span>
                            <span
                                data-t={n === 0 ? "set-more" : undefined}
                                className="grid w-8 place-items-center rounded-lg border border-[#dcdce3] text-[#4a4a55]"
                            >
                                <MoreHorizontal className="size-4" />
                            </span>
                        </div>
                    </div>
                ))}
                <AnimatePresence>
                    {menu && (
                        <motion.div
                            initial={{ opacity: 0, y: -6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                            className="absolute top-full left-[90px] z-20 mt-1.5 grid w-[180px] origin-top-left gap-0.5 rounded-xl bg-white p-1.5 text-[13px] text-[#1d1d24] shadow-[0_18px_40px_-12px_rgba(40,30,90,0.35),0_0_0_1px_#ececf1]"
                        >
                            {MENU.map(([Icon, l]) => (
                                <span key={l} className="flex items-center gap-2.5 px-2.5 py-2">
                                    <Icon className="size-4" /> {l}
                                </span>
                            ))}
                            <span className="flex items-center gap-2.5 px-2.5 py-2 text-[#e5484d]">
                                <Trash2 className="size-4" /> Delete set
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

function SetScreen() {
    return (
        <div className="grid content-start gap-2.5 p-6">
            <Crumb items={["Bank"]} />
            <BankTabs />
            <div className="flex items-start">
                <div>
                    <h3 className={`text-[22px] font-bold ${INK}`}>Mid terms 1</h3>
                    <p className={`text-[12px] ${MUTED}`}>4 questions</p>
                </div>
                <span
                    data-t="add-from-bank"
                    className={`ml-auto flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-semibold ${PRIMARY}`}
                >
                    <Plus className="size-4" /> Add from bank
                </span>
            </div>
            <span className="rounded-xl bg-white px-3.5 py-2.5 text-[12.5px] text-[#9a9aa6] shadow-[0_0_0_1px_#e2e2e8]">
                Search questions...
            </span>
            {SET_QS.map((b) => (
                <BankRow key={b.q} b={b} />
            ))}
        </div>
    );
}

function QBScreen({ sel }: { sel: boolean }) {
    return (
        <div className="grid content-start gap-2.5 p-6">
            <Crumb items={["Bank"]} />
            <div className="flex items-start">
                <div>
                    <h3 className={`text-[22px] font-bold ${INK}`}>Question Bank</h3>
                    <p className={`max-w-[440px] text-[12px] ${MUTED}`}>
                        Every question you&apos;ve extracted, added, or saved from a generated paper
                        — searchable and ready to reuse in Question Paper Generator.
                    </p>
                </div>
                <span
                    className={`ml-auto flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-semibold ${PRIMARY}`}
                >
                    <Plus className="size-4" /> Add Question
                </span>
            </div>
            <div className="flex items-center gap-2 rounded-[14px] bg-white p-2.5 text-[12px] text-[#2a2a33]">
                {["All Subjects", "All Topics", "All Difficulty", "All Types"].map((f) => (
                    <span
                        key={f}
                        className="flex items-center gap-1.5 rounded-lg border border-[#dcdce3] px-2.5 py-1.5"
                    >
                        {f} <ChevronDown className="size-3.5" />
                    </span>
                ))}
                <span className="flex-1 rounded-lg border border-[#dcdce3] px-2.5 py-1.5 text-[#9a9aa6]">
                    Search questions...
                </span>
                <span className={MUTED}>7 questions</span>
            </div>
            {[...SET_QS, ...QB_MORE].map((b, n) => (
                <BankRow
                    key={b.q}
                    b={b}
                    checked={n === 0 && sel}
                    t={n === 0 ? "qb-check" : undefined}
                />
            ))}
        </div>
    );
}

const BANK_FRAMES: Frame<BankState>[] = [
    { cur: "set-more", d: 900 },
    { press: true, menu: true, d: 1700 },
    { cur: "set-0", d: 750 },
    { press: true, menu: false, view: "set", d: 2400 },
    { cur: "add-from-bank", d: 800 },
    { press: true, view: "qb", d: 1500 },
    { cur: "qb-check", d: 800 },
    { press: true, sel: true, d: 1300 },
    { cur: "add-to-set", d: 2200 },
];

const BANK_BASE: BankState = { view: "sets", menu: false, sel: false };

export function DecisionBank() {
    return (
        <Player
            h={660}
            caption="Bank · Sets → a set → Question Bank"
            base={BANK_BASE}
            frames={BANK_FRAMES}
            render={(s) => (
                <div className="relative flex h-full flex-col">
                    <Topbar />
                    <div className="relative min-h-0 flex-1 overflow-hidden">
                        <Scene id={s.view}>
                            {s.view === "sets" ? (
                                <SetsScreen menu={s.menu} />
                            ) : s.view === "set" ? (
                                <SetScreen />
                            ) : (
                                <QBScreen sel={s.sel} />
                            )}
                        </Scene>
                    </div>
                    <AnimatePresence>
                        {s.view === "qb" && s.sel && (
                            <motion.div
                                initial={{ y: 70 }}
                                animate={{ y: 0 }}
                                exit={{ y: 70 }}
                                transition={{ type: "spring", stiffness: 320, damping: 30 }}
                                className="absolute right-6 bottom-5 left-6 z-20 flex items-center gap-2 rounded-[16px] bg-[#1d2233] px-4 py-3 text-white shadow-[0_18px_36px_-12px_rgba(0,0,0,0.5)]"
                            >
                                <b className="text-[13.5px] font-semibold">1 selected</b>
                                <span className="ml-auto rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-[#1d1d24]">
                                    Export (1)
                                </span>
                                <span
                                    data-t="add-to-set"
                                    className="rounded-full border border-white/40 px-3.5 py-1.5 text-[12.5px] font-semibold"
                                >
                                    Add to Set
                                </span>
                                <span className="rounded-full border border-white/40 px-3.5 py-1.5 text-[12.5px] font-semibold">
                                    Delete Selected
                                </span>
                                <span className="rounded-full border border-white/40 px-3.5 py-1.5 text-[12.5px] font-semibold">
                                    Clear
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}
        />
    );
}

/* ───────── 5 · keep the teacher in the loop (Super Checker 13.5 → 13.6 → 13.7) ───────── */

type CheckState = { view: "processing" | "issues" | "clean"; pct: number };

const STEPS5 = [
    "Create Assessment",
    "Assessment Configuration",
    "Add Sets",
    "AI Review",
    "Review Questions",
];
const CHECK_QS = [
    "Which of the following is a rational number? (A) −2/3 (B) −1/√5 (C) 13/√5 (D) √2/3",
    "The value of k, for which the polynomial x³−3x²+3x+k has 3 as its zero, is (A) −3 (B) 9 (C) −9 (D) 12",
    "Which of the following is a zero of the polynomial x³+3x²−3x−1? (A) −1 (B) −2 (C) 1 (D) 2",
];
const ISSUES = [
    "e6365929-e3d8-48a5-8347-372aabf7450c",
    "ab0da317-aac7-4ca1-b223-abbb3197467e",
    "c2101b6e-64b5-4411-a820-b8de80746e38",
];

function Stepper({ done }: { done: number }) {
    return (
        <ol className="flex items-center gap-2 text-[11.5px] font-semibold">
            {STEPS5.map((st, n) => (
                <li
                    key={st}
                    className={`flex items-center gap-1.5 ${n < done ? "text-[#1d1d24]" : "text-[#8a8a96]"}`}
                >
                    <span
                        className={`grid size-5 place-items-center rounded-full text-[10px] ${n < done ? "bg-[#5a2fe0] text-white" : "border border-[#c9c9d2] text-[#8a8a96]"}`}
                    >
                        {n + 1}
                    </span>
                    {st}
                    {n < STEPS5.length - 1 && (
                        <span
                            className={`ml-0.5 h-px w-6 ${n < done - 1 ? "bg-[#b9a8f5]" : "bg-[#dcdce3]"}`}
                        />
                    )}
                </li>
            ))}
        </ol>
    );
}

function Processing({ pct }: { pct: number }) {
    return (
        <>
            <div className="flex items-start">
                <div>
                    <b className={`text-[18px] font-bold ${INK}`}>AI Review</b>
                    <p className={`text-[12px] ${MUTED}`}>
                        Track the AI review progress for each assessment set
                    </p>
                </div>
                <span className="ml-auto flex items-center gap-1.5 rounded-xl border border-[#dcdce3] px-3.5 py-2 text-[12.5px] font-semibold text-[#5a2fe0]">
                    <RefreshCw className="size-3.5" /> Refresh Status
                </span>
            </div>
            <span className="mt-2 flex w-fit items-center gap-2 border-b-2 border-[#5a2fe0] px-2 pb-2 text-[12.5px] font-semibold text-[#5a2fe0]">
                <RefreshCw className="size-3.5" /> Set A{" "}
                <span className="rounded-full bg-[#efeafe] px-2 py-0.5 text-[10.5px]">
                    Awaiting Audit
                </span>
            </span>
            <div className="mt-3 flex gap-3 rounded-xl border border-[#ececf1] p-4">
                <Tile tone="bg-[#efeafe] text-[#5a2fe0]" className="size-10">
                    <Brain className="size-5" />
                </Tile>
                <div>
                    <b className={`flex items-center gap-2 text-[14px] font-semibold ${INK}`}>
                        Set A – AI Review{" "}
                        <span className="rounded-full bg-[#efeafe] px-2 py-0.5 text-[10.5px] text-[#5a2fe0]">
                            Awaiting Audit
                        </span>
                    </b>
                    <p className={`text-[12px] ${MUTED}`}>
                        AI processing completed, awaiting final review
                    </p>
                    <div className="mt-2 flex gap-2 text-[11.5px] text-[#4a4a55]">
                        <span className="flex items-center gap-1.5 rounded-lg bg-[#f1f1f5] px-2.5 py-1">
                            <FileText className="size-3.5" /> SQP_MA_IX_I.pdf · Question Paper
                        </span>
                        <span className="flex items-center gap-1.5 rounded-lg bg-[#f1f1f5] px-2.5 py-1">
                            <FileText className="size-3.5" /> SQP_MA_IX_I.pdf · Answer Paper
                        </span>
                    </div>
                </div>
            </div>
            <div className="mt-3 rounded-xl border border-[#d9cffb] bg-[#f1edfd] p-4">
                <b className="flex items-center gap-2 text-[13.5px] font-semibold text-[#3a2a90]">
                    <motion.span
                        className="size-3.5 rounded-full border-2 border-[#5a2fe0] border-t-transparent"
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
                    />
                    Processing Paper
                </b>
                <p className="pl-5.5 text-[11.5px] text-[#5a4aa0]">
                    Our AI is analyzing the documents. This may take a few minutes.
                </p>
                <div className="mt-2 flex justify-between pl-5.5 text-[11.5px] text-[#3a2a90]">
                    <span>Processing Paper...</span>
                    <span>{pct}%</span>
                </div>
                <div className="mt-1 ml-5.5 h-1.5 overflow-hidden rounded-full bg-[#ddd6f5]">
                    <motion.div
                        className="h-full rounded-full bg-[#5a2fe0]"
                        initial={false}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                </div>
            </div>
            <div className="mt-auto flex justify-between border-t border-[#ececf1] pt-3">
                <span className="rounded-xl border border-[#dcdce3] px-4 py-2 text-[13px] font-semibold text-[#1d1d24]">
                    Back
                </span>
                <span className={`rounded-xl px-4 py-2 text-[13px] font-semibold ${PRIMARY}`}>
                    Save Configuration
                </span>
            </div>
        </>
    );
}

function Review({ clean }: { clean: boolean }) {
    return (
        <>
            <b className={`text-[18px] font-bold ${INK}`}>Assessment Review</b>
            <p className={`text-[12px] ${MUTED}`}>Review processed assessment sets and issues</p>
            <span className="mt-1.5 flex w-fit items-center gap-2 px-2 text-[12.5px] font-semibold text-[#5a2fe0]">
                <RefreshCw className="size-3.5" /> Set A{" "}
                <span className="rounded-full bg-[#dcf5e6] px-2 py-0.5 text-[10.5px] text-[#1f9d55]">
                    Complete
                </span>
            </span>
            <div className="mt-2 flex items-center rounded-xl border border-[#ececf1] bg-[#fafafb] px-4 py-2">
                <FileText className="size-4 text-[#4a4a55]" />
                <b className={`ml-2 text-[14px] font-semibold ${INK}`}>Set A</b>
                <span className="ml-auto text-[12px] text-[#6b6b78]">
                    Total Marks <b className="text-[14px] text-[#5a2fe0]">100</b>
                </span>
                <span className="ml-3 flex items-center gap-1 rounded-full bg-[#5a2fe0] px-2.5 py-0.5 text-[11.5px] font-semibold text-white">
                    <Clock className="size-3" /> 3 hours
                </span>
            </div>
            <div className="mt-2.5 grid min-h-0 flex-1 grid-cols-[1.15fr_1fr] gap-3">
                <div className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#ececf1]">
                    <div className="border-b border-[#ececf1] px-3.5 py-2.5">
                        <b className={`text-[14px] font-bold ${INK}`}>Questions Review</b>
                        <p className={`text-[11px] ${MUTED}`}>
                            Review processed questions and identify issues
                        </p>
                    </div>
                    <div className="grid content-start gap-2 p-3">
                        <span className="flex items-center text-[11.5px] font-semibold text-[#2a2a33]">
                            SECTION - A
                            <span className={`ml-auto font-normal ${MUTED}`}>8 questions</span>
                            <span className="ml-2 rounded-md bg-[#ececf1] px-1.5 py-0.5">
                                Marks: 8
                            </span>
                        </span>
                        {CHECK_QS.map((q, n) => (
                            <div
                                key={q}
                                data-t={`q-${n}`}
                                className="rounded-xl border border-[#ececf1] bg-[#fafafb] p-2.5"
                            >
                                <span className="flex items-center gap-2 text-[10.5px] font-semibold">
                                    <span className="rounded-md bg-[#1d1d24] px-2 py-0.5 text-white">
                                        Question {n + 1}
                                    </span>
                                    {!clean && (
                                        <span className="rounded-md bg-[#fdf1e2] px-2 py-0.5 text-[#c2620f]">
                                            Issue Detected
                                        </span>
                                    )}
                                </span>
                                <p className="mt-1 line-clamp-2 text-[11.5px] leading-[1.45] text-[#2a2a33]">
                                    {q}
                                </p>
                                <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#5a2fe0]">
                                    <Eye className="size-3" /> Read more
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#ececf1]">
                    <div className="flex items-start border-b border-[#ececf1] px-3.5 py-2.5">
                        <div>
                            <b className={`text-[14px] font-bold ${INK}`}>Issues & Feedback</b>
                            {clean ? (
                                <span className="mt-1 flex w-fit items-center gap-1 rounded-full bg-[#dcf5e6] px-2 py-0.5 text-[10.5px] font-semibold text-[#1f9d55]">
                                    <CheckCircle2 className="size-3" /> No Issues
                                </span>
                            ) : (
                                <span className="mt-1 flex w-fit items-center gap-1 rounded-full bg-[#fde8e8] px-2 py-0.5 text-[10.5px] font-semibold text-[#d23b3b]">
                                    <AlertTriangle className="size-3" /> 11 Issues
                                </span>
                            )}
                        </div>
                        <span
                            data-t="reupload"
                            className={`ml-auto rounded-xl px-3.5 py-2 text-[12px] font-semibold ${PRIMARY}`}
                        >
                            Re Upload
                        </span>
                    </div>
                    {clean ? (
                        <div className="grid flex-1 place-items-center p-6 text-center">
                            <div>
                                <b className={`text-[15px] font-semibold ${INK}`}>
                                    No Issues Found
                                </b>
                                <p className={`mt-1 text-[11.5px] ${MUTED}`}>
                                    All the questions in the set has been revied and no issues where
                                    detected
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="grid content-start gap-2 p-3">
                            {ISSUES.map((id, n) => (
                                <div
                                    key={id}
                                    data-t={`w-${n}`}
                                    className="rounded-xl border border-[#f3dfbf] border-l-[3px] border-l-[#e8a33c] bg-[#fdf6ea] p-2.5"
                                >
                                    <span className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[#c2620f]">
                                        <AlertTriangle className="size-3" /> Warning
                                    </span>
                                    <p
                                        className={`mt-0.5 text-[11.5px] font-semibold break-all ${INK}`}
                                    >
                                        {id}: step marking missing
                                    </p>
                                    <p className={`text-[11px] ${MUTED}`}>
                                        Step marking is missing for question
                                    </p>
                                    <p className={`text-[11px] ${MUTED}`}>
                                        Related to question: {n + 1}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <div className="mt-3 flex justify-between border-t border-[#ececf1] pt-3">
                <span className="rounded-xl border border-[#dcdce3] px-4 py-2 text-[13px] font-semibold text-[#1d1d24]">
                    Back
                </span>
                <span
                    data-t="save-assessment"
                    className={`rounded-xl px-4 py-2 text-[13px] font-semibold ${PRIMARY}`}
                >
                    Save Assessment
                </span>
            </div>
        </>
    );
}

const CHECK_FRAMES: Frame<CheckState>[] = [
    { pct: 12, d: 700 },
    { pct: 48, d: 800 },
    { pct: 81, d: 800 },
    { pct: 100, d: 700 },
    { view: "issues", cur: "q-0", d: 1300 },
    { cur: "w-0", d: 1200 },
    { cur: "q-1", d: 1000 },
    { cur: "w-1", d: 1200 },
    { cur: "reupload", d: 900 },
    { press: true, view: "processing", pct: 12, d: 700 },
    { pct: 55, d: 800 },
    { pct: 100, d: 700 },
    { view: "clean", cur: "save-assessment", d: 2200 },
];

const CHECK_BASE: CheckState = { view: "processing", pct: 12 };

export function DecisionChecker() {
    return (
        <Player
            h={760}
            caption="Super Checker · AI review → teacher review"
            base={CHECK_BASE}
            frames={CHECK_FRAMES}
            render={(s) => (
                <div className="flex h-full flex-col">
                    <Topbar />
                    <div className="flex min-h-0 flex-1 flex-col p-5">
                        <Crumb items={["Super Checker"]} />
                        <div className="mt-3 flex min-h-0 flex-1 flex-col rounded-[18px] bg-white p-4">
                            <Stepper done={s.view === "processing" ? 4 : 5} />
                            <div className="relative mt-3 min-h-0 flex-1">
                                <Scene
                                    id={s.view === "processing" ? "p" : s.view}
                                    bg="bg-white"
                                    className="flex flex-col"
                                >
                                    {s.view === "processing" ? (
                                        <Processing pct={s.pct} />
                                    ) : (
                                        <Review clean={s.view === "clean"} />
                                    )}
                                </Scene>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        />
    );
}
