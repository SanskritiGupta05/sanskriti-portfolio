"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Pixel } from "./about/pixel";
import { NAV_LINKS, NorenMenu } from "./NorenMenu";
import { VisitorCount } from "./VisitorCount";

export function Nav() {
    const path = usePathname();

    return (
        <header className="max-sm:relative max-sm:z-[15] max-sm:pt-6 max-sm:pb-5 sm:py-8">
            <NorenMenu />
            <nav aria-label="Main" className="hidden items-center justify-center gap-7 sm:flex">
                <ul className="flex items-center gap-7">
                    {NAV_LINKS.map(({ href, name, icon }) => (
                        <li key={href}>
                            <Link
                                href={href}
                                aria-current={href === path ? "page" : undefined}
                                className="group label inline-flex min-h-11 items-center gap-2 rounded-sm !text-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink aria-[current=page]:underline"
                            >
                                <Pixel
                                    name={icon}
                                    className="size-5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:-translate-y-0.5"
                                />
                                {name}
                            </Link>
                        </li>
                    ))}
                </ul>
                <VisitorCount />
            </nav>
        </header>
    );
}
