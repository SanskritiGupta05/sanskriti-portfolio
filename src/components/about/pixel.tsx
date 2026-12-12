import "./pixel.css";

import type { CSSProperties } from "react";

const PAL: Record<string, string> = {
    k: "#2b2a28",
    w: "#f4efe6",
    g: "#a9a39a",
    s: "#7ec8e3",
    b: "#4f7cc9",
    r: "#c8553b",
    p: "#f08aa0",
    y: "#f2c14e",
    o: "#e98b3a",
    e: "#6dbb6a",
    n: "#8a5a2b",
    c: "#d9d2c7",
    l: "#b99ae6",
};

type Sprite = { rows: string[]; anim?: { rows: number[]; cls: string } };

const SPRITES = {
    briefcase: {
        rows: [
            "..........y.",
            ".........yyy",
            "...kkkkkk...",
            "...k....k...",
            ".kkkkkkkkkk.",
            ".knnnnnnnnk.",
            ".knnnnnnnnk.",
            ".kkkkyykkkk.",
            ".knnnyynnnk.",
            ".knnnnnnnnk.",
            ".kkkkkkkkkk.",
            "............",
        ],
        anim: { rows: [0, 1], cls: "px-twinkle" },
    },
    computer: {
        rows: [
            "............",
            ".kkkkkkkkkk.",
            ".kwwwwwwwwk.",
            ".kwsssssswk.",
            ".kwswsssswk.",
            ".kwsssssswk.",
            ".kwwwwwwwwk.",
            ".kkkkkkkkkk.",
            "....kggk....",
            "..kkkkkkkk..",
            ".kwgwgwgwgk.",
            ".kkkkkkkkkk.",
        ],
    },
    ramen: {
        rows: [
            "...c...c....",
            "....c...c...",
            "...c...c....",
            ".........n..",
            "........n...",
            ".yyyywyynyy.",
            "kkkkkkkkkkkk",
            "krrrrrrrrrrk",
            ".krrwwrrwrk.",
            "..krrrrrrk..",
            "...kkkkkk...",
            "....kkkk....",
        ],
        anim: { rows: [0, 1, 2], cls: "px-steam" },
    },
    clapper: {
        rows: [
            "............",
            "kwwkkwwkkwwk",
            "kwwkkwwkkwwk",
            "............",
            "kkkkkkkkkkkk",
            "kwwkkwwkkwwk",
            "kkkkkkkkkkkk",
            "kkwwwwkkkkkk",
            "kkkkkkkkkkkk",
            "kkwwwwwwkkkk",
            "kkkkkkkkkkkk",
            "............",
        ],
        anim: { rows: [1, 2], cls: "px-clap" },
    },
    bot: {
        rows: [
            ".....r......",
            ".....k......",
            "..kkkkkkkk..",
            ".kwwwwwwwwk.",
            "kkwkkwwkkwkk",
            "kkwkkwwkkwkk",
            ".kwwwwwwwwk.",
            ".kwwrrrrwwk.",
            ".kwwwwwwwwk.",
            "..kkkkkkkk..",
            "...k....k...",
            "..kk....kk..",
        ],
        anim: { rows: [4, 5], cls: "px-blink" },
    },
    palette: {
        rows: [
            "............",
            "...kkkkkk...",
            "..kwwwwwwk..",
            ".kwrwwwbwwk.",
            ".kwwwwwwwwk.",
            "kwywwkkwwewk",
            "kwwwk..kwwk.",
            "kwpwwkkwwwk.",
            ".kwwwwwlwk..",
            "..kkwwwwk...",
            "....kkkk....",
            "............",
        ],
    },
    pencil: {
        rows: [
            ".........kk.",
            "........kppk",
            ".......kyykk",
            "......kyyyk.",
            ".....kyyyk..",
            "....kyyyk...",
            "...kyyyk....",
            "..kyyyk.....",
            ".kwwyk......",
            ".kwwk.......",
            "kkkk........",
            "k...........",
        ],
    },
    code: {
        rows: [
            "............",
            ".kkkkkkkkkk.",
            ".krkykekkkk.",
            ".kkkkkkkkkk.",
            ".kwwwwwwwwk.",
            ".kwbbbwppwk.",
            ".kwwwyyyywk.",
            ".kwwwwoowwk.",
            ".kweeewbbwk.",
            ".kwwwwwwwwk.",
            ".kkkkkkkkkk.",
            "............",
        ],
    },
    mic: {
        rows: [
            "....kkkk....",
            "...kggggk...",
            "...kgkgkk...",
            "...kggggk...",
            "...kgkgkk...",
            "...kggggk...",
            ".k.kkkkkk.k.",
            ".k..kkkk..k.",
            "..k......k..",
            "...kkkkkk...",
            ".....kk.....",
            "...kkkkkk...",
        ],
    },
    book: {
        rows: [
            "............",
            ".kkkkkkkkk..",
            ".kbbbbbbbkk.",
            ".kbwwwwwbkwk",
            ".kbbbbbbbkwk",
            ".kbwwwbbbkwk",
            ".kbbbbbbbkwk",
            ".kbbbbbbbkwk",
            ".kbbbbbbbkwk",
            ".kkkkkkkkkwk",
            "..kwwwwwwwwk",
            "...kkkkkkkkk",
        ],
    },
    coffee: {
        rows: [
            "....c..c....",
            ".....c..c...",
            "....c..c....",
            "............",
            ".kkkkkkkk...",
            ".kwwwwwwkkk.",
            ".kwrrwwwk.k.",
            ".kwwwwwwk.k.",
            ".kwwwwwwkkk.",
            "..kwwwwk....",
            "kkkkkkkkkkk.",
            ".kkkkkkkkk..",
        ],
        anim: { rows: [0, 1, 2], cls: "px-steam" },
    },
    clay: {
        rows: [
            "....e..e....",
            "...eye.ey...",
            "....e.ye....",
            "....kkkk....",
            "...konnok...",
            "..knnnnnnk..",
            ".knonnnnonk.",
            ".knnnnnnnnk.",
            ".knnonnnonk.",
            "..knnnnnnk..",
            "...kkkkkk...",
            "............",
        ],
    },
    flower: {
        rows: [
            "............",
            ".....pp.....",
            "....pyyp....",
            "..pp.pp.pp..",
            ".pyyp..pyyp.",
            "..pp.oo.pp..",
            ".....oo.....",
            "..pp.pp.pp..",
            ".pyyp..pyyp.",
            "..pp.pp.pp..",
            "....pyyp....",
            ".....pp.....",
        ],
    },
    bloom: {
        rows: [
            "....kkkk....",
            "...kppppk...",
            ".kkkppppkkk.",
            "kpppkppkpppk",
            "kppppyyppppk",
            "kpppyyyypppk",
            "kpppyyyypppk",
            "kppppyyppppk",
            "kpppkppkpppk",
            ".kkkppppkkk.",
            "...kppppk...",
            "....kkkk....",
        ],
    },
    butterfly: {
        rows: [
            "...k....k...",
            "....k..k....",
            ".kkk.kk.kkk.",
            "kpppkkkkpppk",
            "kplypkkpylpk",
            "kplllkklllpk",
            ".kllbkkbllk.",
            "..kkkkkkkk..",
            ".kbbskksbbk.",
            ".kbyskksybk.",
            "..kbk..kbk..",
            "...k....k...",
        ],
    },
    brush: {
        rows: [
            "..........kk",
            ".........krk",
            "........krk.",
            ".......krk..",
            "......krk...",
            "...kkkgk....",
            "..kssggk....",
            ".ksssssk....",
            ".kssssk.....",
            ".ksssk......",
            "kssskk......",
            "kkkk........",
        ],
    },
    sparkle: {
        rows: [
            ".....y......",
            ".....y......",
            "....yyy.....",
            "..yyywyyy...",
            "....yyy.....",
            ".....y......",
            ".....y...y..",
            "........yyy.",
            ".........y..",
            "............",
            "............",
            "............",
        ],
        anim: { rows: [0, 1, 2, 3, 4, 5, 6, 7, 8], cls: "px-twinkle" },
    },
    heart: {
        rows: [
            "............",
            "..rr...rr...",
            ".rrrr.rrrr..",
            "rrwrrrrrrrr.",
            "rrrrrrrrrrr.",
            "rrrrrrrrrrr.",
            ".rrrrrrrrr..",
            "..rrrrrrr...",
            "...rrrrr....",
            "....rrr.....",
            ".....r......",
            "............",
        ],
    },
    phone: {
        rows: [
            "..kkkkkkkk..",
            "..kbbkkbbk..",
            "..kbbbbbbk..",
            "..kbsbbbbk..",
            "..kbbbbpbk..",
            "..kbbbpppk..",
            "..kbbbbpbk..",
            "..kbsbbbbk..",
            "..kbbbbbbk..",
            "..kbwwwwbk..",
            "..kbbbbbbk..",
            "..kkkkkkkk..",
        ],
    },
    mouse: {
        rows: [
            "............",
            "...kkkkkk...",
            "..kggkkggk..",
            ".kgggssgggk.",
            ".kgggssgggk.",
            ".kgggkkgggk.",
            ".kkkkkkkkkk.",
            ".kggggggggk.",
            ".kggggggggk.",
            ".kggggggggk.",
            "..kggggggk..",
            "...kkkkkk...",
        ],
    },
    notepad: {
        rows: [
            "............",
            ".k.k.k.k.k..",
            "kkkkkkkkkkk.",
            "krrrrrrrrrk.",
            "kwwwwwwwwwk.",
            "kwsssssswwk.",
            "kwwwwwwwwwk.",
            "kwssssssswk.",
            "kwwwwwwwwwk.",
            "kwsssswwwwk.",
            "kwwwwwwwwwk.",
            "kkkkkkkkkkk.",
        ],
    },
    sticky: {
        rows: [
            "............",
            "...kkkkkkkkk",
            "...kpppppppk",
            "kkkkkkkkkppk",
            "kyyyyyyykppk",
            "kykkkkyykppk",
            "kyyyyyyykppk",
            "kykkkyyykppk",
            "kyyyyyyykkkk",
            "kyyyyyook...",
            "kyyyyyok....",
            "kkkkkkk.....",
        ],
    },
    diary: {
        rows: [
            "..........r.",
            ".kkkkkkkkrr.",
            ".klkllllkrk.",
            ".klkllllllk.",
            ".klklyyllwk.",
            ".klkyyyylwk.",
            ".klkyyyylwk.",
            ".klklyyllwk.",
            ".klkllllllk.",
            ".klkllllllk.",
            ".kkkkkkkkkk.",
            "..kwwwwwwwk.",
        ],
    },
    sipper: {
        rows: [
            "......kk....",
            ".....kppk...",
            "....kkkk....",
            "...kbbbbk...",
            "..kkkkkkkk..",
            "..kwwwwwwk..",
            "..kwwwwwwk..",
            "..kssssssk..",
            "..kswssssk..",
            "..kswssssk..",
            "..kssssssk..",
            "...kkkkkk...",
        ],
    },
    house: {
        rows: [
            ".....kk.....",
            "....krrk....",
            "...krrrrk...",
            "..krrrrrrk..",
            ".krrrrrrrrk.",
            "kkkkkkkkkkkk",
            ".kwwwwwwwwk.",
            ".kwsswwnnwk.",
            ".kwsswwnnwk.",
            ".kwwwwwnnwk.",
            ".kwwwwwnnwk.",
            ".kkkkkkkkkk.",
        ],
    },
    face: {
        rows: [
            "...kkkkkk...",
            "..knnnnnnk..",
            ".knnnnnnnnk.",
            ".knnwwwwnnk.",
            ".knwwwwwwnk.",
            ".knwkwwkwnk.",
            ".knwwwwwwnk.",
            ".knpwkkwpnk.",
            ".knwwwwwwnk.",
            ".knnwwwwnnk.",
            "..kkkkkkkk..",
            "............",
        ],
    },
} satisfies Record<string, Sprite>;

