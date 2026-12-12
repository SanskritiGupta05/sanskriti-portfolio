"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef } from "react";

const WIDE = "(min-width: 768px)";

export function useScrollSelect(
    count: number,
    select: (index: number) => void,
    query: string = WIDE,
) {
    const track = useRef<HTMLDivElement>(null);
    const pinned = useRef<HTMLDivElement>(null);
    const hold = useRef<number | null>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

    useMotionValueEvent(scrollYProgress, "change", (value) => {
        if (!window.matchMedia(query).matches) return;
        const index = Math.min(count - 1, Math.max(0, Math.floor(value * count)));
        if (hold.current !== null) {
            if (index !== hold.current) return;
            hold.current = null;
        }
        select(index);
    });

    useEffect(() => {
        const el = pinned.current;
        const box = track.current;
        if (!el || !box) return;
        const size = () => box.style.setProperty("--body-h", `${el.offsetHeight}px`);
        const centre = () =>
            box.style.setProperty(
                "--pin",
                `${Math.max(16, (window.innerHeight - el.offsetHeight) / 2 - 28)}px`,
            );
        size();
        centre();
        const ro = new ResizeObserver(size);
        ro.observe(el);
        const onResize = () => {
            size();
            centre();
        };
        window.addEventListener("resize", onResize);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", onResize);
        };
    }, []);

    const pick = (index: number) => {
        select(index);
        const el = track.current;
        if (!el || !window.matchMedia(query).matches) return;
        const span = el.offsetHeight - window.innerHeight;
        if (span <= 0) return;
        hold.current = index;
        window.addEventListener(
            "scrollend",
            () => {
                hold.current = null;
            },
            { once: true },
        );
        window.scrollTo({
            top: el.getBoundingClientRect().top + window.scrollY + ((index + 0.5) / count) * span,
            behavior: reduce ? "auto" : "smooth",
        });
    };

    return { track, pinned, pick };
}
