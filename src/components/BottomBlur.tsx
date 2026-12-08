"use client";

import { useEffect, useRef, useState } from "react";

const LAYERS = [1, 2.25, 4.5, 8.5, 15];

export function BottomBlur() {
    const end = useRef<HTMLDivElement>(null);
    const [atEnd, setAtEnd] = useState(false);

    useEffect(() => {
        if (!end.current) return;
        const observer = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting), {
            rootMargin: "0px 0px 160px 0px",
        });
        observer.observe(end.current);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div ref={end} aria-hidden="true" />
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-16 md:h-20 print:hidden"
            >
                {LAYERS.map((blur, i) => {
                    const mask = `linear-gradient(to bottom, transparent ${i * 20}%, #000 ${(i + 1) * 20}%)`;
                    return (
                        <div
                            key={blur}
                            className={`absolute inset-0 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${atEnd ? "opacity-0" : "opacity-100"}`}
                            style={{
                                backdropFilter: `blur(${blur}px)`,
                                WebkitBackdropFilter: `blur(${blur}px)`,
                                maskImage: mask,
                                WebkitMaskImage: mask,
                            }}
                        />
                    );
                })}
            </div>
        </>
    );
}
