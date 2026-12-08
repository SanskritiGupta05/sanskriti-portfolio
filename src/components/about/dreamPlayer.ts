const COLS = 20;
const ROWS = 15;
const W = 640;
const H = 480;
const STAGES = ["Gathering the pieces…", "Finding its shape…", "Almost something real…"];
const SIZES = [20, 40, 80, 160];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);
const between = (now: number, from: number, to: number) => clamp((now - from) / (to - from));

const delays = Array.from({ length: COLS * ROWS }, (_, n) => {
    const noise = Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;
    return noise * 0.55 + (Math.floor(n / COLS) / ROWS) * 0.45;
});

export type DreamPlayer = { play: (now: number) => void; reset: () => void };

export function readDream(scene: HTMLElement): DreamPlayer | null {
    const players = [...scene.querySelectorAll<HTMLElement>(".dream-set")].map(readSet);
    if (!players.length) return null;
    return {
        play: (now) => players.forEach((p) => p.play(now)),
        reset: () => players.forEach((p) => p.reset()),
    };
}

function readSet(set: HTMLElement): DreamPlayer {
    const from = Number(set.dataset.from);
    const pace = Number(set.dataset.pace);
    const until = Number(set.dataset.until ?? Infinity);
    const get = <T extends HTMLElement>(s: string) => set.querySelector<T>(s)!;
    const shell = get(".dream-shell");
    const frame = get(".dream-frame");
    const chip = get(".dream-chip");
    const prompt = get(".dream-prompt");
    const note = get(".dream-note");
    const typed = get("[data-prompt]");
    const canvas = get<HTMLCanvasElement>("canvas");
    const img = get<HTMLImageElement>("img");
    const ctx = canvas.getContext("2d");
    const line = typed.dataset.prompt ?? "";
    let levels: HTMLCanvasElement[] = [];
    let drawn = -1;
    let last = NaN;

    const prepare = () => {
        if (levels.length || !img.complete || !img.naturalWidth) return;
        let from: CanvasImageSource = img;
        levels = [...SIZES].reverse().map((w) => {
            const c = document.createElement("canvas");
            c.width = w;
            c.height = (w * 3) / 4;
            const x = c.getContext("2d")!;
            x.imageSmoothingQuality = "high";
            x.drawImage(from, 0, 0, c.width, c.height);
            from = c;
            return c;
        });
        levels.reverse();
    };

    const paint = (share: number) => {
        if (!ctx) return;
        prepare();
        const state = levels.length ? share : 0;
        if (state === drawn) return;
        drawn = state;
        ctx.clearRect(0, 0, W, H);
        ctx.globalAlpha = 1;
        if (state >= 1) return;
        ctx.imageSmoothingEnabled = false;
        const w = W / COLS;
        const h = H / ROWS;
        const put = (level: number, col: number, row: number, alpha: number) => {
            const c = levels[level];
            const cell = c.width / COLS;
            ctx.globalAlpha = alpha;
            ctx.drawImage(c, col * cell, row * cell, cell, cell, col * w, row * h, w, h);
        };
        delays.forEach((delay, n) => {
            const col = n % COLS;
            const row = Math.floor(n / COLS);
            const step = clamp(state * 1.7 - delay * 0.7) * (SIZES.length + 1);
            const level = Math.floor(step);
            const mix = smooth(step - level);
            if (level > SIZES.length) return;
            if (level === SIZES.length) {
                put(level - 1, col, row, 1 - mix);
                return;
            }
            if (level) put(level - 1, col, row, 1);
            else {
                ctx.globalAlpha = 1;
                ctx.fillStyle = "#d8cfc2";
                ctx.fillRect(col * w, row * h, w, h);
            }
            if (mix) put(level, col, row, mix);
        });
    };

    const play = (time: number) => {
        if (time === last && levels.length) return;
        last = time;
        const now = 1 + (time - from) * pace;
        const leave = smooth(clamp((time - until) / 0.3));
        set.style.visibility = now <= 1 || leave === 1 ? "hidden" : "";
        set.style.opacity = `${1 - leave}`;
        set.style.transform = `translate3d(0,${-16 * leave}px,0)`;
        const arrive = smooth(between(now, 1, 1.3));
        const open = smooth(between(now, 2.3, 2.7));
        const made = between(now, 2.65, 3.95);
        const free = smooth(between(now, 4.1, 4.6));
        const told = smooth(between(now, 4.6, 4.9));
        const text = line.slice(0, Math.round(line.length * between(now, 1.35, 2)));
        if (typed.textContent !== text) typed.textContent = text;
        const lift = (1 - open) * (shell.offsetHeight / 2 - prompt.offsetHeight);
        prompt.style.opacity = `${arrive * (1 - free)}`;
        prompt.style.transform = `translate3d(0,${12 * (1 - arrive) - lift}px,0)`;
        shell.style.opacity = chip.style.opacity = `${open * (1 - free)}`;
        shell.style.transform = `scale(${0.97 + 0.03 * open})`;
        frame.style.opacity = `${open}`;
        frame.style.transform = `scale(${0.82 + 0.02 * open + 0.16 * free})`;
        frame.style.pointerEvents = free < 1 ? "none" : "";
        note.style.opacity = `${told}`;
        note.style.pointerEvents = told < 0.5 ? "none" : "";
        const label = STAGES[Math.min(2, Math.floor(made * 3))];
        if (chip.textContent !== label) chip.textContent = label;
        paint(made);
    };

    img.addEventListener("load", () => {
        if (!Number.isNaN(last)) play(last);
    });

    const reset = () => {
        last = NaN;
        [set, shell, chip, prompt, frame, note].forEach((el) => {
            el.style.visibility = "";
            el.style.opacity = el.style.transform = el.style.pointerEvents = "";
        });
    };

    return { play, reset };
}
