import type { Metadata } from "next";

import { BounceThumb } from "@/components/casestudy/BounceThumb";

export const metadata: Metadata = {
    title: "Bounce · animated thumbnail",
    robots: { index: false },
};

export default function BounceThumbLab() {
    return (
        <main className="mx-auto grid max-w-[960px] gap-12 px-6 py-16">
            <div className="grid gap-4">
                <span className="label">Demo · Bounce Daily</span>
                <h1 className="font-serif text-[36px] leading-[1.15] text-head">
                    Animated thumbnail
                </h1>
                <p className="max-w-[62ch] text-[15px] text-muted-foreground">
                    The scooter rides in and parks, the hub pin drops, then the phone walks through
                    the booking flow on a 10 second loop. Scroll away and back to replay.
                </p>
            </div>
            <BounceThumb sizes="960px" screenSizes="300px" />
            <div className="grid gap-3">
                <span className="label">At card size</span>
                <div className="w-[280px]">
                    <BounceThumb />
                </div>
            </div>
        </main>
    );
}
