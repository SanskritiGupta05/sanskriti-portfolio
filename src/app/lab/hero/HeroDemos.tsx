"use client";

import { useState } from "react";

import { HeroSection } from "@/components/home/HeroSection";
import { NightSky } from "@/components/home/NightSky";
import { WatercolorHero } from "@/components/home/WatercolorHero";
import { Keyword } from "@/components/Keyword";
import { Mascot } from "@/components/Mascot";
import { Nav } from "@/components/Nav";
import { VideoCarousel } from "@/components/playground/VideoCarousel";
import { Reveal } from "@/components/Reveal";

import { AppXChip, BlossomButtons, Bubble, ButtonAndLink, PlainButtons, Row } from "./parts";

const HEAD = "font-serif text-h1m text-head md:text-h1";
const TAIL_LEFT = "top-1/2 -left-[5px] -translate-y-1/2 border-b border-l";
const TAIL_DOWN = "-bottom-[5px] left-1/2 -translate-x-1/2 border-r border-b";

function Headline() {
    return (
        <>
            Product Design is my craft. <br />
            <span className="whitespace-nowrap">Engineering is my foundation.</span>{" "}
            <span className="font-worn whitespace-nowrap">Curiosity is my compass.</span>
        </>
    );
}

function Stacked() {
    return (
        <section className="mx-auto max-w-[600px] pt-2 pb-2">
            <Reveal order={0} className="flex items-center gap-3">
                <Mascot start="coffee" flushLeft className="w-[128px] shrink-0" />
                <Bubble tail={TAIL_LEFT} />
            </Reveal>
            <div className="mt-4 grid gap-4">
                <Reveal as="h1" order={1} className={HEAD}>
                    Designing at the intersection of <br />
                    <span className="font-worn whitespace-nowrap">technology and curiosity.</span>
                </Reveal>
                <Reveal order={2} className="grid gap-3">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-base">
                        Currently designing at <AppXChip />
                    </p>
                    <p className="max-w-[56ch] text-base text-pretty text-[var(--muted-ink)]">
                        Product designer with an engineering mindset, crafting thoughtful
                        experiences through{" "}
                        <Keyword tone="quiet" hint={0} tools={["figjam", "cursor", "flow"]}>
                            UX
                        </Keyword>
                        ,{" "}
                        <Keyword tone="quiet" hint={1} tools={["jitter", "figmaMotion", "claude"]}>
                            motion
                        </Keyword>{" "}
                        and{" "}
                        <Keyword
                            tone="quiet"
                            hint={2}
                            tools={["claude", "cursorAI", "github", "xcode", "vscode"]}
                        >
                            AI-assisted design + dev
                        </Keyword>
                        .
                    </p>
                </Reveal>
                <Reveal order={3} className="pt-1">
                    <BlossomButtons />
                </Reveal>
            </div>
        </section>
    );
}

function SideBySide() {
    return (
        <section className="mx-auto grid w-fit gap-5 pt-4 pb-6 md:grid-cols-[auto_auto] md:items-center md:gap-8 md:pt-10">
            <Reveal order={0} className="flex w-fit flex-col items-center gap-3">
                <Bubble tail={TAIL_DOWN} />
                <Mascot start="coffee" className="w-[150px] md:w-[200px]" />
            </Reveal>
            <div className="grid gap-4">
                <Reveal as="h1" order={1} className={HEAD}>
                    <Headline />
                </Reveal>
                <Reveal order={2} className="grid gap-3.5">
                    <p className="max-w-[42ch] text-base text-pretty">
                        Product designer at AppX (YC&apos;21), helping startups take ideas from 0 to
                        1.
                    </p>
                    <div className="flex max-w-[440px] flex-wrap gap-2 text-sm">
                        <Keyword hint={0} tools={["figma", "photoshop", "illustrator"]}>
                            visual design
                        </Keyword>
                        <Keyword hint={1} tools={["figjam", "cursor", "flow"]}>
                            UX
                        </Keyword>
                        <Keyword hint={2} tools={["jitter", "figmaMotion", "claude"]}>
                            motion
                        </Keyword>
                        <Keyword
                            hint={3}
                            tools={["claude", "cursorAI", "github", "xcode", "vscode"]}
                        >
                            AI-assisted development
                        </Keyword>
                    </div>
                </Reveal>
                <Reveal order={3} className="pt-1">
                    <PlainButtons />
                </Reveal>
            </div>
        </section>
    );
}

