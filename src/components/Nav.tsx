"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { shapes } from "./about/pixel";
import { NAV_LINKS, NorenMenu } from "./NorenMenu";
import { figtree } from "./vibeShared";
import { VisitorCount } from "./VisitorCount";

const SECTIONS = ["work", "vibe"];

const POINTER = [
    "kk.......",
    "krrkk....",
    "krrrrkk..",
    "krrrrrrrk",
    "krrrrkk..",
    "krrkk....",
    "kk.......",
];

function Pointer() {
    return (
        <svg
            viewBox="0 0 9 7"
            shapeRendering="crispEdges"
            aria-hidden="true"
            className="block h-[17px] w-[22px]"
        >
            {shapes(POINTER)}
        </svg>
    );
}

export function Nav() {
    const path = usePathname();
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
        <header className="max-sm:relative max-sm:z-[15] max-sm:pt-6 max-sm:pb-5 sm:relative sm:h-[88px]">
            <NorenMenu />
            <div
                className={`${figtree.variable} absolute top-0 left-1/2 z-40 hidden w-screen -translate-x-1/2 border-b-2 border-dotted border-black/15 sm:block`}
            >
                <nav aria-label="Main" className="flex items-center gap-6 px-6 py-3">
                    <ul className="flex items-center gap-1">
                        {NAV_LINKS.map(({ href, name }) => {
                            const on = activeKey(href);
                            return (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        aria-current={on ? "page" : undefined}
                                        className={`relative inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[15px] text-ink transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [font-family:var(--font-read),system-ui,sans-serif] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.97] motion-reduce:active:scale-100 ${on ? "" : "opacity-60 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-100"}`}
                                    >
                                        <span
                                            aria-hidden="true"
                                            className={`overflow-hidden transition-[width,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${on ? "w-[22px] opacity-100" : "w-0 opacity-0"}`}
                                        >
                                            <Pointer />
                                        </span>
                                        {name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                    <VisitorCount />
                </nav>
            </div>
        </header>
    );
}
