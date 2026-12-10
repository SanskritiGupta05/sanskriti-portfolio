import type { Metadata } from "next";

import { RiderVoices } from "@/components/casestudy/riderVoices";

export const metadata: Metadata = { title: "Bounce · rider voices", robots: { index: false } };

export default function RiderVoicesLab() {
    return (
        <main className="mx-auto grid max-w-[826px] gap-10 px-6 py-16">
            <div className="grid gap-4">
                <span className="label">Demo · Bounce Daily</span>
                <h1 className="font-serif text-[36px] leading-[1.15] text-head">
                    The problems we were trying to solve
                </h1>
                <p className="max-w-[62ch] text-[15px] text-muted-foreground">
                    The old app, in a rider&apos;s words. Scroll away and back to replay.
                </p>
            </div>
            <RiderVoices />
        </main>
    );
}
