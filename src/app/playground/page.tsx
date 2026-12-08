import type { Metadata } from "next";
import Image from "next/image";

import { BottomBlur } from "@/components/BottomBlur";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { LazyVideo } from "@/components/playground/LazyVideo";
import { Lightbox } from "@/components/playground/Lightbox";
import { type Piece, ROWS } from "@/components/playground/pieces";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
    title: "Playground · Sanskriti",
    description:
        "Products, experiments, interfaces and ideas that made their way out of Sanskriti's Figma files.",
};

const PIECES = ROWS.flat();

const FAN = ["-rotate-3 translate-y-2", "", "rotate-3 translate-y-2"];

function estimate(p: Piece, width: number) {
    if (p.kind === "screens") return width * 0.3 * (p.h / p.w) + 32;
    let h = (width - 18) * (p.h / p.w) + 18;
    if (p.kind === "video" && (p.caption || p.link)) {
        const chars = (p.caption?.length ?? 0) + (p.link ? p.link.length : 0);
        h += 12 + Math.ceil((chars * 8.4) / (width - 8)) * 20;
    }
    return h;
}

function columns(width: number) {
    const cols: Piece[][] = [[], []];
    const heights = [0, 0];
    for (const p of PIECES) {
        const c = heights[0] <= heights[1] ? 0 : 1;
        cols[c].push(p);
        heights[c] += estimate(p, width) + 32;
    }
    return cols;
}

const COLUMNS = columns(476);

function Frame({ p }: { p: Piece }) {
    if (p.kind === "screens")
        return (
            <figure
                role="group"
                aria-label={p.alt}
                className="m-0 flex justify-center gap-3 px-2 pt-2 pb-5"
            >
                {p.srcs.map((src, i) => (
                    <Image
                        key={src}
                        src={src}
                        alt=""
                        width={p.w}
                        height={p.h}
                        unoptimized
                        className={`h-auto w-[30%] max-w-[240px] rounded-[14px] shadow-[0_16px_28px_-16px_rgba(40,30,20,0.55)] md:rounded-[18px] ${FAN[i] ?? ""}`}
                    />
                ))}
            </figure>
        );
    return (
        <figure className="m-0">
            <div className="rounded-[20px] border border-line bg-bg p-2 shadow-[0_18px_36px_-26px_rgba(60,40,20,0.35)]">
                <div className="overflow-hidden rounded-[14px]">
                    {p.kind === "img" ? (
                        <Image
                            src={p.src}
                            alt={p.alt}
                            width={p.w}
                            height={p.h}
                            unoptimized
                            className="block h-auto w-full"
                        />
                    ) : (
                        <LazyVideo
                            src={p.src}
                            poster={p.src.replace(".mp4", "-poster.jpg")}
                            width={p.w}
                            height={p.h}
                            label={p.alt}
                        />
                    )}
                </div>
            </div>
            {p.kind === "video" && (p.caption || p.link) && (
                <figcaption className="mt-3 px-1 text-sm leading-5 text-pretty text-muted-foreground">
                    {p.caption}
                    {p.caption && p.link && " "}
                    {p.link && (
                        <a
                            href={p.link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-ink underline underline-offset-4 hover:text-[#c8553b] md:whitespace-nowrap"
                        >
                            {p.link.replace(/^https?:\/\//, "")} ↗
                        </a>
                    )}
                </figcaption>
            )}
        </figure>
    );
}

export default function PlaygroundPage() {
    return (
        <div className="mx-auto w-full max-w-[1000px] px-6">
            <Nav />
            <main className="pb-24">
                <header className="pt-10 pb-14 text-center">
                    <Reveal order={0}>
                        <span className="label">Playground</span>
                        <h1 className="mt-3 font-serif text-h2m text-balance text-head md:text-h2">
                            A little bit of everything
                        </h1>
                    </Reveal>
                    <Reveal order={1}>
                        <p className="printed mx-auto mt-4 max-w-[52ch] text-pretty">
                            Products, experiments, interfaces, and ideas that made their way out of
                            my Figma files.
                        </p>
                    </Reveal>
                </header>

                <div data-lightbox>
                    <div className="grid gap-8 md:hidden">
                        {PIECES.map((p) => (
                            <Reveal key={"src" in p ? p.src : p.alt}>
                                <Frame p={p} />
                            </Reveal>
                        ))}
                    </div>
                    <div className="hidden items-start gap-8 md:flex">
                        {COLUMNS.map((col, i) => (
                            <div key={i} className="flex min-w-0 flex-1 flex-col gap-8">
                                {col.map((p) => (
                                    <Reveal key={"src" in p ? p.src : p.alt}>
                                        <Frame p={p} />
                                    </Reveal>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
            <BottomBlur />
            <Lightbox />
        </div>
    );
}
