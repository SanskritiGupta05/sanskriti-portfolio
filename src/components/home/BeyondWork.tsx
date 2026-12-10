"use client";

import { Brush, Gamepad2, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { hand } from "@/components/about/paper";
import { Reveal } from "@/components/Reveal";

import { ConsoleArt, PolaroidArt } from "./beyondArt";

type Peek = {
    src: string;
    w: number;
    h: number;
    x: number;
    y: number;
    r: number;
    width: number;
    caption?: string;
};
type Item = {
    id: string;
    name: string;
    href: string;
    line: string;
    Icon: LucideIcon;
    Art: () => React.ReactNode;
    peeks: Peek[];
};

const ITEMS: Item[] = [
    {
        id: "playground",
        name: "Playground",
        href: "/playground",
        line: "The little experiments I build for fun.",
        Icon: Gamepad2,
        Art: ConsoleArt,
        peeks: [
            {
                src: "/assets/playground/haloe-card.png",
                w: 2482,
                h: 3162,
                x: -128,
                y: -128,
                r: -7,
                width: 118,
            },
            {
                src: "/assets/playground/pixel-buddy-poster.jpg",
                w: 1920,
                h: 1150,
                x: 46,
                y: -168,
                r: 3,
                width: 210,
            },
            {
                src: "/assets/playground/mood-poster.jpg",
                w: 1300,
                h: 1740,
                x: 158,
                y: -78,
                r: 7,
                width: 100,
            },
            {
                src: "/assets/playground/espresso.png",
                w: 1544,
                h: 1544,
                x: -10,
                y: -58,
                r: -3,
                width: 92,
            },
        ],
    },
    {
        id: "about",
        name: "About",
        href: "/about",
        line: "My journey and my interests, beyond the screen.",
        Icon: Brush,
        Art: PolaroidArt,
        peeks: [
            {
                src: "/assets/about/desk-now.jpg",
                w: 1125,
                h: 1420,
                x: -122,
                y: -122,
                r: -6,
                width: 124,
            },
            {
                src: "/assets/about/devfest-group.jpg",
                w: 1400,
                h: 1050,
                x: 50,
                y: -160,
                r: 3,
                width: 200,
            },
            {
                src: "/assets/about/acrylic-cat-croc.jpg",
                w: 1125,
                h: 1000,
                x: 168,
                y: -96,
                r: 7,
                width: 128,
            },
            {
                src: "/assets/about/painting-setup.jpg",
                w: 1179,
                h: 1266,
                x: -222,
                y: 30,
                r: -9,
                width: 112,
            },
            {
                src: "/assets/about/github-contributions.jpg",
                w: 554,
                h: 316,
                x: 206,
                y: 50,
                r: 8,
                width: 140,
            },
        ],
    },
];

const SPRING = { type: "spring" as const, stiffness: 420, damping: 24, mass: 0.8 };

function PeekCard({
    p,
    i,
    open,
    reduce,
}: {
    p: Peek;
    i: number;
    open: boolean;
    reduce: boolean | null;
}) {
    const h = (p.width * p.h) / p.w;
    return (
        <motion.div
            className="absolute rounded-[10px] bg-white p-1.5 shadow-[0_18px_40px_-16px_rgba(40,25,10,0.45),0_2px_6px_-2px_rgba(40,25,10,0.2)]"
            style={{ width: p.width + 12, left: p.x - (p.width + 12) / 2, top: p.y - (h + 12) / 2 }}
            initial={{
                x: -p.x,
                y: -p.y + 60,
                scale: 0.15,
                rotate: 0,
                opacity: 0,
                filter: "blur(6px)",
            }}
            animate={
                open
                    ? {
                          x: 0,
                          y: 0,
                          scale: 1,
                          rotate: p.r,
                          opacity: 1,
                          filter: "blur(0px)",
                          transition: reduce ? { duration: 0 } : { ...SPRING, delay: i * 0.03 },
                      }
                    : {
                          x: -p.x,
                          y: -p.y + 60,
                          scale: 0.15,
                          rotate: 0,
                          opacity: 0,
                          filter: "blur(6px)",
                          transition: { duration: reduce ? 0 : 0.24, ease: [0.4, 0, 1, 1] },
                      }
            }
        >
            <Image
                src={p.src}
                alt=""
                width={p.width * 2}
                height={h * 2}
                className="block h-auto w-full rounded-[6px]"
            />
            {p.caption && (
                <span
                    className={`${hand.className} block px-1 pt-1.5 pb-0.5 text-center text-[15px] leading-tight text-[#2B2A28]`}
                >
                    {p.caption}
                </span>
            )}
        </motion.div>
    );
}

function Tile({ item }: { item: Item }) {
    return (
        <span className="block px-2">
            <item.Art />
        </span>
    );
}

function Pill({ item, hidden }: { item: Item; hidden?: boolean }) {
    return (
        <Link
            href={item.href}
            className="skeu group/pill inline-flex items-center gap-3 rounded-full py-2.5 pr-5 pl-4 text-[15px] text-head"
            style={{ visibility: hidden ? "hidden" : "visible" }}
        >
            <item.Icon aria-hidden="true" className="size-5 text-[#7a5236]" strokeWidth={1.8} />
            {item.name}
            <span
                aria-hidden="true"
                className="text-[#d9472f] transition-transform duration-300 group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-0.5"
            >
                ↗
            </span>
        </Link>
    );
}

// The cards fan out right where the tile sits: no cloned tile in a portal, so the art never
// restarts its idle loop or jumps, and everything scrolls with the page.
function Entry({
    item,
    active,
    dimmed,
    onOpen,
    onClose,
    busy,
}: {
    item: Item;
    active: boolean;
    dimmed: boolean;
    onOpen: () => void;
    onClose: () => void;
    busy: () => boolean;
}) {
    const reduce = useReducedMotion();
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const cancel = () => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = null;
    };
    useEffect(() => cancel, []);
    const [scale, setScale] = useState(1);
    useEffect(() => {
        const fit = () => setScale(Math.min(1, (window.innerWidth - 24) / 580));
        fit();
        window.addEventListener("resize", fit);
        return () => window.removeEventListener("resize", fit);
    }, []);

    return (
        <li
            className={`relative grid justify-items-center gap-4 transition-[opacity,filter] duration-300 ${
                active ? "z-20" : "z-0"
            } ${dimmed ? "opacity-30 blur-[2px]" : ""}`}
            onMouseEnter={() => {
                cancel();
                if (busy()) return;
                timer.current = setTimeout(() => !busy() && onOpen(), 120);
            }}
            onMouseLeave={() => {
                cancel();
                onClose();
            }}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 h-0 w-0"
                style={{ transform: `scale(${scale})`, transformOrigin: "0 0" }}
            >
                {item.peeks.map((p, i) => (
                    <PeekCard key={p.src} p={p} i={i} open={active} reduce={reduce} />
                ))}
            </div>
            <motion.span
                className="relative z-10 block w-full max-w-[330px]"
                animate={{ y: active ? -4 : 0 }}
                transition={reduce ? { duration: 0 } : SPRING}
            >
                <Link
                    href={item.href}
                    aria-label={`View ${item.name}`}
                    onClick={(e) => {
                        if (window.matchMedia("(hover: none)").matches && !active) {
                            e.preventDefault();
                            onOpen();
                        }
                    }}
                    className="block"
                >
                    <Tile item={item} />
                </Link>
            </motion.span>
            <span className="relative z-10">
                <Pill item={item} />
            </span>
            <motion.span
                aria-hidden={!active}
                className="printed pointer-events-none absolute top-full left-1/2 mt-3 w-max max-w-[28ch] -translate-x-1/2 text-sm text-pretty"
                initial={false}
                animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: reduce ? 0 : 0.22, delay: active && !reduce ? 0.08 : 0 }}
            >
                {item.line}
            </motion.span>
        </li>
    );
}

