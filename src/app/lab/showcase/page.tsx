import type { Metadata } from "next";

import { type MarkStyle, Showcase } from "./Showcase";

export const metadata: Metadata = {
    title: "Primary case studies · showcase",
    robots: { index: false },
};

const OPTIONS: { letter: string; mark: MarkStyle; title: string; note: string }[] = [
    {
        letter: "A",
        mark: "panel",
        title: "Grey panel (current)",
        note: "The open project sits in a pressed-in paper panel.",
    },
    {
        letter: "B",
        mark: "underline",
        title: "Hand-drawn underline",
        note: "No panel. The open project's name gets a red hand-drawn underline, the same mark as the headings.",
    },
    {
        letter: "C",
        mark: "pixel",
        title: "Pixel marker",
        note: "No panel. A small red pixel arrow takes the place of the open project's number.",
    },
];

export default function ShowcaseLab() {
    return (
        <main className="mx-auto grid w-full max-w-[1120px] gap-24 px-6 py-16">
            {OPTIONS.map((o) => (
                <div key={o.mark} className="grid gap-8">
                    <div className="grid gap-1.5 border-b border-dashed border-black/10 pb-5 dark:border-white/10">
                        <span className="label">Option {o.letter}</span>
                        <p className="font-serif text-[22px] leading-tight text-head">{o.title}</p>
                        <p className="text-[15px] text-muted-foreground">{o.note}</p>
                    </div>
                    <Showcase mark={o.mark} />
                </div>
            ))}
        </main>
    );
}
