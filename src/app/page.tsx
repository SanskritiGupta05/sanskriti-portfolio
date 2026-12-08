import { BottomBlur } from "@/components/BottomBlur";
import { Footer } from "@/components/Footer";
import { HomeHero } from "@/components/home/HomeHero";
import { Band } from "@/components/home/Rules";
import { SheetBody } from "@/components/home/SheetBody";
import { VibeSheet } from "@/components/home/VibeSheet";
import { WorkSheet } from "@/components/home/WorkSheet";

export default function Home() {
    return (
        <div className="overflow-x-clip">
            <div className="relative">
                <div className="mx-auto w-full max-w-[874px] px-6">
                    <HomeHero />
                </div>
                <Band />
                <div id="work">
                    <WorkSheet />
                </div>
                <Band />
                <div id="vibe">
                    <VibeSheet />
                </div>
            </div>
            <SheetBody>
                <Footer />
            </SheetBody>
            <BottomBlur />
        </div>
    );
}
