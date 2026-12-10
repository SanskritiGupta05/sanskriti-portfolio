import { Nav } from "@/components/Nav";
import { VideoCarousel } from "@/components/playground/VideoCarousel";
import { Reveal } from "@/components/Reveal";

import { HeroSection } from "./HeroSection";
import { NightSky } from "./NightSky";
import { WatercolorHero } from "./WatercolorHero";

export function HomeHero() {
    return (
        <>
            <Nav />

            <main>
                <div className="relative isolate">
                    <NightSky className="-top-28 h-[calc(100%+19.5rem)]" />
                    <WatercolorHero className="-top-28 h-[calc(100%+19.5rem)]" />
                    <HeroSection />
                </div>

                <Reveal order={4} className="relative z-10 -mt-3.5">
                    <VideoCarousel />
                </Reveal>
            </main>
        </>
    );
}
