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

    // Night: repaint the wash in moonlight. Light decides the tone (deep indigo shadows up to
    // silver highlights, so Fuji's snow catches the moon), and some of each colour's own hue
    // stays, so the sakura and the pagoda keep a little pink and red.
    float lum = dot(pigment, vec3(0.299, 0.587, 0.114));
    float lit = pow(smoothstep(0.1, 0.98, lum), 1.8);
    vec3 moon = mix(vec3(0.15, 0.15, 0.24), vec3(0.72, 0.75, 0.9), lit);
    vec3 moonlit = clamp(moon + (pigment - lum) * 0.6, 0.0, 1.0);
    pigment = mix(pigment, moonlit, uNight);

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
