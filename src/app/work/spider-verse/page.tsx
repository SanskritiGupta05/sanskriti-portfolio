import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Body, CaseHeader, Closing, Section } from "@/components/casestudy/chapter";
import { CaseStudyFrame, Note, type TocItem } from "@/components/casestudy/Margin";
import { TYPE } from "@/components/casestudy/type";
import { TakeStatements } from "@/components/casestudy/uiLayer";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import {
    Cast,
    FeelingCurve,
    LivePhone,
    OrbitDiagram,
    ProcessChart,
    RevealTimeline,
    STAGE,
    TemplateSwap,
} from "@/components/spider/Spider";
import { ToolList } from "@/components/Tools";

export const metadata: Metadata = {
    title: "Spider-Verse cards · Sanskriti",
    description:
        "What if the Spider-Verse chose you? Turning the thrill of opening a trading card pack into a web experience.",
};

const LIVE = "https://spider-verse-cards.netlify.app/";
const VIDEO = "https://x.com/GuptaSanskritii/status/2082887168863920342/video/1";

const TOC: TocItem[] = [
    { id: "spark", label: "The spark" },
    { id: "feeling", label: "Designing a feeling" },
    { id: "making", label: "How it was made" },
    { id: "ai", label: "Words first" },
    { id: "cards", label: "Template to card" },
    { id: "cast", label: "The cast" },
    { id: "reveal", label: "The reveal" },
    { id: "orbit", label: "Tuning the shuffle" },
    { id: "colour", label: "Your card, your colours" },
    { id: "response", label: "You liked it" },
    { id: "learned", label: "What I learned" },
];

