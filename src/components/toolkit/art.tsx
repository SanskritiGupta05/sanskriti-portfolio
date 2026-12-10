// Hand-drawn line art for the Toolkit stamp board: one red ink, cherry-blossom pink as the only accent.

export const INK = "#c63a2f";
export const PAPER = "#f7efe3";
const PINK = "#f2a3b3";
const PINK_DEEP = "#d9667e";
const BARK = "#7a3b2c";

type P = { className?: string };
const line = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
};

/* ---------- small sparkles + per-tool doodles ---------- */

export function Sparkle({ className = "" }: P) {
    return (
        <svg viewBox="0 0 12 12" className={className} aria-hidden="true">
            <path
                d="M6 0c.5 3.2 1.4 4.6 6 6-4.6 1.4-5.5 2.8-6 6-.5-3.2-1.4-4.6-6-6 4.6-1.4 5.5-2.8 6-6z"
                fill="currentColor"
            />
        </svg>
    );
}

function Win({ className = "" }: P) {
    return (
        <svg viewBox="0 0 34 26" className={className} aria-hidden="true">
            <g {...line}>
                <rect x="1" y="1" width="32" height="24" rx="2.5" />
                <path d="M1 7h32M5 4h.1M8 4h.1M11 4h.1" />
                <rect x="5" y="11" width="10" height="5" rx="1" />
                <rect x="19" y="11" width="10" height="5" rx="1" />
                <rect x="5" y="18.5" width="10" height="3.5" rx="1" />
                <rect x="19" y="18.5" width="10" height="3.5" rx="1" />
            </g>
        </svg>
    );
}

function Stickies({ className = "" }: P) {
    return (
        <svg viewBox="0 0 40 30" className={className} aria-hidden="true">
            <g {...line}>
                <g transform="rotate(-10 9 18)">
                    <rect x="1" y="10" width="15" height="15" fill={PAPER} />
                    <path d="M5 19c1.5 2 5 2 6.5 0M6 15.5h.1M10.5 15.5h.1" />
                </g>
                <g transform="rotate(12 30 18)">
                    <rect x="23" y="11" width="15" height="15" fill={PAPER} />
                    <path d="M27 20c1.5 1.6 5 1.6 6.5 0M28 16.5h.1M32.5 16.5h.1" />
                </g>
                <rect x="12" y="2" width="16" height="16" fill={PAPER} />
                <path d="M16 11c1.7 2.2 5.3 2.2 7 0M17 7h.1M22.5 7h.1" />
            </g>
        </svg>
    );
}

function Brush({ className = "" }: P) {
    return (
        <svg viewBox="0 0 20 34" className={className} aria-hidden="true">
            <g {...line}>
                <path d="M17 2 9 19" strokeWidth="2.2" />
                <path
                    d="M8 18.5c-3 .5-5 3-5 6.5 0 3-1.5 5-2 6 4 0 9-2 9.5-7.5.2-2.2-.8-4-2.5-5z"
                    fill="currentColor"
                    fillOpacity=".15"
                />
            </g>
        </svg>
    );
}

function PenNib({ className = "" }: P) {
    return (
        <svg viewBox="0 0 30 34" className={className} aria-hidden="true">
            <g {...line}>
                <path d="M3 4h24M15 4v7" />
                <rect x="1" y="2" width="4" height="4" fill={PAPER} />
                <rect x="25" y="2" width="4" height="4" fill={PAPER} />
                <path d="M15 11c-4 5-6 9-6 13l6 8 6-8c0-4-2-8-6-13z" fill={PAPER} />
                <path d="M15 20v6M15 26h.1" />
                <path d="M11 27.5h8" />
            </g>
        </svg>
    );
}

function Cards({ className = "" }: P) {
    return (
        <svg viewBox="0 0 34 28" className={className} aria-hidden="true">
            <g {...line}>
                <rect
                    x="9"
                    y="1"
                    width="23"
                    height="18"
                    rx="1.5"
                    transform="rotate(8 20 10)"
                    fill={PAPER}
                />
                <rect
                    x="5"
                    y="4"
                    width="23"
                    height="18"
                    rx="1.5"
                    transform="rotate(4 16 13)"
                    fill={PAPER}
                />
                <rect x="1" y="8" width="23" height="18" rx="1.5" fill={PAPER} />
                <path d="M10 13v8l6-4z" fill="currentColor" />
            </g>
        </svg>
    );
}

