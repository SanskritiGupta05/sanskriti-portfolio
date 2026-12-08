import Image from "next/image";

export type ToolId =
    "figma" | "claude" | "chatgpt" | "cursor" | "xcode" | "photoshop" | "illustrator";

export const TOOLS: Record<
    ToolId,
    { name: string; logo: string; w: number; h: number; invertDark?: boolean }
> = {
    figma: { name: "Figma", logo: "/assets/tools/figma.svg", w: 200, h: 300 },
    claude: { name: "Claude", logo: "/assets/tools/claude.svg", w: 24, h: 24 },
    chatgpt: { name: "ChatGPT", logo: "/assets/tools/chatgpt.svg", w: 24, h: 24, invertDark: true },
    cursor: { name: "Cursor", logo: "/assets/tools/cursor.svg", w: 24, h: 24 },
    xcode: { name: "Xcode", logo: "/assets/tools/xcode-tile.svg", w: 40, h: 40 },
    photoshop: { name: "Adobe Photoshop", logo: "/assets/tools/photoshop.svg", w: 240, h: 234 },
    illustrator: {
        name: "Adobe Illustrator",
        logo: "/assets/tools/illustrator.svg",
        w: 240,
        h: 234,
    },
};

function Logo({ id, className }: { id: ToolId; className: string }) {
    const t = TOOLS[id];
    return (
        <Image
            src={t.logo}
            alt=""
            width={t.w}
            height={t.h}
            unoptimized
            className={`${className} ${t.invertDark ? "dark:invert" : ""}`}
        />
    );
}

export function ToolList({ tools }: { tools: ToolId[] }) {
    return (
        <span className="flex flex-wrap gap-x-4 gap-y-1.5">
            {tools.map((id) => (
                <span key={id} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <Logo id={id} className="h-4 w-auto" />
                    {TOOLS[id].name}
                </span>
            ))}
        </span>
    );
}

export function ToolIcons({ tools }: { tools: ToolId[] }) {
    return (
        <span
            className="flex items-center gap-1.5"
            aria-label={`Made with ${tools.map((id) => TOOLS[id].name).join(", ")}`}
        >
            {tools.map((id) => (
                <span
                    key={id}
                    title={TOOLS[id].name}
                    className="skeu grid size-8 place-items-center rounded-lg"
                >
                    <Logo id={id} className="h-4 w-auto" />
                </span>
            ))}
        </span>
    );
}
