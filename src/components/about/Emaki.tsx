import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";

import aohBanner from "../../../public/assets/about/aoh-banner.jpg";
import aohSwag from "../../../public/assets/about/aoh-swag.jpg";
import cafe from "../../../public/assets/about/cafe.jpg";
import clay from "../../../public/assets/about/clay-koi-sunflowers.jpg";
import magnets from "../../../public/assets/about/clay-magnets.jpg";
import designareCard from "../../../public/assets/about/designare-card.jpg";
import figurines from "../../../public/assets/about/desk-figurines.jpg";
import deskNow from "../../../public/assets/about/desk-now.jpg";
import devfestGroup from "../../../public/assets/about/devfest-group.jpg";
import devfestScreen from "../../../public/assets/about/devfest-screen.jpg";
import gdscLead from "../../../public/assets/about/gdsc-open-source-lead.jpg";
import githubDay from "../../../public/assets/about/github-contributions.jpg";
import keploySwag from "../../../public/assets/about/keploy-swag.jpg";
import kidPhone from "../../../public/assets/about/kid-phone.jpg";
import kidPhone2 from "../../../public/assets/about/kid-phone-2.jpg";
import kidSchool from "../../../public/assets/about/kid-school.jpg";
import majorProject from "../../../public/assets/about/major-project.jpg";
import rose from "../../../public/assets/about/painting-rose.jpg";
import paintingSetup from "../../../public/assets/about/painting-setup.jpg";
import wisteria from "../../../public/assets/about/painting-wisteria.jpg";
import swans from "../../../public/assets/about/pastel-swans.jpg";
import cardProcess from "../../../public/assets/about/pokemon-card-process.jpg";
import cardSilver from "../../../public/assets/about/pokemon-card-silver.jpg";
import portraitNow from "../../../public/assets/about/portrait-now.jpg";
import sketchDemonSlayer from "../../../public/assets/about/sketch-demon-slayer.jpg";
import sketchEren from "../../../public/assets/about/sketch-eren.jpg";
import sketchLine from "../../../public/assets/about/sketch-line.jpg";
import ramenCat from "../../../public/assets/about/sketch-ramen-cat.jpg";
import talkRoles from "../../../public/assets/about/talk-design-roles.jpg";
import tweetCss from "../../../public/assets/about/tweet-css-notes.png";
import tweetHacktoberfest from "../../../public/assets/about/tweet-hacktoberfest.png";
import wallArt from "../../../public/assets/about/wall-art.jpg";
import gfgCake from "../../../public/assets/cases/gfg/office-farewell-cake.webp";
import gfgLogoWall from "../../../public/assets/cases/gfg/office-logo-wall.webp";
import littleLights from "../../../public/assets/cases/little-lights.webp";
import spiderVerse from "../../../public/assets/cases/spider-verse.webp";
import uxLaws from "../../../public/assets/cases/uxie.webp";
import { Bookshelf } from "./Bookshelf";
import { type Chapter, HorizontalScroll } from "./HorizontalScroll";
import { hand, Hi, printPhoto } from "./paper";
import { Pixel, type PixelName } from "./pixel";
import { Print } from "./Print";
import { ToolMark } from "./ToolMark";

const CHAPTERS: Chapter[] = [
    { id: "hello", label: "Hello" },
    { id: "a-computer-at-home", label: "A computer at home" },
    { id: "curious", label: "Curious" },
    { id: "showing-up", label: "Showing up" },
    { id: "design-for-real", label: "Design, for real" },
    { id: "now-i-build", label: "Now I build too" },
    { id: "off-screen", label: "Off the screen" },
    { id: "shelf", label: "On my shelf" },
];

const KANJI = ["始", "一", "二", "三", "四", "五", "手", "本"];

const column = "grid w-[min(80vw,22rem)] shrink-0 content-center gap-3 md:w-[24rem]";
const body = "printed text-[15px] leading-[1.65] text-ink md:text-base";
const tall = "h-[min(34svh,300px)] md:h-[min(30svh,280px)]";
const short = "h-[min(22svh,190px)] md:h-[min(25svh,230px)]";
const grid = "grid shrink-0 grid-flow-col grid-rows-2 items-center gap-x-6 gap-y-5 md:gap-x-10";

