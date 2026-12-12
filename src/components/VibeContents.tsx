"use client";

import Image from "next/image";
import { type ReactNode, useState } from "react";

import { PixelArrow } from "./ProjectShowcase";
import { ToolIcons } from "./Tools";
import type { VibeProject } from "./VibeCard";
import { ctaText, DOTTED, figtree, FRAME, linkProps, READ, SUBTLE } from "./vibeShared";

export function VibeContents({
    projects,
    header,
}: {
    projects: VibeProject[];
    header?: ReactNode;
}) {
    const [on, setOn] = useState(0);

    return (
        <div className="grid gap-10">
            {header}
            <ul className="grid">
                {projects.map((p, i) => {
                    const open = i === on;
                    return (
                        <li key={p.slug} className={`${DOTTED} last:border-b-0`}>
                            <button
                                type="button"
                                aria-expanded={open}
                                aria-controls={`vibe-contents-${p.slug}`}
                                onClick={() => setOn(i)}
                                className="flex w-full items-end gap-3 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:gap-4"
                            >
                                <span
                                    aria-hidden="true"
                                    className="grid w-6 shrink-0 place-items-center self-center"
                                >
                                    {open ? (
                                        <PixelArrow className="block size-6" />
                                    ) : (
                                        <span className="label tabular-nums max-md:hidden">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                    )}
                                </span>
                                <span
                                    className={`font-serif text-[22px] leading-none transition-colors duration-200 md:text-[28px] ${open ? "text-head" : "text-muted-foreground"}`}
                                >
                                    {p.name}
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="mb-1 min-w-6 flex-1 border-b-2 border-dotted border-black/20 max-sm:hidden dark:border-white/25"
                                />
                                <span className="label whitespace-nowrap max-sm:hidden">
                                    {p.tags[0]}
                                </span>
                            </button>
                            <div
                                id={`vibe-contents-${p.slug}`}
                                className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                            >
                                <div className="overflow-hidden" inert={!open}>
                                    <div className="grid gap-6 pb-7 md:grid-cols-[280px_minmax(0,1fr)] md:items-center md:pl-10">
                                        <div className={FRAME}>
                                            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                                                {open && (
                                                    <Image
                                                        src={p.img}
                                                        alt={`${p.name}: project preview`}
                                                        fill
                                                        sizes="(min-width: 768px) 280px, 100vw"
                                                        className="object-cover"
                                                    />
                                                )}
                                            </div>
                                        </div>
                                        <div className="grid justify-items-start gap-4">
                                            <p
                                                className={`${figtree.variable} ${READ} max-w-[46ch]`}
                                            >
                                                {p.line}
                                            </p>
                                            <ToolIcons tools={p.tools} />
                                            <a href={p.href} {...linkProps(p)} className={SUBTLE}>
                                                {ctaText(p)}
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