function Terminal({ className = "" }: P) {
    return (
        <svg viewBox="0 0 34 26" className={className} aria-hidden="true">
            <rect x="1" y="1" width="32" height="24" rx="2.5" fill="currentColor" />
            <path d="M1 7h32" stroke={PAPER} strokeWidth="1" />
            <g
                fill="none"
                stroke={PAPER}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M7 12l4 3-4 3M14 19h8" />
            </g>
        </svg>
    );
}

function Sheets({ className = "" }: P) {
    return (
        <svg viewBox="0 0 30 30" className={className} aria-hidden="true">
            <g {...line}>
                <path d="M8 4h15l5 5v19H8z" fill={PAPER} transform="rotate(8 18 16)" />
                <path d="M3 3h15l5 5v20H3z" fill={PAPER} />
                <path d="M18 3v5h5M7 12h11M7 16h11M7 20h11M7 24h7" />
            </g>
        </svg>
    );
}

function Brackets({ className = "" }: P) {
    return (
        <svg viewBox="0 0 30 24" className={className} aria-hidden="true">
            <g {...line} strokeWidth="1.8">
                <path d="M9 7l-6 5 6 5M21 7l6 5-6 5M17 4l-4 16" />
                <path d="M22 1l2-1M26 3l2-1" strokeWidth="1.3" />
            </g>
        </svg>
    );
}

function Books({ className = "" }: P) {
    return (
        <svg viewBox="0 0 34 26" className={className} aria-hidden="true">
            <g {...line}>
                <rect x="2" y="17" width="30" height="7" rx="1" fill={PAPER} />
                <rect
                    x="5"
                    y="10"
                    width="25"
                    height="7"
                    rx="1"
                    fill={PAPER}
                    transform="rotate(-3 17 13)"
                />
                <rect
                    x="3"
                    y="3"
                    width="26"
                    height="7"
                    rx="1"
                    fill={PAPER}
                    transform="rotate(2 16 6)"
                />
                <path d="M6 20.5h3M9 13.5h3M7 6.5h3" />
            </g>
        </svg>
    );
}

export function Cloud({ className = "" }: P) {
    return (
        <svg viewBox="0 0 60 26" className={className} aria-hidden="true">
            <g {...line}>
                <path
                    d="M4 22h50c4 0 5-5 1-6-1-5-7-6-10-3-1-6-9-9-14-4-3-4-11-3-11 3-5-1-9 2-8 6-4 0-5 4-1 4z"
                    fill={PAPER}
                />
                <path d="M24 13c2-2 5-2 7 0M14 17c2-2 4-2 6-1" />
            </g>
        </svg>
    );
}

export const DOODLE: Record<string, React.ReactNode> = {
    Figma: <Win className="w-9" />,
    FigJam: <Stickies className="w-11" />,
    Photoshop: <Brush className="h-9" />,
    Illustrator: <PenNib className="h-9" />,
    Jitter: <Cards className="w-10" />,
    "Claude Code": <Terminal className="w-9" />,
    Notion: <Sheets className="w-8" />,
    JavaScript: <Brackets className="w-8" />,
    GitHub: <Books className="w-9" />,
    Vercel: <Cloud className="w-11" />,
};

/* ---------- category-tile motifs (drawn in paper on red) ---------- */

export function Seigaiha({ className = "" }: P) {
    return (
        <svg className={className} aria-hidden="true">
            <defs>
                <pattern id="seigaiha" width="24" height="12" patternUnits="userSpaceOnUse">
                    {[
                        [0, 6],
                        [24, 6],
                        [12, 12],
                    ].map(([cx, cy]) => (
                        <g key={`${cx}-${cy}`}>
                            {[11, 8, 5, 2].map((r) => (
                                <circle
                                    key={r}
                                    cx={cx}
                                    cy={cy}
                                    r={r}
                                    fill={INK}
                                    stroke={PAPER}
                                    strokeOpacity=".55"
                                    strokeWidth="1"
                                />
                            ))}
                        </g>
                    ))}
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#seigaiha)" />
        </svg>
    );
}