function Panel({ index, children }: { index: number; children: ReactNode }) {
    const c = CHAPTERS[index];
    return (
        <section
            id={c.id}
            aria-labelledby={`${c.id}-title`}
            className={`relative flex shrink-0 items-center gap-8 py-6 pr-10 md:gap-14 md:pr-20 ${index ? "border-l border-line pl-6 md:pl-10" : "pl-[max(1.5rem,calc((100vw-874px)/2+1.5rem))]"}`}
        >
            {index > 0 && (
                <span
                    aria-hidden="true"
                    className="self-start font-jp text-lg leading-none text-ink/40 md:text-xl"
                >
                    {KANJI[index]}
                </span>
            )}
            {children}
        </section>
    );
}

function Heading({
    index,
    kicker,
    children,
}: {
    index: number;
    kicker: string;
    children: ReactNode;
}) {
    const c = CHAPTERS[index];
    return (
        <header className="grid gap-2">
            <span
                aria-hidden="true"
                className="font-serif text-[56px] leading-none text-ink/15 md:text-[72px]"
            >
                {String(index).padStart(2, "0")}
            </span>
            <p className="label flex items-center gap-2">{kicker}</p>
            <h2
                id={`${c.id}-title`}
                className="font-serif text-h2m leading-tight text-head md:text-h2"
            >
                {children}
            </h2>
        </header>
    );
}

function Text({
    index,
    icon,
    title,
    cols,
}: {
    index: number;
    icon: PixelName;
    title: ReactNode;
    cols: ReactNode[];
}) {
    return (
        <Reveal className="flex shrink-0 gap-8 md:gap-12">
            {cols.map((col, i) => (
                <div key={i} className={column}>
                    {i === 0 && (
                        <Heading
                            index={index}
                            kicker={`Journey · ${String(index).padStart(2, "0")}`}
                        >
                            {title}
                        </Heading>
                    )}
                    {i === 0 && (
                        <span aria-hidden="true" className="flex">
                            <Pixel name={icon} className="size-6" />
                        </span>
                    )}
                    <div className={`grid gap-3 ${body}`}>{col}</div>
                </div>
            ))}
        </Reveal>
    );
}

const workStops: { role: string; place: string; when: string; href?: string }[] = [
    {
        role: "Graphic design intern",
        place: "GeeksforGeeks",
        when: "May – Oct 2024",
        href: "/work/geeksforgeeks",
    },
    {
        role: "Freelance product designer",
        place: "Keploy",
        when: "Freelance",
        href: "/work/keploy",
    },
    { role: "Freelance designer", place: "Dualite", when: "Freelance", href: "/work/dualite" },
    {
        role: "Product designer, Bounce Daily",
        place: "DreamLaunch",
        when: "Jan – Oct 2025",
        href: "/work/bounce-daily",
    },
    { role: "Product designer", place: "AppX (YC'21)", when: "Nov 2025 – now" },
];

const builds = [
    {
        src: spiderVerse,
        alt: "Spider-Verse Interaction: a mystery card reveal",
        caption: "spider-verse cards",
        href: "/work/spider-verse",
    },
    {
        src: uxLaws,
        alt: "UX Laws, an app to learn design psychology",
        caption: "ux laws app",
        href: "/work/ux-laws",
    },
    {
        src: littleLights,
        alt: "Little Lights, a Diwali album experiment",
        caption: "little lights",
        href: "https://diwali-album.vercel.app/",
    },
];

