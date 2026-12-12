"use client";

import "./noren-menu.css";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect, useId, useRef, useState } from "react";

import { Pixel, type PixelName } from "./about/pixel";
import { VisitorCount } from "./VisitorCount";

export const NAV_LINKS: { href: string; name: string; jp: string; icon: PixelName }[] = [
    { href: "/", name: "Home", jp: "家", icon: "house" },
    { href: "/#work", name: "Work", jp: "作品", icon: "briefcase" },
    { href: "/about", name: "About", jp: "紹介", icon: "face" },
    { href: "/playground", name: "Playground", jp: "遊び場", icon: "sparkle" },
];

export function NorenMenu() {
    const [open, setOpen] = useState(false);
    const menu = useRef<HTMLElement>(null);
    const button = useRef<HTMLButtonElement>(null);
    const id = useId();
    const path = usePathname();
    const close = () => setOpen(false);

    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            setOpen(false);
            button.current?.focus();
        };
        const onPress = (event: PointerEvent) => {
            if (!menu.current?.contains(event.target as Node)) setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        window.addEventListener("pointerdown", onPress);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("pointerdown", onPress);
        };
    }, [open]);

    return (
        <nav ref={menu} aria-label="Main" data-open={open} className="noren-menu sm:hidden">
            <div aria-hidden="true" className="noren-veil" onClick={close} />
            <div className="noren-bar">
                <button
                    ref={button}
                    type="button"
                    aria-expanded={open}
                    aria-controls={id}
                    onClick={() => setOpen(!open)}
                    className="noren-toggle label rounded-sm !text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                    {open ? "Close" : "Menu"}
                </button>
                <span className="ml-auto flex">
                    <VisitorCount />
                </span>
            </div>
            <div id={id} className="noren-drop">
                <div aria-hidden="true" className="noren-rod" />
                <ul className="noren-cloth">
                    {NAV_LINKS.map(({ href, name, jp, icon }, i) => (
                        <li
                            key={href}
                            className="noren-panel"
                            style={{ "--i": i } as CSSProperties}
                        >
                            <Link
                                href={href}
                                onClick={close}
                                aria-current={href === path ? "page" : undefined}
                                className="noren-link"
                            >
                                <span aria-hidden="true" lang="ja" className="noren-jp">
                                    {jp}
                                </span>
                                <Pixel name={icon} className="size-6" />
                                <span className="noren-name">{name}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
