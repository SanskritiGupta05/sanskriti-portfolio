"use client";

import "./trail.css";
import "./leaf.css";

import { type ReactNode, useEffect, useRef } from "react";

import { type DreamPlayer, readDream } from "./dreamPlayer";

const PINNED = "(min-height: 600px) and (prefers-reduced-motion: no-preference)";
const TRAVEL = 1;
const TILT = 30;

const FADE: Record<string, number> = { deal: 0.4, slide: 0.4, ink: 0.3, memory: 0.5 };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);
const out = (t: number) => 1 - (1 - t) ** 3;

type Cue = { el: HTMLElement; from: number; to: number; kind: string; last: string };
type Act = {
    el: HTMLElement;
    start: number;
    hold: number;
    cues: Cue[];
    swaps: { el: HTMLElement; at: number }[][];
    marks: { el: HTMLElement; at: number; span: number; last: number }[];
    fold: HTMLElement;
    body: HTMLElement[];
    dream: DreamPlayer | null;
    beat: HTMLElement | null;
    reel: { el: HTMLElement; frames: HTMLElement[]; centers: number[] } | null;
    images: HTMLImageElement[];
};

const num = (el: HTMLElement, key: string, fallback: number) =>
    el.dataset[key] === undefined ? fallback : Number(el.dataset[key]);

function readActs(track: HTMLElement) {
    let start = 0;
    return [...track.querySelectorAll<HTMLElement>(".scene")].map((el): Act => {
        const all = (s: string) => [...el.querySelectorAll<HTMLElement>(s)];
        const groups = new Map<Element, { el: HTMLElement; at: number }[]>();
        all(".swap").forEach((s) => {
            const list = groups.get(s.parentElement!) ?? [];
            list.push({ el: s, at: num(s, "at", 0) });
            groups.set(s.parentElement!, list);
        });
        const reel = el.querySelector<HTMLElement>(".reel");
        const act: Act = {
            el,
            start,
            hold: num(el, "hold", 1),
            cues: all(".cue[data-in]").map((c) => ({
                el: c,
                from: num(c, "in", 0),
                to: num(c, "out", Infinity),
                kind: c.dataset.kind ?? "",
                last: "",
            })),
            swaps: [...groups.values()],
            marks: all("[data-mark]").map((m) => ({
                el: m,
                at: num(m, "mark", 0),
                span: num(m, "span", 0.35),
                last: -1,
            })),
            body: all(":scope > :not(.leaf)"),
            fold: el.querySelector<HTMLElement>("[data-fold]")!,
            dream: readDream(el),
            beat: el.querySelector<HTMLElement>("[data-beat]"),
            reel: reel && { el: reel, frames: all(".reel [data-frame]"), centers: [] },
            images: [...el.querySelectorAll("img")],
        };
        start += act.hold + TRAVEL;
        return act;
    });
}

