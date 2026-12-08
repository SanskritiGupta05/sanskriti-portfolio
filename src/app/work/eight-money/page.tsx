import type { Metadata } from "next";
import Image from "next/image";

import { Cards } from "@/components/casestudy/bounceStory";
import { BackLink, Body, CaseHeader, Closing, Section } from "@/components/casestudy/chapter";
import type { ChapterIconName } from "@/components/casestudy/ChapterIcon";
import { CaseStudyFrame, type TocItem } from "@/components/casestudy/Margin";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
    title: "eight.money · Sanskriti",
    description:
        "Designing eight.money from 0 to 1: one place to see, use and optimise your cards and wallets.",
};

const img = (name: string, h: number, w = 1600) => ({
    src: `/assets/cases/eight/${name}.webp`,
    w,
    h,
});

function Shot({ src, w, h, alt }: { src: string; w: number; h: number; alt: string }) {
    return (
        <Image
            src={src}
            alt={alt}
            width={w}
            height={h}
            unoptimized
            className="block h-auto w-full"
        />
    );
}

const TOC: TocItem[] = [
    { id: "overview", label: "Overview" },
    {
        id: "onboarding",
        label: "Product flows",
        sub: [
            { id: "onboarding", label: "#1 Onboarding" },
            { id: "home", label: "#2 Home screen" },
            { id: "balance", label: "#3 Total balance" },
            { id: "wallet", label: "#4 Open wallet" },
            { id: "history", label: "#5 Transaction history" },
            { id: "analytics", label: "#6 Dashboard analytics" },
            { id: "bills", label: "#7 Bill payments" },
            { id: "kyc", label: "#8 KYC" },
            { id: "pin", label: "#9 Change PIN" },
        ],
    },
    { id: "web", label: "Web design" },
    { id: "decks", label: "Pitch decks" },
    { id: "closing", label: "Closing thought" },
];

const FLOW_ICONS: Record<string, ChapterIconName> = {
    onboarding: "signpost",
    home: "house",
    balance: "coins",
    wallet: "wallet",
    history: "clock",
    analytics: "chart",
    bills: "receipt",
    kyc: "idcard",
    pin: "lock",
};

const FLOWS: [string, string, string, ReturnType<typeof img>[]][] = [
    [
        "onboarding",
        "Onboarding experience",
        "Custom visual assets and walkthroughs to introduce new users.",
        [img("onboarding", 630)],
    ],
    [
        "home",
        "Home screen",
        "Central hub for the user's financial overview.",
        [img("home-1", 1167), img("home-2", 752), img("home-3", 696)],
    ],
    [
        "balance",
        "Total balance flow",
        "Visual breakdown of funds across wallets and cards.",
        [img("balance", 1424)],
    ],
    [
        "wallet",
        "Open wallet UI",
        "Quick access to virtual and physical card details.",
        [img("wallet", 660)],
    ],
    [
        "history",
        "Transaction history",
        "Clean, filterable history view with smart categorisation.",
        [img("history", 696)],
    ],
    [
        "analytics",
        "Dashboard analytics",
        "Reward summaries, spend trends, and real-time charts.",
        [img("analytics", 2748)],
    ],
    [
        "bills",
        "Bill payments",
        "Seamless bill management and recurring payment setup.",
        [img("bills", 909)],
    ],
    ["kyc", "KYC screens", "Regulatory-compliant identity verification UX.", [img("kyc", 756)]],
    ["pin", "Change PIN flow", "Secure and intuitive PIN management.", [img("pin", 1225)]],
];

