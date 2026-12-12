import type { Metadata } from "next";

import { AppxThumb } from "@/components/casestudy/AppxThumb";
import { BounceThumb } from "@/components/casestudy/BounceThumb";
import { EightThumb } from "@/components/casestudy/EightThumb";

export const metadata: Metadata = {
    title: "Animated case study thumbnails",
    robots: { index: false },
};

export default function ThumbsLab() {
    return (
        <main className="mx-auto grid max-w-[960px] gap-12 px-6 py-16">
            <div className="grid gap-4">
                <span className="label">Demo · Case study cards</span>
                <h1 className="font-serif text-[36px] leading-[1.15] text-head">
                    Animated thumbnails
                </h1>
                <p className="max-w-[62ch] text-[15px] text-muted-foreground">
                    Each one plays when it scrolls into view and replays when you come back.
                </p>
            </div>
            <section className="grid gap-3">
                <span className="label">AppX</span>
                <AppxThumb sizes="960px" />
            </section>
            <section className="grid gap-3">
                <span className="label">eight.money</span>
                <EightThumb sizes="960px" />
            </section>
            <section className="grid gap-3">
                <span className="label">Bounce Daily</span>
                <BounceThumb sizes="960px" screenSizes="300px" />
            </section>
            <section className="grid gap-3">
                <span className="label">At card size</span>
                <div className="grid grid-cols-3 gap-5">
                    <BounceThumb />
                    <AppxThumb />
                    <EightThumb />
                </div>
            </section>
        </main>
    );
}
