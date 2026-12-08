import { type LucideIcon, Megaphone, PenTool, Share2, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { BackLink, Body, CaseHeader, Section, Sub } from "@/components/casestudy/chapter";
import { CaseStudyFrame, type TocItem } from "@/components/casestudy/Margin";
import { Mark } from "@/components/casestudy/Mark";
import { Testimonial } from "@/components/casestudy/Testimonial";
import { TYPE } from "@/components/casestudy/type";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ToolList } from "@/components/Tools";

export const metadata: Metadata = {
    title: "Keploy · Sanskriti",
    description:
        "Product and visual design for Keploy, an open-source test case generation platform for developers.",
};

type Img = { src: string; w: number; h: number; alt: string };
const k = (name: string, w: number, h: number, alt: string): Img => ({
    src: `/assets/cases/keploy/${name}.webp`,
    w,
    h,
    alt,
});

const TOC: TocItem[] = [
    { id: "about", label: "Working for Keploy" },
    { id: "worked-on", label: "What I worked on" },
    {
        id: "product",
        label: "Product design",
        sub: [
            { id: "vscode", label: "#1 VS Code screens" },
            { id: "signup", label: "#2 Sign-up screen" },
        ],
    },
    {
        id: "illustrations",
        label: "Custom illustrations",
        sub: [
            { id: "card-art", label: "#1 Card illustrations" },
            { id: "sketches", label: "#2 Initial sketches" },
            { id: "ideation-1", label: "#3 First ideation" },
            { id: "ideation-2", label: "#4 Second ideation" },
            { id: "final", label: "#5 Final ideations" },
        ],
    },
    {
        id: "website",
        label: "Website illustrations",
        sub: [
            { id: "bento", label: "#1 For bento sections" },
            { id: "other-sections", label: "#2 For other sections" },
            { id: "graphics", label: "#3 The graphics" },
        ],
    },
    {
        id: "email",
        label: "E-mail graphics",
        sub: [
            { id: "email-banners", label: "#1 E-mail banners" },
            { id: "email-flyers", label: "#2 E-mail flyers" },
        ],
    },
    {
        id: "marketing",
        label: "Marketing graphics",
        sub: [
            { id: "pitch-deck", label: "#1 Pitch deck for clients" },
            { id: "web-ads", label: "#2 Website ads" },
            { id: "linkedin-ads", label: "#3 LinkedIn ads" },
        ],
    },
    { id: "social", label: "Social media assets" },
    { id: "vectors", label: "Other vectors" },
    { id: "words", label: "Kind words" },
];

const WORKED_ON: [string, string[]][] = [
    [
        "Product Design",
        [
            "Revamped the VS Code extension UI.",
            "Improved Sign-up flow for a smoother onboarding.",
            "Worked on Navbar Assets.",
        ],
    ],
    [
        "Marketing & Growth",
        [
            "Created custom illustrations for website and documentation.",
            "Designed email campaigns and event graphics.",
            "Contributed to pitch decks & flyers for clients and investors.",
        ],
    ],
    [
        "Social Media Assets",
        [
            "Built visuals showcasing community milestones.",
            "Designed graphics for LinkedIn growth campaigns.",
        ],
    ],
    [
        "Brand & Community",
        [
            "Maintained visual consistency across platforms.",
            "Built design templates to streamline future assets.",
        ],
    ],
];

const SKETCH_NOTES: [string, string, string][] = [
    [
        "API Testing",
        "circuit-like visual connected blocks, with some blocks highlighted to represent “issues caught.”",
        "circuit-like visual connected blocks",
    ],
    ["API Testing", "we can use code graphics then API test generation", "code graphics"],
    [
        "Unit Testing",
        "Puzzle blocks or simple blocks a speedometer type visual to represent full coverage a button in the middle with a hand clicking on it to represent one click testing.",
        "a speedometer type visual to represent full coverage",
    ],
    [
        "Integration Testing",
        "glowing mock/test icon in the center. Arrows looping inwards and outwards from a central node, symbolizing interaction and replication. mock tests representation",
        "glowing mock/test icon in the center",
    ],
];

