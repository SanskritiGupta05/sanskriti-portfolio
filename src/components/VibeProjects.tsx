import { ContribGrid } from "./ContribGrid";
import { Reveal } from "./Reveal";
import { Tamagotchi } from "./Tamagotchi";
import { VibeActivity } from "./VibeActivity";
import { VibeBento } from "./VibeBento";
import type { VibeProject } from "./VibeCard";
import { VibeCards } from "./VibeCards";
import { VibeContents } from "./VibeContents";
import { VibeList } from "./VibeList";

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

export function VibeProjects({
    variant = "console",
}: {
    variant?: "activity" | "list" | "contents" | "cards" | "console";
}) {
    const id = `vibe-title-${variant}`;
    const header = (
        <div className="relative">
            {variant !== "activity" && (
                <ContribGrid className="absolute top-0 right-0 hidden md:block" />
            )}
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
            {variant === "activity" && <VibeActivity projects={PROJECTS} scroll header={header} />}
            {variant === "list" && <VibeList projects={PROJECTS} scroll header={header} />}
            {variant === "contents" && <VibeContents projects={PROJECTS} header={header} />}
            {variant === "cards" && <VibeCards projects={PROJECTS} header={header} />}
            {variant === "console" && (
                <VibeBento projects={PROJECTS} middle="console" scroll header={header} />
            )}
        </section>
    );
}