function Hello() {
    return (
        <Panel index={0}>
            <Reveal order={0} className={`${column} gap-5`}>
                <h1
                    id="hello-title"
                    className={`${hand.className} text-balance text-h2m leading-none text-head md:text-h2`}
                >
                    still the kid who loves to draw
                </h1>
                <p className={body}>
                    A <Hi c="pink">designer</Hi> by role, a <Hi c="yellow">builder</Hi> by instinct
                    and an <Hi c="blue">engineer</Hi> by degree. From product thinking and design
                    systems to prototyping, AI <Pixel name="bot" /> and code, I like working across
                    the gaps between disciplines. These days that&apos;s as a product designer at{" "}
                    <Hi c="orange">AppX (YC&apos;21)</Hi>.
                </p>
                <p className="flex flex-wrap items-center gap-2.5">
                    <span className="label !text-ink">About</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-[13px] text-ink">
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="size-3.5 text-[#c8553b]"
                        >
                            <path
                                d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11Z"
                                fill="currentColor"
                            />
                            <circle cx="12" cy="10" r="2.4" fill="#fff" />
                        </svg>
                        Delhi NCR, India
                    </span>
                </p>
                <p className="label mt-4 flex items-center gap-2">
                    <span className="md:hidden">Swipe to read on</span>
                    <span className="hidden md:inline">Scroll to read on</span>
                    <span aria-hidden="true">→</span>
                </p>
            </Reveal>

            <Reveal order={1} className="relative shrink-0">
                <figure className="relative bg-white p-1.5 shadow-[0_1px_2px_rgba(40,30,20,0.08)] ring-1 ring-black/5 md:p-2">
                    <div className="group relative overflow-hidden">
                        <Image
                            src={portraitNow}
                            alt="Sanskriti smiling, taking a mirror selfie with a red checked phone case"
                            sizes="(min-width: 768px) 360px, 70vw"
                            placeholder="blur"
                            preload
                            className={`block h-[min(52svh,460px)] w-auto max-w-none md:h-[min(58svh,520px)] ${printPhoto}`}
                        />
                        <figcaption
                            className={`${hand.className} pointer-events-none absolute right-0 bottom-[6%] left-0 px-4 text-center text-base leading-tight text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.6)] md:text-lg`}
                        >
                            my mind never stops thinking
                        </figcaption>
                    </div>
                </figure>
                <p
                    className={`${hand.className} absolute -top-4 -left-6 z-10 w-36 -rotate-[5deg] bg-[#fff3c4] px-3 pt-3 pb-2 text-[15px] leading-[1.15] text-head md:-left-10 md:w-44 md:text-[19px] dark:bg-[#3a3424]`}
                >
                    If I don&apos;t know something,{" "}
                    <span className="text-[#c8553b]">I learn it.</span>
                </p>
            </Reveal>

            <Reveal order={2} className={grid}>
                <Print
                    src={kidSchool}
                    alt="Sanskriti as a little kid, ready for school with a backpack"
                    height={short}
                    tilt="-rotate-[3deg]"
                />
                <Print
                    src={kidPhone}
                    alt="Sanskriti as a toddler pretending to talk on a phone"
                    height={short}
                    tilt="rotate-[2deg]"
                />
                <Print
                    src={wisteria}
                    alt="Sanskriti's painting of an anime character under wisteria at night"
                    height={short}
                    tilt="rotate-[3deg]"
                />
                <Print
                    src={kidPhone2}
                    alt="Sanskriti as a toddler looking at a phone"
                    height={short}
                    tilt="-rotate-[2deg]"
                />
                <Print
                    src={swans}
                    alt="Sanskriti's oil-pastel sketch of two swans at sunset"
                    height={short}
                    tilt="rotate-[2deg]"
                />
            </Reveal>
        </Panel>
    );
}

function Computer() {
    return (
        <Panel index={1}>
            <Text
                index={1}
                icon="computer"
                title="A computer at home"
                cols={[
                    <>
                        <p>
                            My dad was the <Hi c="yellow">first in our family to get a computer</Hi>{" "}
                            <Pixel name="computer" />, and he loved digital gadgets. That&apos;s
                            where my interest in tech came from.
                        </p>
                        <p>
                            I started with MS Paint <Pixel name="palette" /> and Photoshop{" "}
                            <ToolMark tool="photoshop" />. I was always{" "}
                            <Hi c="pink">the kid drawing</Hi>, the one teachers loved and sent to
                            drawing competitions. I never stopped. <Pixel name="pencil" />
                        </p>
                    </>,
                ]}
            />
            <Reveal className={grid}>
                <Print
                    src={paintingSetup}
                    alt="Sanskriti's painting table: brushes, paint pots, a sketchbook and a laptop showing Starry Night references"
                    height={short}
                    tilt="-rotate-[2deg]"
                    caption="natural habitat"
                />
                <Print
                    src={sketchLine}
                    alt="Sanskriti's pen line drawing of a girl with flowing hair and roses, on paper lying on grass"
                    height={short}
                    tilt="rotate-[2deg]"
                />
                <Print
                    src={sketchEren}
                    alt="Sanskriti's coloured-pencil drawing of an anime character with a sword"
                    height={short}
                    tilt="rotate-[3deg]"
                />
                <Print
                    src={sketchDemonSlayer}
                    alt="Sanskriti's pencil sketch of an anime character next to a red Demon Slayer logo"
                    height={short}
                    tilt="-rotate-[2deg]"
                />
            </Reveal>
        </Panel>
    );
}

