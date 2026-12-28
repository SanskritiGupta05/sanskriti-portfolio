"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const W = 42;
const H = 38;
const CX = 21;
const FLOOR = 36;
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
    const raw = (x: number, y: number) => inside(x + 0.5, y + 0.5);
    const run = (x: number, y: number, dx: number, dy: number) => {
        let n = 1;
        while (n < 5 && raw(x + dx * n, y + dy * n)) n++;
        return n;
    };
    const at = (x: number, y: number) =>
        raw(x, y) &&
        run(x, y, 1, 0) + run(x, y, -1, 0) > 5 &&
        run(x, y, 0, 1) + run(x, y, 0, -1) > 5;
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

function draw(look: Look, tilt: number) {
    const g: Grid = Array.from({ length: H }, () => Array<Cell>(W).fill(null));
    const cos = Math.cos((tilt * Math.PI) / 180);
    const sin = Math.sin((tilt * Math.PI) / 180);
    const leaning = (cy: number, rx: number, ry: number) => (x: number, y: number) => {
        const dx = x - CX;
        const dy = y - FLOOR;
        return (
            y <= FLOOR && inEllipse(dx * cos + dy * sin, dy * cos - dx * sin, 0, cy - FLOOR, rx, ry)
        );
    };
    const stamp = (rows: string[], x0: number, y0: number, key: Record<string, string>) => {
        const mx = x0 + rows[0].length / 2;
        const my = y0 + rows.length / 2 - FLOOR;
        const ox = Math.round(CX + mx * cos - my * sin - rows[0].length / 2);
        const oy = Math.round(FLOOR + mx * sin + my * cos - rows.length / 2);
        rows.forEach((row, y) =>
            [...row].forEach((c, x) => {
                if (key[c] && g[oy + y]?.[ox + x]) g[oy + y][ox + x] = key[c];
            }),
        );
    };

    paint(g, leaning(20, 15.8, 18.6), { base: C.red, hi: C.redHi, shade: C.redShade });
    paint(g, leaning(15.5, 11.6, 9.6), { base: C.face, hi: C.faceHi, shade: C.faceShade });
    const ink = { "#": C.ink, w: C.white };
    stamp(flip(BROW), -8, 8, ink);
    stamp(BROW, 2, 8, ink);
    stamp(EYES[look], -8, 12, ink);
    stamp(EYES[look], 2, 12, ink);
    stamp(["bb"], -9, 19, { b: C.blush });
    stamp(["bb"], 7, 19, { b: C.blush });
    stamp(MOUTH, -3, 20, ink);
    stamp(BELLY, -6, 28, { g: C.gold, s: C.goldShade });

    const paths = new Map<string, string>();
    g.forEach((row, y) => {
        for (let x = 0; x < W; x++) {
            const c = row[x];
            if (!c) continue;
            let end = x + 1;
            while (row[end] === c) end++;
            const w = end - x + 0.02;
            paths.set(c, `${paths.get(c) ?? ""}M${x} ${y}h${w}v1.02h-${w}z`);
            x = end - 1;
        }
    });
    return [...paths];
}

const frames = new Map<string, ReturnType<typeof draw>>();
function frame(look: Look, tilt: number) {
    const key = `${look}${tilt}`;
    const made = frames.get(key) ?? draw(look, tilt);
    frames.set(key, made);
    return made;
}

const SWAY = [0, 3, 6, 8, 9, 8, 6, 3, 0, -3, -6, -8, -9, -8, -6, -3];
const NUDGE = [-8, -15, -12, -4, 6, 13, 9, 1, -7, -10, -5];
const BLINK_EVERY = SWAY.length * 2;

export function Daruma({ className = "", px = 2 }: { className?: string; px?: number }) {
    const still = useReducedMotion();
    const [beat, setBeat] = useState(0);
    const [nudged, setNudged] = useState(false);
    const calm = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(calm.current), []);

    useEffect(() => {
        if (still) return;
        const id = setInterval(() => setBeat((b) => b + 1), 130);
        return () => clearInterval(id);
    }, [still]);

    const nudge = () => {
        setBeat(0);
        setNudged(true);
        clearTimeout(calm.current);
        calm.current = setTimeout(() => {
            setBeat(0);
            setNudged(false);
        }, NUDGE.length * 130);
    };

    const swing = nudged ? NUDGE[Math.min(beat, NUDGE.length - 1)] : SWAY[beat % SWAY.length];
    const blinking = beat % BLINK_EVERY === 24 || beat % BLINK_EVERY === 25;
    const look: Look = nudged ? "happy" : blinking ? "blink" : "open";

    return (
        <button
            type="button"
            onClick={nudge}
            aria-label="Nudge the little pixel daruma"
            title="Give me a nudge!"
            className={`cursor-pointer transition-transform active:scale-95 ${className}`}
        >
            <svg
                viewBox={`0 0 ${W} ${H}`}
                width={W * px}
                height={H * px}
                shapeRendering="crispEdges"
                aria-hidden="true"
                className="block"
            >
                {frame(look, still ? 0 : swing).map(([c, d]) => (
                    <path key={c} d={d} fill={c} />
                ))}
            </svg>
        </button>
    );
}
