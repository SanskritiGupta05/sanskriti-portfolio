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
            <Tag>compare · A · current</Tag>
            <VibeProjects />
            <Tag>compare · B · console style</Tag>
            <VibeProjects variant="console" />
            <div className="pt-20">
                <Band />
            </div>
            <BeyondWork />
        </SheetBody>
    );
}
