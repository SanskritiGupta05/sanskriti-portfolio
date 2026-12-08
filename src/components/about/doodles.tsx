import type { ReactNode } from "react";

const art: Record<string, ReactNode> = {
    sun: (
        <>
            <path
                d="M23 24c5-6 15-4 16 5 1 8-7 13-13 9-5-3-6-10-2-15z"
                fill="#ffa51f"
                stroke="none"
            />
            <path d="M24 22c6-5 15-1 15 7 0 9-9 13-15 8-5-4-4-11 1-16M30 13l1-9M42 18l6-7M46 29l11-1M43 40l7 7M31 45l-1 11M20 41l-8 7M15 31L4 32M18 20l-7-8" />
            <path d="M27 26l5 8M32 25l3 7" stroke="#d97706" strokeWidth="1" />
        </>
    ),
    bird: <path d="M6 24c9-5 17-2 22 8 1-8 8-14 20-12M28 32c-2 5-7 7-12 6" />,
    bloom: (
        <>
            <path
                d="M29 22c-5-9 9-12 8-2 8-6 14 5 5 9 8 5-1 15-7 8-1 10-14 7-10-2-10 3-12-9-3-9-6-7 4-13 7-4z"
                fill="#ff4f58"
                stroke="none"
            />
            <path d="M27 21c-4-10 10-12 9-1 9-6 14 5 5 9 8 6-2 15-8 7-1 10-14 7-9-2-10 2-12-9-3-9-5-8 3-12 6-4zM28 28c2-4 8-2 7 2-1 5-8 3-7-2z" />
        </>
    ),
    tulip: (
        <>
            <path
                d="M21 9c3 3 5 2 8-4 2 6 5 7 9 4 1 9-2 15-8 16-7-1-10-8-9-16z"
                fill="#8a63f5"
                stroke="none"
            />
            <path d="M20 8c3 4 6 2 9-4 2 7 5 7 10 4 0 10-3 16-9 17-7-1-11-8-10-17zM30 25c1 10-1 20-5 32" />
            <path
                d="M27 48c-8-1-12-6-13-13 8 1 12 6 13 13zM28 43c2-8 8-11 14-11-1 7-6 11-14 11z"
                fill="#52c254"
            />
        </>
    ),
    daisy: (
        <>
            <path
                d="M28 22c-5-14 8-15 5-1 9-10 16-1 4 5 14 1 10 12-1 5 6 12-5 15-6 2-5 12-15 6-5-3-13 3-14-9-1-7-9-9 1-15 4-1z"
                fill="#ffa9c0"
            />
            <path d="M28 25c3-3 7 0 5 4-3 3-7 0-5-4z" fill="#ffc31f" />
            <path d="M30 38c2 7 1 13-3 20" />
        </>
    ),
    clover: (
        <>
            <path
                d="M29 25C18 26 17 12 27 14c2-10 15-5 9 5 11-4 14 9 2 10 5 9-8 12-9-1-5 8-16 2-9-5"
                fill="#7bd968"
            />
            <path d="M29 26l-5-7M31 26l6-6M30 27l7 4M29 27c1 12 3 20 2 30" />
        </>
    ),
    star: (
        <>
            <path
                d="M31 8l6 15 16 1-12 11 4 17-14-9-14 9 4-17L9 25l16-2z"
                fill="#ffdb3d"
                stroke="none"
            />
            <path d="M29 7l6 15 17 2-13 10 3 17-13-9-15 8 5-17L8 22l15-1 6-15" />
        </>
    ),
    cloud: (
        <path
            d="M13 39c-10-2-7-14 2-13 1-11 16-12 18-3 8-4 14 3 11 9 9 2 6 10-2 9-9 1-20 1-29-2z"
            fill="#b5e6f7"
        />
    ),
    cup: (
        <>
            <path d="M12 26c10 2 21 2 30 0 1 13-3 24-14 25-12-1-17-11-16-25z" fill="#ffb06b" />
            <path d="M42 30c10-3 11 11-2 11M21 19c-4-5 4-7 0-13M31 19c-4-5 4-7 1-12M7 54c14 3 29 3 42-1" />
        </>
    ),
    scribble: (
        <path
            d="M3 20c18-5 34-7 54-8-16 4-30 8-43 14 12-3 22-4 32-4"
            stroke="#e8391f"
            strokeWidth="2"
        />
    ),
    sparks: <path d="M12 34L4 26M26 24L23 11M42 24l7-11" />,
    arrow: <path d="M54 12C42 8 22 14 9 32M8 19l0 14 14-3" />,
    rays: (
        <g stroke="#fff" strokeWidth="1.5">
            <path d="M30 13l0-10M43 18l7-8M47 30l10 0M43 42l7 8M30 47l1 10M17 42l-7 7M13 30L3 31M17 18l-8-7" />
        </g>
    ),
    specks: (
        <g stroke="#ffe98a" strokeWidth="1.6">
            <path d="M6 14c3-4 8 0 5 4-3 3-8 0-5-4zM28 34c3-4 8 0 5 4-3 3-8 0-5-4zM47 11c3-4 8 0 5 4-3 3-8 0-5-4zM49 46c3-4 7 0 4 3-2 3-7 1-4-3zM10 48c3-4 7 0 4 3-2 3-7 1-4-3z" />
        </g>
    ),
};

export function Doodle({ name, turn = 0 }: { name: string; turn?: number }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 60 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="block w-full overflow-visible"
            style={{ rotate: `${turn}deg` }}
        >
            {art[name]}
        </svg>
    );
}
