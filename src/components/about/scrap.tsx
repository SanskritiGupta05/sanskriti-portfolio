import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { Doodle } from "./doodles";
import { Leaf, type Stock, Torn } from "./leaf";
import { Pin } from "./paper";

const vars = (v: Record<string, number>) => v as CSSProperties;

type Timing = { at?: number; out?: number };

export function Scene({
    hold,
    label,
    film,
    n,
    back,
    doodles = [],
    text,
    children,
}: {
    hold: number;
    label: string;
    film?: boolean;
    n: number;
    back?: Stock;
    doodles?: [name: string, x: number, y: number, w: number][];
    text: ReactNode;
    children: ReactNode;
}) {
    return (
        <section
            aria-labelledby={label}
            data-hold={hold}
            className={`scene ${film ? "scene-film" : ""}`}
        >
            <Leaf n={n} />
            <div className="scene-text">{text}</div>
            <div className="scene-show">
                {back && (
                    <div className="backing">
                        <Torn stock={back} other={n % 2 === 0} tilt={n % 2 ? 2.5 : -2.5}>
                            <div className="aspect-[7/6]" />
                        </Torn>
                    </div>
                )}
                {doodles.map(([name, x, y, w]) => (
                    <div
                        key={name}
                        className="scene-doodle"
                        style={vars({ "--x": x, "--y": y, "--w": w })}
                    >
                        <Doodle name={name} />
                    </div>
                ))}
                {children}
            </div>
        </section>
    );
}

export function Line({ at = 0, children }: { at?: number; children: ReactNode }) {
    return (
        <div
            data-at={at}
            data-on={at ? undefined : ""}
            className="swap"
            style={vars({ "--step": Math.round(at * 10) })}
        >
            {children}
        </div>
    );
}

const STOCKS: Stock[] = ["lined", "kraft", "grid", "pink", "blue"];

type NoteProps = {
    at?: number;
    as?: "h2" | "p";
    id?: string;
    title: ReactNode;
    sub?: ReactNode;
    steps?: ReactNode[];
    children?: ReactNode;
};

export function Note({ at = 0, as: Tag = "p", id, title, sub, steps, children }: NoteProps) {
    const n = Math.round(at);
    return (
        <Torn
            stock={STOCKS[n % STOCKS.length]}
            other={n % 2 === 1}
            tilt={n % 2 ? 1.2 : -1.2}
            className="note"
        >
            <Tag id={id} className="story">
                {title}
            </Tag>
            {sub && <p className="say-sub">{sub}</p>}
            {steps && (
                <div className="steps">
                    {steps.map((p, i) => (
                        <p
                            key={i}
                            data-at={i}
                            data-on={i ? undefined : ""}
                            className="say-sub swap"
                        >
                            {p}
                        </p>
                    ))}
                </div>
            )}
            {children}
        </Torn>
    );
}

export function Say(props: NoteProps) {
    return (
        <Line at={props.at}>
            <Note {...props} />
        </Line>
    );
}

export function Cue({
    at = 0,
    out,
    x = 0,
    y = 0,
    w = 520,
    kind,
    children,
}: Timing & { x?: number; y?: number; w?: number; kind?: "deal" | "slide"; children: ReactNode }) {
    return (
        <div
            data-in={at}
            data-out={out}
            data-kind={kind}
            className="cue"
            style={vars({ "--x": x, "--y": y, "--w": w, "--step": Math.round(at * 10) })}
        >
            {children}
        </div>
    );
}

const lift =
    "transition-[scale,rotate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:scale-[1.03] [@media(hover:hover)]:hover:rotate-0 motion-reduce:transition-none";

export function Tape({ color }: { color: string }) {
    return (
        <span
            aria-hidden="true"
            className="tape"
            style={{
                background: `repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0 2px, transparent 2px 5px), linear-gradient(rgba(255,255,255,0.3), transparent 30% 75%, rgba(60,40,20,0.14)), ${color}`,
            }}
        />
    );
}

export function Snap({
    src,
    alt,
    caption,
    tilt = 0,
    tape,
    eager,
    ...cue
}: Timing & {
    x: number;
    y: number;
    w: number;
    src: StaticImageData;
    alt: string;
    caption?: string;
    tilt?: number;
    tape?: string;
    eager?: boolean;
    kind?: "slide";
}) {
    return (
        <Cue {...cue}>
            <figure className={`print ${lift}`} style={{ rotate: `${tilt}deg` }}>
                {tape ? <Tape color={tape} /> : <Pin />}
                <Image
                    src={src}
                    alt={alt}
                    sizes={`(min-width: 768px) ${Math.round(cue.w * 1.1)}px, ${Math.round(cue.w / 5.2)}vw`}
                    loading={eager ? "eager" : "lazy"}
                    className="block h-auto w-full bg-[#ece7de]"
                />
                {caption && <figcaption className="caption">{caption}</figcaption>}
            </figure>
        </Cue>
    );
}

export function Card({
    at,
    id,
    color,
    tilt,
    label,
    title,
    sub,
}: {
    at: number;
    id?: string;
    color: string;
    tilt: number;
    label: string;
    title: string;
    sub: ReactNode;
}) {
    return (
        <Cue at={at} kind="deal">
            <div
                className="card flex min-h-[168px] flex-col p-[max(14px,calc(22*var(--u)))] text-[#1c1b19] md:min-h-[calc(270*var(--f))]"
                style={{ backgroundColor: color, rotate: `${tilt}deg` }}
            >
                <p className="mb-2 text-[13px] md:mb-4">{label}</p>
                <h2
                    id={id}
                    className="mb-2 font-serif text-[max(21px,calc(29*var(--f)))] leading-tight tracking-[-0.02em]"
                >
                    {title}
                </h2>
                <p className="text-[max(15px,calc(17*var(--f)))] leading-[1.5]">{sub}</p>
            </div>
        </Cue>
    );
}

export function Film({ frames }: { frames: { src: StaticImageData; alt: string }[] }) {
    const holes = (
        <span
            aria-hidden="true"
            className="block h-[calc(18*var(--u))] bg-[repeating-linear-gradient(90deg,#f4efe6_0_13px,transparent_13px_26px)]"
        />
    );
    return (
        <div className="reel bg-[#151412] shadow-[0_18px_28px_-18px_rgba(40,30,20,0.8)]">
            <div className="grid gap-[calc(11*var(--u))] py-[calc(10*var(--u))]">
                {holes}
                <div className="film-frames gap-[calc(14*var(--u))] px-[calc(14*var(--u))]">
                    {frames.map((f) => (
                        <Image
                            key={f.alt}
                            data-frame=""
                            src={f.src}
                            alt={f.alt}
                            sizes="(min-width: 768px) 420px, 80vw"
                            className="w-auto max-w-none rounded-[5px] bg-[#2b2a28]"
                        />
                    ))}
                </div>
                {holes}
            </div>
        </div>
    );
}
