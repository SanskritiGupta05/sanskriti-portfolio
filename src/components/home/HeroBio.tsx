import { Keyword } from "@/components/Keyword";

import { AppXBadge } from "./AppXBadge";

export function HeroBio() {
    return (
        <p className="printed max-w-[62ch] text-base text-pretty">
            Currently a product designer at <AppXBadge />. I work across{" "}
            <Keyword hint={0} tools={["figma", "photoshop", "illustrator"]}>
                visual design
            </Keyword>
            ,{" "}
            <Keyword hint={1} tools={["figjam", "cursor", "flow"]}>
                UX
            </Keyword>{" "}
            and{" "}
            <Keyword hint={2} tools={["jitter", "figmaMotion", "claude"]}>
                motion
            </Keyword>
            , helping startups take ideas from 0 to 1. With a background in computer science,
            I&apos;m also exploring{" "}
            <Keyword hint={3} tools={["claude", "cursorAI", "github", "xcode", "vscode"]}>
                AI-assisted development
            </Keyword>{" "}
            and building things beyond the design canvas.
        </p>
    );
}
