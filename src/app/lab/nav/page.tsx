import type { Metadata } from "next";

import { NavDemos } from "./Demos";

export const metadata: Metadata = {
    title: "Navbar · four directions",
    robots: { index: false },
};

export default function NavLab() {
    return (
        <main className="mx-auto grid max-w-[960px] gap-12 px-6 py-16">
            <div className="grid gap-4">
                <span className="label">Demo · Navbar</span>
                <h1 className="font-serif text-[36px] leading-[1.15] text-head">Four directions</h1>
                <p className="max-w-[62ch] text-[15px] text-muted-foreground">
                    Click any link to move the current page. No icons in any of them; each keeps the
                    visitor count.
                </p>
            </div>
            <NavDemos />
        </main>
    );
}
