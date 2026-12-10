import { BeyondWork } from "@/components/home/BeyondWork";
import { VibeProjects } from "@/components/VibeProjects";

import { Band } from "./Rules";
import { SheetBody } from "./SheetBody";

export function VibeSheet() {
    return (
        <SheetBody>
            <VibeProjects />
            <div className="pt-20">
                <Band />
            </div>
            {/* Toolkit (stamp board, src/components/Toolkit.tsx) hidden for now; put <Toolkit /> and a Band back here to show it. */}
            <BeyondWork />
        </SheetBody>
    );
}
