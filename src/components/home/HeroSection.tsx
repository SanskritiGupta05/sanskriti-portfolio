import { Reveal } from "@/components/Reveal";
import { SakuraButtonLink } from "@/components/ui/sakura-button";

import { AppXMention } from "./AppXMention";
import { HeroBio } from "./HeroBio";
import { HeroGreeting } from "./HeroGreeting";

export type AppXSpot = "line" | "sentence" | "greeting" | "buttons";

export function HeroSection({ appx = "line" }: { appx?: AppXSpot }) {
    return (
        <section className="mx-auto max-w-[600px] pt-2 pb-2">
            <Reveal order={0} className="flex items-center gap-3">
                <HeroGreeting appx={appx === "greeting"} />
            </Reveal>
            <div className="mt-4 grid gap-4">
                <Reveal
                    as="h1"
                    order={1}
                    className="font-serif text-lg leading-[1.12] tracking-[-0.02em] text-head min-[375px]:text-h1 md:text-h1l"
                >
                    Designing at the intersection of <br />
                    <span className="font-worn whitespace-nowrap">technology and curiosity.</span>
                </Reveal>
                <Reveal order={2} className="grid gap-2">
                    <HeroBio appx={appx} />
                </Reveal>
                <Reveal order={3} className="pt-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-4">
                        <SakuraButtonLink
                            href="https://drive.google.com/file/d/1ZYIcYRnJme61YLq6v73zbSp33Q6j36El/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            finish="raised"
                            small
                        >
                            Résumé
                        </SakuraButtonLink>
                        <SakuraButtonLink href="/#work" tone="paper" finish="raised" small>
                            See work
                        </SakuraButtonLink>
                        {appx === "buttons" && (
                            <AppXMention className="sm:ml-2">Currently at</AppXMention>
                        )}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
