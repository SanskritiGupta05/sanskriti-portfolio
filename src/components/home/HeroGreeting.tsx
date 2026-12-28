import { Mascot } from "@/components/Mascot";
import { NameSwap } from "@/components/NameSwap";

import { AppXMention } from "./AppXMention";

export function HeroGreeting({ appx = false }: { appx?: boolean }) {
    return (
        <>
            <Mascot start="coffee" flushLeft className="w-[128px] shrink-0" />
            <div className="relative w-fit rounded-2xl border border-line bg-bg px-4 py-2 text-sm leading-5 whitespace-nowrap text-ink shadow-[0_6px_14px_-9px_rgba(60,40,20,0.35)]">
                Hey, i&rsquo;m
                <br />
                <NameSwap />
                {appx && (
                    <AppXMention className="mt-1 block max-[359px]:[&_svg]:hidden">
                        <span className="max-sm:hidden">designing </span>at
                    </AppXMention>
                )}
                <span
                    aria-hidden="true"
                    className="absolute top-1/2 -left-[5px] size-2.5 -translate-y-1/2 rotate-45 border-b border-l border-line bg-bg"
                />
            </div>
        </>
    );
}