const ON_GREY = new Set(["vector-2", "vector-4"]);
const ON_WHITE = new Set([
    "email-flyer-1",
    "email-flyer-2",
    "signup",
    "vscode-1",
    "vscode-2",
    "vscode-3",
    "linkedin-1",
    "linkedin-2",
    "web-1",
    "card-illustrations",
]);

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
    const name = src.split("/").pop()?.replace(".webp", "") ?? "";
    return (
        <figure className={`grid gap-2 ${ON_GREY.has(name) ? "bg-[#f3f2ef] p-3 sm:p-4" : ""}`}>
            <Image
                src={src}
                alt={alt}
                width={w}
                height={h}
                unoptimized
                className={`block h-auto w-full ${ON_WHITE.has(name) ? "border border-line" : ""} ${ON_GREY.has(name) ? "mix-blend-multiply" : ""}`}
            />
            {caption && <figcaption className="label">{caption}</figcaption>}
        </figure>
    );
}

const WORK_ICONS: Record<string, LucideIcon> = {
    "Product Design": PenTool,
    "Marketing & Growth": Megaphone,
    "Social Media Assets": Share2,
    "Brand & Community": Users,
};

function WorkIcon({ head }: { head: string }) {
    const Icon = WORK_ICONS[head];
    if (!Icon) return null;
    return (
        <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#FDEBDD] text-[#E8762E] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_0_0_1px_rgba(232,118,46,0.15)]"
        >
            <Icon size={18} strokeWidth={1.8} />
        </span>
    );
}

function MarkedNote({ note, mark }: { note: string; mark: string }) {
    const at = note.indexOf(mark);
    if (at < 0) return <>{note}</>;
    return (
        <>
            {note.slice(0, at)}
            <Mark type="marker">{mark}</Mark>
            {note.slice(at + mark.length)}
        </>
    );
}

function Grid({ items, cols = "sm:grid-cols-2" }: { items: Img[]; cols?: string }) {
    return (
        <div className={`grid items-start gap-4 ${cols}`}>
            {items.map((s) => (
                <Shot key={s.src} {...s} />
            ))}
        </div>
    );
}

