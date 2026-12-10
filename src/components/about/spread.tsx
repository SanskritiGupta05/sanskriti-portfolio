import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { Doodle } from "./doodles";
import { Pixel, type PixelName } from "./pixel";
import { Tape } from "./scrap";

type Spot = [x: number, y: number, w?: number];
type Place = { at: number; out?: number; desk: Spot; phone?: Spot };

export function Bit({
    at,
    out,
    kind = "ink",
    desk,
    phone,
    children,
}: Place & { kind?: "ink" | "memory"; children: ReactNode }) {
    const place = {
        "--x": desk[0],
        "--y": desk[1],
        "--w": desk[2],
        "--px": phone?.[0],
        "--py": phone?.[1],
        "--pw": phone?.[2],
    } as CSSProperties;
    return (
        <div
            data-in={at}
            data-out={out}
            data-kind={kind}
            className={`cue bit bit-${kind} ${phone ? "" : "bit-desk"}`}
            style={place}
        >
            {children}
        </div>
    );
}

export function Photo({
    src,
    alt,
    tilt,
    tape,
    caption,
    eager,
    ...place
}: Place & {
    src: StaticImageData;
    alt: string;
    tilt: number;
    tape?: string;
    caption?: string;
    eager?: boolean;
}) {
    return (
        <Bit kind="memory" {...place}>
            <figure className="print" style={{ rotate: `${tilt}deg` }}>
                {tape && <Tape color={tape} />}
                <Image
                    src={src}
                    alt={alt}
                    sizes={`(min-width: 768px) ${Math.round((place.desk[2] ?? 0) * 1.1)}px, 88vw`}
                    loading="eager"
                    fetchPriority={eager ? "high" : "low"}
                    placeholder="blur"
                    className="block h-auto w-full"
                />
                {caption && <figcaption className="caption">{caption}</figcaption>}
            </figure>
        </Bit>
    );
}

export function Draw({ name, turn, ...place }: Place & { name: string; turn?: number }) {
    return (
        <Bit {...place}>
            <Doodle name={name} turn={turn} />
        </Bit>
    );
}

export function Stick({ name, turn, ...place }: Place & { name: PixelName; turn: number }) {
    return (
        <Bit {...place}>
            <span aria-hidden="true" className="sticker" style={{ rotate: `${turn}deg` }}>
                <Pixel name={name} className="size-full" />
            </span>
        </Bit>
    );
}

export function Words({
    lines,
    as: Tag,
    id,
    ...place
}: Place & { lines: ReactNode[]; as: "h1" | "h2" | "h3"; id?: string }) {
    return (
        <Bit {...place}>
            <Tag id={id} className={`title ${Tag === "h1" ? "title-main" : ""}`}>
                {lines.map((line, i) => (
                    <span key={i}>{line} </span>
                ))}
            </Tag>
        </Bit>
    );
}

export function Spread({ at, out, children }: { at: number; out?: number; children: ReactNode }) {
    return (
        <div data-in={at} data-out={out} data-kind="ink" className="cue page">
            {children}
        </div>
    );
}
