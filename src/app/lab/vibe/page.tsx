import type { Metadata } from "next";

import { PROJECTS } from "@/components/VibeProjects";
import { VibeTerminal } from "@/components/VibeTerminal";

export const metadata: Metadata = {
    title: "Vibe-coded projects · terminal",
    robots: { index: false },
};

export default function VibeLab() {
    return (
        <main className="mx-auto grid w-full max-w-[874px] gap-10 px-6 py-16">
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
            <VibeTerminal projects={PROJECTS} />
        </main>
    );
}
