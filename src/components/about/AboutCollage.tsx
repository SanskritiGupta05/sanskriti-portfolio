import Image from "next/image";

import portrait from "../../../public/assets/about/portrait-cut.webp";
import { Cat } from "./Cat";
import { Leaf, Torn } from "./leaf";
import { Mark } from "./mark";
import { Pixel } from "./pixel";
import { Tape } from "./scrap";
import { Bit, Draw, Spread, Words } from "./spread";
import { Venn } from "./Venn";

export const OPENING = 3.2;

export function AboutCollage() {
    return (
        <section aria-labelledby="about" data-hold={OPENING} className="scene scene-page">
            <Leaf n={0} />
            <div className="spreads">
                <Spread at={0}>
                    <Words
                        as="h1"
                        id="about"
                        at={0}
                        desk={[340, 6]}
                        phone={[10, -6]}
                        lines={[
                            "I was a kid who loved",
                            <>
                                <Mark at={0.05} kind="blue">
                                    tech
                                </Mark>{" "}
                                and{" "}
                                <Mark at={0.2} kind="pink">
                                    art.
                                </Mark>{" "}
                                Growing up,
                            </>,
                            "I thought, why not",
                            "bring both together?",
                        ]}
                    />
                    <Bit kind="memory" at={0} desk={[-40, 60, 350]} phone={[10, 438, 106]}>
                        <Torn
                            stock="kraft"
                            other
                            tilt={-2}
                            inside={
                                <Image
                                    src={portrait}
                                    alt="Sanskriti now, smiling, taking a mirror selfie with a red checked phone case"
                                    sizes="(min-width: 768px) 380px, 60vw"
                                    loading="eager"
                                    className="absolute bottom-0 left-0 block h-auto w-full"
                                />
                            }
                        >
                            <Tape color="#ffd56b" />
                            <div className="aspect-[4/5]" />
                        </Torn>
                    </Bit>
                    <Bit kind="memory" at={0} desk={[338, 212, 590]} phone={[6, 138, 348]}>
                        <Torn stock="lined" tilt={0.6} className="note">
                            <p className="say-sub">
                                I was always drawn to <Mark at={0.35}>two different worlds</Mark>.
                                Art <Pixel name="pencil" /> gave me a way to{" "}
                                <Mark at={0.6} kind="pink">
                                    express what was in my head
                                </Mark>
                                , while technology <Pixel name="computer" /> made me{" "}
                                <Mark at={0.9} kind="blue">
                                    curious about what I could do with it
                                </Mark>
                                . As I grew up, I started finding ways to bring the two together,
                                first through{" "}
                                <Mark at={1.4} kind="under">
                                    graphic design
                                </Mark>
                                , and eventually by{" "}
                                <Mark at={1.8} kind="green">
                                    building things with code
                                </Mark>
                                . <Pixel name="code" />
                            </p>
                        </Torn>
                    </Bit>
                    <Bit at={0} desk={[400, 414, 346]} phone={[124, 440, 226]}>
                        <Venn />
                    </Bit>
                    <Bit at={0} desk={[806, 486, 108]} phone={[40, 600, 54]}>
                        <Cat />
                    </Bit>
                    <Draw name="sun" at={0} desk={[850, 10, 70]} />
                </Spread>
            </div>
        </section>
    );
}
