import { Reveal } from "./Reveal";
import { Tamagotchi } from "./Tamagotchi";
import { VibeBento } from "./VibeBento";
import type { VibeProject } from "./VibeCard";

export const PROJECTS: VibeProject[] = [
    {
        name: "Spider-Verse Interaction",
        slug: "spider-verse",
        line: "What if a mystery card could come to life? An interactive Spider-Verse-inspired experiment with a little cinematic magic.",
        tags: ["Creative Coding", "AI"],
        tools: ["chatgpt", "figma", "cursor", "xcode"],
        img: "/assets/cases/spider-verse.webp",
        href: "/work/spider-verse",
    },
    {
        name: "UX Laws: Learn Design Psychology",
        slug: "ux-laws",
        line: "An interactive way to explore UX laws, understand the psychology behind better design and make it easier to remember.",
        tags: ["Learning Experience", "AI"],
        tools: ["figma", "claude", "xcode"],
        img: "/assets/cases/uxie.webp",
        href: "/work/ux-laws",
    },
    {
        name: "Little Lights",
        slug: "little-lights",
        line: "A Diwali-inspired experiment exploring light, interaction and the joy of making something just for this occasion.",
        tags: ["Creative Experiment", "Diwali"],
        tools: ["figma", "claude"],
        img: "/assets/cases/little-lights.webp",
        href: "https://diwali-album.vercel.app/",
    },
];

export function VibeProjects() {
    return (
        <section aria-labelledby="vibe-title" className="pt-20">
            <VibeBento
                projects={PROJECTS}
                scroll
                header={
                    <div>
                        <Reveal>
                            <div className="flex items-center gap-3">
                                <span
                                    aria-hidden="true"
                                    className="grid h-8 w-10 -rotate-6 place-items-center rounded-md border border-[#ecd2b0] bg-[#fdf1df] font-mono text-sm text-[#9b6a3a] shadow-[0_3px_0_#ecd2b0] dark:border-[#5c4626] dark:bg-[#2f2617] dark:text-[#e6bb84] dark:shadow-[0_3px_0_#5c4626]"
                                >
                                    {"</>"}
                                </span>
                                <span className="label rounded-sm bg-[#fdece6] px-2.5 py-1 !text-[#b53424] dark:bg-[#3a201d] dark:!text-[#f2a593]">
                                    Vibe-coded projects
                                </span>
                            </div>
                            <div className="relative mt-4 w-fit">
                                <h2
                                    id="vibe-title"
                                    className="font-serif text-h2m text-head italic md:text-h2"
                                >
                                    Small ideas, big curiosities
                                </h2>
                                <Tamagotchi
                                    className="absolute bottom-0 left-full ml-14 hidden md:block"
                                    px={1.9}
                                />
                            </div>
                        </Reveal>
                        <Reveal>
                            <p className="printed mt-4 text-pretty">
                                Playful experiments, creative interactions and ideas I brought to
                                life with code + AI.
                            </p>
                        </Reveal>
                    </div>
                }
            />
        </section>
    );
}
