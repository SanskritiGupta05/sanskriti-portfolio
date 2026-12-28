import Link from "next/link";
import type { ReactNode } from "react";

import { ChapterIcon, type ChapterIconName } from "./ChapterIcon";
import { TYPE } from "./type";

type Fact = { k: string; v: ReactNode; sub?: ReactNode };

const LINK = `${TYPE.label} underline-offset-4 hover:text-head hover:underline`;

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
    return <span className={`block ${TYPE.label} ${className}`}>{children}</span>;
}

export function Body({ children }: { children: ReactNode }) {
    return <p className={`printed text-pretty ${TYPE.body}`}>{children}</p>;
}

export function Sub({ id, title, children }: { id: string; title: string; children: ReactNode }) {
    return (
        <div id={id} className="grid min-w-0 scroll-mt-12 gap-4 pt-6">
            <h3 className={`text-balance ${TYPE.heading}`}>{title}</h3>
            {children}
        </div>
    );
}

export function Closing({ children }: { children: ReactNode }) {
    return <p className={`max-w-[52ch] text-balance ${TYPE.chapter}`}>{children}</p>;
}

export function BackLink({ href }: { href: string }) {
    return (
        <Link href={href} className={`mt-8 w-fit ${LINK}`}>
            ← Back to all work
        </Link>
    );
}

export function ChapterTitle({
    icon,
    eyebrow,
    children,
}: {
    icon: ChapterIconName;
    eyebrow?: string;
    children: ReactNode;
}) {
    return (
        <div className={`flex gap-3.5 ${eyebrow ? "items-start" : "items-center"}`}>
            <ChapterIcon name={icon} />
            <div className="grid min-w-0 gap-1">
                {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                <h2 className={`text-balance ${TYPE.chapter}`}>{children}</h2>
            </div>
        </div>
    );
}

export function Section({
    id,
    icon,
    eyebrow,
    headline,
    children,
}: {
    id: string;
    icon: ChapterIconName;
    eyebrow?: string;
    headline: ReactNode;
    children: ReactNode;
}) {
    return (
        <section id={id} className="grid min-w-0 gap-4 border-t border-line pt-12">
            <ChapterTitle icon={icon} eyebrow={eyebrow}>
                {headline}
            </ChapterTitle>
            {children}
        </section>
    );
}

export function Facts({ items }: { items: Fact[] }) {
    return (
        <dl
            className={`grid gap-x-6 gap-y-6 sm:grid-cols-2 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
        >
            {items.map((i) => (
                <div key={i.k} className="grid content-start gap-1.5">
                    <dt className={TYPE.label}>{i.k}</dt>
                    <dd className={TYPE.strong}>{i.v}</dd>
                    {i.sub && <dd className={TYPE.body}>{i.sub}</dd>}
                </div>
            ))}
        </dl>
    );
}

export function CaseHeader({
    href,
    label,
    title,
    tagline,
    about,
    art,
    facts,
    children,
}: {
    href: string;
    label: string;
    title: string;
    tagline: string;
    about?: string;
    art?: ReactNode;
    facts: Fact[];
    children: ReactNode;
}) {
    return (
        <header>
            <Link href={href} className={`mb-6 inline-block md:hidden ${LINK}`}>
                ← All work
            </Link>
            <div className="relative flex items-start justify-between gap-8 sm:pl-4">
                <div className="grid gap-2">
                    <span className={TYPE.label}>{label}</span>
                    <h1 className={TYPE.title}>{title}</h1>
                    <p
                        className={`${TYPE.measure} text-pretty ${about ? TYPE.heading : TYPE.body}`}
                    >
                        {tagline}
                    </p>
                    {about && <p className={`${TYPE.measure} text-pretty ${TYPE.body}`}>{about}</p>}
                </div>
                {art}
            </div>
            <div className="mt-6 sm:pl-4">
                <Facts items={facts} />
            </div>
            {children}
        </header>
    );
}
