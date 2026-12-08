import type { Metadata } from "next";
import Image from "next/image";

import { BackLink, Body, CaseHeader, Closing, Section } from "@/components/casestudy/chapter";
import { CaseStudyFrame, Note, type TocItem } from "@/components/casestudy/Margin";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ToolList } from "@/components/Tools";
import {
    Anatomy,
    AppMap,
    Beat,
    CategoryGrid,
    Clip,
    LawBehind,
    LoopChart,
    Reel,
    Screen,
    Screens,
} from "@/components/uxie/Uxie";

export const metadata: Metadata = {
    title: "UXie, UX laws made playful · Sanskriti",
    description:
        "Designing and building UXie: 106 UX laws in a deck you can swipe, recall, hear and play.",
};

function Shot({
    src,
    w,
    h,
    alt,
    caption,
}: {
    src: string;
    w: number;
    h: number;
    alt: string;
    caption?: string;
}) {
    return (
        <figure className="grid gap-2">
            <Image
                src={src}
                alt={alt}
                width={w}
                height={h}
                unoptimized
                className="block h-auto w-full"
            />
            {caption && <figcaption className="label">{caption}</figcaption>}
        </figure>
    );
}

const img = (name: string, w: number, h: number) => ({
    src: `/assets/cases/uxie/${name}.webp`,
    w,
    h,
});

const TOC: TocItem[] = [
    { id: "why", label: "The starting point" },
    { id: "sorting", label: "Organising 106 laws" },
    { id: "loop", label: "The core loop" },
    { id: "map", label: "The app map" },
    {
        id: "deck",
        label: "Design decisions",
        sub: [
            { id: "deck", label: "#1 A deck, not a list" },
            { id: "illustrated", label: "#2 Every law, illustrated" },
            { id: "recall", label: "#3 Recall first" },
            { id: "page", label: "#4 One law, one page" },
            { id: "listen", label: "#5 Read it, or hear it" },
            { id: "play", label: "#6 Then test it" },
            { id: "keep", label: "#7 Saved & search" },
        ],
    },
    { id: "figma", label: "From the Figma file" },
    { id: "details", label: "The small things" },
    { id: "next", label: "What's next" },
];

