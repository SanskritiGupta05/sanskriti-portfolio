"use client";

import "./computer.css";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import firstComputer from "../../../public/assets/about/first-computer.jpg";

const FILES = [
    { id: "photo", label: "Photo", title: "our-first-computer.jpg", mark: "▣" },
    { id: "word", label: "Word", title: "dad.doc - Microsoft Word", mark: "W" },
    { id: "excel", label: "Excel", title: "dad.xls - Microsoft Excel", mark: "X" },
] as const;

const ROWS = [
    ["Brought home", "our first computer"],
    ["Taught", "Word, Excel and more"],
    ["Passed on", "the curiosity"],
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);

export function Computer() {
    const root = useRef<HTMLDivElement>(null);
    const pointer = useRef<SVGSVGElement>(null);
    const [on, setOn] = useState(true);
    const [open, setOpen] = useState<(typeof FILES)[number]["id"] | null>("photo");
    const file = FILES.find((f) => f.id === open);

    useEffect(() => {
        const el = root.current!;
        let step: number | null = 0;
        const onBeat = (e: Event) => {
            const now = (e as CustomEvent<number | null>).detail;
            const arrow = pointer.current!;
            if (now === null) {
                step = 0;
                arrow.style.opacity = "0";
                setOn(true);
                setOpen("photo");
                return;
            }
            setOn(now > -0.2);
            const next = now < -0.03 ? null : Math.min(2, Math.floor(now + 0.03));
            if (next !== step) {
                step = next;
                setOpen(next === null ? null : FILES[next].id);
            }
            const icons = [...el.querySelectorAll<HTMLElement>(".pc-icon")];
            const y = (i: number) => icons[i].offsetTop + icons[i].offsetHeight * 0.45;
            const first = smooth(clamp((now - 0.4) / 0.5));
            const second = smooth(clamp((now - 1.4) / 0.5));
            const top = y(0) + (y(1) - y(0)) * first + (y(2) - y(1)) * second;
            const swing = 4 * (first * (1 - first) + second * (1 - second)) * 14;
            const left = icons[0].offsetLeft + icons[0].offsetWidth * 0.6 + swing;
            arrow.style.opacity = now > -0.03 ? "1" : "0";
            arrow.style.transform = `translate3d(${left}px,${top}px,0)`;
        };
        el.addEventListener("beat", onBeat);
        return () => el.removeEventListener("beat", onBeat);
    }, []);

    return (
        <div ref={root} data-beat="" data-off={on ? undefined : ""} className="pc">
            <div className="pc-case">
                <div className="pc-screen">
                    <div role="group" aria-label="Files on dad's computer" className="pc-icons">
                        {FILES.map((f) => (
                            <button
                                key={f.id}
                                type="button"
                                aria-pressed={f.id === open}
                                onClick={() => setOpen(f.id)}
                                className="pc-icon"
                            >
                                <span aria-hidden="true" className={`pc-mark pc-${f.id}`}>
                                    {f.mark}
                                </span>
                                {f.label}
                            </button>
                        ))}
                    </div>
                    {file && (
                        <div key={open} className={`pc-window pc-from-${open}`}>
                            <p className={`pc-bar pc-${open}`}>{file.title}</p>
                            {open === "photo" && (
                                <Image
                                    src={firstComputer}
                                    alt="The family's first computer: a black monitor, speakers and a printer on a wooden desk, with the CPU tower below and a plastic chair in front"
                                    sizes="(min-width: 768px) 520px, 80vw"
                                    className="pc-photo"
                                />
                            )}
                            {open === "word" && (
                                <div className="pc-doc">
                                    <p className="pc-doc-title">My dad, the tech geek</p>
                                    <p>
                                        He taught students Microsoft Word, Excel and other software.
                                    </p>
                                    <p>I grew up watching him do what he loved.</p>
                                </div>
                            )}
                            {open === "excel" && (
                                <table className="pc-sheet">
                                    <thead>
                                        <tr>
                                            <td />
                                            <th scope="col">A</th>
                                            <th scope="col">B</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {ROWS.map(([what, value], i) => (
                                            <tr key={what}>
                                                <th scope="row">{i + 1}</th>
                                                <td>{what}</td>
                                                <td>{value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}
                    <svg
                        ref={pointer}
                        aria-hidden="true"
                        viewBox="0 0 12 18"
                        className="pc-pointer"
                    >
                        <path
                            d="M1 1v13l3-3 2 5 2.5-1-2-5H11z"
                            fill="#fff"
                            stroke="#111"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span aria-hidden="true" className="pc-dark" />
                </div>
                <span aria-hidden="true" className="pc-light" />
            </div>
            <span aria-hidden="true" className="pc-neck" />
            <span aria-hidden="true" className="pc-foot" />
        </div>
    );
}
