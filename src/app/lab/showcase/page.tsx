import type { Metadata } from "next";

import { Showcase } from "./Showcase";

export const metadata: Metadata = {
    title: "Primary case studies · showcase",
    robots: { index: false },
};

export default function ShowcaseLab() {
    return (
        <main className="mx-auto w-full max-w-[1120px] px-6 py-16">
            <Showcase />
        </main>
    );
}
