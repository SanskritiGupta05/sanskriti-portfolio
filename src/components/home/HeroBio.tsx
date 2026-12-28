import { Keyword } from "@/components/Keyword";

import { AppXMention } from "./AppXMention";
import type { AppXSpot } from "./HeroSection";
import { AIIcon, MotionIcon, UXIcon, YCIcon } from "./SkillIcons";

export function HeroBio({ appx }: { appx: AppXSpot }) {
    return (
        <>
            {appx === "line" && <AppXMention>Currently designing at</AppXMention>}
            <p className="text-sm leading-[2.15] text-pretty text-ink/80 [-webkit-text-stroke:0.2px_currentColor]">
                Product designer{" "}
                {appx === "sentence" && (
                    <>
                        at{" "}
                        <span className="whitespace-nowrap">
                            AppX (YC&rsquo;21)
                            <YCIcon />
                        </span>{" "}
                    </>
                )}
                with an engineering mindset, crafting thoughtful experiences through{" "}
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
