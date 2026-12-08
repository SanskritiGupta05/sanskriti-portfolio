import { BottomBlur } from "@/components/BottomBlur";
import { HomeHero } from "@/components/home/HomeHero";
import { VibeSheet } from "@/components/home/VibeSheet";
import { WorkSheet } from "@/components/home/WorkSheet";

export default function Home() {
    return (
        <>
            <div className="mx-auto w-full max-w-[874px] px-6">
                <HomeHero />
            </div>
            <div id="work">
                <WorkSheet />
            </div>
            <div id="vibe">
                <VibeSheet />
            </div>
            <BottomBlur />
        </>
    );
}