export type PixelName = keyof typeof SPRITES;

export function shapes(rows: string[], only?: number[]) {
    const byColor = new Map<string, string>();
    rows.forEach((row, y) => {
        if (only && !only.includes(y)) return;
        for (const run of row.matchAll(/([a-z])\1*/g)) {
            const w = run[0].length + 0.02;
            const d = `M${run.index} ${y}h${w}v1.02h-${w}z`;
            byColor.set(run[1], (byColor.get(run[1]) ?? "") + d);
        }
    });
    return [...byColor].map(([c, d]) => (
        <path key={c} d={d} style={{ fill: `var(--px-${c}, ${PAL[c]})` }} />
    ));
}

const token = /(\S* ?:[a-z]+:\S*)/;

export function withPixels(text: string) {
    return text.split(token).map((part, i) => {
        if (i % 2 === 0) return part;
        const [before, name, after] = part.split(":");
        return (
            <span key={i} className="whitespace-nowrap">
                {before}
                <Pixel name={name as PixelName} />
                {after}
            </span>
        );
    });
}

export function Pixel({
    name,
    className = "size-[1.35em]",
    label,
}: {
    name: PixelName;
    className?: string;
    label?: string;
}) {
    const s: Sprite = SPRITES[name];
    const still = s.anim
        ? s.rows.map((r, y) => (s.anim!.rows.includes(y) ? ".".repeat(r.length) : r))
        : s.rows;
    return (
        <svg
            viewBox="0 0 12 12"
            shapeRendering="crispEdges"
            role={label ? "img" : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
            className={`inline-block shrink-0 align-[-0.25em] [filter:none] ${className}`}
        >
            <g className={s.anim ? undefined : `px-all px-${name}`}>{shapes(still)}</g>
            {s.anim && <g className={s.anim.cls}>{shapes(s.rows, s.anim.rows)}</g>}
        </svg>
    );
}

export type StickerProps = { name: PixelName; x: number; y: number; w: number; turn: number };

export function Sticker({ name, x, y, w, turn }: StickerProps) {
    return (
        <span
            className="sticker"
            style={{ "--x": x, "--y": y, "--w": w, rotate: `${turn}deg` } as CSSProperties}
        >
            <Pixel name={name} className="size-full" />
        </span>
    );
}