export function Trail({
    nav,
    scenes,
    beats,
    children,
}: {
    nav: ReactNode;
    scenes: number;
    beats: number;
    children: ReactNode;
}) {
    const root = useRef<HTMLDivElement>(null);
    const stick = useRef<HTMLDivElement>(null);
    const track = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const r = root.current!;
        const s = stick.current!;
        const t = track.current!;
        const query = window.matchMedia(PINNED);
        const acts = readActs(t);
        const last = acts[acts.length - 1];
        const total = last.start + last.hold;
        const stops = acts.flatMap((a) =>
            Array.from({ length: Math.ceil(a.hold) }, (_, i) => a.start + i + (i ? 0.75 : 0)),
        );
        let view = 0;
        let inset = 0;
        let range = 1;
        let top = 0;
        let u = 1;
        let time = 0;
        let frame = 0;
        let before = 0;
        let glide = 0;

        const target = () => clamp((window.scrollY - top) / range) * total;

        const playAct = (a: Act, now: number) => {
            for (const c of a.cues) {
                const past = now - c.from;
                const span = FADE[c.kind] ?? 0.45;
                const k = c.from ? 1 - out(clamp(past / span)) : 0;
                const leave = smooth(clamp((now - c.to) / 0.25));
                let move = "";
                if (k && c.kind === "deal")
                    move = `translate3d(${60 * k * u}px,${110 * k * u}px,0) rotate(${8 * k}deg)`;
                else if (k && c.kind === "slide")
                    move = `translate3d(${-150 * k * u}px,0,0) rotate(${-4 * k}deg)`;
                else if (k && c.kind !== "ink")
                    move = `translate3d(0,${14 * k}px,0) rotate(${2.5 * k}deg) scale(${1 + 0.03 * k})`;
                const shown =
                    (c.from ? clamp(past / (c.kind === "deal" ? 0.05 : span * 0.8)) : 1) *
                    (1 - leave);
                const next = `${move}|${shown.toFixed(3)}`;
                if (next === c.last) continue;
                c.last = next;
                c.el.style.transform = move;
                c.el.style.opacity = `${shown}`;
                c.el.style.pointerEvents = shown < 0.5 ? "none" : "";
            }
            for (const group of a.swaps) {
                let on = 0;
                group.forEach((g, i) => {
                    if (now >= g.at) on = i;
                });
                group.forEach((g, i) => {
                    g.el.toggleAttribute("data-on", i === on);
                    g.el.toggleAttribute("data-past", i < on);
                });
            }
            for (const m of a.marks) {
                const k = clamp((now - m.at) / m.span);
                if (k === m.last) continue;
                m.last = k;
                m.el.style.setProperty("--k", k.toFixed(3));
            }
            a.dream?.play(now);
            a.beat?.dispatchEvent(new CustomEvent("beat", { detail: now }));
            if (a.reel?.centers.length) {
                const { el, frames, centers } = a.reel;
                const at = clamp(now / (a.hold - 0.2)) * (centers.length - 1);
                const i = Math.min(centers.length - 2, Math.floor(at));
                const share = smooth(at - i);
                const x = centers[i] + (centers[i + 1] - centers[i]) * share;
                el.style.transform = `translate3d(${-x}px,0,0)`;
                frames.forEach((f, n) => {
                    f.style.opacity = `${1 - 0.62 * clamp(Math.abs(n - i - share))}`;
                });
            }
        };

        const draw = () => {
            let camera = 0;
            for (const a of acts) {
                const leaving = a.start + a.hold;
                if (time > leaving) camera += smooth(clamp((time - leaving) / TRAVEL));
            }
            camera = Math.min(camera, scenes - 1);
            t.style.transform = `translate3d(${inset - camera * view}px,0,0)`;
            acts.forEach((a, i) => {
                const away = i - camera;
                const near = Math.abs(away) <= 1;
                a.el.toggleAttribute("data-away", Math.abs(away) > 1.2);
                const turn = Math.max(-1, Math.min(1, away));
                a.el.style.transformOrigin = turn < 0 ? "100% 50%" : "0 50%";
                a.el.style.transform = turn ? `rotateY(${turn * TILT}deg)` : "";
                a.fold.style.opacity = `${Math.abs(turn)}`;
                const seen = `${clamp((1 - Math.abs(turn)) * 7)}`;
                a.body.forEach((b) => (b.style.opacity = seen));
                if (Math.abs(i - camera) <= 1 && a.images.length) {
                    a.images.forEach((img) => (img.loading = "eager"));
                    a.images = [];
                }
                if (near) playAct(a, time - a.start);
            });
        };

        const tick = (now: number) => {
            frame = 0;
            const goal = target();
            const dt = Math.min(250, now - before);
            before = now;
            time += (goal - time) * (1 - Math.exp(-dt / 95));
            if (Math.abs(goal - time) < 0.001) time = goal;
            draw();
            if (time !== goal) frame = requestAnimationFrame(tick);
        };

        const wake = () => {
            if (frame || !query.matches) return;
            before = performance.now() - 16;
            frame = requestAnimationFrame(tick);
        };

        const measure = () => {
            if (!query.matches) {
                cancelAnimationFrame(frame);
                frame = 0;
                t.style.transform = "";
                acts.forEach((a) => {
                    a.el.removeAttribute("data-away");
                    a.el.style.transform = "";
                    a.body.forEach((b) => (b.style.opacity = ""));
                    a.cues.forEach((c) => {
                        c.last = "";
                        c.el.style.transform = c.el.style.opacity = c.el.style.pointerEvents = "";
                    });
                    a.marks.forEach((m) => {
                        m.last = -1;
                        m.el.style.removeProperty("--k");
                    });
                    a.dream?.reset();
                    a.beat?.dispatchEvent(new CustomEvent("beat", { detail: null }));
                    a.reel?.frames.forEach((f) => (f.style.opacity = ""));
                    if (a.reel) a.reel.el.style.transform = "";
                });
                return;
            }
            view = acts[0].el.offsetWidth;
            inset = (s.clientWidth - view) / 2;
            u = Math.min(1.2, s.clientWidth / 600);
            range = Math.max(1, r.offsetHeight - s.offsetHeight);
            top = r.getBoundingClientRect().top + window.scrollY;
            acts.forEach((a) => {
                if (a.reel)
                    a.reel.centers = a.reel.frames.map((f) => f.offsetLeft + f.offsetWidth / 2);
                a.cues.forEach((c) => (c.last = ""));
            });
            time = target();
            draw();
        };

        const goTo = (beat: number, behavior: ScrollBehavior) =>
            window.scrollTo({ top: top + (beat / total) * range, behavior });
        const move = (dx: number) => window.scrollBy({ top: dx, behavior: "instant" });

        const onWheel = (e: WheelEvent) => {
            if (!query.matches || e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
            e.preventDefault();
            move(e.deltaX);
        };

        let touch: { x: number; y: number; at: number; side: boolean; speed: number } | null = null;
        const onStart = (e: TouchEvent) => {
            cancelAnimationFrame(glide);
            const p = e.touches[0];
            touch =
                query.matches && e.touches.length === 1
                    ? { x: p.clientX, y: p.clientY, at: e.timeStamp, side: false, speed: 0 }
                    : null;
        };
        const onMove = (e: TouchEvent) => {
            if (!touch) return;
            const p = e.touches[0];
            const dx = touch.x - p.clientX;
            if (!touch.side) {
                const dy = Math.abs(touch.y - p.clientY);
                if (dy > 8 && dy > Math.abs(dx)) touch = null;
                if (!touch || Math.abs(dx) < 8) return;
                touch.side = true;
            }
            const dt = Math.max(1, e.timeStamp - touch.at);
            touch.speed = touch.speed * 0.6 + (dx / dt) * 0.4;
            touch.x = p.clientX;
            touch.at = e.timeStamp;
            move(dx);
        };
        const onEnd = (e: TouchEvent) => {
            if (!touch?.side || e.timeStamp - touch.at > 80) return;
            let speed = touch.speed;
            let then = performance.now();
            const coast = (now: number) => {
                const dt = Math.min(64, Math.max(0, now - then));
                then = now;
                move(speed * dt);
                speed *= Math.exp(-dt / 325);
                if (Math.abs(speed) > 0.03) glide = requestAnimationFrame(coast);
            };
            glide = requestAnimationFrame(coast);
        };

        const onKey = (e: KeyboardEvent) => {
            if (!query.matches || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
            if (e.metaKey || e.altKey || e.ctrlKey || document.querySelector("[aria-modal]"))
                return;
            const box = r.getBoundingClientRect();
            if (box.top > 1 || box.bottom < window.innerHeight - 1) return;
            const now = target();
            const next =
                e.key === "ArrowRight"
                    ? stops.find((b) => b > now + 0.05)
                    : stops.findLast((b) => b < now - 0.05);
            if (next === undefined) return;
            e.preventDefault();
            goTo(next, "smooth");
        };

        const onFocus = (e: FocusEvent) => {
            const el = e.target as HTMLElement;
            if (!query.matches || !el.matches(":focus-visible")) return;
            const act = acts.find((a) => a.el.contains(el));
            if (!act) return;
            const cue = el.closest<HTMLElement>(".swap, .cue[data-in], .dream-set [data-in]");
            const from = cue ? num(cue, "at", num(cue, "in", 0)) : 0;
            const now = target() - act.start;
            const until = cue ? num(cue, "out", act.hold) : act.hold;
            if (
                cue?.matches(".swap")
                    ? cue.hasAttribute("data-on")
                    : now >= from + 0.4 && now <= until
            )
                if (now >= 0 && now <= act.hold) return;
            goTo(act.start + from + (from ? 0.5 : 0), "instant");
        };

        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(r);
        ro.observe(s);
        query.addEventListener("change", measure);
        window.addEventListener("scroll", wake, { passive: true });
        window.addEventListener("keydown", onKey);
        s.addEventListener("wheel", onWheel, { passive: false });
        s.addEventListener("touchstart", onStart, { passive: true });
        s.addEventListener("touchmove", onMove, { passive: true });
        s.addEventListener("touchend", onEnd, { passive: true });
        t.addEventListener("focusin", onFocus);
        return () => {
            cancelAnimationFrame(frame);
            cancelAnimationFrame(glide);
            ro.disconnect();
            query.removeEventListener("change", measure);
            window.removeEventListener("scroll", wake);
            window.removeEventListener("keydown", onKey);
            s.removeEventListener("wheel", onWheel);
            s.removeEventListener("touchstart", onStart);
            s.removeEventListener("touchmove", onMove);
            s.removeEventListener("touchend", onEnd);
            t.removeEventListener("focusin", onFocus);
        };
    }, [scenes]);

    return (
        <div
            ref={root}
            className="trail"
            style={{ ["--scenes" as string]: scenes, ["--beats" as string]: beats }}
        >
            <div ref={stick} className="trail-stick">
                <div className="trail-nav mx-auto w-full max-w-[874px] px-6">{nav}</div>
                <main className="trail-stage">
                    <div ref={track} className="trail-track">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
