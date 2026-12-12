import { BeyondWork } from "@/components/home/BeyondWork";
import { VibeProjects } from "@/components/VibeProjects";

import { Band } from "./Rules";
import { SheetBody } from "./SheetBody";

function Tag({ children }: { children: string }) {
    return (
        <span className="mt-16 inline-block border border-dashed border-[#c8553b] px-2 py-0.5 font-mono text-[11px] text-[#c8553b] first:mt-0">
            {children}
        </span>
    );
}

export function VibeSheet() {
    return (
        <SheetBody>
            <Tag>compare · 5 · activity graph (new layout)</Tag>
            <VibeProjects variant="activity" />
            <Tag>compare · 1 · list + preview, mirrored</Tag>
            <VibeProjects variant="list" />
            <Tag>compare · 2 · contents list with dotted leaders</Tag>
            <VibeProjects variant="contents" />
            <Tag>compare · 3 · three quiet cards</Tag>
            <VibeProjects variant="cards" />
            <Tag>compare · 4 · current console</Tag>
            <VibeProjects variant="console" />
            <div className="pt-20">
                <Band />
            </div>
            <BeyondWork />
        </SheetBody>
    );
}
