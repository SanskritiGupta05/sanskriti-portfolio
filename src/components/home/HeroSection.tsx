import { Reveal } from "@/components/Reveal";
import { SakuraButtonLink } from "@/components/ui/sakura-button";

import { HeroBio } from "./HeroBio";
import { HeroGreeting } from "./HeroGreeting";

export function HeroSection() {
    return (
        <section className="mx-auto max-w-[600px] pt-2 pb-2">
            <Reveal order={0} className="flex items-center gap-3">
                <HeroGreeting />
            </Reveal>
            <div className="mt-4 grid gap-4">
                <Reveal
                    as="h1"
                    order={1}
                    className="font-serif text-lg leading-[1.1] tracking-[-0.02em] text-head min-[375px]:text-h1 min-[375px]:leading-[1.1] md:text-h2 md:leading-[1.1]"
                >
                    Designing at the intersection of <br />
                    <span className="font-worn whitespace-nowrap">technology and curiosity.</span>
                </Reveal>
                <Reveal order={2} className="grid gap-3">
                    <HeroBio />
                </Reveal>
                <Reveal order={3} className="pt-1">
                    <div className="flex items-center gap-3 [zoom:0.8]">
                        <SakuraButtonLink
                            href="https://drive.google.com/file/d/1ZYIcYRnJme61YLq6v73zbSp33Q6j36El/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            finish="raised"
                        >
                            Résumé
                        </SakuraButtonLink>
                        <SakuraButtonLink href="/#work" tone="paper" finish="raised">
                            See work
                        </SakuraButtonLink>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