function Blossom({
    x,
    y,
    r = 1,
    fill = PAPER,
    center = INK,
}: {
    x: number;
    y: number;
    r?: number;
    fill?: string;
    center?: string;
}) {
    return (
        <g transform={`translate(${x} ${y}) scale(${r})`}>
            {[0, 72, 144, 216, 288].map((a) => (
                <path
                    key={a}
                    d="M0 0C-3.4-2.6-3.6-7.4-1.2-9L0-7.8 1.2-9C3.6-7.4 3.4-2.6 0 0z"
                    fill={fill}
                    transform={`rotate(${a})`}
                />
            ))}
            <circle r="1.4" fill={center} />
        </g>
    );
}

export function SakuraMotif({ className = "" }: P) {
    return (
        <svg viewBox="0 0 80 60" className={className} aria-hidden="true">
            <path
                d="M80 6C64 10 52 18 44 30M60 13c-2 6-1 10 2 14"
                fill="none"
                stroke={PAPER}
                strokeWidth="1.6"
                strokeLinecap="round"
            />
            <Blossom x={42} y={30} r={1.5} />
            <Blossom x={62} y={28} r={1.1} />
            <Blossom x={68} y={10} r={1} />
            <Blossom x={28} y={44} r={0.8} />
        </svg>
    );
}

export function BambooMotif({ className = "" }: P) {
    return (
        <svg viewBox="0 0 60 80" className={className} aria-hidden="true">
            <g fill="none" stroke={PAPER} strokeWidth="1.6" strokeLinecap="round">
                <path d="M40 0v80M48 8v72M40 22h3M40 46h3M48 30h3M48 58h3" />
            </g>
            <g fill={PAPER}>
                {[
                    [40, 22, -40],
                    [40, 22, -70],
                    [48, 30, 30],
                    [40, 46, -55],
                    [48, 58, 40],
                ].map(([x, y, a]) => (
                    <path
                        key={`${x}${y}${a}`}
                        d="M0 0c4-2 14-2 20 0-6 2-16 2-20 0z"
                        transform={`translate(${x} ${y}) rotate(${a})`}
                    />
                ))}
            </g>
        </svg>
    );
}

export function ToriiMotif({ className = "" }: P) {
    return (
        <svg viewBox="0 0 70 50" className={className} aria-hidden="true">
            <g fill={PAPER}>
                <path d="M2 6c12 3 54 3 66 0l-1 5c-12 2-52 2-64 0z" />
                <rect x="8" y="16" width="54" height="3.5" />
                <rect x="33" y="11" width="4" height="6" />
                <rect x="15" y="11" width="4.5" height="39" />
                <rect x="50.5" y="11" width="4.5" height="39" />
            </g>
        </svg>
    );
}

export function LanternMotif({ className = "" }: P) {
    return (
        <svg viewBox="0 0 30 50" className={className} aria-hidden="true">
            <g fill="none" stroke={PAPER} strokeWidth="1.5" strokeLinecap="round">
                <path d="M15 0v6M10 6h10M10 42h10M15 42v6" />
                <path d="M10 8c-8 6-8 26 0 32h10c8-6 8-26 0-32z" />
                <path d="M5 16h20M4 24h22M5 32h20" strokeOpacity=".7" />
            </g>
            <circle cx="15" cy="24" r="4" fill="none" stroke={PAPER} strokeWidth="1.2" />
        </svg>
    );
}

/* ---------- scenery for the empty ends of short rows ---------- */

