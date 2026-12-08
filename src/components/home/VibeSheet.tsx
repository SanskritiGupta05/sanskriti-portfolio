import { BeyondWork } from "@/components/home/BeyondWork";
import { Toolkit } from "@/components/Toolkit";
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
            <Toolkit />
            <div className="pt-20">
                <Band />
            </div>
            <BeyondWork />
        </SheetBody>
    );
}
