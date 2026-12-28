import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";
import { Tamagotchi } from "./Tamagotchi";
import { VibeActivity } from "./VibeActivity";
import type { VibeProject } from "./VibeCard";

export const PROJECTS: VibeProject[] = [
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
        name: "Spider-Verse Interaction",
        slug: "spider-verse",
        line: "What if a mystery card could come to life? An interactive Spider-Verse-inspired experiment with a little cinematic magic.",
        tags: ["Creative Coding", "AI"],
        tools: ["chatgpt", "figma", "cursor", "xcode"],
        img: "/assets/cases/spider-verse.webp",
        href: "/work/spider-verse",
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
    const id = "vibe-title";
    const header = (
        <div>
            <Reveal>
                <SectionTag icon="</>">Vibe-coded projects</SectionTag>
                <div className="relative mt-4 w-fit">
                    <h2 id={id} className="font-serif text-h2m text-head italic md:text-h2">
                        Small ideas, big curiosities
                    </h2>
                    <Tamagotchi
                        className="absolute bottom-0 left-full ml-14 hidden md:block"
                        px={1.9}
                    />
                </div>
            </Reveal>
        </div>
    );

    return (
        <section aria-labelledby={id} className="pt-20">
            <VibeActivity projects={PROJECTS} scroll header={header} />
        </section>
    );
}
