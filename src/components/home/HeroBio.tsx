import { Keyword } from "@/components/Keyword";

import { AppXChip } from "./AppXChip";
import { AIIcon, MotionIcon, UXIcon } from "./SkillIcons";

export function HeroBio() {
    return (
        <>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-base">
                Currently designing at <AppXChip />
            </p>
            <p className="text-sm leading-[1.8] text-pretty text-ink/80 [-webkit-text-stroke:0.2px_currentColor]">
                Product designer with an engineering mindset, crafting thoughtful experiences
                through{" "}
                <Keyword
                    tone="quiet"
                    icon={<UXIcon />}
                    hint={0}
                    tools={["figjam", "cursor", "flow"]}
                >
                    UX
                </Keyword>
                ,{" "}
                <Keyword
                    tone="quiet"
                    icon={<MotionIcon />}
                    hint={1}
                    tools={["jitter", "figmaMotion", "claude"]}
                >
                    Motion
                </Keyword>{" "}
                and{" "}
                <Keyword
                    tone="quiet"
                    icon={<AIIcon />}
                    hint={2}
                    tools={["claude", "cursorAI", "github", "xcode", "vscode"]}
                >
                    AI-assisted design + dev
                </Keyword>
                .
            </p>
        </>
    );
}
