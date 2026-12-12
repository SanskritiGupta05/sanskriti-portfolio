"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { type ReactNode, useRef } from "react";

import type { VibeProject } from "./VibeCard";
import { ctaText, figtree, FRAME, linkProps, READ, SUBTLE } from "./vibeShared";

const EASE = [0.23, 1, 0.32, 1] as const;

function Card({ p, index }: { p: VibeProject; index: number }) {
    const ref = useRef<HTMLLIElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.25 });
    const reduce = useReducedMotion();

    return (
        <motion.li
            ref={ref}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.3, ease: EASE, delay: index * 0.08 }}
            className="grid grid-rows-[auto_1fr] gap-4"
        >
            <a
                href={p.href}
                {...linkProps(p)}
                tabIndex={-1}
                aria-hidden="true"
                className={`block transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 ${FRAME}`}
            >
                <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                    <Image
                        src={p.img}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 280px, 100vw"
                        className="object-cover"
                    />
                </span>
            </a>
            <div className="flex flex-col gap-3 border-t-2 border-dotted border-black/15 px-1 pt-4 dark:border-white/20">
                <h3 className="font-serif text-[22px] leading-tight text-head">{p.name}</h3>
                <p className={`${figtree.variable} ${READ} text-[14px]`}>{p.line}</p>
                <ul className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                        <li
                            key={t}
                            className="border border-dashed border-line bg-surface px-2.5 py-1 text-[13px] text-[#625c54] dark:text-[#b6b3ad]"
                        >
                            {t}
                        </li>
                    ))}
                </ul>
                <div className="mt-auto pt-1">
                    <a href={p.href} {...linkProps(p)} className={SUBTLE}>
                        {ctaText(p)}
                    </a>
                </div>
            </div>
        </motion.li>
    );
}

export function VibeCards({ projects, header }: { projects: VibeProject[]; header?: ReactNode }) {
    return (
        <div className="grid gap-10">
            {header}
            <ul className="mx-auto grid max-w-sm gap-10 md:max-w-none md:grid-cols-3 md:gap-6">
                {projects.map((p, i) => (
                    <Card key={p.slug} p={p} index={i} />
                ))}
            </ul>
        </div>
    );
}
