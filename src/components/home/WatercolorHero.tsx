"use client";

import { useEffect, useRef } from "react";

const ART_W = 1440;
const ART_H = 360;
const MASK_SCALE = 0.25;
const DRY_SECONDS = 3;
const BRUSH = 150;
const REST_WASH = 0.1;
const SPLIT_MIN = 768;
const PAD = 28;
const TIP = 72;
const SKY = 0.12;

const VERT = `
attribute vec2 p;
varying vec2 vUv;
void main() {
    vUv = p * 0.5 + 0.5;
    vUv.y = 1.0 - vUv.y;
    gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
uniform sampler2D uArt;
uniform sampler2D uLines;
uniform sampler2D uMask;
uniform vec2 uRes;
uniform float uTime;
uniform float uRest;
uniform float uNight;
uniform float uSplit;
uniform vec4 uClear;
uniform vec3 uTipAt;
varying vec2 vUv;

float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
    );
}

float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
        v += a * noise(p);
        p = p * 2.03 + 17.1;
        a *= 0.5;
    }
    return v;
}

float halfWidth(float y) {
    float a = uClear.w;
    float b = uTipAt.y;
    if (y < uClear.z) return a + (uClear.z - y) * 0.15;
    if (y < uTipAt.x) return mix(a, b, (y - uClear.z) / max(uTipAt.x - uClear.z, 1.0));
    return mix(b, 0.0, clamp((y - uTipAt.x) / max(uTipAt.z - uTipAt.x, 1.0), 0.0, 1.0));
}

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

    float line = texture2D(uLines, vUv).a * (0.8 + 0.2 * gran);
    float lineA = line * mix(0.38, 0.55, bloom);
    vec3 lineCol = mix(vec3(0.54, 0.38, 0.32), vec3(0.85, 0.74, 0.68), uNight);

    float edge = abs(px.x - uClear.x) - halfWidth(px.y) + (fbm(px / 60.0 + 7.0) - 0.5) * 70.0;
    float keep = mix(1.0, smoothstep(0.0, 60.0, edge), uSplit);
    paint *= keep;
    lineA *= keep;

    float a = paint + lineA * (1.0 - paint);
    vec3 col = pigment * paint + lineCol * lineA * (1.0 - paint);
    gl_FragColor = vec4(col, a);
}`;

type Img = HTMLImageElement;

