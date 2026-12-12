import { LuckyCat } from "./LuckyCat";
import { ProjectShowcase } from "./ProjectShowcase";
import { Reveal } from "./Reveal";

function Head({ id }: { id?: string }) {
    return (
        <Reveal>
            <span className="label">Primary case studies</span>

            <div className="relative mt-3 w-fit">
                <h2 id={id} className="font-serif text-h2m text-head md:text-h2">
                    From problems to shipped products.
                </h2>
                <LuckyCat className="absolute bottom-1 left-full ml-4 hidden md:block" px={1.9} />
            </div>
        </Reveal>
    );
}

export function CaseStudies() {
    return (
        <section aria-labelledby="work-title" className="pt-20">
            <ProjectShowcase
                className="mt-6 md:mt-12"
                scroll
                header={<Head id="work-title" />}
                headerPhone={<Head />}
            />
        </section>
    );
}
