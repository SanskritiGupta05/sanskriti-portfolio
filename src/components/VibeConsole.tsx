"use client";

import { useReducedMotion } from "motion/react";
import { type KeyboardEvent } from "react";

import type { VibeProject } from "./VibeCard";
import { Shot } from "./VibeShot";

const BODY = "border-[#2b2f36] bg-white dark:border-[#59606c] dark:bg-[#2b2f36]";
const LEGEND = "text-[#5b6370] dark:text-[#9aa1ab]";

export function Console({
    projects,
    active,
    onSelect,
    className,
    scroll,
}: {
    projects: VibeProject[];
    active: number;
    onSelect: (index: number) => void;
    className: string;
    scroll: boolean;
}) {
    const reduce = useReducedMotion();
    const count = projects.length;
    const p = projects[active];
    const external = p.href.startsWith("http");
    const go = (step: number) => onSelect((active + step + count) % count);
    const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "ArrowLeft") go(-1);
        else if (event.key === "ArrowRight") go(1);
    };
    const arm =
        "absolute z-10 grid size-7 place-items-center before:absolute before:-inset-2 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2b2f36] dark:focus-visible:outline-white active:translate-y-px motion-reduce:active:translate-y-0";

    return (
        <div className={className}>
            <div className="relative mx-auto w-full max-w-[360px] lg:max-w-none">
                <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-[5px] translate-y-[8px] rounded-[26px] border-[2.4px] border-[#2b2f36] bg-[#c4c9d1] dark:border-[#59606c] dark:bg-[#1d2025]"
                />
                <article
                    aria-label="Project console"
                    onKeyDown={onKeyDown}
                    className={`relative rounded-[26px] border-[2.4px] p-4 text-[#14171b] shadow-[0_8px_18px_-14px_rgba(20,23,27,0.25)] dark:text-[#eceef1] ${BODY}`}
                >
                    <span
                        aria-hidden="true"
                        className="absolute top-1.5 right-8 left-8 h-1 rounded-full bg-[#e6e9ed] dark:bg-white/15"
                    />
                    <div className="mt-1 rounded-xl border-[1.6px] border-[#2b2f36] bg-[#1f2329] p-2.5 dark:border-[#59606c]">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#2b2f36]">
                            <Shot key={p.slug} p={p} reduce={reduce} />
                            <span
                                aria-hidden="true"
                                className="absolute top-0 left-0 size-12 bg-white/12 [clip-path:polygon(0_0,100%_0,0_100%)]"
                            />
                        </div>
                    </div>
                    <h3 className="sr-only">{p.name}</h3>
                    <div aria-hidden="true" className="flex justify-center gap-2 pt-4">
                        {projects.map((project, i) => (
                            <span
                                key={project.slug}
                                className={`block size-2 rounded-full border border-[#2b2f36] transition-colors duration-200 dark:border-[#59606c] ${i === active ? "bg-[#14171b] dark:bg-[#eceef1]" : "bg-transparent"}`}
                            />
                        ))}
                    </div>
                    <div className="flex items-center justify-between px-1 pt-3">
                        <div className="relative size-[84px]">
                            <svg
                                viewBox="0 0 84 84"
                                aria-hidden="true"
                                className="absolute inset-0 size-full"
                            >
                                <path
                                    d="M28 2 h28 v26 h26 v28 h-26 v26 h-28 v-26 h-26 v-28 h26 z"
                                    strokeWidth="2"
                                    strokeLinejoin="round"
                                    className="fill-[#2b2f36] stroke-[#14171b] dark:fill-[#4a505b] dark:stroke-[#9aa1ab]"
                                />
                                <path
                                    d="M33 8 h18"
                                    stroke="#fff"
                                    strokeOpacity=".3"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <button
                                type="button"
                                aria-label="Previous project"
                                onClick={() => go(-1)}
                                className={`${arm} top-7 left-0.5`}
                            >
                                <svg
                                    viewBox="0 0 10 10"
                                    aria-hidden="true"
                                    className="size-3 fill-[#eceef1]"
                                >
                                    <path d="M8 1 L2 5 L8 9 Z" />
                                </svg>
                            </button>
                            <button
                                type="button"
                                aria-label="Next project"
                                onClick={() => go(1)}
                                className={`${arm} top-7 right-0.5`}
                            >
                                <svg
                                    viewBox="0 0 10 10"
                                    aria-hidden="true"
                                    className="size-3 fill-[#eceef1]"
                                >
                                    <path d="M2 1 L8 5 L2 9 Z" />
                                </svg>
                            </button>
                        </div>
                        <div className="flex -rotate-[24deg] items-center gap-1.5 self-end pb-2">
                            <span
                                aria-hidden="true"
                                className="block h-1.5 w-8 rounded-full border-[1.4px] border-[#2b2f36] bg-[#aab0ba] dark:border-[#59606c] dark:bg-[#59606c]"
                            />
                            <span
                                aria-hidden="true"
                                className="block h-1.5 w-8 rounded-full border-[1.4px] border-[#2b2f36] bg-[#aab0ba] dark:border-[#59606c] dark:bg-[#59606c]"
                            />
                        </div>
                        <div className="relative h-[64px] w-[78px]">
                            <span
                                aria-hidden="true"
                                className="absolute top-0 right-0 size-9 rounded-full border-[1.8px] border-[#2b2f36] bg-[#aab0ba] dark:border-[#59606c] dark:bg-[#4a505b]"
                            />
                            <a
                                href={p.href}
                                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                                aria-label={`${external ? "Open project" : "View case study"}: ${p.name}`}
                                className="absolute bottom-0 left-0 z-10 grid size-9 place-items-center rounded-full border-[1.8px] border-[#14171b] bg-[#2b2f36] font-mono text-[12px] text-[#eceef1] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] before:absolute before:-inset-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b2f36] active:scale-[0.92] motion-reduce:active:scale-100 dark:border-[#9aa1ab] dark:bg-[#4a505b] dark:focus-visible:outline-white"
                            >
                                <span aria-hidden="true">A</span>
                            </a>
                        </div>
                    </div>
                    <p
                        aria-hidden="true"
                        className={`pt-4 text-center font-mono text-[11px] ${LEGEND}`}
                    >
                        {scroll ? "scroll or ← →" : "← →"} switch · A{" "}
                        {external ? "open project" : "view case study"}
                    </p>
                </article>
            </div>
        </div>
    );
}
