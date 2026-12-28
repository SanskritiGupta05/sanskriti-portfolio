import { Mascot } from "@/components/Mascot";

import { SpeechBubble } from "./SpeechBubble";

export function HeroGreeting() {
    return (
        <>
            <Mascot start="coffee" flushLeft className="w-[128px] shrink-0 max-[359px]:w-[104px]" />
            <SpeechBubble />
        </>
    );
}
