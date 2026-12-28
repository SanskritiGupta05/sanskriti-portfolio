import type { ReactNode } from "react";

import { YCIcon } from "./SkillIcons";

export function AppXMention({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <span
            className={`text-sm whitespace-nowrap text-[var(--muted-ink)] [-webkit-text-stroke:0.2px_currentColor] ${className}`}
        >
            {children} AppX (YC&rsquo;21)
            <YCIcon />
        </span>
    );
}
