import "./mark.css";

import type { CSSProperties, ReactNode } from "react";

type Kind = "yellow" | "pink" | "blue" | "green" | "ring" | "under";

export function Mark({
    at,
    kind = "yellow",
    children,
}: {
    at: number;
    kind?: Kind;
    children: ReactNode;
}) {
    return (
        <mark data-mark={at} className={`mark mark-${kind}`}>
            {children}
            {kind === "ring" && (
                <svg aria-hidden="true" viewBox="0 0 100 36" preserveAspectRatio="none">
                    <path
                        pathLength={1}
                        strokeWidth={1.8}
                        className="drawn"
                        d="M62 4C34-1 4 5 3 18c0 13 28 16 50 15 25-1 45-6 44-17C96 5 66 1 38 5"
                    />
                </svg>
            )}
            {kind === "under" && (
                <svg aria-hidden="true" viewBox="0 0 100 6" preserveAspectRatio="none">
                    <path
                        pathLength={1}
                        strokeWidth={1.8}
                        className="drawn"
                        d="M1 3c18-3 34 2 52 0s30-2 46 0"
                    />
                </svg>
            )}
        </mark>
    );
}

export function Slip({ tilt = 0, children }: { tilt?: number; children: ReactNode }) {
    return (
        <div className="slip" style={{ rotate: `${tilt}deg` } as CSSProperties}>
            {children}
        </div>
    );
}