export default function SpiderVerse() {
    return (
        <div className="w-full">
            <div className="mx-auto max-w-[826px] px-6">
                <Nav />
            </div>

            <CaseStudyFrame
                accent="#E21B22"
                toc={TOC}
                back={{ href: "/work#vibe", label: "Work", current: "Spider-Verse" }}
                header={
                    <CaseHeader
                        href="/work#vibe"
                        label="Vibe-coded personal experiment · Web + iOS"
                        title="Spider-Verse cards"
                        tagline="What if the Spider-Verse chose you?"
                        about="A playful side project that turns the thrill of opening a trading card pack into an interactive web experience. Designed in Figma, explored with ChatGPT, vibecoded in Cursor."
                        facts={[
                            { k: "My role", v: "Design, prompts, build" },
                            { k: "Platform", v: "Web + iOS" },
                            { k: "Cards", v: "7 Spider-People, 7 Earths" },
                            {
                                k: "Tools",
                                v: <ToolList tools={["chatgpt", "figma", "cursor", "xcode"]} />,
                            },
                        ]}
                    >
                        <div
                            className="relative mt-10 overflow-hidden rounded-[22px] px-6 pt-10"
                            style={{ background: STAGE }}
                        >
                            <div
                                aria-hidden="true"
                                className="absolute inset-0"
                                style={{
                                    background:
                                        "radial-gradient(ellipse 55% 60% at 50% 70%, #E21B2233 0%, transparent 65%)",
                                }}
                            />
                            <div className="relative mx-auto flex max-w-[620px] items-end justify-center gap-4">
                                <LivePhone
                                    name="live-landing"
                                    alt="Landing: the Spider-Verse chooses you"
                                    className="w-[30%] translate-y-8 -rotate-3"
                                />
                                <LivePhone
                                    name="live-orbit"
                                    alt="The cards orbiting"
                                    className="z-10 w-[34%]"
                                />
                                <LivePhone
                                    name="live-reveal-miles"
                                    alt="The reveal: Miles Morales"
                                    className="w-[30%] translate-y-8 rotate-3"
                                />
                            </div>
                        </div>
                        <div className="mt-5 flex flex-wrap items-center gap-4">
                            <a
                                href={LIVE}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-full bg-[#e3342f] px-5 py-2.5 text-sm text-white transition hover:-translate-y-0.5"
                            >
                                Reveal my spider ↗
                            </a>
                            <a
                                href={VIDEO}
                                target="_blank"
                                rel="noreferrer"
                                className="label !text-ink underline-offset-4 hover:underline"
                            >
                                Watch the video on X ↗
                            </a>
                        </div>
                    </CaseHeader>
                }
            >
                <Section
                    id="spark"
                    icon="star"
                    eyebrow="The spark"
                    headline="It started with a childhood obsession."
                >
                    <Body>
                        I grew up collecting trading cards. The best part was never the card itself.
                        It was the few seconds before you saw it: the anticipation, the surprise,
                        the joy of meeting a new character.
                    </Body>
                    <Closing>
                        I wanted to see if I could recreate that feeling on the web, with the
                        Spider-Verse.
                    </Closing>
                </Section>

                <Section
                    id="feeling"
                    icon="chart"
                    eyebrow="Flow chart"
                    headline="I wasn't designing screens. I was designing a feeling."
                >
                    <Body>
                        Before anything else I drew the shape of that feeling: a small spark when
                        you open the pack, a long climb while you wait, a peak at the reveal, and
                        the warm glow after. Each beat on the curve became a moment in the app.
                    </Body>
                    <FeelingCurve />
                    <Note label="The rule I kept coming back to" tilt={-1.2}>
                        The wait is the product. Make it long enough to build suspense, short enough
                        to keep you watching.
                    </Note>
                </Section>

                <Section
                    id="making"
                    icon="flow"
                    eyebrow="Flow chart"
                    headline="From a feeling to something you can hold."
                >
                    <Body>
                        Each tool did one job. Words in ChatGPT, craft in Figma, motion in Cursor,
                        and Capacitor to feel it in my hand.
                    </Body>
                    <ProcessChart />
                </Section>

                <Section
                    id="ai"
                    icon="speech"
                    eyebrow="Words first, not pixels"
                    headline="I asked ChatGPT for a skeleton, not a picture."
                >
                    <Body>
                        I sketched the card skeleton myself and asked ChatGPT to turn it into a
                        template I could fill in for each of my seven Spider-People: a type badge,
                        an art slot, a name and subtitle, three stats and an Earth.
                    </Body>
                    <div className="grid gap-3 rounded-3xl border border-line bg-surface/50 p-5">
                        <span className="label">ChatGPT · Card templates</span>
                        <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-head px-4 py-3 text-sm leading-relaxed text-bg">
                            Can you make a trading card template inspired by Pokémon cards?
                            Futuristic and holographic. Leave the character area empty, I&apos;ll
                            add the art myself. Include space for name, type and powers.
                        </p>
                        <div className="flex max-w-[80%] gap-1.5 rounded-2xl rounded-bl-md border border-line bg-bg p-2.5">
                            {["peter", "miles", "gwen", "miguel", "noir", "punk", "ham"].map(
                                (t) => (
                                    <Image
                                        key={t}
                                        src={`/assets/cases/spider/t-${t}.webp`}
                                        alt=""
                                        width={593}
                                        height={900}
                                        sizes="60px"
                                        className="h-auto w-[13%] rounded-[4px]"
                                    />
                                ),
                            )}
                        </div>
                    </div>
                    <Note label="The catch" tilt={1.2}>
                        ChatGPT couldn&apos;t draw the actual Spider-Verse characters, because
                        they&apos;re copyrighted. Every template came back with an empty art slot,
                        so the heroes were up to me.
                    </Note>
                </Section>

                <Section
                    id="cards"
                    icon="cards"
                    eyebrow="In Figma"
                    headline="Same structure, seven personalities."
                >
                    <Body>
                        I brought the templates into Figma and made each one mine: character art
                        blended into the frame, a name and subtitle, an Earth and a number, stat
                        bars, and one colour story per card. Flip between the two to see what
                        changed.
                    </Body>
                    <TemplateSwap />
                </Section>

                <Section
                    id="cast"
                    icon="mask"
                    eyebrow="The cast"
                    headline="Seven Spider-People, each with a line to take home."
                >
                    <Body>
                        Every card got two accent colours and a short quote you see under it when
                        it&apos;s revealed, so getting a card feels like getting a message. Pick
                        one, and hover it to see the holographic tilt.
                    </Body>
                    <Cast />
                </Section>

                <Section
                    id="reveal"
                    icon="clock"
                    eyebrow="Flow chart"
                    headline="The reveal, beat by beat."
                >
                    <Body>
                        Static cards looked good, but I wanted the reveal to feel like ripping open
                        a pack. I vibecoded it in Cursor, describing the feeling and tuning the
                        motion until the wait felt right. Here is the whole sequence with the
                        timings it ended up with.
                    </Body>
                    <RevealTimeline />
                </Section>

                <Section
                    id="orbit"
                    icon="swap"
                    eyebrow="Tuning the shuffle"
                    headline="A good shuffle needs depth, a breath and a slow finish."
                >
                    <Body>
                        A flat carousel felt like a slideshow. What made it feel like a magical deck
                        was depth: cards travel on a wide, flat ellipse across three lanes, so they
                        pass in front of and behind each other. The ring gently breathes, the spin
                        ramps up over 620ms, starts slowing after 55% of the orbit and coasts to a
                        stop before one card is pulled out.
                    </Body>
                    <OrbitDiagram />
                    <div className="grid gap-3 sm:grid-cols-3">
                        {[
                            ["5.8s", "of orbit before the pick. The longest beat, on purpose."],
                            ["3 lanes", "of depth, so cards weave like a real shuffle."],
                            ["0.94", "coast decay, so the deck settles instead of stopping dead."],
                        ].map(([n, d]) => (
                            <div key={n} className="rounded-2xl border border-line bg-bg p-5">
                                <span className={`block ${TYPE.number}`}>{n}</span>
                                <span className={`printed mt-2 block ${TYPE.body}`}>{d}</span>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section
                    id="colour"
                    icon="palette"
                    eyebrow="A detail I love"
                    headline="The whole screen takes on your card's colours."
                >
                    <Body>
                        When your card arrives, the light behind it shifts to that card&apos;s two
                        accents. Miles gets electric blue and red, Spider-Punk gets acid green. It
                        makes every reveal feel like it was made for you.
                    </Body>
                    <div className="grid grid-cols-2 gap-4 sm:max-w-[520px]">
                        <figure className="grid gap-2">
                            <LivePhone
                                name="live-reveal-miles"
                                alt="Miles Morales revealed, in blue and red light"
                            />
                            <figcaption className="label">Miles · #3BC4FF + #E21B22</figcaption>
                        </figure>
                        <figure className="grid gap-2">
                            <LivePhone
                                name="live-reveal-punk"
                                alt="Spider-Punk revealed, in green and gold light"
                            />
                            <figcaption className="label">Punk · #C8FF2E + #FF2A2A</figcaption>
                        </figure>
                    </div>
                </Section>

                <Section id="response" icon="heart" eyebrow="P.S." headline="You liked it.">
                    <Body>
                        I shared it on X just to see what people thought. The response was way more
                        heartwarming than I expected.
                    </Body>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {[
                            ["1.2K+", "Likes"],
                            ["40K+", "Views"],
                            ["180+", "Reposts"],
                            ["120+", "Replies"],
                        ].map(([n, k]) => (
                            <div
                                key={k}
                                className="rounded-2xl border border-line bg-bg p-4 text-center"
                            >
                                <span className={`block ${TYPE.number}`}>{n}</span>
                                <span className="label">{k}</span>
                            </div>
                        ))}
                    </div>
                    <a
                        href={VIDEO}
                        target="_blank"
                        rel="noreferrer"
                        className="group grid gap-3 rounded-2xl border border-line bg-bg p-5 transition hover:-translate-y-1"
                    >
                        <span className="flex items-center gap-3">
                            <span className="grid size-9 place-items-center rounded-full bg-head font-serif text-bg">
                                S
                            </span>
                            <span>
                                <span className="block text-sm text-head">Sanskriti</span>
                                <span className="text-sm text-muted-foreground">
                                    @GuptaSanskritii
                                </span>
                            </span>
                            <span className="ml-auto text-sm text-muted-foreground transition group-hover:text-head">
                                Watch on X ↗
                            </span>
                        </span>
                        <span className={TYPE.heading}>
                            what if the Spider-Verse chose you? 🕷️ A little experiment I built,
                            inspired by the trading cards I loved as a kid. Design × AI × Code
                        </span>
                    </a>
                </Section>

                <Section id="learned" icon="bulb" headline="What I learned">
                    <TakeStatements
                        items={[
                            {
                                a: "Design the feeling before the screen.",
                                key: "Design the feeling",
                                b: "The emotion curve made every motion decision easier to judge.",
                            },
                            {
                                a: "Waiting can be the best part.",
                                key: "Waiting",
                                b: "The longest beat in the flow is the one people remember.",
                            },
                            {
                                a: "AI is a great collaborator, not the designer.",
                                key: "not the designer",
                                b: "ChatGPT gave me structure; the characters, colours and timing had to come from me.",
                            },
                        ]}
                    />
                    <Closing>&ldquo;Small experiment, big love.&rdquo;</Closing>
                    <div className="flex flex-wrap items-center gap-4">
                        <a
                            href={LIVE}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-full bg-[#e3342f] px-5 py-2.5 text-sm text-white transition hover:-translate-y-0.5"
                        >
                            Ready to meet your spider? ↗
                        </a>
                        <Link
                            href="/work#vibe"
                            className="label !text-ink underline-offset-4 hover:underline"
                        >
                            ← Back to all work
                        </Link>
                    </div>
                </Section>
            </CaseStudyFrame>

            <div className="mx-auto max-w-[826px]">
                <Footer />
            </div>
        </div>
    );
}
