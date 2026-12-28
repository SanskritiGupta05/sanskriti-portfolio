import { LuckyCat } from "./LuckyCat";
import { ProjectShowcase } from "./ProjectShowcase";
import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";

function FolderIcon() {
    return (
        <svg viewBox="0 0 20 16" className="h-3.5" fill="none" stroke="currentColor">
            <path
                d="M1.5 13V3a1.5 1.5 0 0 1 1.5-1.5h4.2l2 2.5H17a1.5 1.5 0 0 1 1.5 1.5V13a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 13ZM1.5 7h17"
                strokeWidth="1.3"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function Head({ id }: { id?: string }) {
    return (
        <Reveal>
            <SectionTag icon={<FolderIcon />}>Selected work</SectionTag>

            <div className="relative mt-4 w-fit">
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
