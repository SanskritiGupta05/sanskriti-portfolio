import { SakuraButtonLink } from "@/components/ui/sakura-button";

import catCroc from "../../../public/assets/about/acrylic-cat-croc.jpg";
import beach from "../../../public/assets/about/beach.jpg";
import cafe from "../../../public/assets/about/cafe.jpg";
import clay from "../../../public/assets/about/clay-koi-sunflowers.jpg";
import magnets from "../../../public/assets/about/clay-magnets.jpg";
import rangoli from "../../../public/assets/about/diwali-rangoli.jpg";
import nails from "../../../public/assets/about/nail-art.jpg";
import rose from "../../../public/assets/about/painting-rose.jpg";
import pixelArt from "../../../public/assets/about/pixel-art.jpg";
import ramenCat from "../../../public/assets/about/sketch-ramen-cat.jpg";
import wallArt from "../../../public/assets/about/wall-art.jpg";
import { Bookshelf } from "./Bookshelf";
import { Leaf, Torn } from "./leaf";
import { Mark } from "./mark";
import { Bit, Draw, Photo, Spread, Stick, Words } from "./spread";

export const BY_HAND = 7.2;

export function OffScreen() {
    return (
        <section aria-labelledby="by-hand" data-hold={BY_HAND} className="scene scene-page">
            <Leaf n={8} />
            <div className="spreads">
                <Spread at={0} out={1.25}>
                    <Words
                        as="h2"
                        id="by-hand"
                        at={0}
                        desk={[456, 20]}
                        phone={[10, 4]}
                        lines={[
                            "I have lots of hobbies,",
                            "and most of them",
                            "involve making things.",
                        ]}
                    />
                    <Photo
                        src={rose}
                        alt="Sanskriti painting a bleeding red rose under a crying eye, brush in hand"
                        caption="painting"
                        tilt={-1.2}
                        at={0}
                        desk={[20, 30, 390]}
                        phone={[8, 104, 216]}
                    />
                    <Photo
                        src={clay}
                        alt="Sanskriti holding her clay koi pond with lily pads, next to a clay pot of sunflowers"
                        caption="clay koi pond and sunflowers"
                        tilt={1.6}
                        at={0.4}
                        desk={[530, 172, 284]}
                        phone={[186, 350, 148]}
                    />
                    <Stick
                        name="pencil"
                        at={0}
                        turn={8}
                        desk={[768, 34, 84]}
                        phone={[282, 14, 52]}
                    />
                    <Stick
                        name="sparkle"
                        at={0}
                        turn={0}
                        desk={[868, 122, 48]}
                        phone={[306, 232, 38]}
                    />
                    <Stick
                        name="bloom"
                        at={0}
                        turn={-8}
                        desk={[424, 186, 72]}
                        phone={[256, 146, 58]}
                    />
                    <Stick
                        name="clay"
                        at={0}
                        turn={6}
                        desk={[438, 330, 80]}
                        phone={[58, 444, 62]}
                    />
                    <Stick
                        name="heart"
                        at={0}
                        turn={-10}
                        desk={[428, 476, 46]}
                        phone={[128, 530, 36]}
                    />
                </Spread>

                <Spread at={1.3} out={2.75}>
                    <Words
                        as="h3"
                        at={0}
                        desk={[30, 24]}
                        phone={[10, 4]}
                        lines={["No brief. No deadline.", "Just colour."]}
                    />
                    <Photo
                        src={wallArt}
                        alt="Sanskriti's pink Starry Night canvas above three painted mandala panels on her wall"
                        caption="my wall"
                        tilt={1.2}
                        at={0}
                        desk={[478, 24, 388]}
                        phone={[130, 74, 190]}
                    />
                    <Photo
                        src={pixelArt}
                        alt="Pixel-art Pikachu, a flower and a butterfly coloured with markers on grid notebooks"
                        caption="pixel art, by hand"
                        tilt={-1.6}
                        at={1.8}
                        desk={[24, 160, 400]}
                        phone={[8, 354, 232]}
                    />
                    <Photo
                        src={catCroc}
                        alt="Two small acrylic canvases: a cat in a lion mane and a crocodile hugging a Diet Coke"
                        tilt={-4}
                        at={1.8}
                        desk={[376, 408, 170]}
                        phone={[244, 470, 96]}
                    />
                    <Stick
                        name="butterfly"
                        at={0}
                        turn={-10}
                        desk={[366, 44, 84]}
                        phone={[34, 112, 72]}
                    />
                    <Stick
                        name="brush"
                        at={0}
                        turn={6}
                        desk={[590, 520, 76]}
                        phone={[56, 226, 60]}
                    />
                    <Stick
                        name="sparkle"
                        at={0}
                        turn={0}
                        desk={[430, 186, 42]}
                        phone={[14, 212, 38]}
                    />
                    <Stick
                        name="heart"
                        at={0}
                        turn={10}
                        desk={[430, 300, 40]}
                        phone={[274, 388, 44]}
                    />
                </Spread>

                <Spread at={2.8} out={4.25}>
                    <Words
                        as="h3"
                        at={0}
                        desk={[450, 24]}
                        phone={[10, 4]}
                        lines={[
                            "In this era of AI, I still love",
                            "making things with my bare hands.",
                        ]}
                    />
                    <Photo
                        src={rangoli}
                        alt="Two people in festive clothes beside a flower rangoli ringed with diyas for Diwali"
                        caption="diwali rangoli"
                        tilt={-1.4}
                        at={0}
                        desk={[20, 30, 400]}
                        phone={[8, 76, 238]}
                    />
                    <Photo
                        src={magnets}
                        alt="Tiny painted clay magnets in Sanskriti's palm: a cat, an onigiri, egg toast, a camera and a dotted red square"
                        caption="tiny clay magnets"
                        tilt={1.6}
                        at={3.3}
                        desk={[590, 130, 300]}
                        phone={[150, 376, 178]}
                    />
                    <Photo
                        src={nails}
                        alt="Spider-Man themed nail art on Sanskriti's hand"
                        tilt={-4}
                        at={3.3}
                        desk={[392, 326, 225]}
                        phone={[6, 418, 156]}
                    />
                    <Stick
                        name="sparkle"
                        at={0}
                        turn={0}
                        desk={[448, 134, 52]}
                        phone={[308, 226, 40]}
                    />
                    <Stick
                        name="heart"
                        at={0}
                        turn={-10}
                        desk={[508, 206, 50]}
                        phone={[272, 134, 46]}
                    />
                </Spread>

                <Spread at={4.3} out={5.75}>
                    <Words
                        as="h3"
                        at={0}
                        desk={[440, 14]}
                        phone={[10, 4]}
                        lines={["Cafés, ramen and books."]}
                    />
                    <Photo
                        src={cafe}
                        alt="Sanskriti smiling in a cafe booth under woven lamps, sunlight through the windows"
                        tilt={-1.2}
                        at={0}
                        desk={[20, 40, 380]}
                        phone={[8, 50, 190]}
                    />
                    <Photo
                        src={ramenCat}
                        alt="A coloured-pencil sketch of a sleepy cat in a ramen bowl with chopsticks"
                        tilt={2}
                        at={4.8}
                        desk={[560, 78, 216]}
                        phone={[196, 190, 136]}
                    />
                    <Bit kind="memory" at={4.8} desk={[440, 384, 446]} phone={[4, 420, 352]}>
                        <div className="shelf [&_figcaption]:hidden">
                            <Bookshelf />
                        </div>
                    </Bit>
                    <Stick
                        name="ramen"
                        at={0}
                        turn={-7}
                        desk={[446, 96, 82]}
                        phone={[284, 122, 52]}
                    />
                    <Stick
                        name="coffee"
                        at={0}
                        turn={7}
                        desk={[462, 236, 70]}
                        phone={[222, 64, 50]}
                    />
                    <Stick name="book" at={0} turn={8} desk={[808, 150, 74]} />
                </Spread>

                <Spread at={5.8}>
                    <Photo
                        src={beach}
                        alt="Sanskriti from behind on a beach, looking at the sea and the setting sun"
                        tilt={-1.2}
                        at={0}
                        desk={[4, 70, 350]}
                        phone={[258, -32, 86]}
                    />
                    <Words
                        as="h3"
                        at={0}
                        desk={[396, 20]}
                        phone={[10, -8]}
                        lines={[
                            "Still the kid who loves",
                            <Mark key="making" at={6} kind="pink">
                                making things.
                            </Mark>,
                        ]}
                    />
                    <Bit kind="memory" at={5.8} desk={[392, 104, 500]} phone={[6, 76, 348]}>
                        <Torn stock="lined" tilt={0.8} className="note">
                            <p className="say-sub">
                                If you&apos;ve made it all the way here, thank you for taking{" "}
                                <Mark at={6.15}>a little walk through my world</Mark>.
                            </p>
                            <p className="say-sub">
                                From the things I make to the things that inspire me, there&apos;s
                                always something I&apos;m curious about, something I&apos;m
                                learning, or{" "}
                                <Mark at={6.35} kind="blue">
                                    something I&apos;m excited to try next
                                </Mark>
                                .
                            </p>
                            <p className="say-sub">
                                I hope something here{" "}
                                <Mark at={6.55} kind="green">
                                    made you curious, too
                                </Mark>
                                .
                            </p>
                            <p className="say-sub">
                                There&apos;s more to explore, more things I&apos;m working on, and
                                probably a few ideas I haven&apos;t figured out yet.
                            </p>
                            <p className="say-sub">
                                I&apos;d love for you to{" "}
                                <Mark at={6.8} kind="under">
                                    stick around.
                                </Mark>
                            </p>
                        </Torn>
                        <div className="ending">
                            <SakuraButtonLink
                                href="/playground"
                                tone="paper"
                                finish="raised"
                                arrow="up-right"
                            >
                                Take a look at what I&apos;m making
                            </SakuraButtonLink>
                            <p>
                                Or,{" "}
                                <a
                                    href="https://www.linkedin.com/in/sanskritiguptaa/"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    say hello
                                </a>
                                . I&apos;d love to hear from you&nbsp;
                                <span aria-hidden="true">♡</span>
                            </p>
                        </div>
                    </Bit>
                    <Draw name="daisy" at={0} turn={8} desk={[812, 506, 60]} />
                </Spread>
            </div>
        </section>
    );
}
