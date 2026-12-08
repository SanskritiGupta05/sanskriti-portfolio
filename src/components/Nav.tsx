import Image from "next/image";
import Link from "next/link";

import { NorenMenu } from "./NorenMenu";
import { VisitorCount } from "./VisitorCount";

const link = "label !text-ink underline-offset-4 hover:underline";

export function Nav() {
    return (
        <header className="max-sm:relative max-sm:z-[15] max-sm:pt-6 max-sm:pb-5 sm:py-8">
            <NorenMenu />
            <nav className="hidden grid-cols-[1fr_auto_1fr] items-center gap-10 sm:grid">
                <div className="flex items-center justify-end gap-8">
                    <Link href="/work" className={link}>
                        Work
                    </Link>
                    <Link href="/about" className={link}>
                        About
                    </Link>
                </div>
                <Link href="/" aria-label="Sanskriti, home" className="group">
                    <Image
                        src="/assets/stamp-s-nav.webp"
                        alt=""
                        width={36}
                        height={39}
                        unoptimized
                        className="-rotate-6 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:rotate-3 group-hover:scale-110"
                        priority
                    />
                </Link>
                <div className="flex items-center justify-start gap-8">
                    <Link href="/playground" className={link}>
                        Playground
                    </Link>
                    <VisitorCount />
                </div>
            </nav>
        </header>
    );
}
