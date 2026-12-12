"use client";

import { useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef } from "react";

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
    const progress = useMotionValue(0);

    const measure = useCallback(() => {
        const box = track.current;
        const el = pinned.current;
        if (!box || !el) return null;
        const pin = parseFloat(getComputedStyle(box).getPropertyValue("--pin")) || 0;
        const span = Math.max(1, box.offsetHeight - el.offsetHeight);
        const start = box.getBoundingClientRect().top + window.scrollY - pin;
        return { span, start };
    }, []);

    useEffect(() => {
        const update = () => {
            const m = measure();
            if (!m) return;
            progress.set(Math.min(1, Math.max(0, (window.scrollY - m.start) / m.span)));
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [measure, progress]);

    useMotionValueEvent(progress, "change", (value) => {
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
        let tallest = 0;
        const size = () => {
            tallest = Math.max(tallest, el.offsetHeight);
            el.style.minHeight = `${tallest}px`;
            box.style.setProperty("--body-h", `${tallest}px`);
        };
        const centre = () =>
            box.style.setProperty(
                "--pin",
                `${Math.min(
                    Math.max(
                        window.matchMedia("(max-width: 767px)").matches ? 16 : 72,
                        (window.innerHeight - tallest) / 2 - 28,
                    ),
                    window.innerHeight - tallest - 16,
                )}px`,
            );
        size();
        centre();
        const ro = new ResizeObserver(() => {
            size();
            centre();
        });
        ro.observe(el);
        const onResize = () => {
            tallest = 0;
            el.style.minHeight = "";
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
        if (!window.matchMedia(query).matches) return;
        const m = measure();
        if (!m) return;
        hold.current = index;
        window.addEventListener(
            "scrollend",
            () => {
                hold.current = null;
            },
            { once: true },
        );
        window.scrollTo({
            top: m.start + ((index + 0.5) / count) * m.span,
            behavior: reduce ? "auto" : "smooth",
        });
    };

    return { track, pinned, pick, progress };
}
