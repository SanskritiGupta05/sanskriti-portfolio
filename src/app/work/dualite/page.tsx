import type { Metadata } from "next";
import Image from "next/image";

import { BackLink, Body, CaseHeader, Section } from "@/components/casestudy/chapter";
import { CaseStudyFrame, type TocItem } from "@/components/casestudy/Margin";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
    title: "Dualite · Sanskriti",
    description:
        "Illustrations and marketing creatives for Dualite, an AI-powered full-stack development tool.",
};

const d = (name: string, w: number, h: number, alt: string) => ({
    src: `/assets/cases/dualite/${name}.webp`,
    w,
    h,
    alt,
});

const TOC: TocItem[] = [
    { id: "overview", label: "Overview" },
    { id: "builder-fridays", label: "Builder Fridays" },
    { id: "podcast", label: "Podcast covers" },
    { id: "posts", label: "Social posts" },
    { id: "thumbnails", label: "Video thumbnails" },
    { id: "campus", label: "Campus collab" },
    { id: "demos", label: "Product demos" },
];

type Pic = { src: string; w: number; h: number; alt: string };
function Shot({ src, w, h, alt }: Pic) {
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
function Row({ items, cols = "sm:grid-cols-2" }: { items: Pic[]; cols?: string }) {
    return (
        <div className={`grid items-start gap-4 ${cols}`}>
            {items.map((p) => (
                <Shot key={p.src} {...p} />
            ))}
        </div>
    );
}

export default function Dualite() {
    return (
        <div className="w-full">
            <div className="mx-auto max-w-[826px] px-6">
                <Nav />
            </div>

            <CaseStudyFrame
                accent="#3A3A3A"
                toc={TOC}
                back={{ href: "/work#early", label: "Work", current: "Dualite" }}
                header={
                    <CaseHeader
                        href="/work#early"
                        label="Early career · Freelance"
                        title="Dualite"
                        tagline="Illustrations for the marketing team of an AI full-stack tool."
                        about="Dualite is an AI-powered full-stack development tool that turns plain-English prompts or design files into fully functional web and mobile applications."
                        facts={[
                            { k: "My role", v: "Freelance Designer" },
                            { k: "Duration", v: "3 months" },
                            { k: "Scope", v: "Marketing illustrations" },
                        ]}
                    >
                        <div className="mt-10 overflow-hidden rounded-[20px]">
                            <Shot
                                src="/assets/cases/early-dualite.webp"
                                w={1800}
                                h={1253}
                                alt="Dualite Alpha is now launched"
                            />
                        </div>
                    </CaseHeader>
                }
            >
                <Section id="overview" icon="star" headline="Overview">
                    <Body>All of the illustration that I made for marketing team of Dualite.</Body>
                    <div className="mx-auto w-full max-w-[460px]">
                        <Shot
                            {...d(
                                "alpha-launch",
                                2000,
                                3586,
                                "Dualite Alpha is now launched: the launch creative with the app",
                            )}
                        />
                    </div>
                </Section>

                <Section
                    id="builder-fridays"
                    icon="calendar"
                    eyebrow="Builder Fridays"
                    headline="Episode creatives, in every size."
                >
                    <Shot
                        {...d(
                            "builder-fridays-banner",
                            2000,
                            1125,
                            "Builder Fridays, Episode 3: YouTube banner",
                        )}
                    />
                    <Row
                        items={[
                            d(
                                "builder-fridays-story",
                                1350,
                                2400,
                                "Builder Fridays, Episode 3: Instagram story",
                            ),
                            d(
                                "builder-fridays-post",
                                2000,
                                2113,
                                "Builder Fridays, Episode 3: post",
                            ),
                        ]}
                    />
                </Section>

                <Section
                    id="podcast"
                    icon="mic"
                    eyebrow="Design to Dev: The Podcast"
                    headline="Podcast covers."
                >
                    <Row
                        cols="grid-cols-3"
                        items={[
                            d(
                                "podcast-70-30",
                                1350,
                                2400,
                                "Design to Dev podcast #03: 70-30 problem",
                            ),
                            d(
                                "podcast-developer",
                                1350,
                                2400,
                                "Design to Dev podcast #03: changing definition of a developer",
                            ),
                            d("podcast-pehchan", 1350, 2400, "Design to Dev podcast #03: pehchan"),
                        ]}
                    />
                </Section>

                <Section
                    id="posts"
                    icon="heart"
                    eyebrow="Social posts"
                    headline="Concept to launch, Figma to code."
                >
                    <Row
                        items={[
                            d(
                                "post-concept-1",
                                1968,
                                1968,
                                "Move from concept to launch. Fast: developer illustration",
                            ),
                            d(
                                "post-concept-2",
                                1968,
                                1968,
                                "Move from concept to launch. Fast: code background",
                            ),
                            d(
                                "post-concept-3",
                                1968,
                                1968,
                                "Move from concept to launch. Fast: alpha app",
                            ),
                            d(
                                "post-concept-4",
                                1968,
                                1968,
                                "Move from concept to launch. Fast: wireframe to alpha",
                            ),
                            d(
                                "post-masterclass-zoom",
                                1968,
                                1968,
                                "Figma to Code Masterclass, live on Zoom",
                            ),
                            d(
                                "post-masterclass-meet",
                                1968,
                                1968,
                                "Figma to Code Masterclass, live on Google Meet",
                            ),
                        ]}
                    />
                </Section>

                <Section
                    id="thumbnails"
                    icon="play"
                    eyebrow="Video thumbnails"
                    headline="Prompting, generative UI and more."
                >
                    {[
                        d("thumb-prompt", 2000, 1233, "How to prompt well?"),
                        d("thumb-figma-react", 2000, 1230, "Figma to React"),
                        d("thumb-generative-ui", 2000, 1233, "Introduction to generative UI"),
                        d("thumb-figma-flutter", 2000, 1228, "Figma to Flutter"),
                        d("thumb-figma-react-code", 2000, 1228, "Figma design to React code"),
                        d("thumb-figma-tailwind", 2000, 1228, "Figma to Tailwind"),
                        d("thumb-vs-bolt", 2000, 1091, "alpha vs bolt"),
                        d("thumb-vs-lovable", 2000, 1093, "alpha vs Lovable"),
                        d("thumb-vs-replit", 2000, 1091, "alpha vs Replit"),
                    ].map((p) => (
                        <Shot key={p.src} {...p} />
                    ))}
                </Section>

                <Section
                    id="campus"
                    icon="gift"
                    eyebrow="Campus collab"
                    headline="A birthday gift for BITSians."
                >
                    <Row
                        items={[
                            d(
                                "bits-gift",
                                1920,
                                2400,
                                "Dualite x BITS: Rohan's gift to all the BITSians, with illustration",
                            ),
                            d(
                                "bits-signup",
                                1920,
                                2400,
                                "Dualite x BITS: Rohan's gift to all the BITSians, sign up now",
                            ),
                        ]}
                    />
                </Section>
                <Section
                    id="demos"
                    icon="computer"
                    eyebrow="Product demos"
                    headline="Built with alpha."
                >
                    {[
                        d("demo-fintech", 1920, 1080, "FinTech app + React Native by alpha itself"),
                        d(
                            "demo-figma-import",
                            1920,
                            1080,
                            "Import your Figma file & integrate with alpha itself",
                        ),
                        d(
                            "demo-marketplace",
                            1920,
                            1080,
                            "Build end-to-end marketplace with alpha",
                        ),
                        d("demo-apis", 1920, 1080, "Integrating multiple APIs with alpha"),
                        d(
                            "demo-finance-dashboard",
                            1920,
                            1080,
                            "Build production grade finance dashboard with alpha",
                        ),
                        d("demo-no-code", 1920, 1080, "No code builder by alpha itself"),
                    ].map((p) => (
                        <Shot key={p.src} {...p} />
                    ))}
                    <BackLink href="/work#early" />
                </Section>
            </CaseStudyFrame>

            <div className="mx-auto max-w-[826px]">
                <Footer />
            </div>
        </div>
    );
}
