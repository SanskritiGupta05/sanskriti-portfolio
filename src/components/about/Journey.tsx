import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import aohBanner from "../../../public/assets/about/aoh-banner.jpg";
import aohSwag from "../../../public/assets/about/aoh-swag.jpg";
import aohTalk from "../../../public/assets/about/aoh-talk.jpg";
import designareBanner from "../../../public/assets/about/designare-banner.jpg";
import designareMics from "../../../public/assets/about/designare-mics.jpg";
import devfestGroup from "../../../public/assets/about/devfest-group.jpg";
import devfestScreen from "../../../public/assets/about/devfest-screen.jpg";
import devfestSelfie from "../../../public/assets/about/devfest-selfie.jpg";
import gdscLead from "../../../public/assets/about/gdsc-open-source-lead.jpg";
import keploySwag from "../../../public/assets/about/keploy-swag.jpg";
import majorProject from "../../../public/assets/about/major-project.jpg";
import wisteria from "../../../public/assets/about/painting-wisteria.jpg";
import swans from "../../../public/assets/about/pastel-swans.jpg";
import cardProcess from "../../../public/assets/about/pokemon-card-process.jpg";
import siteAppx from "../../../public/assets/about/site-appx.webp";
import siteDreamlaunch from "../../../public/assets/about/site-dreamlaunch.webp";
import sketchDemonSlayer from "../../../public/assets/about/sketch-demon-slayer.jpg";
import sketchEren from "../../../public/assets/about/sketch-eren.jpg";
import sketchLine from "../../../public/assets/about/sketch-line.jpg";
import talkApis from "../../../public/assets/about/talk-apis.webp";
import talkRoles from "../../../public/assets/about/talk-design-roles.jpg";
import tweetCss from "../../../public/assets/about/tweet-css-notes.png";
import tweetHacktoberfest from "../../../public/assets/about/tweet-hacktoberfest.png";
import builderFridays from "../../../public/assets/cases/dualite/builder-fridays-banner.webp";
import podcast from "../../../public/assets/cases/dualite/podcast-developer.webp";
import gfgColor from "../../../public/assets/cases/gfg/banner-color-theory.webp";
import gfgNetflix from "../../../public/assets/cases/gfg/banner-netflix.webp";
import gfgVisual from "../../../public/assets/cases/gfg/banner-visual-design.webp";
import gfgCake from "../../../public/assets/cases/gfg/office-farewell-cake.webp";
import gfgLogoWall from "../../../public/assets/cases/gfg/office-logo-wall.webp";
import gfgSelfie from "../../../public/assets/cases/gfg/office-selfie.webp";
import keployCards from "../../../public/assets/cases/keploy/card-illustrations.webp";
import keployGraphic from "../../../public/assets/cases/keploy/graphic-2.webp";
import logoAppx from "../../../public/assets/work/logos/appx-mark.webp";
import logoDreamlaunch from "../../../public/assets/work/logos/dreamlaunch.webp";
import logoDualite from "../../../public/assets/work/logos/dualite-mark.webp";
import logoGfg from "../../../public/assets/work/logos/gfg.webp";
import logoKeploy from "../../../public/assets/work/logos/keploy-mark.webp";
import { Computer } from "./Computer";
import { DREAM, Dream } from "./Dream";
import { Mark, Slip } from "./mark";
import { Pixel, Sticker, type StickerProps } from "./pixel";
import { Card, Cue, Film, Line, Note, Say, Scene, Snap } from "./scrap";

export const HOLDS = { dad: 2.8, art: 5.6, cards: 6.2, film: 5.1, work: 5.8, build: DREAM };

const workStops: {
    role: string;
    place: string;
    logo: StaticImageData;
    when: string;
    href?: string;
}[] = [
    {
        role: "Graphic design intern",
        place: "GeeksforGeeks",
        logo: logoGfg,
        when: "May to Oct 2024",
        href: "/work/geeksforgeeks",
    },
    {
        role: "Freelance product designer",
        place: "Keploy",
        logo: logoKeploy,
        when: "Freelance",
        href: "/work/keploy",
    },
    {
        role: "Freelance designer",
        place: "Dualite",
        logo: logoDualite,
        when: "Freelance",
        href: "/work/dualite",
    },
    {
        role: "Product designer",
        place: "DreamLaunch",
        logo: logoDreamlaunch,
        when: "Jan to Oct 2025",
    },
    { role: "Product designer", place: "AppX (YC'21)", logo: logoAppx, when: "Nov 2025 to now" },
];

