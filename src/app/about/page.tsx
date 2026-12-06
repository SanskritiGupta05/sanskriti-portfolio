import type { Metadata } from "next";

import { Emaki } from "@/components/about/Emaki";
import { ImageZoom } from "@/components/casestudy/ImageZoom";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
    title: "About · Sanskriti",
    description:
        "Who Sanskriti is: the kid who drew, now a product designer who builds what she designs.",
};

export default function AboutPage() {
    return (
        <>
            <Emaki />
            <div className="mx-auto w-full max-w-[874px] px-6">
                <Footer />
            </div>
            <ImageZoom within="main" minWidth={60} fullSize={false} />
        </>
    );
}
