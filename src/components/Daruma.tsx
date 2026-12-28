"use client";

import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const W = 34;
const H = 38;
const C = {
    line: "#7a2b22",
    red: "#dc4b3c",
    redHi: "#ef7362",
    redShade: "#b83a2e",
    face: "#fff1de",
    faceHi: "#ffffff",
    faceShade: "#f0dcc2",
    ink: "#3a2a26",
    white: "#ffffff",
    blush: "#f7a9b9",
    gold: "#f6c851",
    goldShade: "#d9a02f",
};

type Cell = string | null;
type Grid = Cell[][];
type Tone = { base: string; hi: string; shade: string };
type Look = "open" | "blink" | "happy";

const inEllipse = (x: number, y: number, cx: number, cy: number, rx: number, ry: number) =>
    ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;

function paint(g: Grid, inside: (x: number, y: number) => boolean, t: Tone, line = C.line) {
    const at = (x: number, y: number) => inside(x + 0.5, y + 0.5);
    for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
            if (!at(x, y)) continue;
            const edge = [
                [1, 0],
                [-1, 0],
                [0, 1],
                [0, -1],
            ].some(([dx, dy]) => !at(x + dx, y + dy));
            if (edge) g[y][x] = line;
            else g[y][x] = !at(x + 2, y + 2) ? t.shade : !at(x - 2, y - 2) ? t.hi : t.base;
        }
}

const stamp = (g: Grid, rows: string[], x0: number, y0: number, key: Record<string, string>) =>
    rows.forEach((row, y) =>
        [...row].forEach((c, x) => {
            if (key[c]) g[y0 + y][x0 + x] = key[c];
        }),
    );

const BROW = ["..####", "######", "##...."];
const EYE_OPEN = [".####.", "#wwww#", "#w##w#", "#w##w#", "#wwww#", ".####."];
const EYE_SHUT = ["......", "......", "......", "#....#", ".####.", "......"];
const EYE_HAPPY = ["......", "..##..", ".#..#.", "#....#", "......", "......"];
const EYES: Record<Look, string[]> = { open: EYE_OPEN, blink: EYE_SHUT, happy: EYE_HAPPY };
const MOUTH = ["#....#", ".####."];
const BELLY = [
    "g....gg....g",
    "gg..g..g..gg",
    ".ggg.gg.ggg.",
    "..g..gg..g..",
    "...gggggg...",
    ".....ss.....",
];

const flip = (rows: string[]) => rows.map((r) => [...r].reverse().join(""));

function draw(look: Look): Grid {
    const g: Grid = Array.from({ length: H }, () => Array<Cell>(W).fill(null));
    paint(g, (x, y) => y <= 36 && inEllipse(x, y, 17, 20, 15.8, 18.6), {
        base: C.red,
        hi: C.redHi,
        shade: C.redShade,
    });
    paint(g, (x, y) => inEllipse(x, y, 17, 15.5, 11.6, 9.6), {
        base: C.face,
        hi: C.faceHi,
        shade: C.faceShade,
    });
    const ink = { "#": C.ink, w: C.white };
    stamp(g, flip(BROW), 9, 8, ink);
    stamp(g, BROW, 19, 8, ink);
    stamp(g, EYES[look], 9, 12, ink);
    stamp(g, EYES[look], 19, 12, ink);
    stamp(g, ["bb"], 8, 19, { b: C.blush });
    stamp(g, ["bb"], 24, 19, { b: C.blush });
    stamp(g, MOUTH, 14, 20, ink);
    stamp(g, BELLY, 11, 28, { g: C.gold, s: C.goldShade });
    return g;
}

const LOOKS: Record<Look, Grid> = {
    open: draw("open"),
    blink: draw("blink"),
    happy: draw("happy"),
};

export function Daruma({ className = "", px = 2 }: { className?: string; px?: number }) {
    const still = useReducedMotion();
    const controls = useAnimationControls();
    const [shut, setShut] = useState(false);
    const [happy, setHappy] = useState(false);
    const calm = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(calm.current), []);

    useEffect(() => {
        if (still) return;
        let open: ReturnType<typeof setTimeout>;
        const id = setInterval(() => {
            setShut(true);
            open = setTimeout(() => setShut(false), 200);
        }, 3600);
        return () => {
            clearInterval(id);
            clearTimeout(open);
        };
    }, [still]);

    const nudge = () => {
        setHappy(true);
        clearTimeout(calm.current);
        calm.current = setTimeout(() => setHappy(false), 1300);
        if (still) return;
        controls.start({
            rotate: [0, -16, 12, -8, 5, -2, 0],
            transition: { duration: 1.1, ease: "easeInOut" },
        });
    };

    const look: Look = happy ? "happy" : shut ? "blink" : "open";

    return (
        <button
            type="button"
            onClick={nudge}
            aria-label="Nudge the little pixel daruma"
            title="Give me a nudge!"
            className={`cursor-pointer transition-transform hover:-rotate-6 active:scale-95 ${className}`}
        >
            <motion.svg
                viewBox={`0 0 ${W} ${H}`}
                width={W * px}
                height={H * px}
                shapeRendering="crispEdges"
                aria-hidden="true"
                className="block"
                style={{ originX: 0.5, originY: 0.95 }}
                animate={controls}
            >
                {LOOKS[look].flatMap((row, y) =>
                    row.map((c, x) =>
                        c ? (
                            <rect
                                key={`${x}-${y}`}
                                x={x}
                                y={y}
                                width={1.02}
                                height={1.02}
                                fill={c}
                            />
                        ) : null,
                    ),
                )}
            </motion.svg>
        </button>
    );
}
