"use client";

import { type ReactNode, useEffect, useState } from "react";

import { Folder, PaperEdge } from "@/components/casestudy/Folder";
import { Mascot } from "@/components/Mascot";
import { Paperclip } from "@/components/PaperStack";

// Render-only page (not linked, not shipped): draws one Open Graph image at 1200×630
// so it can be captured into a static `opengraph-image.png`. Pick the image with the hash,
// e.g. /lab/og-render#home or /lab/og-render#bounce-daily.

const CASES: Record<string, { title: string; line: string; img: string }> = {
    appx: {
        title: "AppX",
        line: "Product design across the AppX ecosystem: the CMS, the learner app, the web platform and TeachX.",
        img: "/assets/cases/appx-banner.webp",
    },
    teachx: {
        title: "TeachX",
        line: "An AI teammate for every teacher: question papers, notes, slides and grading inside AppX.",
        img: "/assets/cases/teachx/hero.webp",
    },
    "bounce-daily": {
        title: "Bounce Daily",
        line: "From a document wall to a rider journey: redesigning the Bounce Daily rider app.",
        img: "/assets/cases/bounce-daily-v2.webp",
    },
    "eight-money": {
        title: "eight.money",
        line: "Designing eight.money from 0 to 1: one place to see, use and optimise your cards and wallets.",
        img: "/assets/cases/eight-banner.webp",
    },
    keploy: {
        title: "Keploy",
        line: "Product and visual design for Keploy, an open-source test case generation platform.",
        img: "/assets/cases/early-keploy.webp",
    },
    geeksforgeeks: {
        title: "GeeksforGeeks",
        line: "Graphic design internship: article banners, YouTube thumbnails, Google ads and more.",
        img: "/assets/cases/early-gfg.webp",
    },
    dualite: {
        title: "Dualite",
        line: "Illustrations and marketing creatives for Dualite, an AI-powered full-stack development tool.",
        img: "/assets/cases/early-dualite.webp",
    },
    "spider-verse": {
        title: "Spider-Verse cards",
        line: "What if the Spider-Verse chose you? Opening a trading card pack, as a web experience.",
        img: "/assets/cases/spider-verse.webp",
    },
    "ux-laws": {
        title: "UXie",
        line: "UX laws made playful: 106 laws in a deck you can swipe, recall, hear and play.",
        img: "/assets/cases/uxie.webp",
    },
};

function Url({ className = "" }: { className?: string }) {
    return (
        <span className={`font-mono text-[20px] tracking-[0.14em] uppercase ${className}`}>
            sanskritigupta.in
        </span>
    );
}

function Bubble({ children }: { children: ReactNode }) {
    return (
        <div className="relative rounded-2xl border border-line bg-white px-5 py-2.5 text-center font-mono text-[20px] leading-[1.3] text-head shadow-[0_10px_20px_-12px_rgba(60,40,20,0.4)]">
            {children}
            <span className="absolute -bottom-[7px] left-1/2 size-3.5 -translate-x-1/2 rotate-45 border-r border-b border-line bg-white" />
        </div>
    );
}

/* Homepage (and every page without its own image): the folder, with the mascot and intro lines. */
function Home() {
    return (
        <div className="absolute inset-0 bg-[#f7f3ec]">
            <div className="absolute top-[92px] right-[-40px] bottom-[-40px] left-[110px]">
                <Folder />
                <div className="relative h-full">
                    <PaperEdge />
                    <Paperclip className="absolute -top-6 left-2 z-10 !h-[70px] !w-6 rotate-[18deg]" />
                    <span
                        className="absolute top-0 left-[30px] z-10 w-[40px] rotate-180 rounded-t-[2px] px-[11px] py-6 font-mono text-[14px] font-bold tracking-[0.2em] text-[#f6e4d8] uppercase [writing-mode:vertical-rl]"
                        style={{ backgroundColor: "#c64a40" }}
                    >
                        Portfolio
                    </span>
                    <div className="relative grid h-[498px] grid-cols-[1fr_330px] gap-4 pt-14 pr-[96px] pl-[120px]">
                        <div className="flex flex-col">
                            <p className="mt-[109px] font-serif text-[40px] leading-[1.2] whitespace-nowrap text-head">
                                Product Design is my craft.
                                <br />
                                Engineering is my foundation.
                                <br />
                                <span className="font-worn">Curiosity is my compass.</span>
                            </p>
                            <p className="mt-[22px] font-mono text-[22px] text-[#5c5c5c]">
                                Product designer who also ships in code.
                            </p>
                            <Url className="mt-auto pb-[21px] text-[21px] font-bold text-[#c8553b]" />
                        </div>
                        <div className="grid content-start justify-items-center">
                            <Bubble>
                                Hey, i&apos;m
                                <br />
                                Sanskriti
                            </Bubble>
                            <Mascot start="coffee" className="mt-4 w-[330px]" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function CaseFolder({ title, line, img }: { title: string; line: string; img: string }) {
    return (
        <div className="absolute inset-0 bg-[#f7f3ec]">
            <div className="absolute top-[92px] right-[-40px] bottom-[-40px] left-[110px]">
                <Folder />
                <div className="relative h-full">
                    <PaperEdge />
                    <Paperclip className="absolute -top-6 left-2 z-10 !h-[70px] !w-6 rotate-[18deg]" />
                    <span
                        className="absolute top-0 left-[30px] z-10 w-[40px] rotate-180 rounded-t-[2px] px-[11px] py-6 font-mono text-[14px] font-bold tracking-[0.2em] text-[#f6e4d8] uppercase [writing-mode:vertical-rl]"
                        style={{ backgroundColor: "#c64a40" }}
                    >
                        Case study
                    </span>
                    <div className="relative grid h-[498px] grid-cols-[1fr_400px] gap-12 pt-14 pr-[156px] pl-[120px]">
                        <div className="flex flex-col">
                            <span className="font-mono text-[18px] tracking-[0.14em] text-[#8a8a8a] uppercase">
                                Sanskriti Gupta · Portfolio
                            </span>
                            <h1 className="mt-4 font-serif text-[76px] leading-[1.02] text-head">
                                {title}
                            </h1>
                            <p className="mt-5 font-mono text-[22px] leading-[1.5] text-[#5c5c5c]">
                                {line}
                            </p>
                            <Url className="mt-auto pb-14 text-[#c8553b]" />
                        </div>
                        <div className="relative pt-4">
                            <Paperclip className="absolute -top-2 right-10 z-10 !h-[64px] !w-6 rotate-[8deg]" />
                            <div className="rotate-[2deg] rounded-[4px] bg-white p-2.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_18px_30px_-16px_rgba(60,40,20,0.45)]">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={img}
                                    alt=""
                                    className="block aspect-[4/3] w-full rounded-[2px] object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function OgRender() {
    const [id, setId] = useState<string | null>(null);
    useEffect(() => {
        const read = () => setId(location.hash.slice(1) || "home");
        read();
        // keep the dev-mode Next badge out of captures
        const hide = setInterval(() => document.querySelector("nextjs-portal")?.remove(), 200);
        window.addEventListener("hashchange", read);
        return () => {
            clearInterval(hide);
            window.removeEventListener("hashchange", read);
        };
    }, []);
    if (!id) return null;
    const c = CASES[id];
    return (
        <div
            data-og-ready={id}
            className="fixed top-0 left-0 z-[100] h-[630px] w-[1200px] overflow-hidden"
        >
            {c ? <CaseFolder {...c} /> : <Home />}
        </div>
    );
}
