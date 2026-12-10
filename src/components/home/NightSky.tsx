/**
 * Night-only sky behind the home hero: a field of small twinkling stars and a few soft,
 * slow-drifting dark clouds. Hidden in the day theme; still for reduced motion.
 * Plain DOM (no canvas) so the watercolour shader can keep sleeping when idle.
 */

// Fixed seed, so server and client draw the same sky.
function seeded(seed: number) {
    let s = seed;
    return () => {
        s = (s * 1664525 + 1013904223) % 4294967296;
        return s / 4294967296;
    };
}

const rand = seeded(7);
const STARS = Array.from({ length: 90 }, () => {
    const big = rand() > 0.88;
    return {
        x: rand() * 100,
        // Denser near the top, thinning toward the mountains.
        y: Math.pow(rand(), 1.6) * 62,
        r: big ? 1.6 : 0.6 + rand() * 0.7,
        o: 0.35 + rand() * 0.55,
        delay: rand() * 6,
        dur: 3 + rand() * 4,
        warm: rand() > 0.8,
    };
});

// Each cloud is a cluster of blurred puffs: [left %, top %, width px, height px].
const CLOUDS: { at: [number, number]; drift: string; puffs: [number, number, number, number][] }[] =
    [
        {
            at: [6, 14],
            drift: "animate-[drift_80s_ease-in-out_infinite_alternate]",
            puffs: [
                [0, 30, 260, 70],
                [18, 0, 180, 80],
                [45, 20, 220, 64],
            ],
        },
        {
            at: [58, 6],
            drift: "animate-[drift_110s_ease-in-out_infinite_alternate-reverse]",
            puffs: [
                [0, 25, 300, 74],
                [30, 0, 200, 86],
                [62, 30, 200, 60],
            ],
        },
        {
            at: [30, 40],
            drift: "animate-[drift_95s_ease-in-out_infinite_alternate]",
            puffs: [
                [0, 20, 220, 54],
                [25, 0, 160, 62],
            ],
        },
    ];

export function NightSky({ className = "" }: { className?: string }) {
    return (
        <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 -z-20 w-screen -translate-x-1/2 overflow-hidden opacity-0 transition-opacity duration-700 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)] dark:opacity-100 ${className}`}
        >
            {CLOUDS.map((c, i) => (
                <div
                    key={i}
                    className={`absolute motion-reduce:animate-none ${c.drift}`}
                    style={{ left: `${c.at[0]}%`, top: `${c.at[1]}%` }}
                >
                    {c.puffs.map(([x, y, w, h], j) => (
                        <span
                            key={j}
                            className="absolute rounded-full bg-[#2a2735]/80 blur-2xl"
                            style={{ left: `${x}%`, top: y, width: w, height: h }}
                        />
                    ))}
                </div>
            ))}
            <svg className="absolute inset-0 h-full w-full">
                {STARS.map((s, i) => (
                    <circle
                        key={i}
                        cx={`${s.x}%`}
                        cy={`${s.y}%`}
                        r={s.r}
                        fill={s.warm ? "#f6dfb8" : "#e6e8f6"}
                        fillOpacity={s.o}
                        className="animate-[twinkle_var(--d)_ease-in-out_infinite] motion-reduce:animate-none"
                        style={
                            {
                                "--d": `${s.dur.toFixed(2)}s`,
                                animationDelay: `${s.delay.toFixed(2)}s`,
                            } as React.CSSProperties
                        }
                    />
                ))}
            </svg>
        </div>
    );
}
