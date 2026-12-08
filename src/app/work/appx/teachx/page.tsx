import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { BigStats, Cards } from "@/components/casestudy/bounceStory";
import { Body, CaseHeader, Closing, Section, Sub } from "@/components/casestudy/chapter";
import { CaseStudyFrame, type TocItem } from "@/components/casestudy/Margin";
import { TYPE } from "@/components/casestudy/type";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

// TeachX, one of the AppX projects (opened from the TeachX card on /work/appx).
// Content follows the "✦ Case study" Option B frame in the TeachX Figma file (mLCor1xX7PyPfypXTMusHW, 51:2).
// Screens are 2× exports of the real designs from that frame, in public/assets/cases/teachx/.
// She was the Product Designer; Head of Product is Mythili M. Launch results are the team's and are labelled so.

export const metadata: Metadata = {
    title: "TeachX · Sanskriti",
    description:
        "An AI teammate for every teacher: designing TeachX, an AI workspace inside AppX for question papers, notes, slides and grading.",
};

const T = (name: string, w: number, h: number) => ({
    src: `/assets/cases/teachx/${name}.webp`,
    w,
    h,
});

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
            <div className="overflow-hidden rounded-[16px] border border-line bg-[#f5f5f8]">
                <Image
                    src={src}
                    alt={alt}
                    width={w}
                    height={h}
                    unoptimized
                    sizes="(min-width: 1100px) 860px, 100vw"
                    className="block h-auto w-full"
                />
            </div>
            {caption && <figcaption className={TYPE.label}>{caption}</figcaption>}
        </figure>
    );
}

function Decision({ risk, decision }: { risk: string; decision: string }) {
    return (
        <div className="grid gap-3 sm:grid-cols-2">
            <div className="grid content-start gap-1 rounded-[14px] border border-line p-4">
                <span className={TYPE.label}>The risk</span>
                <p className={TYPE.body}>{risk}</p>
            </div>
            <div className="grid content-start gap-1 rounded-[14px] border border-[#6439F7]/25 bg-[#6439F7]/[0.04] p-4">
                <span className={`${TYPE.label} !text-[#6439F7]`}>The decision</span>
                <p className={TYPE.body}>{decision}</p>
            </div>
        </div>
    );
}

const DECISIONS = [
    { id: "d1", label: "#1 A menu of jobs" },
    { id: "d2", label: "#2 The same three fields" },
    { id: "d3", label: "#3 A paper you can print" },
    { id: "d4", label: "#4 Make once, reuse" },
    { id: "d5", label: "#5 Teacher in the loop" },
];

const TOC: TocItem[] = [
    { id: "problem", label: "The problem" },
    { id: "approach", label: "Approach" },
    { id: "decisions", label: "Key decisions", sub: DECISIONS },
    { id: "system", label: "Screens & system" },
    { id: "results", label: "Results" },
    { id: "next", label: "What's next" },
];

