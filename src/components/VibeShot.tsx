"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { drawPixels, type VibeProject } from "./VibeCard";

const COLUMNS = [6, 10, 17, 30, 60, 120];
const STEP = 60;

export function Shot({ p, reduce }: { p: VibeProject; reduce: boolean | null }) {
    const image = useRef<HTMLImageElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const [sharp, setSharp] = useState(false);

    useEffect(() => {
        if (reduce) {
            const id = requestAnimationFrame(() => setSharp(true));
            return () => cancelAnimationFrame(id);
        }
        let cancelled = false;
        const timers = new Set<number>();
        const wait = (ms: number) =>
            new Promise<void>((resolve) => {
                const id = window.setTimeout(() => {
                    timers.delete(id);
                    if (!cancelled) resolve();
                }, ms);
                timers.add(id);
            });
        const run = async () => {
            await wait(0);
            const el = image.current;
            if (el) await Promise.race([el.decode().catch(() => undefined), wait(1200)]);
            if (el?.naturalWidth) {
                for (const columns of COLUMNS) {
                    const surface = canvas.current;
                    if (!surface) return;
                    drawPixels(surface, el, columns);
                    await wait(STEP);
                }
            }
            if (cancelled) return;
            setSharp(true);
        };
        run();
        return () => {
            cancelled = true;
            timers.forEach((id) => window.clearTimeout(id));
        };
    }, [p.slug, reduce]);

    return (
        <>
            <Image
                ref={image}
                src={p.img}
                alt={`${p.name}: project preview`}
                fill
                sizes="(min-width: 1024px) 360px, (min-width: 768px) 560px, 100vw"
                className={`object-cover ${sharp ? "" : "opacity-0"}`}
            />
            <canvas
                ref={canvas}
                aria-hidden="true"
                className={`absolute inset-0 size-full [image-rendering:pixelated] ${sharp ? "opacity-0" : ""}`}
            />
        </>
    );
}
