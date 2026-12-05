"use client";

import { useEffect, useRef } from "react";

import { type HeroGl, startHeroArt } from "./heroArt";

const GLYPHS = " .:-=+*#%@";
const CELL_W = 9;
const CELL_H = 15;

const FRAG = `
uniform sampler2D uGlyphs;
uniform vec2 uCell;
uniform float uCount;

void main() {
    vec2 px = vUv * uRes;
    vec2 cell = floor(px / uCell);
    vec2 cpx = (cell + 0.5) * uCell;
    vec2 cuv = cpx / uRes;

    vec2 warp = vec2(
        fbm(cpx / 140.0 + 1.7 + uTime * 0.02),
        fbm(cpx / 140.0 + 9.2 - uTime * 0.02)
    ) - 0.5;
    float m = texture2D(uMask, cuv + warp * 0.03).r;
    float n = fbm(cpx / 90.0 + uTime * 0.04);
    float thr = 0.28 + (n - 0.5) * 0.55;
    float bloom = smoothstep(thr - 0.03, thr + 0.03, m);
    float tide = smoothstep(thr - 0.16, thr - 0.03, m) * (1.0 - bloom);
    bloom = max(bloom, step(0.5, uRest));

    vec4 art = texture2D(uArt, cuv);
    float line = texture2D(uLines, cuv).a;
    vec3 pigment = art.a > 0.001 ? art.rgb / art.a : vec3(0.0);
    pigment = clamp(mix(vec3(dot(pigment, vec3(0.299, 0.587, 0.114))), pigment, 1.3), 0.0, 1.0);
    float lum = dot(pigment, vec3(0.299, 0.587, 0.114));

    float tone = 1.0 - smoothstep(0.45, 0.97, lum);
    float ink = clamp(0.22 + tone * 0.8 + line * 0.5, 0.0, 1.0) * smoothstep(0.04, 0.35, art.a);
    float idx = floor(ink * (uCount - 1.0) + 0.5);
    float flick = floor(uTime * 14.0);
    if (tide > 0.2 && art.a > 0.05) {
        idx = 1.0 + floor(hash(cell + flick) * (uCount - 1.0));
    }

    vec2 f = fract(px / uCell);
    float g = texture2D(uGlyphs, vec2((idx + f.x) / uCount, f.y)).a;

    float on = max(bloom, tide * 0.7);
    float rest = uRest * smoothstep(0.12, 0.5, line);
    float alpha = g * keepOut(cpx) * step(0.03, art.a) * max(on, rest);

    vec3 deep = pigment * pigment * pigment * 0.92;
    deep = mix(deep, sqrt(pigment), uNight);
    vec3 lineCol = mix(vec3(0.54, 0.38, 0.32), vec3(0.85, 0.74, 0.68), uNight);
    vec3 col = mix(lineCol, deep, clamp(on * 1.5, 0.0, 1.0));
    gl_FragColor = vec4(col * alpha, alpha);
}`;

function glyphAtlas(dpr: number) {
    const w = Math.round(CELL_W * dpr);
    const h = Math.round(CELL_H * dpr);
    const c = document.createElement("canvas");
    c.width = w * GLYPHS.length;
    c.height = h;
    const x = c.getContext("2d")!;
    x.fillStyle = "#fff";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.font = `bold ${Math.round(h * 0.86)}px "Courier New", Courier, monospace`;
    [...GLYPHS].forEach((ch, i) => x.fillText(ch, (i + 0.5) * w, h * 0.55));
    return { c, w, h };
}

export function AsciiHero({ className = "" }: { className?: string }) {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!ref.current) return;
        let tex: WebGLTexture | null = null;
        const onResize = ({ gl, U, dpr }: HeroGl) => {
            const atlas = glyphAtlas(dpr);
            if (!tex) {
                tex = gl.createTexture();
                gl.activeTexture(gl.TEXTURE3);
                gl.bindTexture(gl.TEXTURE_2D, tex);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
                gl.uniform1i(U("uGlyphs"), 3);
            }
            gl.activeTexture(gl.TEXTURE3);
            gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas.c);
            gl.uniform2f(U("uCell"), atlas.w, atlas.h);
            gl.uniform1f(U("uCount"), GLYPHS.length);
        };
        return startHeroArt(ref.current, { frag: FRAG, rest: 0.3, stillRest: 0.8, onResize });
    }, []);

    return (
        <canvas
            ref={ref}
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 -z-10 w-screen -translate-x-1/2 ${className}`}
        />
    );
}
