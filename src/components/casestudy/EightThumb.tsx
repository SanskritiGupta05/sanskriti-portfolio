"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const DIR = "/assets/cases/eight/thumb";

const SCREENS = ["screen-1-welcome-v1", "screen-2-home-v1", "screen-3-balance-v1"];

const QUAD: [number, number][] = [
    [0.66701, 0.12775],
    [0.89092, 0.03598],
    [0.89092, 1.0864],
    [0.66701, 1.08861],
];

const SPARKLES = [
    { left: 34.62, top: 13.24, width: 2.442, delay: 0 },
    { left: 34.1, top: 12.05, width: 1.045, delay: 700 },
    { left: 56.18, top: 60.49, width: 2.783, delay: 350 },
    { left: 57.91, top: 64.77, width: 1.045, delay: 1050 },
];

const LOOP = 5200;
const FADE = 200;

const screenKeyframes = SCREENS.map((_, i) => {
    const at = ((i + 1) * 100) / (SCREENS.length + 1);
    const done = at + (FADE / LOOP) * 100;
    return `@keyframes et-screen-${i} {
    0%, ${at.toFixed(2)}% { opacity: 0; }
    ${done.toFixed(2)}%, 97% { opacity: 1; }
    100% { opacity: 0; }
}
.et-on .et-screen-${i} { animation: et-screen-${i} ${LOOP}ms linear 500ms infinite both; }`;
}).join("\n");

const CSS = `
@keyframes et-card-in {
    0% { transform: translateY(-14%) rotate(-4deg); opacity: 0; }
    100% { transform: translateY(0) rotate(0deg); opacity: 1; }
}
@keyframes et-card-float {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-2.5%) rotate(-1.5deg); }
}
@keyframes et-twinkle {
    0%, 100% { transform: scale(0.6) rotate(0deg); opacity: 0.35; }
    50% { transform: scale(1) rotate(20deg); opacity: 1; }
}
.et-card, .et-screen { opacity: 0; }
.et-on .et-card {
    opacity: 1;
    animation: et-card-in 450ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.et-on .et-card-body {
    transform-origin: 50% 80%;
    animation: et-card-float 2400ms ease-in-out 450ms infinite;
}
.et-on .et-sparkle { animation: et-twinkle 1200ms ease-in-out infinite both; }
${screenKeyframes}
@media (prefers-reduced-motion: reduce) {
    .et-card { opacity: 1; }
    .et-on .et-card, .et-on .et-card-body, .et-on .et-sparkle, .et-on .et-screen {
        animation: none;
    }
}
`;

function quadMatrix(w: number, h: number, W: number, H: number) {
    const [p0, p1, p2, p3] = QUAD.map(([x, y]) => [x * W, y * H]);
    const [x0, y0] = p0;
    const [x1, y1] = p1;
    const [x2, y2] = p2;
    const [x3, y3] = p3;
    const dx1 = x1 - x2;
    const dx2 = x3 - x2;
    const dx3 = x0 - x1 + x2 - x3;
    const dy1 = y1 - y2;
    const dy2 = y3 - y2;
    const dy3 = y0 - y1 + y2 - y3;
    const den = dx1 * dy2 - dx2 * dy1;
    const g = (dx3 * dy2 - dx2 * dy3) / den;
    const k = (dx1 * dy3 - dx3 * dy1) / den;
    const a = x1 - x0 + g * x1;
    const b = x3 - x0 + k * x3;
    const d = y1 - y0 + g * y1;
    const e = y3 - y0 + k * y3;
    const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1];
    return `matrix3d(${m.map((v) => +v.toFixed(8)).join(",")})`;
}

const SW = 700;
const SH = 1517;

export function EightThumb({
    className = "",
    sizes = "(min-width: 768px) 280px, 384px",
}: {
    className?: string;
    sizes?: string;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const [on, setOn] = useState(false);
    const [matrix, setMatrix] = useState<string | null>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), {
            threshold: 0.35,
        });
        io.observe(el);
        const ro = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;
            if (width) setMatrix(quadMatrix(SW, SH, width, height));
        });
        ro.observe(el);
        return () => {
            io.disconnect();
            ro.disconnect();
        };
    }, []);

    return (
        <span
            ref={ref}
            className={`relative block aspect-[1440/976] w-full overflow-hidden ${on ? "et-on" : ""} ${className}`}
        >
            <style>{CSS}</style>
            <Image src={`${DIR}/bg-v1.webp`} alt="" fill sizes={sizes} className="object-cover" />
            {matrix && (
                <span
                    className="absolute top-0 left-0 block"
                    style={{
                        width: SW,
                        height: SH,
                        transform: matrix,
                        transformOrigin: "0 0",
                    }}
                >
                    {SCREENS.map((name, i) => (
                        <span
                            key={name}
                            className={`et-screen et-screen-${i} absolute inset-0 block`}
                        >
                            <Image
                                src={`${DIR}/${name}.webp`}
                                alt=""
                                width={SW}
                                height={SH}
                                sizes="(min-width: 768px) 120px, 160px"
                                className="block size-full"
                            />
                        </span>
                    ))}
                </span>
            )}
            {SPARKLES.map((p) => (
                <span
                    key={`${p.left}-${p.top}`}
                    className="et-sparkle absolute block"
                    style={{
                        left: `${p.left}%`,
                        top: `${p.top}%`,
                        width: `${p.width}%`,
                        animationDelay: `${p.delay}ms`,
                    }}
                >
                    <Image
                        src={`${DIR}/sparkle-v1.webp`}
                        alt=""
                        width={164}
                        height={171}
                        sizes="24px"
                        className="block h-auto w-full"
                    />
                </span>
            ))}
            <span
                className="et-card absolute block"
                style={{ left: "33.9%", top: "17.268%", width: "24.624%" }}
            >
                <span className="et-card-body block">
                    <Image
                        src={`${DIR}/card-v1.webp`}
                        alt=""
                        width={1000}
                        height={1288}
                        sizes="(min-width: 768px) 80px, 110px"
                        className="block h-auto w-full"
                    />
                </span>
            </span>
        </span>
    );
}
