import { Pixel } from "./pixel";

const R = 99;
const Y = 106;
const TECH = 124;
const DESIGN = 236;

const wave = (i: number, seed: number) => Math.sin(i * 12.9898 + seed * 78.233) * 0.5;
const spot = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;

function ring(cx: number, seed: number) {
    const points = Array.from({ length: 45 }, (_, i) => {
        const a = (i / 20) * Math.PI - 2.2 + seed;
        const r = R + 2.2 * Math.sin(a * 2.3 + seed * 5) + 1.4 * Math.cos(a * 0.9 + seed);
        return spot(cx + r * Math.cos(a), Y + r * Math.sin(a));
    });
    return `M${points.join("L")}`;
}

function shade(cx: number, angle: number, gap: number, seed: number) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const points: string[] = [];
    for (let i = 0, d = -R + 4; d < R - 3; i++, d += gap) {
        const half = Math.sqrt(R * R - d * d) - 2 + wave(i, seed) * 7;
        const side = i % 2 ? 1 : -1;
        const off = d + wave(i, seed + 1) * 2;
        points.push(spot(cx + side * half * c - off * s, Y + side * half * s + off * c));
    }
    return `M${points.join("L")}`;
}

function Circle({
    cx,
    at,
    color,
    angle,
}: {
    cx: number;
    at: number;
    color: string;
    angle: number;
}) {
    return (
        <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
            <path d={ring(cx, angle)} stroke="#8d8579" strokeWidth={1} opacity={0.55} />
            <path
                data-mark={at}
                data-span={0.5}
                pathLength={1}
                className="drawn"
                d={ring(cx, angle + 0.3)}
                strokeWidth={2.6}
            />
            <g opacity={0.5}>
                <path
                    data-mark={at + 0.25}
                    data-span={0.8}
                    pathLength={1}
                    className="drawn"
                    d={shade(cx, angle, 4.6, angle)}
                    strokeWidth={4.2}
                />
            </g>
            <g opacity={0.38}>
                <path
                    data-mark={at + 0.6}
                    data-span={0.7}
                    pathLength={1}
                    className="drawn"
                    d={shade(cx, angle + 0.35, 7, angle + 3)}
                    strokeWidth={3}
                />
            </g>
        </g>
    );
}

export function Venn() {
    return (
        <div
            role="img"
            aria-label="A coloured-pencil Venn diagram: tech and design overlap, and product design sits in the middle"
            className="venn-box"
        >
            <svg aria-hidden="true" viewBox="0 0 360 212" className="venn">
                <Circle cx={TECH} at={0.3} color="#1a8fe3" angle={-0.75} />
                <Circle cx={DESIGN} at={1.2} color="#f53d6b" angle={0.75} />
            </svg>
            <div aria-hidden="true" className="venn-words">
                <span data-mark={0.6} style={{ left: "21%" }}>
                    <Pixel name="computer" />
                    tech
                </span>
                <span data-mark={1.5} style={{ left: "79%" }}>
                    <Pixel name="pencil" />
                    design
                </span>
                <span data-mark={2.3} style={{ left: "50%" }}>
                    <b>
                        product
                        <br />
                        design
                    </b>
                </span>
            </div>
        </div>
    );
}
