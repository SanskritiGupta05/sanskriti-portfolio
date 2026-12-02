import { Nav } from "@/components/Nav";
import { VideoCarousel } from "@/components/playground/VideoCarousel";
import { Reveal } from "@/components/Reveal";

import { HeroSection } from "./HeroSection";

export function HomeHero() {
    return (
        <>
            <Nav />

            <main>
                <HeroSection />

                <Reveal order={4}>
                    <VideoCarousel />
                </Reveal>
            </main>
        </>
    );
}
