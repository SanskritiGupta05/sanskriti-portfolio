import type { ReactNode } from "react";

function Icon({ className, children }: { className: string; children: ReactNode }) {
    return (
        <svg
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
            className={`mr-1.5 inline-block size-[15px] align-[-0.14em] ${className}`}
        >
            {children}
        </svg>
    );
}

export function UXIcon() {
    return (
        <Icon className="text-[#1f97f2] dark:text-[#5cb5f8]">
            <rect x="1" y="1" width="6.2" height="6.2" rx="1.4" />
            <rect x="8.8" y="1" width="6.2" height="6.2" rx="1.4" opacity="0.45" />
            <rect x="1" y="8.8" width="6.2" height="6.2" rx="1.4" opacity="0.45" />
            <path
                d="M9.3 9.3l5.3 1.9-2.3 1.1-1.1 2.3z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinejoin="round"
            />
        </Icon>
    );
}

export function MotionIcon() {
    return (
        <Icon className="text-[#9a45ee] dark:text-[#b984f7]">
            <path d="M5 3.5a4.5 4.5 0 0 0 0 9 6.4 6.4 0 0 1 0-9z" opacity="0.35" />
            <path d="M8 3.5a4.5 4.5 0 0 0 0 9 6.4 6.4 0 0 1 0-9z" opacity="0.6" />
            <circle cx="11" cy="8" r="4.5" />
        </Icon>
    );
}

export function AIIcon() {
    return (
        <Icon className="text-[#f2792b] dark:text-[#f79a5b]">
            <path d="M6.4 1.4c.8 3.8 2 5 5.8 5.8-3.8.8-5 2-5.8 5.8-.8-3.8-2-5-5.8-5.8 3.8-.8 5-2 5.8-5.8z" />
            <path
                d="M12.6 9.6c.4 1.8 1 2.4 2.8 2.8-1.8.4-2.4 1-2.8 2.8-.4-1.8-1-2.4-2.8-2.8 1.8-.4 2.4-1 2.8-2.8z"
                opacity="0.55"
            />
        </Icon>
    );
}
