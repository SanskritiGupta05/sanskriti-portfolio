import type { Metadata } from "next";
import Link from "next/link";

import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
    title: "Not found · Sanskriti",
};

export default function NotFound() {
    return (
        <div className="mx-auto w-full max-w-[1000px] px-6">
            <Nav />
            <main className="grid min-h-[60vh] place-items-center pb-24 text-center">
                <div>
                    <span className="label">404</span>
                    <h1 className="mt-3 font-serif text-h2m text-balance text-head md:text-h2">
                        This page wandered off.
                    </h1>
                    <Link
                        href="/"
                        className="printed mt-5 inline-block text-ink underline underline-offset-4 hover:text-[#c8553b] dark:hover:text-[#e07a62]"
                    >
                        Back home ↗
                    </Link>
                </div>
            </main>
        </div>
    );
}
