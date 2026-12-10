import "./desk.css";

import Image from "next/image";
import type { CSSProperties } from "react";

import figurines from "../../../public/assets/about/desk-figurines.jpg";
import deskSetup from "../../../public/assets/about/desk-setup.jpg";
import commits from "../../../public/assets/about/github-contributions.jpg";
import { DeskTools } from "./DeskTools";
import { Leaf, Torn } from "./leaf";
import { Mark } from "./mark";
import { Pixel, type PixelName } from "./pixel";
import { Tape } from "./scrap";
import { Bit, Draw, Photo, Spread, Stick, Words } from "./spread";

export const DESK = 3.8;

const labels: { name: string; left: number; top: number; turn: number }[] = [
    { name: "Boat headphones", left: 13, top: 25, turn: -2 },
    { name: "Dell monitor", left: 73, top: 4, turn: 2 },
    { name: "my books", left: -5, top: 50, turn: -4 },
    { name: "MacBook Air M4", left: 5, top: 87, turn: 1.5 },
];

const things: { name: string; icon: PixelName; note?: string }[] = [
    { name: "iPhone 16", icon: "phone" },
    { name: "Logitech mouse", icon: "mouse" },
    { name: "Sticky notes", icon: "sticky" },
    { name: "Notepads", icon: "notepad", note: "I annotate a lot" },
    { name: "My diary", icon: "diary", note: "for all the crazy ideas" },
    { name: "My sipper", icon: "sipper", note: "I drink a lot of water" },
];

export function Desk() {
    return (
        <section aria-labelledby="desk" data-hold={DESK} className="scene scene-page scene-desk">
            <Leaf n={7} />
            <div className="spreads">
                <Spread at={0} out={1.8}>
                    <Words
                        as="h2"
                        id="desk"
                        at={0}
                        desk={[0, 96]}
                        phone={[10, 0]}
                        lines={["I manifested this desk", "for the longest time."]}
                    />
                    <Bit kind="memory" at={0} desk={[0, 196, 350]} phone={[6, 70, 348]}>
                        <Torn stock="lined" tilt={-1} className="note">
                            <p className="say-sub">
                                A desk setup like this was{" "}
                                <Mark at={0.1} kind="pink">
                                    on my wishlist for so long
                                </Mark>
                                . Now it&apos;s mine, and it&apos;s{" "}
                                <Mark at={0.4}>very close to my heart</Mark>.
                            </p>
                        </Torn>
                    </Bit>
                    <Stick name="computer" at={0} turn={-8} desk={[26, 396, 98]} />
                    <Stick name="heart" at={0} turn={10} desk={[146, 430, 46]} />
                    <Draw name="arrow" at={0} turn={218} desk={[270, 402, 92]} />
                    <Bit kind="memory" at={0} desk={[420, 8, 440]} phone={[20, 176, 320]}>
                        <div className="desk-photo">
                            <figure className="print">
                                <Tape color="#ffc31f" />
                                <Image
                                    src={deskSetup}
                                    alt="Sanskriti's desk at night: a MacBook with Claude open, a Dell monitor behind it, yellow Boat headphones and a tall stack of books"
                                    sizes="(min-width: 768px) 484px, 88vw"
                                    className="block h-auto w-full"
                                />
                            </figure>
                            <ul>
                                {labels.map((l) => (
                                    <li
                                        key={l.name}
                                        className="desk-label"
                                        style={{
                                            left: `${l.left}%`,
                                            top: `${l.top}%`,
                                            rotate: `${l.turn}deg`,
                                        }}
                                    >
                                        {l.name}
                                    </li>
                                ))}
                            </ul>
                            <div
                                data-in={0.6}
                                data-kind="memory"
                                className="cue desk-commits"
                                style={{ "--w": 210 } as CSSProperties}
                            >
                                <figure className="print" style={{ rotate: "4deg" }}>
                                    <Tape color="#3fc653" />
                                    <Image
                                        src={commits}
                                        alt="Sanskriti's GitHub contribution graph, showing 38 contributions on November 19th"
                                        sizes="(min-width: 768px) 240px, 50vw"
                                        className="block h-auto w-full"
                                    />
                                    <figcaption className="caption">38 in one day!</figcaption>
                                </figure>
                            </div>
                        </div>
                    </Bit>
                </Spread>

                <Spread at={2}>
                    <Words
                        as="h3"
                        at={0}
                        desk={[0, 14]}
                        phone={[10, 34]}
                        lines={["Always within reach"]}
                    />
                    <Bit kind="memory" at={0} desk={[0, 74, 560]} phone={[4, 138, 352]}>
                        <ul className="desk-things">
                            {things.map((t) => (
                                <li key={t.name}>
                                    <Pixel name={t.icon} className="desk-pixel" />
                                    <span className="desk-name">{t.name}</span>
                                    {t.note && <span className="desk-note">{t.note}</span>}
                                </li>
                            ))}
                        </ul>
                    </Bit>
                    <Photo
                        src={figurines}
                        alt="Small Spider-Man, Harry Potter and Flash figurines and a teddy bear under the Dell monitor"
                        caption="also on duty"
                        tilt={2.5}
                        tape="#ff6f94"
                        at={0}
                        desk={[600, 40, 284]}
                        phone={[214, -22, 130]}
                    />
                    <Bit kind="memory" at={2.2} desk={[0, 408, 896]} phone={[4, 384, 352]}>
                        <Torn stock="grid" other tilt={-0.6} className="desk-paper">
                            <h3 className="desk-heading">
                                and the tools I{" "}
                                <Mark at={2.7} kind="green">
                                    open every day
                                </Mark>
                            </h3>
                            <DeskTools />
                        </Torn>
                    </Bit>
                </Spread>
            </div>
        </section>
    );
}
