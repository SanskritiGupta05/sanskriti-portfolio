"use client";

import { type MarkStyle, ProjectShowcase } from "@/components/ProjectShowcase";

export type { MarkStyle };

export function Showcase({ mark = "panel" }: { mark?: MarkStyle }) {
    return (
        <section className="grid gap-10">
            <div className="grid gap-3">
                <span className="label">Primary case studies</span>
                <h2 className="font-serif text-h2m text-head md:text-h2">
                    From problems to shipped products.
                </h2>
            </div>
            <ProjectShowcase mark={mark} />
        </section>
    );
}
