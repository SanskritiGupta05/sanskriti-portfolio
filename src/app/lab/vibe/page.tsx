import type { Metadata } from "next";

import { VibeBento } from "@/components/VibeBento";
import { PROJECTS } from "@/components/VibeProjects";
import { VibeTerminal } from "@/components/VibeTerminal";
import { VibeTiles } from "@/components/VibeTiles";
import { VibeWindows } from "@/components/VibeWindows";

import { EditorDemo, InspectorDemo, InstallDemo } from "./Alternatives";

export const metadata: Metadata = {
    title: "Vibe-coded projects · directions",
    robots: { index: false },
};

const OPTIONS = [
    {
        letter: "G",
        title: "Bento collage (from your second reference)",
        note: "One big featured card in the middle with the heading and case study button. Frosted tiles around it: an app icon, the project list, the description with tags and tools, and a three-dot switcher. Pick a project and the middle card changes.",
        node: <VibeBento projects={PROJECTS} scroll />,
    },
    {
        letter: "F",
        title: "Three tiles (from your reference)",
        note: "Three cards side by side: heading and text on top, a coloured corner square, the thumbnail inside a mini terminal window on a soft colour wash. The whole card is the link.",
        node: <VibeTiles projects={PROJECTS} />,
    },
    {
        letter: "E",
        title: "Window cards (new)",
        note: "Each project is its own little terminal window with its thumbnail and heading inside. Light window in light mode, dark in dark mode. The heading types in when the card scrolls into view.",
        node: <VibeWindows projects={PROJECTS} />,
    },
    {
        letter: "A",
        title: "Terminal",
        note: "Projects are files you open. The command types, builds and prints the details, while a preview window pixel-builds.",
        node: <VibeTerminal projects={PROJECTS} />,
    },
    {
        letter: "B",
        title: "Code editor",
        note: "Each project is a file in the explorer. Its details show as code, with a preview pane and a status bar.",
        node: <EditorDemo projects={PROJECTS} />,
    },
    {
        letter: "C",
        title: "App install",
        note: "The three projects install one after another with progress bars, then become launchable app tiles.",
        node: <InstallDemo projects={PROJECTS} />,
    },
    {
        letter: "D",
        title: "Dev-tools inspector",
        note: "An Elements tree next to the rendered card. Hover a line to light up that part of the card with its real size.",
        node: <InspectorDemo projects={PROJECTS} />,
    },
];

export default function VibeLab() {
    return (
        <main className="mx-auto grid w-full max-w-[874px] grid-cols-1 gap-24 px-6 py-16">
            <div className="grid gap-4">
                <span className="label">Vibe-coded projects</span>
                <h1 className="font-serif text-h2m text-head italic md:text-h2">
                    Small ideas, big curiosities
                </h1>
                <p className="printed max-w-[62ch] text-pretty">
                    Playful experiments, creative interactions and ideas I brought to life with code
                    + AI.
                </p>
            </div>
            {OPTIONS.map((o) => (
                <section key={o.letter} className="grid grid-cols-1 gap-8">
                    <div className="grid gap-1.5 border-b border-dashed border-black/10 pb-5 dark:border-white/10">
                        <span className="label">Option {o.letter}</span>
                        <p className="font-serif text-[22px] leading-tight text-head">{o.title}</p>
                        <p className="text-[15px] text-muted-foreground">{o.note}</p>
                    </div>
                    {o.node}
                </section>
            ))}
        </main>
    );
}
