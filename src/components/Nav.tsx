"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Pixel } from "./about/pixel";
import { NAV_LINKS, NorenMenu } from "./NorenMenu";
import { VisitorCount } from "./VisitorCount";

const SECTIONS = ["work", "vibe"];

export function Nav() {
    const path = usePathname();
    const reduce = useReducedMotion();
    const [inWork, setInWork] = useState(false);

    useEffect(() => {
        const seen = new Set<string>();
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) seen.add(entry.target.id);
                    else seen.delete(entry.target.id);
                });
                setInWork(seen.size > 0);
            },
            { rootMargin: "-40% 0px -40% 0px" },
        );
        SECTIONS.forEach((id) => {
            const el = document.getElementById(id);
            if (el) io.observe(el);
        });
        return () => io.disconnect();
    }, [path]);

    const activeKey = (href: string) => {
        if (href === "/") return path === "/" && !inWork;
        if (href === "/#work") return path === "/" && inWork;
        return href === path;
    };

    return (
        <header className="max-sm:relative max-sm:z-[15] max-sm:pt-6 max-sm:pb-5 sm:h-[88px]">
            <NorenMenu />
            <div className="pointer-events-none fixed inset-x-0 top-3 z-40 hidden justify-center sm:flex">
                <nav aria-label="Main" className="pointer-events-auto flex items-center gap-5">
                    <div className="relative">
                        <svg width="0" height="0" aria-hidden="true" className="absolute">
                            <defs>
                                <filter id="nav-goo">
                                    <feGaussianBlur
                                        in="SourceGraphic"
                                        stdDeviation="7"
                                        result="blur"
                                    />
                                    <feColorMatrix
                                        in="blur"
                                        mode="matrix"
                                        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
                                    />
                                </filter>
                            </defs>
                        </svg>
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 flex items-center gap-2 p-1.5 [filter:url(#nav-goo)]"
                        >
                            {NAV_LINKS.map(({ href }) => (
                                <span
                                    key={href}
                                    className="size-11 shrink-0 rounded-full bg-[#ececef] dark:bg-[#2b2f36]"
                                />
                            ))}
                        </div>
                        <ul className="relative flex items-center gap-2 p-1.5">
                            {NAV_LINKS.map(({ href, name, icon }) => {
                                const on = activeKey(href);
                                return (
                                    <li key={href} className="group relative">
                                        <Link
                                            href={href}
                                            aria-label={name}
                                            aria-current={on ? "page" : undefined}
                                            className="relative grid size-11 place-items-center rounded-full transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.95] motion-reduce:active:scale-100"
                                        >
                                            {on && (
                                                <motion.span
                                                    layoutId="nav-lens"
                                                    transition={
                                                        reduce
                                                            ? { duration: 0 }
                                                            : {
                                                                  duration: 0.3,
                                                                  ease: [0.23, 1, 0.32, 1],
                                                              }
                                                    }
                                                    className="absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgba(20,23,27,0.08)] dark:bg-[#3a3f47]"
                                                />
                                            )}
                                            <Pixel
                                                name={icon}
                                                className={`relative z-10 block size-6 transition-opacity duration-200 ${on ? "" : "opacity-55"}`}
                                            />
                                        </Link>
                                        <span
                                            aria-hidden="true"
                                            className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-md bg-bg px-2 py-1 font-mono text-[11px] whitespace-nowrap text-ink opacity-0 ring-1 ring-line transition-opacity duration-150 group-focus-within:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100"
                                        >
                                            {name}
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                    <VisitorCount />
                </nav>
            </div>
        </header>
    );
}
