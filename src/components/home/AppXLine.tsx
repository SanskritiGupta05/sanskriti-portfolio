"use client";

import { motion, useReducedMotion } from "motion/react";
import { Fragment, type ReactNode } from "react";

import { YCIcon } from "./SkillIcons";

const EASE = [0.4, 0, 0.2, 1] as const;
const AFTER_NAME = 1;

const WORDS: { text: ReactNode; className?: string; breakAfter?: boolean }[] = [
    { text: "currently" },
    { text: "designing", className: "max-[359px]:hidden", breakAfter: true },
    { text: "at" },
    { text: "AppX" },
    {
        text: (
            <>
                (YC&rsquo;21)
                <YCIcon />
            </>
        ),
    },
];

export function AppXLine() {
    const still = useReducedMotion() ?? false;

    return (
        <motion.span
            className="mt-1 block max-[359px]:[&_svg]:hidden text-[var(--muted-ink)] [-webkit-text-stroke:0.2px_currentColor]"
            variants={{
                hidden: {},
                show: {
                    transition: still
                        ? { duration: 0 }
                        : { delayChildren: AFTER_NAME, staggerChildren: 0.07 },
                },
            }}
        >
            {WORDS.map(({ text, className = "", breakAfter }, i) => (
                <Fragment key={i}>
                    <motion.span
                        className={`inline-block ${className}`}
                        variants={{
                            hidden: { opacity: 0, filter: "blur(4px)", y: "0.12em" },
                            show: {
                                opacity: 1,
                                filter: "blur(0px)",
                                y: 0,
                                transition: still
                                    ? { duration: 0 }
                                    : { duration: 0.55, ease: EASE },
                            },
                        }}
                    >
                        {text}
                    </motion.span>{" "}
                    {breakAfter && <br className="sm:hidden" />}
                </Fragment>
            ))}
        </motion.span>
    );
}
