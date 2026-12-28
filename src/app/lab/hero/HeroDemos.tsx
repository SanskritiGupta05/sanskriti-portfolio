"use client";

import { useState } from "react";

import { type AppXSpot, HeroSection } from "@/components/home/HeroSection";
import { NightSky } from "@/components/home/NightSky";
import { WatercolorHero } from "@/components/home/WatercolorHero";
import { Nav } from "@/components/Nav";
import { VideoCarousel } from "@/components/playground/VideoCarousel";
import { Reveal } from "@/components/Reveal";

const DEMOS: { name: string; label: string; appx: AppXSpot }[] = [
    { name: "Now", label: "", appx: "line" },
    { name: "A", label: "In the sentence", appx: "sentence" },
    { name: "B", label: "In the greeting", appx: "greeting" },
    { name: "C", label: "Next to the buttons", appx: "buttons" },
];

export function HeroDemos() {
    const [active, setActive] = useState(0);
    const { appx } = DEMOS[active];

    return (
        <div className="overflow-x-clip">
            <div className="mx-auto w-full max-w-[874px] px-6">
                <Nav />
                <main key={active}>
                    <div className="relative isolate">
                        <NightSky className="-top-28 h-[calc(100%+19.5rem)]" />
                        <WatercolorHero className="-top-28 h-[calc(100%+19.5rem)]" />
                        <HeroSection appx={appx} />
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
