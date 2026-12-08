import type { CSSProperties, ReactNode } from "react";

const SCENES = 8;

export function Leaf({ n }: { n: number }) {
    return (
        <span aria-hidden="true" className="leaf">
            {n === 0 && <span className="cover cover-front" />}
            {n === SCENES - 1 && <span className="cover cover-back" />}
            <span data-fold="" className="fold" />
        </span>
    );
}

export type Stock = "lined" | "kraft" | "grid" | "pink" | "book" | "blue";

export function Torn({
    stock,
    other,
    tilt = 0,
    inside,
    className = "",
    children,
}: {
    stock: Stock;
    other?: boolean;
    tilt?: number;
    inside?: ReactNode;
    className?: string;
    children?: ReactNode;
}) {
    return (
        <div
            className={`torn ${other ? "torn-other" : ""} ${className}`}
            style={{ rotate: `${tilt}deg` } as CSSProperties}
        >
            <span aria-hidden="true" className="torn-core" />
            <div aria-hidden={inside ? undefined : true} className={`torn-face stock-${stock}`}>
                {inside}
            </div>
            {children && <div className="relative">{children}</div>}
        </div>
    );
}