function loadImage(src: string) {
    return new Promise<Img>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

export function WatercolorHero({ className = "" }: { className?: string }) {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false });
        if (!gl) return;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const compile = (type: number, src: string) => {
            const s = gl.createShader(type)!;
            gl.shaderSource(s, src);
            gl.compileShader(s);
            return s;
        };
        const prog = gl.createProgram()!;
        gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
        gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
        gl.useProgram(prog);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
            gl.STATIC_DRAW,
        );
        const loc = gl.getAttribLocation(prog, "p");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const U = (n: string) => gl.getUniformLocation(prog, n);

        const makeTex = (unit: number) => {
            const t = gl.createTexture()!;
            gl.activeTexture(gl.TEXTURE0 + unit);
            gl.bindTexture(gl.TEXTURE_2D, t);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            return t;
        };
        const texArt = makeTex(0);
        const texLines = makeTex(1);
        const texMask = makeTex(2);
        gl.uniform1i(U("uArt"), 0);
        gl.uniform1i(U("uLines"), 1);
        gl.uniform1i(U("uMask"), 2);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

        const upload = (tex: WebGLTexture, unit: number, src: TexImageSource) => {
            gl.activeTexture(gl.TEXTURE0 + unit);
            gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
        };

        const mask = document.createElement("canvas");
        const mctx = mask.getContext("2d")!;
        let W = 0;
        let H = 0;
        let dpr = 1;
        let art: { pigment: Img; lines: Img } | null = null;
        let raf = 0;
        let alive = true;
        let last: [number, number] | null = null;
        let touched = false;
        const timers: number[] = [];

        type Box = { x: number; y: number; w: number; h: number };
        type Slice = Box & { sx: number };
        type Layout = {
            slices: Slice[];
            strokes: [Box, Box];
            clear: [number, number, number, number, number, number, number] | null;
        };

        const measure = () => {
            const section = canvas.parentElement?.querySelector("section");
            const greeting = section?.children[0];
            const grid = section?.children[1];
            const [title, bio, actions] = grid ? Array.from(grid.children) : [];
            if (!greeting || !title || !bio || !actions) return null;
            const c = canvas.getBoundingClientRect();
            const r = (el: Element) => {
                const b = el.getBoundingClientRect();
                return {
                    left: b.left - c.left,
                    right: b.right - c.left,
                    top: b.top - c.top,
                    bottom: b.bottom - c.top,
                };
            };
            const g = r(greeting);
            const t = r(title);
            const b = r(bio);
            const a = r(actions);
            const cx = (Math.min(t.left, b.left) + Math.max(t.right, b.right)) / 2;
            return {
                cx,
                top: g.bottom,
                textBottom: b.bottom,
                textHalf: Math.max(t.right, b.right) - cx + PAD,
                actionsBottom: a.bottom,
                actionsHalf: (a.right - a.left) / 2 + PAD,
            };
        };

        const layout = (): Layout => {
            const m = W >= SPLIT_MIN ? measure() : null;
            if (!m) {
                const minH = Math.min(H * 0.62, 260);
                const h = Math.max((W * ART_H) / ART_W, minH);
                const w = (h * ART_W) / ART_H;
                const x = (W - w) / 2;
                const y = H - h;
                return {
                    slices: [{ sx: 0, x, y, w, h }],
                    strokes: [
                        { x: x + w * 0.02, y, w: w * 0.3, h },
                        { x: x + w * 0.66, y, w: w * 0.32, h },
                    ],
                    clear: null,
                };
            }
            const tip = Math.min(m.actionsBottom + TIP, H - 12);
            const h = (tip + 12 - m.top) / (1 - SKY);
            const y = tip + 12 - h;
            const s = h / ART_H;
            const lw = Math.min(ART_W * s, m.cx);
            const rw = Math.min(ART_W * s, W - m.cx);
            const left = { sx: 0, x: 0, y, w: lw, h };
            const right = { sx: ART_W - rw / s, x: W - rw, y, w: rw, h };
            return {
                slices: [left, right],
                strokes: [left, right],
                clear: [m.cx, m.top, m.textBottom, m.textHalf, m.actionsBottom, m.actionsHalf, tip],
            };
        };

        let plan: Layout | null = null;

        const compose = (img: Img, p: Layout) => {
            const c = document.createElement("canvas");
            c.width = Math.round(W * dpr);
            c.height = Math.round(H * dpr);
            const x = c.getContext("2d")!;
            x.scale(dpr, dpr);
            p.slices.forEach((sl) => {
                const s = sl.h / ART_H;
                x.save();
                x.beginPath();
                x.rect(sl.x, sl.y, sl.w, sl.h);
                x.clip();
                x.drawImage(img, sl.x - sl.sx * s, sl.y, ART_W * s, sl.h);
                x.restore();
            });
            return c;
        };

        const apply = () => {
            if (!art) return;
            plan = layout();
            upload(texArt, 0, compose(art.pigment, plan));
            upload(texLines, 1, compose(art.lines, plan));
            const k = plan.clear ?? [0, 0, 0, 0, 0, 0, 0];
            gl.uniform1f(U("uSplit"), plan.clear ? 1 : 0);
            gl.uniform4f(U("uClear"), k[0] * dpr, k[1] * dpr, k[2] * dpr, k[3] * dpr);
            gl.uniform3f(U("uTipAt"), k[4] * dpr, k[5] * dpr, k[6] * dpr);
        };

        const dab = (x: number, y: number, r: number, a: number) => {
            const cx = x * MASK_SCALE;
            const cy = y * MASK_SCALE;
            const rr = r * MASK_SCALE;
            const g = mctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
            g.addColorStop(0, `rgba(255,255,255,${a})`);
            g.addColorStop(0.6, `rgba(255,255,255,${a * 0.45})`);
            g.addColorStop(1, "rgba(255,255,255,0)");
            mctx.globalCompositeOperation = "lighter";
            mctx.fillStyle = g;
            mctx.beginPath();
            mctx.arc(cx, cy, rr, 0, Math.PI * 2);
            mctx.fill();
            mctx.globalCompositeOperation = "source-over";
        };

        const stroke = (x: number, y: number) => {
            if (last) {
                const dx = x - last[0];
                const dy = y - last[1];
                const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 12));
                for (let i = 1; i <= steps; i++) {
                    dab(
                        last[0] + (dx * i) / steps,
                        last[1] + (dy * i) / steps,
                        BRUSH * (0.8 + Math.random() * 0.4),
                        0.16,
                    );
                }
            } else {
                dab(x, y, BRUSH, 0.2);
            }
            last = [x, y];
        };

        const local = (e: PointerEvent) => {
            const r = canvas.getBoundingClientRect();
            return [e.clientX - r.left, e.clientY - r.top] as const;
        };

        const onMove = (e: PointerEvent) => {
            const [x, y] = local(e);
            if (x < 0 || y < 0 || x > W || y > H) {
                last = null;
                return;
            }
            touched = true;
            stroke(x, y);
        };
        const onDown = (e: PointerEvent) => {
            last = null;
            onMove(e);
        };
        const onLeave = () => {
            last = null;
        };

        const resize = () => {
            const r = canvas.getBoundingClientRect();
            W = Math.max(1, Math.round(r.width));
            H = Math.max(1, Math.round(r.height));
            dpr = Math.min(2, window.devicePixelRatio || 1);
            canvas.width = Math.round(W * dpr);
            canvas.height = Math.round(H * dpr);
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform2f(U("uRes"), canvas.width, canvas.height);
            mask.width = Math.ceil(W * MASK_SCALE);
            mask.height = Math.ceil(H * MASK_SCALE);
            mctx.fillStyle = "#000";
            mctx.fillRect(0, 0, mask.width, mask.height);
            apply();
        };

        const intro = () => {
            if (!plan) return;
            const [l, r] = plan.strokes;
            const path: [number, number][] = [];
            for (let i = 0; i <= 36; i++) {
                const t = i / 36;
                path.push([
                    l.x + l.w * (0.07 + 0.86 * t),
                    l.y + l.h * (0.75 - 0.45 * Math.sin(t * Math.PI)),
                ]);
            }
            for (let i = 0; i <= 36; i++) {
                const t = i / 36;
                path.push([
                    r.x + r.w * (0.94 - 0.86 * t),
                    r.y + r.h * (0.8 - 0.55 * Math.sin(t * Math.PI)),
                ]);
            }
            path.forEach(([x, y], i) => {
                timers.push(
                    window.setTimeout(
                        () => {
                            if (touched) return;
                            if (i === 37) last = null;
                            stroke(x, y);
                            if (i === path.length - 1) last = null;
                        },
                        600 + i * 30,
                    ),
                );
            });
        };

        let prev = performance.now();
        const t0 = prev;
        const frame = (now: number) => {
            if (!alive) return;
            const dt = Math.min(0.05, (now - prev) / 1000);
            prev = now;
            mctx.fillStyle = `rgba(0,0,0,${Math.min(1, (dt / DRY_SECONDS) * 3.2)})`;
            mctx.fillRect(0, 0, mask.width, mask.height);
            upload(texMask, 2, mask);
            gl.uniform1f(U("uTime"), (now - t0) / 1000);
            gl.uniform1f(U("uRest"), still ? 0.65 : REST_WASH);
            gl.uniform1f(U("uNight"), document.documentElement.dataset.theme === "dark" ? 1 : 0);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            raf = requestAnimationFrame(frame);
        };

        const ro = new ResizeObserver(resize);
        Promise.all([
            loadImage("/assets/watercolor/panorama-pigment.svg"),
            loadImage("/assets/watercolor/panorama-lines.svg"),
        ]).then(([pigment, lines]) => {
            if (!alive) return;
            art = { pigment, lines };
            resize();
            ro.observe(canvas);
            const section = canvas.parentElement?.querySelector("section");
            if (section) ro.observe(section);
            timers.push(window.setTimeout(apply, 1400));
            raf = requestAnimationFrame(frame);
            if (!still) {
                window.addEventListener("pointermove", onMove, { passive: true });
                window.addEventListener("pointerdown", onDown, { passive: true });
                document.addEventListener("pointerleave", onLeave);
                intro();
            }
        });

        return () => {
            alive = false;
            cancelAnimationFrame(raf);
            timers.forEach((t) => window.clearTimeout(t));
            ro.disconnect();
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerdown", onDown);
            document.removeEventListener("pointerleave", onLeave);
        };
    }, []);

    return (
        <canvas
            ref={ref}
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 -z-10 w-screen -translate-x-1/2 ${className}`}
        />
    );
}
