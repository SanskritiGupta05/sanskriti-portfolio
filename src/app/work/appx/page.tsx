import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { BigStats } from "@/components/casestudy/bounceStory";
import { ChapterIcon, type ChapterIconName } from "@/components/casestudy/ChapterIcon";
import { BackLink, Body, CaseHeader, Closing, Section } from "@/components/casestudy/chapter";
import { CaseStudyFrame, type TocItem } from "@/components/casestudy/Margin";
import { TYPE } from "@/components/casestudy/type";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

// AppX (YC'21) hub: one page that introduces the work at AppX, then one card per project.
// Each card will open its own case study in this same folder layout once it's written.
// Numbers are counted from the Figma files only. CreatorX is dummy content for now (her ask), marked as such.

export const metadata: Metadata = {
    title: "AppX · Sanskriti",
    description:
        "Product design across the AppX ecosystem: the learner app, the web platform, the CMS, TeachX and CreatorX.",
};

type Project = {
    id: string;
    icon: ChapterIconName;
    name: string;
    kind: string;
    line: string;
    points: string[];
    placeholder?: boolean;
    href?: string;
};

const PROJECTS: Project[] = [
    {
        id: "mobile",
        icon: "house",
        name: "Mobile platform",
        kind: "iOS + Android",
        line: "One white-label learner app that looks right in any creator's brand colour, rebuilt on a design system in light and dark.",
        points: [
            "Audited 838 phone frames before changing anything",
            "29 user flows and 15 decisions, each with a before and after",
            "189 design tokens and 75 component sets, atoms to organisms",
        ],
    },
    {
        id: "web",
        icon: "browser",
        name: "Web platform",
        kind: "Web app",
        line: "The same learning experience on the web, organised flow by flow and built on its own colour, space and radius tokens.",
        points: [
            "35 flows across 6 areas of the product",
            "Old web screens kept next to every flow for comparison",
            "Web tokens for colour, spacing and radius",
        ],
    },
    {
        id: "cms",
        icon: "drawers",
        name: "CMS",
        kind: "Creator dashboard",
        line: "The panel where creators set up and run their app, including AI agents they can shape and publish.",
        points: [
            "AI agent identity, personality, training data and pricing",
            "Drawers and a publish flow for going live",
            "A calm grey system where colour only marks state",
        ],
    },
    {
        id: "teachx",
        icon: "easel",
        name: "TeachX",
        kind: "AI for teachers",
        line: "An AI teammate for teachers, plus TeachX Live, a desktop app for quiz polls during live classes.",
        points: [
            "Question papers, notes, slides, a copy checker and a question bank",
            "21 numbered user flows with decision notes",
            "A design system built from the existing screens",
        ],
        href: "/work/appx/teachx",
    },
    {
        id: "creatorx",
        icon: "star",
        name: "CreatorX",
        kind: "Placeholder",
        line: "Placeholder: a one-line summary of CreatorX goes here once it's written.",
        points: ["Placeholder point one", "Placeholder point two", "Placeholder point three"],
        placeholder: true,
    },
];

const TOC: TocItem[] = [
    { id: "overview", label: "Overview" },
    {
        id: "projects",
        label: "The projects",
        match: ["projects", ...PROJECTS.map((p) => p.id)],
        sub: PROJECTS.map((p, i) => ({ id: p.id, label: `#${i + 1} ${p.name}` })),
    },
    { id: "thread", label: "The common thread" },
];

function ProjectCard({ p, n }: { p: Project; n: number }) {
    const cls = `grid scroll-mt-12 content-start gap-4 rounded-[18px] border p-5 ${p.placeholder ? "border-dashed border-line bg-transparent" : "border-line bg-bg shadow-[0_10px_24px_-20px_rgba(60,40,20,0.45)]"}`;
    const body = <CardBody p={p} n={n} />;
    return p.href ? (
        <Link
            id={p.id}
            href={p.href}
            className={`${cls} group transition-[translate,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:shadow-[0_18px_30px_-20px_rgba(60,40,20,0.5)]`}
        >
            {body}
        </Link>
    ) : (
        <article id={p.id} className={cls}>
            {body}
        </article>
    );
}