export default function TeachX() {
    return (
        <div className="w-full">
            <div className="mx-auto max-w-[826px] px-6">
                <Nav />
            </div>

            <CaseStudyFrame
                accent="#6439F7"
                toc={TOC}
                back={{ href: "/work/appx", label: "AppX", current: "TeachX" }}
                header={
                    <CaseHeader
                        href="/work/appx"
                        label="AppX · AI workspace · Web + desktop"
                        title="TeachX"
                        tagline="An AI teammate for every teacher."
                        about="AppX's educators sold courses on the platform but did their real prep somewhere else, by hand. TeachX is an AI workspace inside AppX where teachers turn their own material into question papers, notes, slides and graded answer sheets, with one Library and one credit balance."
                        facts={[
                            {
                                k: "My role",
                                v: "Product Designer",
                                sub: "Screens, flows, design system and UX decisions",
                            },
                            {
                                k: "Team",
                                v: "Mythili M. (Head of Product)",
                                sub: "The founder and engineering, in fast iteration calls",
                            },
                            { k: "Users", v: "Educators, tutors and coaching centres, Class 6–12" },
                            { k: "Timeline", v: "To confirm" },
                        ]}
                    >
                        <div className="mt-10">
                            <Shot
                                {...T("hero", 2160, 1280)}
                                alt="The TeachX landing page and the TeachX dashboard with quick actions, next to the TeachX mark"
                            />
                        </div>
                        <div className="mt-8 grid gap-6">
                            <BigStats
                                items={[
                                    { n: "21", l: "app flows designed" },
                                    {
                                        n: "12",
                                        l: "AI tools in the app, plus TeachX Live and the landing page",
                                    },
                                ]}
                            />
                            <BigStats
                                items={[
                                    { n: "50", l: "components in the system, atoms to organisms" },
                                    {
                                        n: "4",
                                        l: "TeachX Live flows for polls during live classes",
                                    },
                                ]}
                            />
                            <p className={`mt-2 ${TYPE.label} !normal-case !tracking-normal`}>
                                Counted from the Figma file.
                            </p>
                        </div>
                    </CaseHeader>
                }
            >
                <Section
                    id="problem"
                    icon="clock"
                    eyebrow="The problem"
                    headline="Prep work was eating the hours after class."
                >
                    <Body>
                        Retyping notes, setting papers, making slides and checking copies all happen
                        after the school day, one task at a time, in different apps.
                    </Body>
                    <div className="pt-2">
                        <Cards
                            items={[
                                {
                                    t: "Context",
                                    l: "AppX's customers sell courses on the platform, but their prep lived in Word files, PDFs and stacks of paper, spread across several tools and logins.",
                                    tone: "blue",
                                },
                                {
                                    t: "Core problem",
                                    l: "General chatbots give general answers. Teachers need questions in their own syllabus, their board and their chapter's terms, laid out the way a paper is set.",
                                    tone: "amber",
                                },
                                {
                                    t: "Business goal",
                                    l: "A daily-use tool for educators already on AppX, so they stay and do more of their work there.",
                                    tone: "green",
                                },
                            ]}
                        />
                    </div>
                </Section>

                <Section
                    id="approach"
                    icon="compass"
                    eyebrow="Approach"
                    headline="Start from the jobs teachers repeat every week."
                >
                    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            [
                                "Comprehend",
                                "Why AppX wants it: educators who do their daily work in AppX stay with AppX.",
                            ],
                            [
                                "Identify",
                                "Two users: the educator-creator selling on AppX, and the classroom teacher.",
                            ],
                            [
                                "Prioritise",
                                "Rank the jobs by how long they take and how often they come back.",
                            ],
                            [
                                "Solve",
                                "One tool per job on one shared spine: class · subject · topic in, Library and credits out.",
                            ],
                            [
                                "Measure",
                                "What to watch: tasks done, teachers coming back, grading accuracy.",
                            ],
                        ].map(([k, l], i) => (
                            <li
                                key={k}
                                className="grid content-start gap-1 rounded-[14px] border border-line p-4"
                            >
                                <span className={TYPE.label}>
                                    {String(i + 1).padStart(2, "0")} · {k}
                                </span>
                                <p className={TYPE.body}>{l}</p>
                            </li>
                        ))}
                    </ol>
                    <div className="pt-2">
                        <Cards
                            items={[
                                {
                                    k: "Primary",
                                    t: "The educator-creator",
                                    l: "Already sells courses on AppX and needs content fast. Turns material into slides and question banks, and wants one place, not five tools.",
                                    tone: "rose",
                                },
                                {
                                    k: "Secondary",
                                    t: "The classroom teacher",
                                    l: "Teaches all day and prepares for tomorrow at night. Retypes handwritten notes, builds papers from scratch and checks dozens of copies by hand.",
                                    tone: "blue",
                                },
                            ]}
                        />
                    </div>
                </Section>

                <Section
                    id="decisions"
                    icon="signpost"
                    eyebrow="Key decisions"
                    headline="Five calls that shaped TeachX."
                >
                    <Body>
                        A general chatbot starts from a blank prompt, gives a general answer and
                        leaves an hour of formatting. TeachX starts from class, subject and topic,
                        uses one tool per job, and hands back a ready document saved to the Library.
                    </Body>

                    <Sub id="d1" title="1 · A menu of jobs, not an empty prompt">
                        <Decision
                            risk="An empty prompt asks teachers to learn prompting before they get anything useful."
                            decision="Home opens on quick actions, one per job. Each tool asks only for inputs teachers already use: class, subject, topic."
                        />
                        <Shot
                            {...T("home", 1936, 1592)}
                            alt="TeachX Home with quick actions for each tool"
                            caption="Home · quick actions"
                        />
                    </Sub>

                    <Sub id="d2" title="2 · The same three fields everywhere">
                        <Decision
                            risk="If every tool asks differently, teachers relearn each one."
                            decision="Class, subject and topic pickers, with “Add new” inline, sit at the start of every tool."
                        />
                        <Shot
                            {...T("pickers", 2160, 1226)}
                            alt="Class, subject and topic pickers and the New subject dialog"
                            caption="Class, subject and topic pickers · New subject"
                        />
                    </Sub>

                    <Sub id="d3" title="3 · A paper you can print">
                        <Decision
                            risk="A wall of AI text still needs an hour of formatting before it reaches a class."
                            decision="Papers arrive in board sections with marks, an answer-key toggle, shuffle, regenerate, save to Bank and export."
                        />
                        <Shot
                            {...T("paper", 1936, 2338)}
                            alt="A generated question paper under review, with sections and marks"
                            caption="Question Paper Generator · review the paper"
                        />
                    </Sub>

                    <Sub id="d4" title="4 · Make once, reuse every term">
                        <Decision
                            risk="Questions get rewritten every term because past work is scattered."
                            decision="Questions go to a Bank tagged by subject, topic, difficulty and marks. Sets are built by filter, and Library files open in any tool."
                        />
                        <Shot
                            {...T("bank", 1936, 1954)}
                            alt="A question set in the Bank"
                            caption="Bank · a question set"
                        />
                    </Sub>

                    <Sub id="d5" title="5 · Keep the teacher in the loop">
                        <Decision
                            risk="An AI mark the teacher can't check costs trust, and grading is where a mistake hurts most."
                            decision="Super Checker runs in steps: create, configure, add sets, AI review, then the teacher reviews the flagged issues before results go out."
                        />
                        <Shot
                            {...T("checker", 1936, 1954)}
                            alt="Super Checker assessment review with questions on the left and flagged issues on the right"
                            caption="Super Checker · assessment review"
                        />
                    </Sub>
                </Section>

                <Section
                    id="system"
                    icon="palette"
                    eyebrow="Screens & system"
                    headline="One spine, one mark, fifty components."
                >
                    <Body>
                        The shared spine is what makes twelve tools feel like one product: the same
                        three fields in, one Library and one credit balance out. The mark and the
                        component library keep it looking like one.
                    </Body>
                    <Shot
                        {...T("spine", 2160, 1100)}
                        alt="Diagram: class, subject and topic go into any of twelve tools, which feed the Library and Credits"
                        caption="The spine · inputs → any tool → Library + Credits"
                    />
                    <Shot
                        {...T("logo", 2160, 1120)}
                        alt="The TeachX mark taken apart: back tile, front tile and the X glyph"
                        caption="The mark · two tiles and an X"
                    />
                    <Shot
                        {...T("components", 2160, 4726)}
                        alt="TeachX components in three layers: atoms, molecules and organisms"
                        caption="50 components · atoms → molecules → organisms"
                    />
                </Section>

                <Section
                    id="results"
                    icon="chart"
                    eyebrow="Results"
                    headline="From the product: the team's launch results."
                >
                    <BigStats
                        items={[
                            {
                                n: "1,085",
                                l: "AI tasks completed: 458 uploaded files became 776 ready-to-use resources",
                            },
                            {
                                n: "311",
                                l: "teachers signed up; sign-ups grew 6× from the first full month to the second",
                            },
                        ]}
                    />
                    <BigStats
                        items={[
                            { n: "76%", l: "of teachers who used the AI tools came back for more" },
                            {
                                n: "1,209",
                                l: "questions in teachers' banks, two-thirds pulled from their own PDFs",
                            },
                        ]}
                    />
                    <BigStats
                        items={[
                            { n: "27/27", l: "handwritten answer sheets graded without a failure" },
                            {
                                n: "27%",
                                l: "of 378 answers earned part marks, not just right or wrong",
                            },
                        ]}
                    />
                    <Body>
                        Where the time goes: 3 of 16 tools (AI Typist, Question Paper Generator and
                        PPT Maker) take about two-thirds of teachers&apos; time in TeachX.
                    </Body>
                </Section>

                <Section
                    id="next"
                    icon="flag"
                    eyebrow="What's next"
                    headline="Get new teachers to their first result."
                >
                    <Body>
                        Of the teachers who signed up, about a third ran a first AI task, and 76% of
                        them came back. The drop is before the first result, so getting new teachers
                        to that first paper or note is the biggest lever next.
                    </Body>
                    <Closing>One teacher, getting more done.</Closing>
                    <Link
                        href="/work/appx"
                        className={`mt-8 w-fit ${TYPE.label} underline-offset-4 hover:text-head hover:underline`}
                    >
                        ← Back to AppX
                    </Link>
                </Section>
            </CaseStudyFrame>

            <div className="mx-auto max-w-[826px] px-6">
                <Footer />
            </div>
        </div>
    );
}
