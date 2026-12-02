import type { Metadata } from "next";
import Image from "next/image";

import { Pixel } from "@/components/about/pixel";
import { CaseStudies } from "@/components/CaseStudies";
import { EarlyCareer } from "@/components/EarlyCareer";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PaperStack } from "@/components/PaperStack";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { VibeProjects } from "@/components/VibeProjects";

export const metadata: Metadata = {
    title: "Work · Sanskriti",
    description: "Primary case studies, vibe-coded projects and early career work by Sanskriti.",
};

const TIERS = [
    { id: "primary", label: "Primary case studies" },
    { id: "vibe", label: "Vibe-coded projects" },
    { id: "early", label: "Early career" },
];

const LOGOS = [
    { src: "/assets/work/logos/appx.webp", alt: "AppX", w: 321, h: 137, cls: "h-7" },
    {
        src: "/assets/work/logos/dreamlaunch.webp",
        alt: "Dreamlaunch Studios",
        w: 64,
        h: 41,
        cls: "h-6",
    },
    { src: "/assets/work/logos/gfg.webp", alt: "GeeksforGeeks", w: 240, h: 122, cls: "h-5" },
];

export default function WorkPage() {
    return (
        <div className="mx-auto w-full max-w-[874px] px-6">
            <PaperStack
                hero={
                    <>
                        <Nav />
                        <main className="pt-10 pb-28 text-center">
                            <Reveal
                                as="h1"
                                order={0}
                                className="mx-auto font-serif text-h2m text-balance text-head md:text-h2"
                            >
                                From early ideas and messy problems{" "}
                                <br className="hidden md:inline" />
                                to polished, shipped experiences
                            </Reveal>
                            <Reveal
                                order={1}
                                className="skeu mx-auto mt-10 flex w-fit flex-wrap items-center justify-center gap-x-8 gap-y-4 rounded-[28px] px-6 py-4 md:rounded-full md:px-8"
                            >
                                <span className="flex items-center gap-3 text-left">
                                    <Pixel name="briefcase" className="size-8" />
                                    <span className="grid leading-tight">
                                        <span className="text-base text-head">1.5+ years</span>
                                        <span className="text-sm text-muted-foreground">
                                            of experience
                                        </span>
                                    </span>
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="hidden h-12 w-px bg-line sm:block"
                                />
                                <ul
                                    className="flex items-center gap-8"
                                    aria-label="Where I've worked"
                                >
                                    {LOGOS.map((l) => (
                                        <li key={l.alt}>
                                            <Image
                                                src={l.src}
                                                alt={l.alt}
                                                width={l.w}
                                                height={l.h}
                                                unoptimized
                                                className={`${l.cls} w-auto`}
                                            />
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                            <Stagger
                                as="ol"
                                className="mt-10 flex flex-wrap justify-center gap-3 md:gap-5"
                            >
                                {TIERS.map((t, i) => (
                                    <StaggerItem as="li" key={t.id}>
                                        <a
                                            href={`#${t.id}`}
                                            className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-base transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none ${i === 0 ? "bg-[radial-gradient(140%_120%_at_25%_0%,#f2603f_0%,#e0412a_50%,#c22f1c_100%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-2px_0_rgba(120,20,10,0.25),0_12px_24px_-10px_rgba(214,58,36,0.75)]" : "skeu text-ink"}`}
                                        >
                                            <span
                                                className={i === 0 ? "text-white/85" : "text-ink"}
                                            >
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            {t.label}
                                        </a>
                                    </StaggerItem>
                                ))}
                            </Stagger>
                        </main>
                    </>
                }
                sheets={[
                    {
                        id: "primary",
                        content: (
                            <div className="mx-auto w-full max-w-[874px] px-6 pb-24">
                                <CaseStudies />
                            </div>
                        ),
                    },
                    {
                        id: "vibe",
                        content: (
                            <div className="mx-auto w-full max-w-[874px] px-6 pb-24">
                                <VibeProjects />
                            </div>
                        ),
                    },
                    {
                        id: "early",
                        content: (
                            <div className="mx-auto w-full max-w-[874px] px-6">
                                <EarlyCareer />
                                <Footer />
                            </div>
                        ),
                    },
                ]}
            />
        </div>
    );
}
