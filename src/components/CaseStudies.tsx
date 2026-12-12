import Image from "next/image";

import { AppxThumb } from "@/components/casestudy/AppxThumb";
import { BounceThumb } from "@/components/casestudy/BounceThumb";
import { EightThumb } from "@/components/casestudy/EightThumb";

import { LuckyCat } from "./LuckyCat";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

const PROJECTS: {
    name: string;
    line: string;
    label: string;
    logo: "bounce" | "appx" | "eight";
    img: string;
    size: [number, number];
    href?: string;
}[] = [
    {
        name: "Bounce Daily",
        line: "Rethinking the end-to-end scooter rental experience, making it easier for people to discover, book and get moving.",
        label: "2025",
        logo: "bounce",
        img: "/assets/cases/bounce-daily-v2.webp",
        size: [2880, 2048],
        href: "/work/bounce-daily",
    },
    {
        name: "AppX (YC'21)",
        line: "Building and refining digital experiences across the AppX ecosystem, from product interfaces to design systems and brand experiences.",
        label: "Case study coming soon",
        logo: "appx",
        img: "/assets/cases/appx-banner.webp",
        size: [1440, 868],
    },
    {
        name: "eight.money",
        line: "Exploring the digital experience of a fintech product through thoughtful interfaces and product design.",
        label: "0 → 1",
        logo: "eight",
        img: "/assets/cases/eight-banner.webp",
        size: [1440, 976],
        href: "/work/eight-money",
    },
];

export function CaseStudies() {
    return (
        <section aria-labelledby="work-title" className="pt-20">
            <Reveal>
                <span className="label">Primary case studies</span>

                <div className="relative mt-3 w-fit">
                    <h2 id="work-title" className="font-serif text-h2m text-head md:text-h2">
                        From problems to shipped products.
                    </h2>
                    <LuckyCat
                        className="absolute bottom-1 left-full ml-4 hidden md:block"
                        px={1.9}
                    />
                </div>
            </Reveal>
            <Reveal>
                <p className="printed mt-4 text-pretty">
                    A collection of products I&apos;ve helped shape, from early ideas and messy
                    problems to thoughtful, real-world experiences.
                </p>
            </Reveal>

            <Stagger
                as="ul"
                className="mx-auto mt-12 grid max-w-sm gap-8 md:max-w-none md:grid-cols-3 md:gap-5"
            >
                {PROJECTS.map((p, i) => {
                    const flip = i % 2 === 1;
                    const Card = p.href ? "a" : "div";
                    const meta = (
                        <span className="flex items-center justify-between gap-3">
                            <Logo name={p.logo} />
                            <span className="font-serif text-[32px] leading-[1.3] tabular-nums">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                        </span>
                    );
                    return (
                        <StaggerItem as="li" key={p.name}>
                            <Card
                                {...(p.href ? { href: p.href } : {})}
                                className={`group stamp-line block h-full transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${p.href ? "active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1.5" : "cursor-default"}`}
                            >
                                <span
                                    className={`stamp flex h-full text-head md:min-h-[529px] ${flip ? "flex-col-reverse" : "flex-col"}`}
                                >
                                    <span
                                        className={`flex flex-1 flex-col gap-2 px-6 ${flip ? "pt-6 pb-7" : "pt-7 pb-6"}`}
                                    >
                                        {!flip && meta}
                                        <span
                                            className={`font-serif text-h1m leading-tight md:text-h1 ${flip ? "" : "mt-8"}`}
                                        >
                                            {p.name.includes("YC") ? (
                                                <WithYC name={p.name} />
                                            ) : (
                                                p.name
                                            )}
                                        </span>
                                        <span className="label">{p.label}</span>
                                        <span className="printed text-sm leading-relaxed">
                                            {p.line}
                                        </span>
                                        {flip && <span className="mt-auto pt-8">{meta}</span>}
                                    </span>
                                    <span className="block shrink-0 overflow-hidden">
                                        {p.logo === "bounce" ? (
                                            <BounceThumb
                                                className={`transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${p.href ? "[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04]" : ""}`}
                                            />
                                        ) : p.logo === "appx" ? (
                                            <AppxThumb
                                                className={`transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${p.href ? "[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04]" : ""}`}
                                            />
                                        ) : (
                                            <EightThumb
                                                className={`transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${p.href ? "[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04]" : ""}`}
                                            />
                                        )}
                                    </span>
                                </span>
                            </Card>
                        </StaggerItem>
                    );
                })}
            </Stagger>
        </section>
    );
}

function WithYC({ name }: { name: string }) {
    const [before, after] = name.split("YC");
    return (
        <span className="whitespace-nowrap">
            {before}
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="mr-1 inline-block size-[0.82em] -translate-y-[0.06em] rounded-[2px] align-middle"
            >
                <path
                    fill="#F26522"
                    d="M0 24V0h24v24H0zM6.951 5.896l4.112 7.708v5.064h1.583v-4.972l4.148-7.799h-1.749l-2.457 4.875c-.372.745-.688 1.434-.688 1.434s-.297-.708-.651-1.434L8.831 5.896h-1.88z"
                />
            </svg>
            YC{after}
        </span>
    );
}

function Logo({ name }: { name: "bounce" | "appx" | "eight" }) {
    if (name === "bounce")
        return (
            <Image
                src="/assets/cases/logos/bounce.svg"
                alt=""
                width={43}
                height={37}
                className="h-[37.48px] w-[42.63px]"
            />
        );
    if (name === "appx")
        return (
            <span className="relative block h-10 w-[85px] shrink-0 overflow-hidden">
                <Image
                    src="/assets/cases/logos/appx.png"
                    alt=""
                    width={439}
                    height={216}
                    className="absolute top-[-16.67%] left-[-12.05%] h-[133.33%] w-[126.7%] max-w-none"
                />
            </span>
        );
    return (
        <span className="grid size-10 shrink-0 place-items-center rounded-[6.2px] bg-linear-to-b from-[#784bea] to-[#4620a5]">
            <span className="relative block h-[20.26px] w-[12.93px]">
                <Image
                    src="/assets/cases/logos/eight-mark.svg"
                    alt=""
                    width={63}
                    height={96}
                    className="absolute top-[-0.22%] left-[-3.78%] h-[104.83%] w-[107.56%] max-w-none"
                />
            </span>
        </span>
    );
}