export function BeyondWork() {
    const [active, setActive] = useState<string | null>(null);
    const list = useRef<HTMLUListElement>(null);
    const [warm, setWarm] = useState(false);

    // While the page is scrolling, a tile passing under a still cursor must not open, and an
    // open one closes. Scrolling counts as "busy" until 160ms after the last scroll event.
    const scrolling = useRef(false);
    useEffect(() => {
        let t: ReturnType<typeof setTimeout>;
        const onScroll = () => {
            scrolling.current = true;
            setActive(null);
            clearTimeout(t);
            t = setTimeout(() => (scrolling.current = false), 160);
        };
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
        const onDown = (e: PointerEvent) => {
            if (!list.current?.contains(e.target as Node)) setActive(null);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("keydown", onKey);
        window.addEventListener("pointerdown", onDown);
        return () => {
            clearTimeout(t);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("pointerdown", onDown);
        };
    }, []);

    useEffect(() => {
        const el = list.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([e]) => {
                if (!e.isIntersecting) return;
                setWarm(true);
                io.disconnect();
            },
            { rootMargin: "800px 0px" },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const busy = useCallback(() => scrolling.current, []);
    const dimText = active ? "opacity-30 blur-[2px]" : "";

    return (
        <section aria-labelledby="beyond-title" className="pt-24 pb-12 text-center md:pb-20">
            <Reveal
                as="h2"
                id="beyond-title"
                className={`font-serif text-h2m text-balance text-head transition-[opacity,filter] duration-300 md:text-h2 ${dimText}`}
            >
                Beyond{" "}
                <span className="relative inline-block">
                    product work.
                    <svg
                        viewBox="0 0 200 14"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="absolute -bottom-2 left-[-2%] h-[10px] w-[96%] overflow-visible text-[#c23a2b] dark:text-[#ec7a62]"
                    >
                        <motion.path
                            d="M2 9 C 50 3, 120 2, 198 8"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ once: true, amount: 0.8 }}
                            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        />
                    </svg>
                    <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="absolute -top-2 -right-6 size-5 overflow-visible text-[#c23a2b] dark:text-[#ec7a62]"
                    >
                        {["M8 14 L15 4", "M11 19 L21 16"].map((d, i) => (
                            <motion.path
                                key={d}
                                d={d}
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                initial={{ pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                viewport={{ once: true, amount: 0.8 }}
                                transition={{ duration: 0.25, delay: 0.8 + i * 0.15 }}
                            />
                        ))}
                    </svg>
                </span>
            </Reveal>
            <Reveal>
                <p
                    className={`printed mx-auto mt-5 max-w-[60ch] text-balance transition-[opacity,filter] duration-300 ${dimText}`}
                >
                    The other side of my design life: my journey, my interests, and the little
                    experiments I build for fun.
                </p>
            </Reveal>

            <Reveal>
                <ul
                    ref={list}
                    className="mt-12 grid grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 sm:gap-8"
                >
                    {ITEMS.map((item) => (
                        <Entry
                            key={item.id}
                            item={item}
                            active={active === item.id}
                            dimmed={active !== null && active !== item.id}
                            onOpen={() => setActive(item.id)}
                            onClose={() => setActive((a) => (a === item.id ? null : a))}
                            busy={busy}
                        />
                    ))}
                </ul>
            </Reveal>
            {warm && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed top-0 left-0 size-px overflow-hidden opacity-0"
                >
                    {ITEMS.flatMap((it) => it.peeks).map((p) => (
                        <Image
                            key={p.src}
                            src={p.src}
                            alt=""
                            width={p.width * 2}
                            height={((p.width * p.h) / p.w) * 2}
                            loading="eager"
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
