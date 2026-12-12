"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";

const DIR = "/assets/cases/appx-thumb";

type Layer = {
    name: string;
    l: number;
    t: number;
    w: number;
    px: [number, number];
    kind: "screen" | "sticker";
    float?: number;
};

const LAYERS: Layer[] = [
    { name: "web2", l: 71.146, t: 26.325, w: 31.597, px: [910, 1942], kind: "screen" },
    { name: "web1", l: 60.104, t: 39.574, w: 33.75, px: [972, 2086], kind: "screen" },
    { name: "ident", l: -1.563, t: 38.076, w: 39.514, px: [1100, 1052], kind: "screen" },
    { name: "table", l: 3.507, t: 59.85, w: 40.833, px: [1100, 677], kind: "screen" },
    { name: "phones", l: 29.598, t: 37.212, w: 40.852, px: [1100, 1157], kind: "screen" },
    { name: "stA", l: 1.25, t: 5.991, w: 14.444, px: [416, 150], kind: "sticker", float: 2200 },
    { name: "stB", l: -2.153, t: 15.092, w: 22.917, px: [660, 222], kind: "sticker", float: 2600 },
    { name: "stF", l: 22.292, t: 6.336, w: 10.833, px: [312, 250], kind: "sticker", float: 2000 },
    { name: "stC", l: 77.986, t: -2.074, w: 27.308, px: [786, 328], kind: "sticker", float: 2800 },
    { name: "stD", l: 72.623, t: 18.983, w: 11.303, px: [326, 121], kind: "sticker", float: 2300 },
    { name: "stE", l: 84.028, t: 14.862, w: 13.032, px: [375, 282], kind: "sticker", float: 2500 },
];

const SCREEN_ORDER = ["ident", "table", "phones", "web1", "web2"];

const CSS = `
@keyframes ax-rise {
    0% { transform: translateY(12%); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
}
@keyframes ax-pop {
    0% { transform: translateY(10%) scale(0.95); opacity: 0; }
    100% { transform: translateY(0) scale(1); opacity: 1; }
}
@keyframes ax-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-7%); }
}
.ax-layer { opacity: 0; }
.ax-on .ax-screen { animation: ax-rise 380ms cubic-bezier(0.23, 1, 0.32, 1) both; }
.ax-on .ax-sticker { animation: ax-pop 260ms cubic-bezier(0.23, 1, 0.32, 1) both; }
.ax-on .ax-bob { animation: ax-float var(--ax-float) ease-in-out var(--ax-float-delay) infinite; }
@media (prefers-reduced-motion: reduce) {
    .ax-layer { opacity: 1; }
    .ax-on .ax-screen, .ax-on .ax-sticker, .ax-on .ax-bob { animation: none; }
}
`;

export function AppxThumb({
    className = "",
    sizes = "(min-width: 768px) 280px, 384px",
}: {
    className?: string;
    sizes?: string;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const [on, setOn] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), {
            threshold: 0.35,
        });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    let sticker = 0;

    return (
        <span
            ref={ref}
            className={`relative block aspect-[1440/868] w-full overflow-hidden ${on ? "ax-on" : ""} ${className}`}
        >
            <style>{CSS}</style>
            <Image src={`${DIR}/bg-v1.webp`} alt="" fill sizes={sizes} className="object-cover" />
            {LAYERS.map((layer) => {
                const isScreen = layer.kind === "screen";
                const delay = isScreen
                    ? SCREEN_ORDER.indexOf(layer.name) * 70
                    : 380 + sticker++ * 60;
                return (
                    <span
                        key={layer.name}
                        className={`ax-layer ${isScreen ? "ax-screen" : "ax-sticker"} absolute block`}
                        style={{
                            left: `${layer.l}%`,
                            top: `${layer.t}%`,
                            width: `${layer.w}%`,
                            animationDelay: `${delay}ms`,
                        }}
                    >
                        <span
                            className={`block ${layer.float ? "ax-bob" : ""}`}
                            style={
                                layer.float
                                    ? ({
                                          "--ax-float": `${layer.float}ms`,
                                          "--ax-float-delay": `${delay + 260}ms`,
                                      } as CSSProperties)
                                    : undefined
                            }
                        >
                            <Image
                                src={`${DIR}/${layer.name}-v1.webp`}
                                alt=""
                                width={layer.px[0]}
                                height={layer.px[1]}
                                sizes={isScreen ? "(min-width: 768px) 120px, 160px" : "80px"}
                                className="block h-auto w-full"
                            />
                        </span>
                    </span>
                );
            })}
        </span>
    );
}
