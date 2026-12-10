import type { Metadata } from "next";

import { AboutCollage, OPENING } from "@/components/about/AboutCollage";
import { DESK, Desk } from "@/components/about/Desk";
import { HOLDS, Journey } from "@/components/about/Journey";
import { BY_HAND, OffScreen } from "@/components/about/OffScreen";
import { Trail } from "@/components/about/Trail";
import { ImageZoom } from "@/components/casestudy/ImageZoom";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
    title: "About · Sanskriti",
    description:
        "Who Sanskriti is: the kid who drew, now a product designer who builds what she designs.",
};

const holds = [OPENING, ...Object.values(HOLDS), DESK, BY_HAND];
const beats = holds.reduce((sum, hold) => sum + hold + 1, -1);

export default function AboutPage() {
    return (
        <>
            <Trail nav={<Nav />} scenes={holds.length} beats={beats}>
                <AboutCollage />
                <Journey />
                <Desk />
                <OffScreen />
            </Trail>
            <div className="mx-auto w-full max-w-[874px] px-6">
                <Footer />
            </div>
            <ImageZoom within="main" minWidth={60} fullSize={false} />
        </>
    );
}