export default function UxLaws() {
    return (
        <div className="w-full">
            <div className="mx-auto max-w-[826px] px-6">
                <Nav />
            </div>

            <CaseStudyFrame
                toc={TOC}
                back={{ href: "/work#vibe", label: "Work", current: "UXie" }}
                header={
                    <CaseHeader
                        href="/work#vibe"
                        label="Personal project · Design + build"
                        title="UXie"
                        tagline="106 UX laws, made playful. The psychology behind better design."
                        about="An iOS app that turns UX laws into a deck of illustrated cards. Swipe through them, try to remember what you've learned, listen to an explanation or test yourself with a quick quiz."
                        art={
                            <Image
                                src="/assets/cases/uxie/uxie-logo.webp"
                                alt="UXie logo"
                                width={1137}
                                height={1140}
                                sizes="64px"
                                className="absolute right-0 -top-14 size-12 shrink-0 sm:static sm:size-16 md:mr-16 md:self-end"
                            />
                        }
                        facts={[
                            { k: "My role", v: "Product Design & Development" },
                            { k: "Platform", v: "iOS · SwiftUI" },
                            { k: "Content", v: "106 UX laws · 8 categories" },
                            { k: "Tools", v: <ToolList tools={["figma", "claude", "xcode"]} /> },
                        ]}
                    >
                        <div className="mt-10">
                            <Reel />
                        </div>
                    </CaseHeader>
                }
            >
                <Section
                    id="why"
                    icon="bulb"
                    eyebrow="The starting point"
                    headline="I kept reading UX laws. I kept forgetting them."
                >
                    <Body>
                        Hick&apos;s Law, the Zeigarnik Effect, the Peak-End Rule. Every designer
                        comes across these names, usually as a long list on a website or a poster on
                        a wall. You read them, save them, and then quietly forget them right when
                        you need one.
                    </Body>
                    <Body>
                        I wanted something I could carry around and spend a few minutes with. Not
                        another reference to search, but a little deck to play with.
                    </Body>
                    <Body>So I started building UXie.</Body>
                    <Note label="The brief" tilt={-1.5}>
                        Make it feel like a game of cards, not a textbook. Every law gets a picture,
                        a plain-language explanation and a way to test yourself.
                    </Note>
                </Section>

                <Section
                    id="sorting"
                    icon="drawers"
                    eyebrow="Organising 106 laws"
                    headline="First, 106 laws had to fit into eight drawers."
                >
                    <Body>
                        A flat list of 106 was the very thing I wanted to escape. So the first real
                        design work was sorting.
                    </Body>
                    <Body>
                        I grouped the laws by the questions they answer for a designer: what do
                        people notice, what do they remember, what do they trust, what brings them
                        back? That gave me eight categories, each with a one-line description.
                    </Body>
                    <CategoryGrid />
                    <Body>
                        Many laws answer more than one question. That&apos;s why some ideas
                        naturally connect across categories.
                    </Body>
                    <LawBehind name="Chunking">
                        Grouping related information into smaller, meaningful sets makes a large
                        collection easier to approach. Instead of starting with 106 individual laws,
                        users can start with eight familiar categories.
                    </LawBehind>
                </Section>

                <Section
                    id="loop"
                    icon="swap"
                    eyebrow="The core loop"
                    headline="See it. Try to remember it. Learn it. Test it."
                >
                    <Body>
                        Before drawing screens, I wrote down how a law should travel from
                        &ldquo;never heard of it&rdquo; to &ldquo;I can use this.&rdquo; Each step
                        became part of the app, and each one leads into the next.
                    </Body>
                    <LoopChart />
                    <Body>
                        The idea was to make learning feel like a small loop rather than a one-way
                        reading experience.
                    </Body>
                </Section>

                <Section
                    id="map"
                    icon="signpost"
                    eyebrow="The app map"
                    headline="Four ways in, and they all lead to the same page."
                >
                    <Body>
                        From the home deck, users can dive into a category, jump into a quiz, open
                        their saved laws or search for something specific. However they arrive, they
                        land on the same law page, so there&apos;s always one place to get right.
                    </Body>
                    <AppMap />
                </Section>

                <Section
                    id="deck"
                    icon="cards"
                    eyebrow="Decision 01"
                    headline="A deck, not a list."
                >
                    <Beat clip="explore" label="Recording · exploring the deck">
                        <Body>
                            The home screen is a stack of category cards you can swipe through. Each
                            one has its own colour and illustration. It makes 106 laws feel like
                            eight friendly places to explore instead of a wall of text.
                        </Body>
                        <Body>
                            Inside a category, the laws sit in a grid of cards that you can drag in
                            any direction. It never runs out, like a table covered in flashcards.
                        </Body>
                        <LawBehind name="Hick's Law">
                            Too many choices can make decisions harder. Starting with eight
                            categories gives users a more manageable way into the collection before
                            they explore individual laws.
                        </LawBehind>
                    </Beat>
                    <Screens
                        items={[
                            ["home", "Home deck"],
                            ["home-focused", "A category in focus"],
                            ["category", "Inside a category"],
                        ]}
                    />
                </Section>

                <Section
                    id="illustrated"
                    icon="palette"
                    eyebrow="Decision 02"
                    headline="Every law gets its own picture."
                >
                    <Body>
                        A name like &ldquo;Serial Position Effect&rdquo; is hard to hold on to. A
                        picture of it is much easier.
                    </Body>
                    <Body>
                        I drew a flat illustration for every one of the 106 laws, then varied each
                        card&apos;s colour and composition. The illustrations give each concept
                        something visual to hold on to, while the category colour tells you where it
                        belongs before you read a word.
                    </Body>
                    <div className="grid gap-4 sm:grid-cols-2 sm:items-start">
                        <Shot
                            {...img("perception-six-cards", 1600, 1367)}
                            alt="Six Attention & Perception law cards"
                            caption="Attention & Perception"
                        />
                        <Shot
                            {...img("decisions-six-cards", 1600, 1367)}
                            alt="Six Decisions & Choice law cards"
                            caption="Decisions & Choice, the biggest drawer"
                        />
                        <Shot
                            {...img("memory-three-cards", 1600, 683)}
                            alt="Memory & Recall law cards"
                            caption="Memory & Recall"
                        />
                        <Shot
                            {...img("social-four-cards", 1600, 512)}
                            alt="Social Influence law cards"
                            caption="Social Influence"
                        />
                    </div>
                    <LawBehind name="Visual Anchors">
                        A visual cue gives users another way to recognise a concept, rather than
                        relying on its name alone.
                    </LawBehind>
                </Section>

                <Section
                    id="recall"
                    icon="question"
                    eyebrow="Decision 03"
                    headline="Ask before you tell."
                >
                    <Beat clip="recall" label="Recording · think you remember?">
                        <Body>
                            Tapping a card doesn&apos;t open the answer straight away. It asks,
                            &ldquo;Think you remember?&rdquo; first, and you flip the card to check.
                        </Body>
                        <Body>
                            Trying to recall something, even when you get it wrong, makes it stick
                            far better than simply rereading it.
                        </Body>
                        <LawBehind name="Testing Effect">
                            Actively trying to retrieve information helps reinforce learning. The
                            card makes that attempt part of the interaction, rather than giving away
                            the answer immediately.
                        </LawBehind>
                    </Beat>
                    <Screens
                        items={[
                            ["recall", "The question side"],
                            ["revealed", "Flipped"],
                        ]}
                    />
                </Section>

                <Section
                    id="page"
                    icon="form"
                    eyebrow="Decision 04"
                    headline="One law, one page, always in the same order."
                >
                    <Body>
                        Every law page has the same anatomy, so after two or three, you know exactly
                        where to look. It starts with the idea in one sentence and gets deeper as
                        you scroll, so a quick look and a long read both work.
                    </Body>
                    <Anatomy />
                    <LawBehind name="Consistency">
                        Keeping the same structure across all 106 pages means users don&apos;t have
                        to figure out a new layout every time they open a law.
                    </LawBehind>
                </Section>

                <Section
                    id="listen"
                    icon="headphones"
                    eyebrow="Decision 05"
                    headline="Read it, or hear it."
                >
                    <Beat clip="read" label="Recording · read-aloud">
                        <Body>
                            Some people learn better by listening, and sometimes your eyes are busy.
                            Every law can be read aloud, with each word highlighting as it&apos;s
                            spoken.
                        </Body>
                        <Body>
                            Tap any word to jump there, skip ten seconds either way, or change the
                            speed.
                        </Body>
                        <LawBehind
                            label="The design thinking"
                            name="Multiple ways to consume information"
                        >
                            The reading experience stays the same, but users can choose how they
                            want to move through it.
                        </LawBehind>
                    </Beat>
                    <Screens
                        items={[
                            ["read", "Reading"],
                            ["listen", "Listening"],
                        ]}
                    />
                </Section>

                <Section
                    id="play"
                    icon="gamepad"
                    eyebrow="Decision 06"
                    headline="Then put it to the test."
                >
                    <Beat clip="play" label="Recording · a round of Play">
                        <Body>
                            Play is a quick five-question quiz. Every answer gets an instant
                            &ldquo;Correct!&rdquo; or &ldquo;Not quite!&rdquo;, and a
                            &ldquo;Why?&rdquo; so a wrong answer still teaches you something.
                        </Body>
                        <Body>At the end you see your score and the laws worth another look.</Body>
                        <LawBehind name="Testing Effect">
                            A quiz turns learning into an active attempt to remember. The instant
                            explanation also gives users a chance to understand what they missed.
                        </LawBehind>
                    </Beat>
                    <Screens
                        items={[
                            ["play-intro", "Start"],
                            ["play-q", "A question"],
                            ["play-correct", "Correct!"],
                            ["play-wrong", "Not quite!"],
                            ["play-results", "Results"],
                        ]}
                    />
                    <div className="max-w-[520px]">
                        <Shot
                            {...img("quiz-captions-aligned", 1010, 700)}
                            alt="Quiz answer feedback states"
                            caption="Answer feedback, lined up in Figma"
                        />
                    </div>
                </Section>

                <Section
                    id="keep"
                    icon="bookmark"
                    eyebrow="Decision 07"
                    headline="Keep the ones you like. Find any of them fast."
                >
                    <Body>
                        Bookmark a law and file it into folders, so the ones you keep reaching for
                        are always one tap away.
                    </Body>
                    <Body>
                        And when you already know the law you want, search gets you there without
                        browsing the whole deck.
                    </Body>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        <Clip src="saved" label="Recording · saved" />
                        <Screen name="saved" caption="Saved" />
                        <Clip src="search" label="Recording · search" />
                        <Screen name="search" caption="Search" />
                    </div>
                    <LawBehind name="Recognition over Recall">
                        Saved laws and search make it easier to return to something you&apos;ve
                        already discovered, without having to remember where it was.
                    </LawBehind>
                </Section>

                <Section
                    id="figma"
                    icon="flow"
                    eyebrow="From the Figma file"
                    headline="Every flow, laid out end to end."
                >
                    <Body>
                        I designed the app in Figma first and kept every flow on one board, from the
                        home deck through reading, listening, search and play, down to the
                        components they share.
                    </Body>
                    <Body>
                        It was my map while building. Having everything laid out together made it
                        easier to see how one interaction connected to the next.
                    </Body>
                    <Shot
                        {...img("flowboard", 1547, 2400)}
                        alt="The full flow board from the UX laws Figma file"
                        caption="One law, every flow, from the Figma file"
                    />
                </Section>

                <Section
                    id="details"
                    icon="eye"
                    eyebrow="The small things"
                    headline="Room for everyone."
                >
                    <Body>
                        Text scales up for anyone who needs it larger, and the screens work with
                        VoiceOver.
                    </Body>
                    <Body>
                        A dark mode is also in progress, with the illustrations and category colours
                        finding their way into a different setting.
                    </Body>
                    <div className="grid gap-4 sm:grid-cols-2 sm:items-start">
                        <Shot
                            {...img("accessibility-preview", 1266, 934)}
                            alt="Larger text preview"
                            caption="Larger text"
                        />
                        <Shot
                            {...img("dark-mode-preview", 1600, 838)}
                            alt="Dark mode preview"
                            caption="Dark mode, in progress"
                        />
                    </div>
                </Section>

                <Section id="next" icon="flag" headline="What's next">
                    <Body>
                        I built UXie in SwiftUI myself, so every decision above had to work beyond
                        the Figma file. The 106 vector illustrations, the endless card grid, a
                        read-aloud that keeps pace word by word, and the little interactions all had
                        to come together in a working app.
                    </Body>
                    <Body>
                        I&apos;m still refining dark mode and getting the experience ready for more
                        people to use.
                    </Body>
                    <Closing>
                        The best way to learn UX laws is to start designing with them.
                    </Closing>
                    <BackLink href="/work#vibe" />
                </Section>
            </CaseStudyFrame>

            <div className="mx-auto max-w-[826px]">
                <Footer />
            </div>
        </div>
    );
}