const stickers: StickerProps[] = [
    { name: "computer", x: 34, y: -206, w: 96, turn: -8 },
    { name: "coffee", x: 48, y: 108, w: 78, turn: -7 },
    { name: "briefcase", x: 184, y: 92, w: 96, turn: 8 },
    { name: "pencil", x: 172, y: -176, w: 72, turn: 6 },
    { name: "sparkle", x: 268, y: -222, w: 50, turn: 0 },
    { name: "heart", x: 138, y: 196, w: 42, turn: -10 },
];

const drawings = [
    {
        src: swans,
        alt: "Sanskriti's oil-pastel drawing of two swans at sunset, next to a box of pastels",
        caption: "oil pastels",
        x: 60,
        y: 10,
        w: 420,
        tilt: -2,
    },
    {
        src: wisteria,
        alt: "Sanskriti's painting of an anime character under wisteria at night",
        caption: "painting",
        x: 10,
        y: 50,
        w: 500,
        tilt: 1.5,
    },
    {
        src: sketchEren,
        alt: "Sanskriti's coloured-pencil drawing of an anime character with a sword",
        caption: "coloured pencil",
        x: 30,
        y: 30,
        w: 460,
        tilt: -1.5,
    },
    {
        src: sketchDemonSlayer,
        alt: "Sanskriti's pencil sketch of an anime character next to a red Demon Slayer logo",
        caption: "pencil",
        x: 10,
        y: 60,
        w: 500,
        tilt: 2,
    },
    {
        src: sketchLine,
        alt: "Sanskriti's pen line drawing of a girl with flowing hair and roses, on paper lying on grass",
        caption: "just a pen",
        x: 80,
        y: 0,
        w: 370,
        tilt: -2,
    },
    {
        src: cardProcess,
        alt: "A hand-drawn wireframe held in front of a laptop showing the silver Pokémon card in Figma",
        caption: "then, a card: sketch first",
        x: 10,
        y: 40,
        w: 500,
        tilt: 1.5,
    },
];

const reel = [
    { src: devfestScreen, alt: "Sanskriti in front of the DevFest 2023 New Delhi screen" },
    {
        src: devfestGroup,
        alt: "A group photo behind the Google Developer Groups DevFest 2023 sign",
    },
    { src: devfestSelfie, alt: "A selfie with friends at DevFest 2023" },
    {
        src: designareBanner,
        alt: "The red banner for Designare's Design Dialogue, Delhi, 11 Jan 2025",
    },
    { src: talkRoles, alt: "A speaker and the audience at Designare's Design Dialogue" },
    {
        src: designareMics,
        alt: "Two people speaking into microphones at Designare's Design Dialogue",
    },
    {
        src: aohTalk,
        alt: "A speaker presenting 'The theory of everyday joy' at an AOH design event",
    },
    { src: aohBanner, alt: "The AOH banner at the entrance: welcome to after office hours" },
    {
        src: aohSwag,
        alt: "Summer of AOH illustrated cards, a bookmark and postcards from the event",
    },
];

function Visit({ href, name }: { href: string; name: string }) {
    return (
        <Link
            href={href}
            prefetch={false}
            className="mt-2 inline-block py-2 text-[15px] text-head underline underline-offset-4"
        >
            Explore {name} ↗
        </Link>
    );
}

