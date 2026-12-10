"use client";

import { useEffect, useRef } from "react";
import { preload } from "react-dom";

import { HERO_LINES, HERO_PIGMENT, startHeroArt } from "./heroArt";

const FRAG = `
void main() {
    vec2 px = vUv * uRes;
    vec2 warp = vec2(
        fbm(px / 140.0 + 1.7 + uTime * 0.02),
        fbm(px / 140.0 + 9.2 - uTime * 0.02)
    ) - 0.5;
    float m = texture2D(uMask, vUv + warp * 0.03).r;
    float n = fbm(px / 90.0 + uTime * 0.04);
    float thr = 0.28 + (n - 0.5) * 0.55;
    float bloom = smoothstep(thr - 0.05, thr + 0.07, m);
    float tide = smoothstep(thr - 0.12, thr - 0.02, m) - smoothstep(thr + 0.02, thr + 0.16, m);
    float reveal = max(bloom, uRest);

    vec2 wob = (vec2(fbm(px / 55.0), fbm(px / 55.0 + 4.0)) - 0.5) * 5.0 / uRes;
    vec4 art = texture2D(uArt, vUv + wob);
    vec2 o = 4.0 / uRes;
    float blurA = 0.25 * (
        texture2D(uArt, vUv + wob + vec2(o.x, 0.0)).a +
        texture2D(uArt, vUv + wob - vec2(o.x, 0.0)).a +
        texture2D(uArt, vUv + wob + vec2(0.0, o.y)).a +
        texture2D(uArt, vUv + wob - vec2(0.0, o.y)).a
    );
    float rim = clamp((art.a - blurA) * 3.0, 0.0, 1.0);

    float gran = fbm(px / 2.6);
    float pool = fbm(px / 38.0 + 3.3);
    float density = art.a * (0.55 + 0.55 * pool) * (0.88 + 0.22 * gran);
    density *= 1.0 + rim * 1.2 + tide * 0.9;
    float paint = clamp(density, 0.0, 1.0) * reveal;

    vec3 pigment = art.a > 0.001 ? art.rgb / art.a : vec3(0.0);
    pigment = mix(vec3(dot(pigment, vec3(0.299, 0.587, 0.114))), pigment, 1.18);
    pigment = clamp(pigment * (1.0 - rim * 0.12), 0.0, 1.0);

    // Night: each part of the scene gets its own night colour, picked from its day hue.
    // Mist: moonlight (indigo shadows to silver, a little of its own hue kept).
    // Fuji and the hills (blue): a deep moonlit blue, with only the snow turning pale silver.
    // Temple wood and roofs (red-brown, orange): dusky vermilion lacquer, as if lantern-lit.
    // Paper and lanterns (cream): a warm amber glow, like lit windows.
    float lum = dot(pigment, vec3(0.299, 0.587, 0.114));
    float lit = pow(smoothstep(0.1, 0.98, lum), 1.8);
    vec3 moon = mix(vec3(0.15, 0.15, 0.24), vec3(0.72, 0.75, 0.9), lit);
    vec3 moonlit = clamp(moon + (pigment - lum) * 0.6, 0.0, 1.0);
    float cool = smoothstep(0.02, 0.1, pigment.b - pigment.r);
    float rb = pigment.r - pigment.b;
    // Dark red-browns and strong oranges only, so pale sakura pinks stay pink.
    float warm = max(smoothstep(0.1, 0.25, rb) * (1.0 - smoothstep(0.5, 0.7, lum)), smoothstep(0.35, 0.5, rb));
    float glow = smoothstep(0.06, 0.16, pigment.g - pigment.b) * (1.0 - warm);
    vec3 fuji = mix(vec3(0.16, 0.23, 0.46), vec3(0.84, 0.89, 1.0), smoothstep(0.82, 0.95, lum));
    vec3 temple = mix(vec3(0.27, 0.08, 0.11), vec3(0.84, 0.36, 0.26), smoothstep(0.25, 0.8, lum));
    vec3 lamp = mix(vec3(0.62, 0.36, 0.16), vec3(1.0, 0.8, 0.48), smoothstep(0.6, 0.95, lum));
    // Sakura (pink): a dusky moonlit mauve-rose, softer and cooler than the day pink.
    float pink = smoothstep(0.08, 0.2, pigment.r - pigment.g) * (1.0 - warm) * (1.0 - cool);
    vec3 sakura = mix(vec3(0.26, 0.15, 0.27), vec3(0.74, 0.56, 0.72), smoothstep(0.45, 0.92, lum));
    vec3 night = mix(moonlit, fuji, cool);
    night = mix(night, sakura, pink);
    night = mix(night, temple, warm);
    night = mix(night, lamp, glow);
    pigment = mix(pigment, night, uNight);

    vec2 wobA = (vec2(fbm(px / 70.0 + 11.0), fbm(px / 70.0 + 23.0)) - 0.5) * 4.0 / uRes;
    vec2 s1 = 1.8 / uRes;
    vec2 luv = vUv + wobA;
    float core = texture2D(uLines, luv).a;
    float halo = 0.25 * (
        texture2D(uLines, luv + vec2(s1.x, 0.0)).a +
        texture2D(uLines, luv - vec2(s1.x, 0.0)).a +
        texture2D(uLines, luv + vec2(0.0, s1.y)).a +
        texture2D(uLines, luv - vec2(0.0, s1.y)).a
    );
    float soft = core * 0.45 + halo * 0.75;
    float pressure = 0.3 + 0.7 * smoothstep(0.28, 0.72, fbm(px / 28.0 + 3.1));
    float line = soft * pressure * (0.7 + 0.3 * gran);
    float lineA = line * mix(0.38, 0.55, bloom);
    vec3 lineCol = mix(vec3(0.54, 0.38, 0.32), vec3(0.66, 0.69, 0.84), uNight);

    float keep = keepOut(px);
    paint *= keep;
    lineA *= keep;

    float a = paint + lineA * (1.0 - paint);
    vec3 col = pigment * paint + lineCol * lineA * (1.0 - paint);
    gl_FragColor = vec4(col, a);
}`;

export function WatercolorHero({ className = "" }: { className?: string }) {
    const ref = useRef<HTMLCanvasElement>(null);
    preload(HERO_PIGMENT, { as: "image", type: "image/webp" });
    preload(HERO_LINES, { as: "image", type: "image/svg+xml" });

    useEffect(() => {
        if (!ref.current) return;
        return startHeroArt(ref.current, { frag: FRAG, rest: 0.1, stillRest: 0.65 });
    }, []);

    return (
        <canvas
            ref={ref}
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 -z-10 w-screen -translate-x-1/2 ${className}`}
        />
    );
}