function Curious() {
    return (
        <Panel index={2}>
            <Text
                index={2}
                icon="code"
                title="Curious about how it works"
                cols={[
                    <>
                        <p>
                            I was amazed by <Hi c="blue">how much was on the internet</Hi>, and I
                            wanted to know how tech works.
                        </p>
                        <p>
                            So I joined Twitter, went to tech meetups,{" "}
                            <Hi c="green">wrote blogs</Hi> and did{" "}
                            <Hi c="orange">100 Days of Code</Hi> <Pixel name="code" />, mostly
                            frontend. Yes, with handwritten CSS notes.
                        </p>
                    </>,
                    <p key="b">
                        During my B.Tech in CSE I was the{" "}
                        <Hi c="lilac">Open Source Lead at GDSC IIMT</Hi> <ToolMark tool="github" />,
                        gave a talk on <Hi c="orange">Hacktoberfest 2023</Hi> <Pixel name="mic" />,
                        became a Postman API Fundamentals Student Expert, and went to DevFest 2023
                        in New Delhi. In my last semester we wrapped up with our major project,{" "}
                        <Hi c="green">Health Cure</Hi>. <Pixel name="sparkle" />
                    </p>,
                ]}
            />
            <Reveal className={grid}>
                <Print
                    src={tweetCss}
                    alt="Sanskriti's post: 'It was literally soo dumb of me to make notes of CSS when I was learning frontend. But we all start somewhere, I guess.' with a photo of her handwritten CSS notes, Oct 3, 2023"
                    height={tall}
                    tilt="-rotate-[1deg]"
                    keepColor
                />
                <Print
                    src={gdscLead}
                    alt="Sanskriti from behind in a Google Developer Student Clubs T-shirt reading Open Source Lead, Sanskriti Gupta"
                    height={short}
                    tilt="rotate-[2deg]"
                    caption="open source lead, gdsc"
                />
                <Print
                    src={tweetHacktoberfest}
                    alt="Sanskriti's post: 'Just wrapped up a session as a speaker about the Hacktoberfest 2023 event, hosted by the Google Developer Student Club of IIMT!' with a screenshot of her presenting"
                    height={short}
                    tilt="rotate-[1deg]"
                    keepColor
                />
                <Print
                    src={majorProject}
                    alt="Sanskriti holding her bound B.Tech major project report, Health Cure (CSE, 2023-24), in front of the IIMT College of Engineering sign; the students' names and roll numbers are blurred"
                    height={short}
                    tilt="-rotate-[2deg]"
                    caption="major project: done and dusted"
                />
                <Print
                    src={devfestScreen}
                    alt="Sanskriti in front of the DevFest 2023 New Delhi screen"
                    height={short}
                    tilt="rotate-[2deg]"
                    caption="devfest '23, new delhi"
                />
            </Reveal>
        </Panel>
    );
}

function ShowingUp() {
    return (
        <Panel index={3}>
            <Text
                index={3}
                icon="heart"
                title="Showing up"
                cols={[
                    <p key="a">
                        Then <Hi c="pink">design meetups</Hi> became my favourite thing: evenings at{" "}
                        <Hi c="yellow">AOH (After Office Hours)</Hi>,{" "}
                        <Hi c="blue">Designare&apos;s Design Dialogue</Hi> in Delhi, and DevFest
                        2023 in New Delhi. <Pixel name="sparkle" />
                    </p>,
                ]}
            />
            <Reveal className={grid}>
                <Print
                    src={devfestGroup}
                    alt="A group photo behind the Google Developer Groups DevFest 2023 sign"
                    height={short}
                    tilt="-rotate-[2deg]"
                />
                <Print
                    src={aohBanner}
                    alt="The After Office Hours welcome banner at a design event"
                    height={short}
                    tilt="rotate-[2deg]"
                    caption="after office hours"
                />
                <Print
                    src={designareCard}
                    alt="Sanskriti's trading-card style attendee pass from Designare's Design Dialogue, 11 Jan 2025"
                    height={short}
                    tilt="rotate-[3deg]"
                    caption="designare, jan '25"
                />
                <Print
                    src={talkRoles}
                    alt="A speaker at a design meetup presenting a chart titled 'Design roles have plateaued'"
                    height={short}
                    tilt="-rotate-[1deg]"
                />
                <Print
                    src={aohSwag}
                    alt="Summer of AOH illustrated cards, a bookmark and postcards from the event"
                    height={short}
                    tilt="-rotate-[2deg]"
                />
            </Reveal>
        </Panel>
    );
}