export function CloudScene({ className = "" }: P) {
    return (
        <svg viewBox="0 0 300 100" className={className} aria-hidden="true">
            <g {...line} strokeWidth="1.3" opacity=".75">
                <path d="M20 62h70c6 0 7-7 1-8-2-8-12-9-16-3-3-9-17-9-19 0-7-3-14 2-12 7-7 0-8 4-2 4h-22" />
                <path d="M48 52c3-3 7-3 10 0" />
                <path d="M170 34h90c6 0 7-8 0-9-2-9-14-10-18-3-4-10-20-10-23 1-8-3-16 3-13 8-8 0-10 3-36 3" />
                <path d="M226 24c4-4 9-4 12 0" />
                <path d="M190 80h56c5 0 5-6 0-6-2-6-10-6-13-2-3-6-13-5-14 1-6-1-10 3-9 5" />
                <path d="M110 86c20-4 40-4 60 0M120 92c14-3 28-3 42 0" strokeOpacity=".6" />
            </g>
        </svg>
    );
}

function Koi({ x, y, a, s = 1 }: { x: number; y: number; a: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...line} strokeWidth="1.2">
            <path d="M0 0c8-7 26-8 38-2 4 2 4 4 0 6-12 6-30 5-38-4z" fill={PAPER} />
            <path d="M0 0c-5-6-10-7-13-6 2 3 3 6 2 6s-1 3-2 6c3 1 8 0 13-6z" fill={PAPER} />
            <path d="M18 -5c1-4 4-6 7-6-1 3-2 5-3 6M18 5c1 3 3 5 6 5-1-2-2-4-2-5" />
            <path d="M8 0h.1M13 -2h.1M13 2h.1M18 0h.1M23 -2h.1M23 2h.1M28 0h.1" strokeWidth="1.6" />
            <circle cx="34" cy="0" r=".9" fill="currentColor" />
        </g>
    );
}

export function KoiScene({ className = "" }: P) {
    return (
        <svg viewBox="0 0 300 100" className={className} aria-hidden="true">
            <g {...line} strokeWidth="1.2" opacity=".6">
                <path d="M10 30c30-8 60 8 90 0s40-6 60 0M20 70c20-6 40 4 60 0M200 82c20-6 50 6 80 0" />
            </g>
            <g opacity=".8">
                <Koi x={150} y={62} a={-28} s={1.1} />
                <Koi x={210} y={34} a={20} s={1.25} />
            </g>
            <g {...line} strokeWidth="1.3" opacity=".7">
                <path d="M240 78h40c4 0 4-5 0-5-1-5-8-5-10-1-2-5-10-5-11 1-5-1-8 2-7 4" />
            </g>
        </svg>
    );
}

export function FujiScene({ className = "" }: P) {
    return (
        <svg viewBox="0 0 300 100" className={className} aria-hidden="true">
            <circle cx="190" cy="40" r="20" fill={INK} opacity=".2" />
            <path
                d="M80 98c40-6 70-30 96-58 5-5 9-5 14 0 26 28 56 52 96 58z"
                fill={INK}
                opacity=".16"
            />
            <path
                d="M80 98c40-6 70-30 96-58 5-5 9-5 14 0 26 28 56 52 96 58"
                {...line}
                strokeWidth="1.3"
            />
            <path
                d="M168 48c4 4 6 0 9 5 3-5 6 2 9-3 2 5 6 1 9 5 3-3 4-2 6-4-5-6-9-10-12-12-4-4-8-4-12 0-3 3-6 5-9 9z"
                fill={PAPER}
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinejoin="round"
            />
            <g {...line} strokeWidth="1" opacity=".45">
                <path d="M130 80h20M220 76h26M110 90h30M200 88h40" />
            </g>
            <g {...line} strokeWidth="1.2" opacity=".75">
                <path d="M14 40h50c5 0 5-6 0-6-2-6-10-7-13-2-3-7-14-6-15 1-6-1-10 3-9 5" />
                <path d="M250 22h34c4 0 4-5 0-5-1-5-8-5-10-1-2-5-10-4-10 1-4 0-6 3-4 5" />
            </g>
        </svg>
    );
}