export default function EightMoney() {
    return (
        <div className="w-full">
            <div className="mx-auto max-w-[826px] px-6">
                <Nav />
            </div>

            <CaseStudyFrame
                accent="#7040E0"
                toc={TOC}
                back={{ href: "/work#primary", label: "Work", current: "eight.money" }}
                header={
                    <CaseHeader
                        href="/work#primary"
                        label="Fintech app · 0 → 1"
                        title="eight.money"
                        tagline="Unifying how people spend, save and benefit from the cards they already have."
                        about="The payments landscape is rapidly changing. eight.money sits at the intersection of unbundling and rebundling financial services, connecting users to their existing financial tools in an optimised way."
                        facts={[
                            { k: "My role", v: "Product Designer" },
                            { k: "Duration", v: "3 months" },
                            { k: "Scope", v: "0 → 1 product, web, pitch decks" },
                        ]}
                    >
                        <div className="mt-10 overflow-hidden rounded-[20px]">
                            <Shot {...img("hero", 1181)} alt="eight.money app" />
                        </div>
                        <div className="mt-10">
                            <Cards
                                items={[
                                    {
                                        k: "What is it?",
                                        l: "eight.money unifies and optimises how people spend, save and benefit from the cards and wallets they already have.",
                                    },
                                    {
                                        k: "Who's it for?",
                                        l: "People juggling multiple cards, wallets and reward programs who want one place to see, use and optimise all of it.",
                                    },
                                    {
                                        k: "My role",
                                        l: "I designed the eight.money app from 0 to 1: core flows, interface patterns, system states and components, alongside the marketing site and investor pitch decks.",
                                    },
                                    {
                                        k: "The build",
                                        l: "I designed the home experience, wallet and balance flows, transaction history, analytics, rewards, bill payments, KYC and account security.",
                                    },
                                ]}
                            />
                        </div>
                    </CaseHeader>
                }
            >
                <Section
                    id="overview"
                    icon="compass"
                    eyebrow="Overview"
                    headline="One place to see, use and optimise every card and wallet."
                >
                    <Body>
                        eight.money unifies and optimises how you spend, save, and benefit from your
                        cards, simplifying your financial journey and maximising your savings.
                    </Body>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Shot {...img("intro-1", 582, 906)} alt="eight.money, a first look" />
                        <Shot {...img("intro-2", 582, 906)} alt="eight.money, a second look" />
                    </div>
                </Section>

                {FLOWS.map(([id, title, line, shots]) => (
                    <Section
                        key={id}
                        id={id}
                        icon={FLOW_ICONS[id]}
                        eyebrow="Product flow"
                        headline={title}
                    >
                        <Body>{line}</Body>
                        {shots.map((s) => (
                            <Shot key={s.src} {...s} alt={title} />
                        ))}
                    </Section>
                ))}

                <Section
                    id="web"
                    icon="browser"
                    eyebrow="Web design"
                    headline="A landing page that builds trust and drives early access."
                >
                    <Body>
                        Designed a marketing landing page to communicate eight.money&apos;s value
                        proposition, build trust, and drive early access sign-ups.
                    </Body>
                    <div className="grid gap-4 sm:grid-cols-2 sm:items-start">
                        <Shot {...img("web-1", 2841)} alt="eight.money landing page" />
                        <Shot {...img("web-2", 1526)} alt="eight.money landing page, details" />
                    </div>
                </Section>

                <Section
                    id="decks"
                    icon="easel"
                    eyebrow="Pitch decks (confidential)"
                    headline="Storytelling for investors."
                >
                    <Body>
                        Collaborated with the founding team to design high-impact investor decks,
                        combining storytelling with clean visuals to reflect the brand&apos;s
                        credibility.
                    </Body>
                    <Shot {...img("decks", 915)} alt="Pitch deck slides" />
                </Section>

                <Section id="closing" icon="speech" headline="Closing thought">
                    <Closing>
                        “I started this project thinking about how to design a finance app. I
                        finished it thinking about how to design the one screen someone opens first
                        thing in the morning to ask: where do I stand?”
                    </Closing>
                    <BackLink href="/work#primary" />
                </Section>
            </CaseStudyFrame>

            <div className="mx-auto max-w-[826px]">
                <Footer />
            </div>
        </div>
    );
}
