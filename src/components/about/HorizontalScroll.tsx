"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

export type Chapter = { id: string; label: string };

const pad = (n: number) => String(n).padStart(2, "0");

export function HorizontalScroll({
    chapters,
    header,
    children,
}: {
    chapters: Chapter[];
    header: ReactNode;
    children: ReactNode;
}) {
    const outer = useRef<HTMLDivElement>(null);
    const view = useRef<HTMLDivElement>(null);
    const track = useRef<HTMLElement>(null);
    const fill = useRef<HTMLSpanElement>(null);
    const go = useRef<(i: number) => void>(() => {});
    const [active, setActive] = useState(0);
    const [ticks, setTicks] = useState<number[]>([]);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const o = outer.current;
        const v = view.current;
        const t = track.current;
        const f = fill.current;
        if (!o || !v || !t || !f) return;

        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const behavior = (): ScrollBehavior => (motion.matches ? "auto" : "smooth");
        const panels = chapters
            .map((c) => document.getElementById(c.id))
            .filter((p): p is HTMLElement => p !== null);

        let distance = 0;
        let top = 0;
        let offsets: number[] = [];
        let current = -1;
        let frame = 0;

        const position = () => Math.min(distance, Math.max(0, window.scrollY - top));

        const paint = () => {
            frame = 0;
            const x = position();
            t.style.transform = `translate3d(${-x}px,0,0)`;
            f.style.transform = `scaleX(${distance ? x / distance : 0})`;
            const edge = x + v.clientWidth * 0.5;
            let i = 0;
            offsets.forEach((left, k) => {
                if (left <= edge) i = k;
            });
            if (x >= distance - 1) i = offsets.length - 1;
            if (i !== current) {
                current = i;
                setActive(i);
            }
        };

        const measure = () => {
            distance = Math.max(0, t.scrollWidth - v.clientWidth);
            o.style.height = `${distance + v.clientHeight}px`;
            top = o.getBoundingClientRect().top + window.scrollY;
            offsets = panels.map((p) => p.offsetLeft);
            setTicks(offsets.map((left) => (distance ? Math.min(1, left / distance) : 0)));
            paint();
        };

        const scrollToX = (x: number, how: ScrollBehavior) =>
            window.scrollTo({ top: top + Math.min(distance, Math.max(0, x)), behavior: how });

        go.current = (i) => scrollToX(offsets[i] ?? 0, behavior());

        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(paint);
        };

        const onWheel = (e: WheelEvent) => {
            if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || e.ctrlKey) return;
            const x = position();
            if ((x <= 0 && e.deltaX < 0) || (x >= distance && e.deltaX > 0)) return;
            e.preventDefault();
            window.scrollBy(0, e.deltaX);
        };

        let touchX = 0;
        let touchY = 0;
        let sideways: boolean | null = null;
        const onTouchStart = (e: TouchEvent) => {
            touchX = e.touches[0].clientX;
            touchY = e.touches[0].clientY;
            sideways = null;
        };
        const onTouchMove = (e: TouchEvent) => {
            const dx = e.touches[0].clientX - touchX;
            const dy = e.touches[0].clientY - touchY;
            if (sideways === null && Math.hypot(dx, dy) > 8) sideways = Math.abs(dx) > Math.abs(dy);
            if (!sideways) return;
            touchX = e.touches[0].clientX;
            touchY = e.touches[0].clientY;
            window.scrollBy(0, -dx);
        };

        const onKey = (e: KeyboardEvent) => {
            if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            const el = e.target instanceof HTMLElement ? e.target : null;
            if (el?.closest("input, textarea, select, [contenteditable], [role='slider']")) return;
            const r = o.getBoundingClientRect();
            if (r.bottom <= 0 || r.top >= window.innerHeight) return;
            const x = position();
            if ((x <= 0 && e.key === "ArrowLeft") || (x >= distance && e.key === "ArrowRight"))
                return;
            e.preventDefault();
            const step = v.clientWidth * 0.4 * (e.key === "ArrowRight" ? 1 : -1);
            scrollToX(x + step, behavior());
        };

        const onFocus = (e: FocusEvent) => {
            const el = e.target instanceof HTMLElement ? e.target : null;
            if (!el || !t.contains(el)) return;
            v.scrollLeft = 0;
            const r = el.getBoundingClientRect();
            const margin = Math.min(96, v.clientWidth * 0.1);
            if (r.left >= margin && r.right <= v.clientWidth - margin) return;
            scrollToX(position() + r.left - v.clientWidth * 0.3, "auto");
        };

        const ro = new ResizeObserver(measure);
        ro.observe(t);
        ro.observe(v);
        measure();
        setReady(true);

        const hash = decodeURIComponent(window.location.hash.slice(1));
        const fromHash = chapters.findIndex((c) => c.id === hash);
        if (fromHash > 0) scrollToX(offsets[fromHash], "auto");

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("keydown", onKey);
        v.addEventListener("wheel", onWheel, { passive: false });
        v.addEventListener("touchstart", onTouchStart, { passive: true });
        v.addEventListener("touchmove", onTouchMove, { passive: true });
        v.addEventListener("focusin", onFocus);
        return () => {
            cancelAnimationFrame(frame);
            ro.disconnect();
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("keydown", onKey);
            v.removeEventListener("wheel", onWheel);
            v.removeEventListener("touchstart", onTouchStart);
            v.removeEventListener("touchmove", onTouchMove);
            v.removeEventListener("focusin", onFocus);
        };
    }, [chapters]);

    return (
        <div ref={outer} className="relative">
            <div
                ref={view}
                data-ready={ready || undefined}
                className="sticky top-0 flex h-svh flex-col overflow-x-auto data-[ready]:overflow-clip"
            >
                <div className="mx-auto w-full max-w-[874px] shrink-0 px-6">{header}</div>
                <main
                    ref={track}
                    className="relative flex min-h-0 w-max flex-1 items-stretch will-change-transform"
                >
                    {children}
                </main>
                <nav
                    aria-label="Chapters"
                    className="mx-auto flex w-full max-w-[874px] shrink-0 items-center gap-4 px-6 pt-3 pb-5 md:gap-6 md:pb-7"
                >
                    <p className="label w-[9.5rem] shrink-0 truncate !text-ink tabular-nums md:w-[16rem]">
                        <span className="text-head">{pad(active + 1)}</span> /{" "}
                        {pad(chapters.length)}
                        <span aria-hidden="true"> · </span>
                        {chapters[active]?.label}
                    </p>
                    <div className="relative h-6 flex-1">
                        <span
                            aria-hidden="true"
                            className="absolute inset-x-0 top-1/2 h-px bg-line"
                        />
                        <span
                            ref={fill}
                            aria-hidden="true"
                            className="absolute inset-x-0 top-1/2 h-px origin-left scale-x-0 bg-head"
                        />
                        <ol className="absolute inset-0">
                            {chapters.map((c, i) => (
                                <li
                                    key={c.id}
                                    className="absolute top-0 -translate-x-1/2"
                                    style={{
                                        left: `${(ticks[i] ?? i / (chapters.length - 1)) * 100}%`,
                                    }}
                                >
                                    <button
                                        type="button"
                                        onClick={() => go.current(i)}
                                        aria-label={`${pad(i + 1)} ${c.label}`}
                                        aria-current={i === active ? "step" : undefined}
                                        className="group grid size-6 place-items-center rounded-full outline-offset-2 focus-visible:outline-2 focus-visible:outline-head"
                                    >
                                        <span
                                            className={`size-2 rounded-full border border-head transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-active:scale-[0.97] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-125 ${i <= active ? "bg-head" : "bg-bg"}`}
                                        />
                                    </button>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <p className="label hidden shrink-0 md:block" aria-hidden="true">
                        ← → keys
                    </p>
                </nav>
            </div>
        </div>
    );
}
