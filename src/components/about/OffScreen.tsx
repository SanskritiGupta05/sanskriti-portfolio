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
import { Bit, Draw, Photo, Spread, Words } from "./spread";

export const BY_HAND = 7.2;

export function OffScreen() {
    return (
        <section aria-labelledby="by-hand" data-hold={BY_HAND} className="scene scene-page">
            <Leaf n={7} />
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
                </Spread>

                <Spread at={2.8} out={4.25}>
                    <Words
                        as="h3"
                        at={0}
                        desk={[520, 24]}
                        phone={[10, 4]}
                        lines={["Made slowly,", "with my hands."]}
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
                        caption="ramen cat"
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
                </Spread>

                <Spread at={5.8}>
                    <Photo
                        src={beach}
                        alt="Sanskriti from behind on a beach, looking at the sea and the setting sun"
                        tilt={-1.2}
                        at={0}
                        desk={[10, 24, 424]}
                        phone={[90, 4, 186]}
                    />
                    <Words
                        as="h3"
                        at={0}
                        desk={[478, 90]}
                        phone={[10, 312]}
                        lines={[
                            "Still the kid who",
                            <>
                                loved{" "}
                                <Mark at={6} kind="pink">
                                    art
                                </Mark>{" "}
                                and{" "}
                                <Mark at={6.1} kind="blue">
                                    tech.
                                </Mark>
                            </>,
                        ]}
                    />
                    <Bit kind="memory" at={0} desk={[478, 212, 400]} phone={[6, 386, 348]}>
                        <Torn stock="lined" tilt={0.8} className="note">
                            <p className="say-sub">
                                Somewhere along the way, I found{" "}
                                <Mark at={6.25} kind="pink">
                                    graphic design
                                </Mark>
                                . Then I started{" "}
                                <Mark at={6.4} kind="blue">
                                    building things with code
                                </Mark>
                                . But the part of me that loved{" "}
                                <Mark at={6.6}>
                                    drawing, experimenting, and making things just for fun
                                </Mark>
                                ?
                            </p>
                            <p className="say-sub">
                                <Mark at={6.85} kind="under">
                                    That&apos;s still here.
                                </Mark>
                            </p>
                        </Torn>
                    </Bit>
                    <Draw name="daisy" at={0} turn={8} desk={[800, 470, 64]} />
                </Spread>
            </div>
        </section>
    );
}
