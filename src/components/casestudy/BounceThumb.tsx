"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const DIR = "/assets/cases/bounce/v5/thumb";

const CSS = `
@keyframes bt-drive {
    0% { transform: translateX(-125%) rotate(0deg); }
    70% { transform: translateX(2%) rotate(-2.5deg); }
    85% { transform: translateX(-0.5%) rotate(0.8deg); }
    100% { transform: translateX(0) rotate(0deg); }
}
@keyframes bt-shadow {
    0% { transform: translateX(-125%); opacity: 0; }
    30% { opacity: 1; }
    70% { transform: translateX(2%); }
    100% { transform: translateX(0); opacity: 1; }
}
@keyframes bt-idle {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-0.6%); }
}
@keyframes bt-drop {
    0% { transform: translateY(-60%) scale(0.95); opacity: 0; }
    60% { transform: translateY(4%) scale(1); opacity: 1; }
    100% { transform: translateY(0) scale(1); opacity: 1; }
}
@keyframes bt-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5%); }
}
.bt-scooter, .bt-shadow, .bt-pin { opacity: 0; }
.bt-on .bt-scooter {
    opacity: 1;
    transform-origin: 70% 100%;
    animation: bt-drive 1100ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.bt-on .bt-scooter-body { animation: bt-idle 520ms ease-in-out 1100ms infinite; }
.bt-on .bt-shadow { animation: bt-shadow 1100ms cubic-bezier(0.23, 1, 0.32, 1) both; }
.bt-on .bt-pin {
    transform-origin: 50% 100%;
    animation:
        bt-drop 420ms cubic-bezier(0.23, 1, 0.32, 1) 950ms both,
        bt-float 2400ms ease-in-out 1500ms infinite;
}
@media (prefers-reduced-motion: reduce) {
    .bt-scooter, .bt-shadow, .bt-pin { opacity: 1; }
    .bt-on .bt-scooter, .bt-on .bt-scooter-body, .bt-on .bt-shadow, .bt-on .bt-pin {
        animation: none;
    }
}
`;

export function BounceThumb({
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

    return (
        <span
            ref={ref}
            className={`relative block aspect-[1440/1024] w-full overflow-hidden ${on ? "bt-on" : ""} ${className}`}
        >
            <style>{CSS}</style>
            <Image src={`${DIR}/bg-v1.webp`} alt="" fill sizes={sizes} className="object-cover" />
            <span
                className="bt-shadow absolute block"
                style={{ left: "6.875%", top: "84.96%", width: "38.44%" }}
            >
                <Image
                    src={`${DIR}/shadow-v1.webp`}
                    alt=""
                    width={1107}
                    height={37}
                    sizes={sizes}
                    className="block h-auto w-full"
                />
            </span>
            <span
                className="bt-scooter absolute block"
                style={{ left: "6.55%", top: "43.36%", width: "38.44%" }}
            >
                <span className="bt-scooter-body block">
                    <Image
                        src={`${DIR}/scooter-v1.webp`}
                        alt=""
                        width={1107}
                        height={863}
                        sizes={sizes}
                        className="block h-auto w-full"
                    />
                </span>
            </span>
            <span
                className="bt-pin absolute block"
                style={{ left: "48.01%", top: "69.57%", width: "7.15%" }}
            >
                <Image
                    src={`${DIR}/pin-v2.webp`}
                    alt=""
                    width={206}
                    height={349}
                    sizes={sizes}
                    className="block h-auto w-full"
                />
            </span>
        </span>
    );
}
