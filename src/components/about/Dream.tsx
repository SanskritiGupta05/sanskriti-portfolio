import Image from "next/image";
import Link from "next/link";

import spiderVerse from "../../../public/assets/cases/spider-verse.webp";
import uxLaws from "../../../public/assets/cases/uxie.webp";
import { Leaf, Torn } from "./leaf";
import { Mark } from "./mark";
import { Pixel } from "./pixel";
import { Say } from "./scrap";

export const DREAM = 9.4;

const projects = [
    {
        name: "Spider-Verse cards",
        href: "/work/spider-verse",
        src: spiderVerse,
        alt: "A phone showing a glowing Peter Parker card from Sanskriti's Spider-Verse project, held over a laptop",
        prompt: "Show me something you built",
        note: "A web experiment. Designed in Figma, vibecoded in Cursor.",
        from: 1,
        pace: 1,
        told: 4.6,
        until: 5.6,
    },
    {
        name: "UXie",
        href: "/work/ux-laws",
        src: uxLaws,
        alt: "Three screens of UXie, Sanskriti's app of colourful cards for learning design psychology",
        prompt: "Show me one more",
        note: "My iOS app: 106 UX laws as cards, built in SwiftUI.",
        from: 5.8,
        pace: 1.3,
        told: 8.6,
    },
];

const soFar = [
    "My dad was the first in our family to get a computer, and he loved digital gadgets. That’s where my interest in tech came from. I started with MS Paint and Photoshop. I was always the kid drawing, the one teachers loved and sent to drawing competitions. I never stopped.",
    "I was amazed by how much was on the internet, and I wanted to know how tech works. So I did 100 Days of Code, mostly frontend. Yes, with handwritten CSS notes. I joined Twitter, went to tech meetups and wrote blogs.",
    "During my B.Tech in CSE I was the Open Source Lead at GDSC IIMT. I gave a talk on Hacktoberfest 2023. We wrapped up with our major project, Health Cure. Then design meetups became my favourite thing.",
    "Interning at GeeksforGeeks, one of the biggest tech-education platforms, was a dream come true. I picked up design there, explored a lot of visual design, and got a really nice farewell. Then the sky was the limit. If I don’t know something, I learn it.",
];

export function Dream() {
    return (
        <section aria-labelledby="build" data-hold={DREAM} className="scene scene-dream">
            <Leaf n={6} />
            <div className="dream">
                <div aria-hidden="true" className="dream-leaf">
                    <Torn stock="book" other />
                </div>
                <div aria-hidden="true" className="dream-prose">
                    {soFar.map((p) => (
                        <p key={p}>{p}</p>
                    ))}
                </div>
                <div className="dream-title">
                    <Say
                        as="h2"
                        id="build"
                        title="Now I build things, too."
                        sub={
                            <>
                                The crayons have{" "}
                                <Mark at={0.15} kind="pink">
                                    turned into pixels
                                </Mark>
                                , and I found my place in <Mark at={0.5}>product design</Mark>.{" "}
                                <Pixel name="sparkle" />
                            </>
                        }
                    />
                </div>
                {projects.map((p) => (
                    <div
                        key={p.name}
                        data-from={p.from}
                        data-pace={p.pace}
                        data-until={p.until}
                        className="dream-set"
                    >
                        <div aria-hidden="true" className="dream-shell" />
                        <div className="dream-frame">
                            <Image
                                src={p.src}
                                alt={p.alt}
                                sizes="(min-width: 768px) 540px, 90vw"
                                className="block h-auto w-full"
                            />
                            <canvas
                                aria-hidden="true"
                                width={640}
                                height={480}
                                className="dream-pixels"
                            />
                        </div>
                        <span aria-hidden="true" className="dream-chip" />
                        <div aria-hidden="true" className="dream-prompt">
                            <span data-prompt={p.prompt} />
                            <i>_</i>
                        </div>
                        <div data-in={p.told} data-out={p.until} className="dream-note">
                            <p className="mb-1 font-serif text-lgm leading-tight">{p.name}</p>
                            <p>{p.note}</p>
                            <Link
                                href={p.href}
                                prefetch={false}
                                aria-label={`Take a closer look at ${p.name}`}
                            >
                                Take a closer look ↗
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
