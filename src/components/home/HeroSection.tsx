import { Reveal } from "@/components/Reveal";
import { SakuraButtonLink } from "@/components/ui/sakura-button";

import { HeroBio } from "./HeroBio";
import { HeroGreeting } from "./HeroGreeting";

export function HeroSection() {
    return (
        <section className="pt-4 pb-2 text-center">
            <Reveal order={0}>
                <HeroGreeting />
            </Reveal>
            <div className="mt-3 grid justify-items-center gap-4">
                <Reveal
                    as="h1"
                    order={1}
                    className="font-serif text-h1m text-balance text-head md:-mx-16 md:text-h1"
                >
                    Product Design is my craft. <br />
                    Engineering is my foundation.{" "}
                    <span className="font-worn">Curiosity is my compass.</span>
                </Reveal>
                <Reveal order={2} className="max-w-[62ch]">
                    <HeroBio />
                </Reveal>
                <Reveal order={3} className="flex flex-wrap items-center justify-center gap-3 pt-1">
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
                </Reveal>
            </div>
        </section>
    );
}
