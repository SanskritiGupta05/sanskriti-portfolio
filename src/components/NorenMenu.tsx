"use client";

import "./noren-menu.css";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useId, useRef, useState } from "react";

import { VisitorCount } from "./VisitorCount";

const LINKS = [
    { href: "/work", name: "Work", jp: "作品" },
    { href: "/about", name: "About", jp: "紹介" },
    { href: "/playground", name: "Playground", jp: "遊び場" },
];

export function NorenMenu() {
    const [open, setOpen] = useState(false);
    const menu = useRef<HTMLElement>(null);
    const button = useRef<HTMLButtonElement>(null);
    const id = useId();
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
                <Link href="/" aria-label="Sanskriti, home" onClick={close}>
                    <Image
                        src="/assets/stamp-s-nav.webp"
                        alt=""
                        width={36}
                        height={39}
                        unoptimized
                        priority
                        className="-rotate-6"
                    />
                </Link>
                <button
                    ref={button}
                    type="button"
                    aria-expanded={open}
                    aria-controls={id}
                    onClick={() => setOpen(!open)}
                    className="noren-toggle label !text-ink"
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
                    {LINKS.map(({ href, name, jp }, i) => (
                        <li
                            key={href}
                            className="noren-panel"
                            style={{ "--i": i } as CSSProperties}
                        >
                            <Link href={href} onClick={close} className="noren-link">
                                <span aria-hidden="true" lang="ja" className="noren-jp">
                                    {jp}
                                </span>
                                <span className="noren-name">{name}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