function CardBody({ p, n }: { p: Project; n: number }) {
    return (
        <>
            <div className="flex flex-col-reverse items-start gap-3 sm:flex-row sm:justify-between">
                <div className="flex items-center gap-3">
                    <ChapterIcon name={p.icon} />
                    <div className="grid gap-0.5">
                        <span className={TYPE.label}>
                            {String(n).padStart(2, "0")} · {p.kind}
                        </span>
                        <h3 className={TYPE.heading}>{p.name}</h3>
                    </div>
                </div>
                <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] tracking-[0.06em] uppercase ${p.placeholder ? "border-dashed border-line text-muted-foreground" : "border-line text-muted-foreground"}`}
                >
                    {p.placeholder
                        ? "Dummy content"
                        : p.href
                          ? "Read case study →"
                          : "Case study soon"}
                </span>
            </div>
            <p className={`text-pretty ${TYPE.body} ${p.placeholder ? "italic" : ""}`}>{p.line}</p>
            <ul className="grid gap-2 border-t border-dashed border-line pt-4">
                {p.points.map((pt) => (
                    <li key={pt} className={`flex gap-3 ${TYPE.body}`}>
                        <span
                            aria-hidden="true"
                            className="mt-[9px] size-1 shrink-0 rounded-full bg-[var(--cs-accent)]"
                        />
                        <span className={p.placeholder ? "italic" : ""}>{pt}</span>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default function AppX() {
    return (
        <div className="w-full">
            <div className="mx-auto max-w-[826px] px-6">
                <Nav />
            </div>

            <CaseStudyFrame
                accent="#1E1E1E"
                toc={TOC}
                back={{ href: "/work#primary", label: "Work", current: "AppX" }}
                header={
                    <CaseHeader
                        href="/work#primary"
                        label="Product design · AppX (YC'21)"
                        title="AppX"
                        tagline="Building and refining digital experiences across the AppX ecosystem, from the apps learners use every day to the tools creators run them with."
                        facts={[
                            { k: "Company", v: "AppX (YC'21)" },
                            { k: "My role", v: "Product designer" },
                            {
                                k: "Projects",
                                v: "5",
                                sub: "Mobile, web, CMS, TeachX, CreatorX",
                            },
                            { k: "Timeline", v: "To confirm" },
                        ]}
                    >
                        <div className="mt-10 overflow-hidden rounded-[20px]">
                            <Image
                                src="/assets/cases/appx-banner.webp"
                                alt="AppX screens across the learner app and web"
                                width={1440}
                                height={868}
                                priority
                                sizes="(min-width: 1100px) 900px, 100vw"
                                className="block h-auto w-full"
                            />
                        </div>
                    </CaseHeader>
                }
            >
                <Section
                    id="overview"
                    icon="briefcase"
                    eyebrow="Overview"
                    headline="One platform, many products, every creator's name on them."
                >
                    <Body>
                        AppX is a white-label platform: every creator gets their own learner app and
                        website, and runs them from one panel. As a product designer I worked across
                        that whole ecosystem, from the screens learners see every day to the tools
                        creators and teachers use behind them.
                    </Body>
                    <BigStats
                        items={[
                            {
                                n: "838",
                                l: "phone frames audited in the learner app before redesigning",
                            },
                            {
                                n: "64",
                                l: "user flows documented across the mobile app and the web",
                            },
                        ]}
                    />
                </Section>

                <Section
                    id="projects"
                    icon="cards"
                    eyebrow="The projects"
                    headline="Five pieces of one ecosystem."
                >
                    <Body>
                        Each project gets its own case study. Until they&apos;re written,
                        here&apos;s what each one was about.
                    </Body>
                    <div className="grid gap-4 pt-2 lg:grid-cols-2">
                        {PROJECTS.map((p, i) => (
                            <ProjectCard key={p.id} p={p} n={i + 1} />
                        ))}
                    </div>
                </Section>

                <Section
                    id="thread"
                    icon="flow"
                    eyebrow="The common thread"
                    headline="Organise first, then design."
                >
                    <Body>
                        Every project started the same way: audit what exists, keep the decisions
                        the team already made, and only then change things. Each change carries a
                        short decision note, with the old shipped version as the before.
                    </Body>
                    <Closing>More of each story soon, one case study at a time.</Closing>
                    <BackLink href="/work#primary" />
                </Section>
            </CaseStudyFrame>

            <div className="mx-auto max-w-[826px] px-6">
                <Footer />
            </div>
        </div>
    );
}