export function Journey() {
    return (
        <>
            <Scene
                n={1}
                hold={HOLDS.dad}
                label="dad"
                text={
                    <Say
                        as="h2"
                        id="dad"
                        title="My love for tech started with my dad."
                        steps={[
                            <>
                                My dad was a <Mark at={0.15}>tech geek</Mark> himself. He was the{" "}
                                <Mark at={0.4} kind="blue">
                                    first in our family to bring home a computer
                                </Mark>
                                , and that machine became my first little window into the digital
                                world.
                            </>,
                            <>
                                He also taught students{" "}
                                <Mark at={1.15} kind="green">
                                    Microsoft Word, Excel
                                </Mark>
                                , and other software. I grew up watching him do what he loved:
                                learning about technology and{" "}
                                <Mark at={1.5}>sharing what he knew</Mark> with others.
                            </>,
                            <>
                                I think a little of that{" "}
                                <Mark at={2.2} kind="ring">
                                    curiosity
                                </Mark>{" "}
                                found its way to me.
                            </>,
                        ]}
                    />
                }
            >
                <Cue x={0} y={0} w={520}>
                    <Computer />
                </Cue>
            </Scene>

            <Scene
                n={2}
                hold={HOLDS.art}
                label="drawing"
                text={
                    <Say
                        as="h2"
                        id="drawing"
                        title="Art has always been my natural habitat."
                        sub={
                            <>
                                Since childhood, it has been how I{" "}
                                <Mark at={0.2} kind="pink">
                                    express myself
                                </Mark>
                                . In drawing, colouring and painting I found a{" "}
                                <Mark at={0.8}>place of solace</Mark>, long before I knew anything
                                about{" "}
                                <Mark at={1.5} kind="under">
                                    design principles
                                </Mark>
                                .
                            </>
                        }
                    />
                }
            >
                {drawings.map((d, i) => (
                    <Snap key={d.alt} {...d} at={i} kind={i ? "slide" : undefined} />
                ))}
            </Scene>

            <Scene
                n={3}
                hold={HOLDS.cards}
                label="milestones"
                text={
                    <div className="deck">
                        <Card
                            at={0}
                            id="milestones"
                            color="#9cdbff"
                            tilt={-1.5}
                            label="As I grew up"
                            title="I decided to pursue a B.Tech in Computer Science"
                            sub={
                                <>
                                    That <Mark at={0.3}>curiosity about tech</Mark> finally became
                                    my degree.
                                </>
                            }
                        />
                        <Card
                            at={1.1}
                            color="#ffd52e"
                            tilt={-2}
                            label="During college"
                            title="100 Days of Code"
                            sub={
                                <>
                                    Mostly frontend. Yes, with{" "}
                                    <Mark at={1.7} kind="pink">
                                        handwritten CSS notes
                                    </Mark>
                                    .
                                </>
                            }
                        />
                        <Card
                            at={2.5}
                            color="#ffb19b"
                            tilt={-1}
                            label="During college"
                            title="My first technical session"
                            sub={
                                <>
                                    I spoke about APIs and Keploy to{" "}
                                    <Mark at={3.1}>90+ students</Mark> at GDSC DGI.
                                </>
                            }
                        />
                        <Card
                            at={3.9}
                            color="#8fe2a8"
                            tilt={1.5}
                            label="During college"
                            title="Open Source Lead"
                            sub={
                                <>
                                    At <Mark at={4.4}>GDSC IIMT</Mark>, where I also gave a talk on{" "}
                                    <Mark at={5.4}>Hacktoberfest 2023</Mark>.
                                </>
                            }
                        />
                    </div>
                }
            >
                <Snap
                    src={majorProject}
                    alt="Sanskriti holding her bound B.Tech major project report, Health Cure (CSE, 2023-24), in front of the IIMT College of Engineering sign; the students' names and roll numbers are blurred"
                    caption="major project"
                    x={0}
                    y={0}
                    w={250}
                    tilt={2}
                    at={0}
                    out={1}
                />
                <Cue x={300} y={170} w={210} out={1}>
                    <Pixel name="computer" className="size-full" />
                </Cue>
                <Snap
                    src={tweetCss}
                    alt="Sanskriti's post: 'It was literally soo dumb of me to make notes of CSS when I was learning frontend. But we all start somewhere, I guess.' with a photo of her handwritten CSS notes, Oct 3, 2023"
                    caption="the CSS notes"
                    x={80}
                    y={10}
                    w={360}
                    tilt={2}
                    at={1.4}
                    out={2.4}
                    kind="slide"
                />
                <Snap
                    src={talkApis}
                    alt="Sanskriti presenting a slide titled 'What do APIs consist of?' on a Google Meet call with 89 others; the other attendees are blurred"
                    caption="APIs and Keploy, Feb 2023"
                    x={0}
                    y={130}
                    w={520}
                    tilt={-1.5}
                    at={2.8}
                    out={3.7}
                    kind="slide"
                />
                <Snap
                    src={gdscLead}
                    alt="Sanskriti from behind in a Google Developer Student Clubs T-shirt reading Open Source Lead, Sanskriti Gupta"
                    caption="the T-shirt"
                    x={20}
                    y={60}
                    w={480}
                    tilt={2}
                    at={4.2}
                    out={5.1}
                    kind="slide"
                />
                <Snap
                    src={tweetHacktoberfest}
                    alt="Sanskriti's post: 'Just wrapped up a session as a speaker about the Hacktoberfest 2023 event, hosted by the Google Developer Student Club of IIMT!' with a screenshot of her presenting"
                    caption="the Hacktoberfest talk"
                    x={20}
                    y={40}
                    w={480}
                    tilt={-2}
                    at={5.2}
                    kind="slide"
                />
            </Scene>

            <Scene
                film
                n={4}
                hold={HOLDS.film}
                label="showing-up"
                text={
                    <div className="film-words">
                        <Say
                            as="h2"
                            id="showing-up"
                            title="I showed up to learn, and found my people along the way."
                        />
                        <Slip tilt={-0.8}>
                            <ul aria-label="Events" className="slip-events">
                                <li>
                                    <Mark at={0.1} kind="green">
                                        DevFest 2023, New Delhi
                                    </Mark>
                                </li>
                                <li>
                                    <Mark at={1.6} kind="pink">
                                        Designare&apos;s Design Dialogue
                                    </Mark>
                                </li>
                                <li>
                                    <Mark at={3.4} kind="blue">
                                        AOH (After Office Hours)
                                    </Mark>
                                </li>
                            </ul>
                        </Slip>
                    </div>
                }
            >
                <Film frames={reel} />
            </Scene>

            <Scene
                n={5}
                hold={HOLDS.work}
                label="for-real"
                text={
                    <>
                        <Line>
                            <div className="work-open">
                                <Slip tilt={-1.5}>
                                    <p>During my fourth year of college,</p>
                                </Slip>
                                <Note
                                    as="h2"
                                    id="for-real"
                                    title="I started turning my creative eye into work for real people and teams."
                                    sub={
                                        <>
                                            First as an{" "}
                                            <Mark at={0.1}>intern at GeeksforGeeks</Mark>, then
                                            freelancing for{" "}
                                            <Mark at={0.22} kind="pink">
                                                founders in Bangalore
                                            </Mark>{" "}
                                            as a visual and product designer, then at a{" "}
                                            <Mark at={0.34} kind="green">
                                                design studio
                                            </Mark>
                                            , and now at{" "}
                                            <Mark at={0.45} kind="blue">
                                                AppX, a YC-backed company
                                            </Mark>
                                            .
                                        </>
                                    }
                                />
                            </div>
                        </Line>
                        <Say
                            at={1}
                            title="GeeksforGeeks"
                            sub="Graphic design intern. I made article banners, YouTube thumbnails, Google ads and event creatives."
                        >
                            <Visit href="/work/geeksforgeeks" name="GeeksforGeeks" />
                        </Say>
                        <Say
                            at={2}
                            title="Keploy"
                            sub="Freelance designer. I revamped the VS Code extension UI, improved the sign-up flow, and drew illustrations for the website and docs."
                        >
                            <Visit href="/work/keploy" name="Keploy" />
                        </Say>
                        <Say
                            at={3}
                            title="Dualite"
                            sub="Freelance designer. I made launch creatives, podcast covers and video thumbnails for the marketing team."
                        >
                            <Visit href="/work/dualite" name="Dualite" />
                        </Say>
                        <Say
                            at={4}
                            title="Then a design studio, and now AppX"
                            sub="I was a product designer at DreamLaunch. Today I design products at AppX (YC'21)."
                        />
                        <Line at={5}>
                            <Note at={5} title="All of it, in order.">
                                <Visit href="/#work" name="all my work" />
                            </Note>
                            <div aria-hidden="true" className="stickers">
                                {stickers.map((k) => (
                                    <Sticker key={k.name} {...k} />
                                ))}
                            </div>
                        </Line>
                    </>
                }
            >
                <Snap
                    src={gfgLogoWall}
                    alt="The GeeksforGeeks logo wall at the office"
                    caption="office"
                    x={140}
                    y={18}
                    w={255}
                    tilt={1}
                    at={0}
                    out={0.9}
                />
                <Snap
                    src={gfgSelfie}
                    alt="Sanskriti taking a mirror selfie at the GeeksforGeeks office"
                    caption={"\u00a0"}
                    x={0}
                    y={125}
                    w={190}
                    tilt={-3}
                    at={0}
                    out={0.9}
                />
                <Snap
                    src={gfgCake}
                    alt="Sanskriti's farewell cake at GeeksforGeeks, with a Thank You topper"
                    caption="farewell"
                    x={332}
                    y={130}
                    w={185}
                    tilt={3}
                    at={0}
                    out={0.9}
                />
                <Snap
                    src={gfgColor}
                    alt="Sanskriti's GeeksforGeeks article banner: Color Theory"
                    x={0}
                    y={0}
                    w={400}
                    tilt={-1.5}
                    at={1}
                    out={1.9}
                />
                <Snap
                    src={gfgVisual}
                    alt="Sanskriti's GeeksforGeeks article banner: Visual Design"
                    x={110}
                    y={172}
                    w={400}
                    tilt={1.5}
                    at={1}
                    out={1.9}
                />
                <Snap
                    src={gfgNetflix}
                    alt="Sanskriti's GeeksforGeeks article banner: How does Netflix make money?"
                    x={10}
                    y={346}
                    w={400}
                    tilt={-1}
                    at={1}
                    out={1.9}
                />
                <Snap
                    src={keployCards}
                    alt="Sanskriti's illustrations for Keploy's API, unit and integration testing cards"
                    x={0}
                    y={0}
                    w={420}
                    tilt={-1.5}
                    at={2}
                    out={2.9}
                />
                <Snap
                    src={keployGraphic}
                    alt="Sanskriti's Keploy graphic showing floating dashboard panels"
                    x={170}
                    y={270}
                    w={345}
                    tilt={2}
                    at={2}
                    out={2.9}
                />
                <Snap
                    src={keploySwag}
                    alt="A black Keploy T-shirt and Keploy rabbit stickers next to a laptop"
                    x={0}
                    y={318}
                    w={150}
                    tilt={-3}
                    at={2}
                    out={2.9}
                />
                <Snap
                    src={podcast}
                    alt="Sanskriti's Design to Dev podcast cover: changing definition of a developer"
                    x={0}
                    y={10}
                    w={250}
                    tilt={-2}
                    at={3}
                    out={3.9}
                />
                <Snap
                    src={builderFridays}
                    alt="Sanskriti's pixel-art Builder Fridays episode 3 banner for Dualite"
                    x={190}
                    y={270}
                    w={325}
                    tilt={2}
                    at={3}
                    out={3.9}
                />
                <Snap
                    src={siteDreamlaunch}
                    alt="The DreamLaunch landing page: AI-native design and development partner for startups and SMEs"
                    caption="DreamLaunch"
                    x={0}
                    y={0}
                    w={360}
                    tilt={-1.5}
                    at={4}
                    out={4.9}
                />
                <Snap
                    src={siteAppx}
                    alt="The AppX landing page: websites and apps for educators"
                    caption="AppX (YC'21)"
                    x={155}
                    y={268}
                    w={360}
                    tilt={1.5}
                    at={4.15}
                    out={4.9}
                />
                <Cue at={5} x={30} y={60} w={460}>
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 20 52"
                        className="clip z-10"
                        fill="none"
                        stroke="#8d8a86"
                        strokeWidth="2"
                        strokeLinecap="round"
                    >
                        <path d="M14 14v25a4 4 0 0 1-8 0V9a6 6 0 0 1 12 0v32a8 8 0 0 1-16 0V16" />
                    </svg>
                    <ol className="ledger grid">
                        {workStops.map((w, i) => {
                            const row = (
                                <>
                                    <Image
                                        src={w.logo}
                                        alt=""
                                        unoptimized
                                        className="h-7 w-9 shrink-0 object-contain max-md:w-[30px]"
                                    />
                                    <span className="min-w-0 flex-1">
                                        <span className="flex items-baseline justify-between gap-3">
                                            <span className="font-serif text-lg leading-snug text-head max-[379px]:text-base">
                                                {w.place}
                                            </span>
                                            <span className="text-sm whitespace-nowrap text-ink max-md:text-[13px] max-[379px]:text-xs">
                                                {w.when}
                                            </span>
                                        </span>
                                        <span className="block text-sm text-muted-foreground">
                                            {w.role}
                                        </span>
                                    </span>
                                </>
                            );
                            const line =
                                "flex items-center gap-3.5 max-md:gap-2.5 py-[max(4px,calc(9*var(--f)))]";
                            return (
                                <li key={w.place} className={i ? "border-t border-line" : ""}>
                                    {w.href ? (
                                        <Link
                                            href={w.href}
                                            prefetch={false}
                                            className={`${line} underline-offset-4 hover:[&_.font-serif]:underline`}
                                        >
                                            {row}
                                        </Link>
                                    ) : (
                                        <div className={line}>{row}</div>
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                    <div aria-hidden="true" className="stickers">
                        <Sticker name="code" x={404} y={172} w={84} turn={10} />
                    </div>
                </Cue>
            </Scene>
            <Dream />
        </>
    );
}
