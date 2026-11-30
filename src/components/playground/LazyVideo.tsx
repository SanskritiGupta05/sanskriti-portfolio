"use client";

import { useEffect, useRef } from "react";

export function LazyVideo({
    src,
    poster,
    width,
    height,
    label,
}: {
    src: string;
    poster: string;
    width: number;
    height: number;
    label: string;
}) {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const v = ref.current;
        if (!v) return;
        let seen = false;
        let ready = document.readyState === "complete";
        const start = () => {
            if (!seen || !ready) return;
            if (!v.src) v.src = src;
            v.play().catch(() => {});
        };
        const onLoad = () => {
            ready = true;
            start();
        };
        if (!ready) window.addEventListener("load", onLoad, { once: true });
        const io = new IntersectionObserver(
            ([e]) => {
                seen = e.isIntersecting;
                if (seen) start();
                else if (v.src) v.pause();
            },
            { rootMargin: "300px 0px" },
        );
        io.observe(v);
        return () => {
            io.disconnect();
            window.removeEventListener("load", onLoad);
        };
    }, [src]);

    return (
        <video
            ref={ref}
            poster={poster}
            width={width}
            height={height}
            muted
            loop
            playsInline
            preload="none"
            aria-label={label}
            className="block h-auto w-full"
            style={{ aspectRatio: `${width} / ${height}` }}
        />
    );
}
