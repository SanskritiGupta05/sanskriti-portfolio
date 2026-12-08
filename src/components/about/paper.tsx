import { Nothing_You_Could_Do } from "next/font/google";

export const hand = Nothing_You_Could_Do({
    weight: "400",
    subsets: ["latin"],
    display: "swap",
});

export function Pin() {
    return (
        <span
            aria-hidden="true"
            className="absolute -top-1.5 left-1/2 z-10 size-3 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#f08a72,#c8553b_55%,#8f3524)] shadow-[0_2px_3px_rgba(60,20,10,0.45)]"
        />
    );
}

const HI = {
    yellow: "#ffe27a",
    pink: "#ffc2d1",
    blue: "#b9dcff",
    green: "#c4edb9",
    orange: "#ffcfa6",
    lilac: "#dcd0ff",
} as const;
export function Hi({ c = "yellow", children }: { c?: keyof typeof HI; children: React.ReactNode }) {
    return (
        <mark
            style={{ ["--hi" as string]: HI[c] }}
            className="box-decoration-clone bg-transparent bg-[linear-gradient(transparent_50%,var(--hi)_50%,var(--hi)_92%,transparent_92%)] px-[0.12em] text-inherit dark:bg-[linear-gradient(transparent_50%,color-mix(in_srgb,var(--hi)_35%,transparent)_50%,color-mix(in_srgb,var(--hi)_35%,transparent)_92%,transparent_92%)]"
        >
            {children}
        </mark>
    );
}