export default function Keploy() {
    return (
        <div
            style={
                {
                    "--scribble": "#E8762E",
                    "--scribble-fill": "#FCD5B5",
                    "--marker-height": "13px",
                } as React.CSSProperties
            }
            className="w-full"
        >
            <div className="mx-auto max-w-[826px] px-6">
                <Nav />
            </div>

            <CaseStudyFrame
                accent="#F8904A"
                accentText="#C2560C"
                toc={TOC}
                back={{ href: "/work#early", label: "Work", current: "Keploy" }}
                header={
                    <CaseHeader
                        href="/work#early"
                        label="Early career · Freelance"
                        title="Keploy"
                        tagline="Open-source test case generation for developers."
                        about="Keploy is an open-source end-to-end test case generation platform that allows developers to generate tests straight from their API calls, without writing them manually."
                        facts={[
                            { k: "My role", v: "Product and visual designer" },
                            { k: "Duration", v: "3 months" },
                            { k: "Scope", v: "Product, marketing, social, brand" },
                            {
                                k: "Tools",
                                v: <ToolList tools={["illustrator", "photoshop", "figma"]} />,
                            },
                        ]}
                    >
                        <div className="mt-10 overflow-hidden rounded-[20px]">
                            <Shot
                                src="/assets/cases/early-keploy.webp"
                                w={1800}
                                h={1324}
                                alt="Keploy work at a glance"
                            />
                        </div>
                    </CaseHeader>
                }
            >
                <Section
                    id="about"
                    icon="computer"
                    eyebrow="Working for Keploy"
                    headline="Built for speed, reliability, and a seamless developer experience."
                >
                    <Body>
                        Keploy is an open-source end-to-end test case generation platform that
                        allows developers to generate tests straight from their API calls, without
                        writing them manually. It&apos;s built for speed, reliability, and making
                        testing a seamless part of the developer experience.
                    </Body>
                    <div className="skeu rounded-2xl p-6">
                        <span className="label">Overall challenges</span>
                        <p className={`printed mt-3 ${TYPE.body}`}>
                            Designing for developer-facing tools was{" "}
                            <Mark type="marker">no easy feat</Mark>.{" "}
                            <span className="text-[#F8904A]">
                                It required a lot of brainstorming, constant iteration, and close
                                collaboration with both developers &amp; stakeholders to ensure the
                                designs genuinely communicated what{" "}
                                <span className="whitespace-nowrap">
                                    <Image
                                        src="/assets/cases/keploy/keploy-icon.webp"
                                        alt=""
                                        width={197}
                                        height={251}
                                        unoptimized
                                        className="mr-1 inline-block h-[1.05em] w-auto -translate-y-[0.1em] align-middle mix-blend-multiply"
                                    />
                                    Keploy
                                </span>{" "}
                                is about.
                            </span>
                        </p>
                        <p className={`printed mt-3 ${TYPE.body}`}>
                            Understanding technical workflows and translating them into intuitive,
                            visually engaging interfaces{" "}
                            <Mark type="marker">pushed me out of my comfort zone</Mark>, but in the
                            best way possible. This challenge turned out to be{" "}
                            <Mark type="marker" order={1}>
                                one of my biggest learning experiences
                            </Mark>
                            , and I&apos;m grateful for it.
                        </p>
                    </div>
                </Section>

                <Section
                    id="worked-on"
                    icon="form"
                    eyebrow="What I worked on"
                    headline="Product, marketing, social and brand."
                >
                    <ul className="grid gap-4 sm:grid-cols-2">
                        {WORKED_ON.map(([head, items]) => (
                            <li key={head} className="skeu rounded-2xl p-5">
                                <span className="flex items-center gap-3">
                                    <WorkIcon head={head} />
                                    <span className={TYPE.heading}>{head}</span>
                                </span>
                                <ul className={`printed mt-3 grid gap-1.5 ${TYPE.body}`}>
                                    {items.map((t) => (
                                        <li key={t} className="flex gap-2">
                                            <span aria-hidden="true" className="text-[#e8833a]">
                                                ◆
                                            </span>
                                            {t}
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ul>
                </Section>

                <Section
                    id="product"
                    icon="browser"
                    eyebrow="Product design"
                    headline="VS Code extension and sign-up."
                >
                    <div className="max-w-[560px]">
                        <Shot
                            {...k(
                                "vscode-hero",
                                931,
                                931,
                                "Welcome to Keploy in the VS Code extension: generate unit and integration tests",
                            )}
                        />
                    </div>
                    <Sub id="vscode" title="VS Code screens · dark mode + light mode">
                        <Shot
                            {...k("vscode-1", 1348, 708, "Keploy VS Code extension, dark mode")}
                        />
                        <Grid
                            items={[
                                k("vscode-2", 1337, 708, "Keploy VS Code extension, dark mode"),
                                k("vscode-3", 1337, 708, "Keploy VS Code extension, light mode"),
                            ]}
                        />
                    </Sub>
                    <Sub id="signup" title="Sign-up screen">
                        <Shot
                            {...k("signup", 1315, 750, "Welcome to Keploy Console sign-up screen")}
                        />
                    </Sub>
                </Section>

                <Section
                    id="illustrations"
                    icon="pencil"
                    eyebrow="Custom illustrations"
                    headline="Technical accuracy, visual clarity."
                >
                    <Body>
                        <strong className="font-normal text-head [-webkit-text-stroke:0.45px_currentColor]">
                            One of the most challenging yet rewarding tasks was crafting custom
                            illustrations for the website.
                        </strong>
                    </Body>
                    <Body>
                        Designing for Keploy, a developer-focused tool, meant I had to strike{" "}
                        <Mark type="marker">
                            the right balance between technical accuracy and visual clarity
                        </Mark>
                        , all while ensuring the illustrations aligned with our brand aesthetics and
                        tone.
                    </Body>
                    <Sub id="card-art" title="Card illustrations">
                        <Shot
                            {...k(
                                "card-illustrations",
                                1179,
                                837,
                                "Card illustrations: Ease your testing journey",
                            )}
                        />
                    </Sub>
                    <Sub id="sketches" title="Initial sketches">
                        <div className="grid items-start gap-4 sm:grid-cols-2">
                            {[
                                k("sketch-1", 401, 161, "Sketch: API testing"),
                                k("sketch-2", 401, 164, "Sketch: API testing"),
                                k("sketch-3", 359, 204, "Sketch: Unit testing"),
                                k("sketch-4", 339, 204, "Sketch: Integration testing"),
                            ].map((s, i) => (
                                <figure key={s.src} className="grid gap-2">
                                    <Shot {...s} />
                                    <figcaption className={`printed ${TYPE.body}`}>
                                        <strong className="font-normal text-head">
                                            {SKETCH_NOTES[i][0]}:
                                        </strong>{" "}
                                        <MarkedNote
                                            note={SKETCH_NOTES[i][1]}
                                            mark={SKETCH_NOTES[i][2]}
                                        />
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </Sub>
                    <Sub id="ideation-1" title="First ideation">
                        <Grid
                            cols="grid-cols-1 sm:grid-cols-3"
                            items={[
                                k("idea-a", 417, 311, "First ideation"),
                                k("idea-b", 417, 311, "First ideation"),
                                k("idea-c", 417, 311, "First ideation"),
                            ]}
                        />
                    </Sub>
                    <Sub id="ideation-2" title="Second ideation">
                        <Grid
                            cols="grid-cols-1 sm:grid-cols-3"
                            items={[
                                k("idea2-api", 422, 315, "Second ideation: API testing"),
                                k("idea2-unit", 422, 315, "Second ideation: Unit testing"),
                                k(
                                    "idea2-integration",
                                    422,
                                    315,
                                    "Second ideation: Integration testing",
                                ),
                            ]}
                        />
                    </Sub>
                    <Sub id="final" title="Final ideations">
                        <Shot {...k("final-api", 2054, 2368, "Final: API testing")} />
                        <Shot {...k("final-unit", 2054, 2368, "Final: Unit testing")} />
                        <Shot
                            {...k("final-integration", 2054, 2276, "Final: Integration testing")}
                        />
                    </Sub>
                </Section>

                <Section
                    id="website"
                    icon="picture"
                    eyebrow="Other website illustrations"
                    headline="For bento sections and beyond."
                >
                    <Sub id="bento" title="For bento sections">
                        <Shot
                            {...k(
                                "web-1",
                                1189,
                                966,
                                "Bento section: trusted, secure, community-driven",
                            )}
                        />
                        <Shot
                            {...k("web-2", 1190, 371, "Graphic: security and compliance badges")}
                        />
                        <Shot
                            {...k("web-bento", 1191, 894, "Graphic: Keploy trending on GitHub")}
                        />
                        <Shot
                            {...k("web-other", 1143, 571, "Graphic: programs and recognitions")}
                        />
                    </Sub>
                    <Sub id="other-sections" title="For other sections">
                        <Shot
                            {...k(
                                "web-3",
                                1148,
                                604,
                                "Section: Confident. Scalable. Reliable. Testing with AI for all scenarios",
                            )}
                        />
                    </Sub>
                    <Sub id="graphics" title="The graphics">
                        <Shot
                            {...k(
                                "graphic-1",
                                1325,
                                939,
                                "Section illustration: Keploy test agent in a pull request",
                            )}
                        />
                        <Shot
                            {...k(
                                "graphic-2",
                                1324,
                                943,
                                "Section illustration: Keploy test dashboard",
                            )}
                        />
                        <Shot
                            {...k(
                                "graphic-3",
                                1325,
                                899,
                                "Section illustration: Keploy coverage analytics",
                            )}
                        />
                    </Sub>
                </Section>

                <Section
                    id="email"
                    icon="envelope"
                    eyebrow="E-mail graphics"
                    headline="Banners and flyers."
                >
                    <Sub id="email-banners" title="E-mail banners">
                        <Shot
                            {...k(
                                "email-banner-1",
                                1308,
                                347,
                                "E-mail banner: Record & mock live traffic",
                            )}
                        />
                        <Shot
                            {...k(
                                "email-banner-2",
                                1308,
                                347,
                                "E-mail banner: Record & mock live traffic",
                            )}
                        />
                    </Sub>
                    <Sub id="email-flyers" title="E-mail flyers">
                        <Grid
                            items={[
                                k(
                                    "email-flyer-1",
                                    642,
                                    1161,
                                    "E-mail flyer: You're out of credits",
                                ),
                                k("email-flyer-2", 643, 681, "E-mail flyer: Credits added"),
                            ]}
                        />
                    </Sub>
                </Section>

                <Section
                    id="marketing"
                    icon="megaphone"
                    eyebrow="Marketing graphics"
                    headline="Pitch decks and advertisements."
                >
                    <Sub id="pitch-deck" title="Pitch deck for clients">
                        <Shot
                            {...k(
                                "pitch-deck",
                                1344,
                                866,
                                "Pitch deck for clients (confidential, blurred)",
                            )}
                            caption="Confidential 🔐"
                        />
                    </Sub>
                    <Sub id="web-ads" title="Website advertisements">
                        <Grid
                            items={[
                                k(
                                    "web-ad-light",
                                    1278,
                                    2342,
                                    "Website ad: Get to 90% coverage fast",
                                ),
                                k(
                                    "web-ad-dark",
                                    1306,
                                    2340,
                                    "Website ad: 90% coverage, zero manual effort",
                                ),
                            ]}
                        />
                    </Sub>
                    <Sub id="linkedin-ads" title="LinkedIn advertisements">
                        <Grid
                            items={[
                                k("linkedin-1", 1273, 1273, "LinkedIn ad: 100+ working API tests"),
                                k(
                                    "linkedin-2",
                                    1271,
                                    1271,
                                    "LinkedIn ad: Get to 90% coverage fast",
                                ),
                            ]}
                        />
                    </Sub>
                </Section>

                <Section
                    id="social"
                    icon="heart"
                    eyebrow="Social media assets"
                    headline="Community milestones."
                >
                    <Grid
                        items={[
                            k("social-1", 1263, 747, "VS Code extension crossed 255K+ installs"),
                            k(
                                "social-2",
                                1267,
                                749,
                                "VS Code extension crossed 255K+ installs, dark",
                            ),
                        ]}
                    />
                    <Grid
                        items={[
                            k("social-3", 1267, 951, "Keploy is #1 on GitHub"),
                            k("social-4", 1265, 807, "We have surpassed Rest Assured"),
                        ]}
                    />
                    <Shot {...k("social-5", 1257, 707, "Keploy picked up G2 Spring 2025 badges")} />
                </Section>

                <Section id="vectors" icon="palette" headline="Other vector illustrations">
                    <Grid
                        items={[
                            k("vector-2", 759, 629, "Vector: Keploy savings"),
                            k("vector-4", 1000, 568, "Vector: test checklist"),
                        ]}
                    />
                </Section>

                <Section id="words" icon="speech" headline="Kind words">
                    <Testimonial
                        pull={
                            <>
                                Her ownership, reliability, and attention to detail make her someone
                                I&apos;d happily recommend to any product team.
                            </>
                        }
                        name="Neha Gupta"
                        role="Co-Founder, Keploy"
                        photo="/assets/cases/keploy/neha-gupta.webp"
                        logo={{
                            src: "/assets/cases/keploy/keploy-logo.webp",
                            w: 1056,
                            h: 251,
                            alt: "Keploy",
                        }}
                        quoteColor="#F8904A"
                    >
                        Sanskriti has been an absolute pleasure to work with. She consistently
                        delivers high-quality work on time and brings a deep understanding of the
                        developer tools ecosystem, which reflects in every design decision she
                        makes. Beyond strong visual design skills, she approaches problems with a
                        product mindset, collaborates seamlessly with engineering, and takes
                        feedback exceptionally well.
                    </Testimonial>
                    <BackLink href="/work#early" />
                </Section>
            </CaseStudyFrame>

            <div className="mx-auto max-w-[826px]">
                <Footer />
            </div>
        </div>
    );
}