function DesignForReal() {
    return (
        <Panel index={4}>
            <Text
                index={4}
                icon="pencil"
                title="Design, for real"
                cols={[
                    <>
                        <p>
                            Interning at <Hi c="green">GeeksforGeeks</Hi>, one of the biggest
                            tech-education platforms, was <Hi c="yellow">a dream come true</Hi>. I
                            picked up design there, explored a lot of visual design, and got a
                            really nice farewell. <Pixel name="heart" />
                        </p>
                        <p>
                            Then <Hi c="pink">the sky was the limit</Hi>: freelance work with
                            Bangalore startups, a design studio, and now a YC-backed company.{" "}
                            <Pixel name="sparkle" />
                        </p>
                    </>,
                ]}
            />
            <Reveal className={grid}>
                <Print
                    src={gfgLogoWall}
                    alt="The GeeksforGeeks logo wall at the office"
                    height={short}
                    tilt="-rotate-[2deg]"
                    caption="geeksforgeeks"
                />
                <Print
                    src={gfgCake}
                    alt="Sanskriti's farewell cake at GeeksforGeeks, with a Thank You topper"
                    height={short}
                    tilt="rotate-[2deg]"
                    caption="the farewell"
                />
                <Print
                    src={cardProcess}
                    alt="A hand-drawn design process sketch held in front of a laptop showing the silver Pokémon card case study in Figma"
                    height={short}
                    tilt="rotate-[1deg]"
                    caption="sketch first, then figma"
                />
                <Print
                    src={cardSilver}
                    alt="Sanskriti's silver holo Pokémon card design featuring Pikachu"
                    height={short}
                    tilt="-rotate-[3deg]"
                    caption="silver pokémon card"
                />
                <Print
                    src={keploySwag}
                    alt="A black Keploy T-shirt and Keploy rabbit stickers next to a laptop"
                    height={short}
                    tilt="rotate-[2deg]"
                    caption="keploy swag"
                />
            </Reveal>
            <Reveal className={column}>
                <p className="label">Where I&apos;ve worked</p>
                <ol className="grid border-y border-line">
                    {workStops.map((w, i) => {
                        const row = (
                            <>
                                <span className="grid">
                                    <span className="font-serif text-lg leading-snug text-head">
                                        {w.place}
                                    </span>
                                    <span className="text-sm text-muted-foreground">{w.role}</span>
                                </span>
                                <span className="text-sm whitespace-nowrap text-ink">{w.when}</span>
                            </>
                        );
                        return (
                            <li
                                key={w.place}
                                className={i ? "border-t border-dashed border-line" : ""}
                            >
                                {w.href ? (
                                    <Link
                                        href={w.href}
                                        className="flex items-center justify-between gap-4 py-3 underline-offset-4 hover:[&_.font-serif]:underline"
                                    >
                                        {row}
                                    </Link>
                                ) : (
                                    <div className="flex items-center justify-between gap-4 py-3">
                                        {row}
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </Reveal>
        </Panel>
    );
}

function NowIBuild() {
    return (
        <Panel index={5}>
            <Text
                index={5}
                icon="bot"
                title="Now I build too"
                cols={[
                    <p key="a">
                        These days I design products and{" "}
                        <Hi c="green">build ideas in code with AI</Hi>{" "}
                        <span className="whitespace-nowrap">
                            <Pixel name="bot" /> <ToolMark tool="claude" />:
                        </span>{" "}
                        a Spider-Verse card reveal, a UX Laws app, Little Lights for Diwali, and
                        this very site.{" "}
                        <Hi c="lilac">If I don&apos;t know something, I learn it.</Hi>
                    </p>,
                ]}
            />
            <Reveal className={grid}>
                <Print
                    src={githubDay}
                    alt="Sanskriti's GitHub contribution graph with the tooltip: 38 contributions on November 19th"
                    height={short}
                    tilt="-rotate-[2deg]"
                    caption="write shipping code"
                    keepColor
                />
                <Print
                    src={deskNow}
                    alt="Sanskriti's desk at night: a laptop running Claude, a monitor, yellow headphones and a stack of books"
                    height={short}
                    tilt="rotate-[2deg]"
                    caption="me + claude = a love affair"
                />
                <Print
                    src={figurines}
                    alt="Little Spider-Man, Harry Potter and Flash figurines lined up under the monitor"
                    height={short}
                    tilt="rotate-[2deg]"
                    caption="desk crew"
                />
            </Reveal>
            <Reveal className="grid shrink-0 gap-3">
                <p className="label">Things I built</p>
                <ul className="flex items-center gap-6 md:gap-10">
                    {builds.map((b, i) => (
                        <li key={b.href}>
                            <Link
                                href={b.href}
                                aria-label={`Open ${b.caption}`}
                                className="block rounded-sm outline-offset-4 focus-visible:outline-2 focus-visible:outline-head"
                            >
                                <Print
                                    src={b.src}
                                    alt={b.alt}
                                    height={short}
                                    tilt={i % 2 ? "rotate-[2deg]" : "-rotate-[2deg]"}
                                    caption={b.caption}
                                />
                            </Link>
                        </li>
                    ))}
                </ul>
            </Reveal>
        </Panel>
    );
}

function OffScreen() {
    return (
        <Panel index={6}>
            <Reveal className={column}>
                <Heading index={6} kicker="Off the screen">
                    I still love making things <span className="font-worn">by hand</span>
                </Heading>
                <p className={body}>
                    I <Hi c="pink">paint</Hi> <Pixel name="palette" />, <Hi c="yellow">sketch</Hi>{" "}
                    <Pixel name="pencil" />, make <Hi c="orange">clay pieces</Hi>{" "}
                    <Pixel name="clay" /> and <Hi c="green">rangoli</Hi> <Pixel name="flower" />,
                    watch <Hi c="lilac">anime</Hi> <Pixel name="sparkle" /> and{" "}
                    <Hi c="blue">movies</Hi> <Pixel name="clapper" />, <Hi c="yellow">read</Hi>{" "}
                    <Pixel name="book" />, and go <Hi c="orange">cafe hopping</Hi>{" "}
                    <Pixel name="coffee" />. And I never say no to <Hi c="pink">ramen</Hi>{" "}
                    <Pixel name="ramen" className="size-[2em] align-[-0.55em]" />
                </p>
            </Reveal>
            <Reveal className={grid}>
                <Print
                    src={clay}
                    alt="Sanskriti holding her clay koi pond with lily pads, next to a clay pot of sunflowers"
                    height={short}
                    tilt="-rotate-[2deg]"
                    caption="clay: a koi pond + sunflowers"
                />
                <Print
                    src={rose}
                    alt="Sanskriti painting a bleeding red rose under a crying eye, brush in hand"
                    height={short}
                    tilt="rotate-[2deg]"
                    caption="even the roses bleed sometimes"
                />
                <Print
                    src={wallArt}
                    alt="Sanskriti's pink Starry Night canvas above three painted mandala panels on her wall"
                    height={short}
                    tilt="rotate-[2deg]"
                    caption="my wall, my paintings"
                />
                <Print
                    src={cafe}
                    alt="Sanskriti smiling in a cafe booth under woven lamps, sunlight through the windows"
                    height={short}
                    tilt="-rotate-[2deg]"
                    caption="cafe hopping"
                />
                <Print
                    src={magnets}
                    alt="Tiny painted clay magnets in Sanskriti's palm: a cat, an onigiri, egg toast, a camera and a dotted red square"
                    height={short}
                    tilt="-rotate-[1deg]"
                    caption="clay magnets"
                />
                <Print
                    src={ramenCat}
                    alt="A coloured-pencil sketch of a sleepy cat in a ramen bowl with chopsticks"
                    height={short}
                    tilt="rotate-[2deg]"
                    caption="ramen, obviously"
                />
            </Reveal>
        </Panel>
    );
}

function Shelf() {
    return (
        <Panel index={7}>
            <Reveal className="grid w-[min(86vw,38rem)] shrink-0 gap-8">
                <Heading index={7} kicker="Reading">
                    On my shelf
                </Heading>
                <Bookshelf />
            </Reveal>
            <Reveal className="grid shrink-0 justify-items-start gap-3 pr-[max(0px,calc((100vw-874px)/2))]">
                <span aria-hidden="true" className="font-jp text-4xl leading-none text-ink/40">
                    終
                </span>
                <p className={`${hand.className} text-xl text-head`}>that&apos;s me, for now.</p>
                <Link href="/work" className="label !text-ink underline-offset-4 hover:underline">
                    See my work →
                </Link>
            </Reveal>
        </Panel>
    );
}

export function Emaki() {
    return (
        <HorizontalScroll chapters={CHAPTERS} header={<Nav />}>
            <Hello />
            <Computer />
            <Curious />
            <ShowingUp />
            <DesignForReal />
            <NowIBuild />
            <OffScreen />
            <Shelf />
        </HorizontalScroll>
    );
}