export function SmallCloud({ className = "" }: P) {
    return (
        <svg viewBox="0 0 80 40" className={className} aria-hidden="true">
            <g {...line} strokeWidth="1.3" opacity=".7">
                <path d="M8 28h52c5 0 5-6 0-6-2-7-11-8-14-2-3-8-15-7-16 1-6-1-11 3-10 6-6-1-8 1-12 1z" />
                <path d="M30 18c3-3 7-3 10 0" />
            </g>
        </svg>
    );
}

/* ---------- header pieces ---------- */

export function Postmark({ count, className = "" }: { count: number; className?: string }) {
    return (
        <svg viewBox="0 0 200 110" className={className} aria-hidden="true" style={{ color: INK }}>
            <g {...line} strokeWidth="1.6" opacity=".7">
                {[30, 42, 54, 66].map((y) => (
                    <path key={y} d={`M96 ${y}c10-6 20 6 30 0s20-6 30 0 20 6 30 0 10-4 12-2`} />
                ))}
            </g>
            <g transform="translate(56 55) rotate(-8)">
                <circle r="50" fill={PAPER} stroke="currentColor" strokeWidth="2.4" />
                <circle
                    r="44"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                />
                <defs>
                    <path id="pm-arc" d="M-35 4a35 35 0 0 1 70 0" />
                </defs>
                <text
                    fill="currentColor"
                    fontFamily="var(--font-mono)"
                    fontSize="12"
                    fontWeight="700"
                    letterSpacing="3"
                >
                    <textPath href="#pm-arc" startOffset="50%" textAnchor="middle">
                        TOOLKIT
                    </textPath>
                </text>
                <text
                    y="2"
                    fill="currentColor"
                    fontFamily="var(--font-mono)"
                    fontSize="11"
                    fontWeight="700"
                    textAnchor="middle"
                >
                    NO.{count}
                </text>
                <path
                    d="M-30 30c10-3 18-10 26-20 3-3 5-3 8 0 8 10 16 17 26 20z"
                    fill="currentColor"
                />
                <path
                    d="M-8 16c3 2 4-1 6 2 2-3 4 1 6-1 2 2 3 1 4 0-3-4-5-6-7-7-3-2-5-1-9 6z"
                    fill={PAPER}
                />
                <path d="M-34 36h68" stroke="currentColor" strokeWidth="1.2" />
            </g>
        </svg>
    );
}

export function BrushLine({ className = "" }: P) {
    return (
        <svg
            viewBox="0 0 300 16"
            preserveAspectRatio="none"
            className={className}
            aria-hidden="true"
        >
            <path d="M2 11C60 4 150 1 298 6c-60 0-150 2-230 8C40 16 10 15 2 11z" fill={INK} />
        </svg>
    );
}

export function BlossomBranch({ className = "", flip = false }: P & { flip?: boolean }) {
    return (
        <svg
            viewBox="0 0 160 110"
            className={className}
            aria-hidden="true"
            style={flip ? { transform: "scale(-1,-1)" } : undefined}
        >
            <g fill="none" stroke={BARK} strokeLinecap="round">
                <path d="M0 8C30 14 58 26 84 46s44 30 70 34" strokeWidth="3.2" />
                <path
                    d="M40 18c6 10 8 22 6 34M84 46c-2 10 0 22 6 30M110 60c8-6 18-8 28-6"
                    strokeWidth="1.8"
                />
            </g>
            <Blossom x={46} y={52} r={1.5} fill={PINK} center={PINK_DEEP} />
            <Blossom x={90} y={76} r={1.3} fill={PINK} center={PINK_DEEP} />
            <Blossom x={66} y={30} r={1.1} fill={PINK} center={PINK_DEEP} />
            <Blossom x={138} y={54} r={1.2} fill={PINK} center={PINK_DEEP} />
            <Blossom x={118} y={80} r={0.9} fill={PINK} center={PINK_DEEP} />
            <Blossom x={22} y={22} r={1} fill={PINK} center={PINK_DEEP} />
            <circle cx="100" cy="52" r="2.4" fill={PINK_DEEP} />
            <circle cx="30" cy="34" r="2" fill={PINK_DEEP} />
        </svg>
    );
}