function LineByLine() {
    return (
        <section className="mx-auto grid max-w-[780px] gap-5 pt-4 pb-4 md:grid-cols-[auto_1fr] md:items-start md:gap-10 md:pt-6">
            <Reveal order={0} className="flex w-fit flex-col items-center gap-3">
                <Bubble tail={TAIL_DOWN} />
                <Mascot start="coffee" className="w-[136px] md:w-[180px]" />
            </Reveal>
            <div className="grid gap-3">
                <Reveal as="h1" order={1} className="sr-only">
                    Product Design is my craft. Engineering is my foundation. Curiosity is my
                    compass.
                </Reveal>
                <Reveal order={2} className="grid">
                    <Row title="Product Design is my craft.">
                        <Keyword hint={0} tools={["figma", "photoshop", "illustrator"]}>
                            Visual design
                        </Keyword>
                        ,{" "}
                        <Keyword hint={1} tools={["figjam", "cursor", "flow"]}>
                            UX
                        </Keyword>{" "}
                        and{" "}
                        <Keyword hint={2} tools={["jitter", "figmaMotion", "claude"]}>
                            motion
                        </Keyword>{" "}
                        at AppX (YC&apos;21).
                    </Row>
                    <Row title="Engineering is my foundation.">
                        A background in computer science.
                    </Row>
                    <Row title={<span className="font-worn">Curiosity is my compass.</span>}>
                        Exploring{" "}
                        <Keyword
                            hint={3}
                            tools={["claude", "cursorAI", "github", "xcode", "vscode"]}
                        >
                            AI-assisted development
                        </Keyword>
                        .
                    </Row>
                </Reveal>
                <Reveal order={3}>
                    <ButtonAndLink />
                </Reveal>
            </div>
        </section>
    );
}

const DEMOS = [
    { name: "Now", label: "", Hero: HeroSection },
    { name: "A", label: "Stacked", Hero: Stacked },
    { name: "B", label: "Side by side", Hero: SideBySide },
    { name: "C", label: "Line by line", Hero: LineByLine },
];

export function HeroDemos() {
    const [active, setActive] = useState(1);
    const { Hero } = DEMOS[active];

    return (
        <div className="overflow-x-clip">
            <div className="mx-auto w-full max-w-[874px] px-6">
                <Nav />
                <main key={active}>
                    <div className="relative isolate">
                        <NightSky className="-top-28 h-[calc(100%+19.5rem)]" />
                        <WatercolorHero className="-top-28 h-[calc(100%+19.5rem)]" />
                        <Hero />
                    </div>
                    <Reveal order={4} className="relative z-10 -mt-3.5">
                        <VideoCarousel />
                    </Reveal>
                </main>
            </div>
            <div
                role="group"
                aria-label="Hero demos"
                className="fixed bottom-5 left-1/2 z-50 flex w-max max-w-[calc(100vw-24px)] -translate-x-1/2 gap-1 overflow-x-auto rounded-full border border-line bg-bg p-1 shadow-[0_12px_30px_-12px_rgba(60,40,20,0.45)]"
            >
                {DEMOS.map((demo, i) => (
                    <button
                        key={demo.name}
                        type="button"
                        aria-pressed={i === active}
                        onClick={() => {
                            setActive(i);
                            window.scrollTo({ top: 0 });
                        }}
                        className={`shrink-0 cursor-pointer rounded-full px-3.5 py-2 text-sm whitespace-nowrap ${i === active ? "bg-head text-bg" : "text-ink hover:bg-surface"}`}
                    >
                        {demo.name}
                        {demo.label && <span className="hidden md:inline"> · {demo.label}</span>}
                    </button>
                ))}
            </div>
        </div>
    );
}
