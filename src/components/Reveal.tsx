"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { type ReactNode, useState } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, margin: "0px 0px -8% 0px" } as const;
const GAP = 70;
const MAX_DELAY = 0.6;

type Tag =
    | "div"
    | "section"
    | "header"
    | "p"
    | "h1"
    | "h2"
    | "h3"
    | "figure"
    | "ul"
    | "ol"
    | "li"
    | "span";

const rise: Variants = {
    hidden: { opacity: 0, y: 16, filter: "blur(10px)" },
    show: ({ delay, still }: { delay: number; still: boolean }) => ({
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: still ? { duration: 0 } : { duration: 0.8, ease: EASE, delay },
        transitionEnd: { filter: "none" },
    }),
};

const group: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const groupStill: Variants = { hidden: {}, show: {} };

const item: Variants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const itemStill: Variants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0 } },
};

let queued = 0;

function queueDelay(order?: number) {
    const now = performance.now();
    if (order !== undefined) {
        const delay = 0.1 + 0.09 * order;
        queued = Math.max(queued, now + delay * 1000);
        return delay;
    }
    queued = Math.max(now, queued + GAP);
    return Math.min((queued - now) / 1000, MAX_DELAY);
}

export function revealOnScroll(
    roots: Element[],
    collect: () => { el: HTMLElement; order?: number }[],
) {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const orders = new WeakMap<Element, number | undefined>();
    const seen = new WeakSet<Element>();
    const pending = new Set<HTMLElement>();
    const settle = (el: HTMLElement) => {
        pending.forEach((p) => {
            if (!(p.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) return;
            if (p.getBoundingClientRect().bottom > 0) return;
            pending.delete(p);
            io.unobserve(p);
            p.setAttribute("data-shown", "");
        });
    };
    const show = (el: HTMLElement) => {
        pending.delete(el);
        settle(el);
        const delay = queueDelay(orders.get(el)) * 1000;
        el.setAttribute("data-shown", "");
        const timing = { duration: 800, delay, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
        el.animate([{ opacity: 0 }, { opacity: getComputedStyle(el).opacity }], {
            ...timing,
            fill: "backwards",
        });
        el.animate(
            [
                { transform: "translateY(16px)", filter: "blur(10px)" },
                { transform: "translateY(0px)", filter: "blur(0px)" },
            ],
            { ...timing, fill: "backwards", composite: "add" },
        );
    };
    const io = new IntersectionObserver(
        (entries) =>
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                io.unobserve(e.target);
                show(e.target as HTMLElement);
            }),
        { rootMargin: "0px 0px -8% 0px" },
    );
    const scan = () =>
        collect().forEach(({ el, order }) => {
            if (seen.has(el) || el.hasAttribute("data-shown")) return;
            seen.add(el);
            if (still) {
                el.setAttribute("data-shown", "");
                return;
            }
            orders.set(el, order);
            pending.add(el);
            io.observe(el);
        });
    scan();
    let frame = 0;
    const mo = new MutationObserver(() => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            scan();
        });
    });
    roots.forEach((r) => mo.observe(r, { childList: true, subtree: true }));
    return () => {
        cancelAnimationFrame(frame);
        io.disconnect();
        mo.disconnect();
    };
}

export function Reveal({
    as = "div",
    order,
    id,
    className,
    children,
}: {
    as?: Tag;
    order?: number;
    id?: string;
    className?: string;
    children: ReactNode;
}) {
    const still = useReducedMotion() ?? false;
    const [delay, setDelay] = useState<number | null>(null);
    const Tag = motion[as] as typeof motion.div;

    return (
        <Tag
            id={id}
            className={className}
            variants={rise}
            initial="hidden"
            animate={delay === null ? "hidden" : "show"}
            custom={{ delay: delay ?? 0, still }}
            viewport={VIEWPORT}
            onViewportEnter={() => {
                if (delay === null) setDelay(still ? 0 : queueDelay(order));
            }}
        >
            {children}
        </Tag>
    );
}

export function Stagger({
    as = "div",
    className,
    children,
}: {
    as?: Tag;
    className?: string;
    children: ReactNode;
}) {
    const still = useReducedMotion() ?? false;
    const Tag = motion[as] as typeof motion.div;

    return (
        <Tag
            className={className}
            variants={still ? groupStill : group}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
        >
            {children}
        </Tag>
    );
}

export function StaggerItem({
    as = "div",
    className,
    children,
}: {
    as?: Tag;
    className?: string;
    children: ReactNode;
}) {
    const still = useReducedMotion() ?? false;
    const Tag = motion[as] as typeof motion.div;

    return (
        <Tag className={className} variants={still ? itemStill : item}>
            {children}
        </Tag>
    );
}
