import type { ReactNode } from "react";

const INLINE = "mr-1.5 inline-block size-[13px] align-[-0.2em]";

function Icon({
    className,
    size = INLINE,
    children,
}: {
    className: string;
    size?: string;
    children: ReactNode;
}) {
    return (
        <svg
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
            className={`${size} ${className}`}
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

export function PlayIcon() {
    return (
        <Icon size="size-[22px] shrink-0" className="text-[#12a150] dark:text-[#4fcf86]">
            <path
                d="M4.6 3.2h6.8c1.5 0 2.6.9 3 2.4l1 4.3c.4 1.6-.5 2.9-1.9 2.9-.8 0-1.4-.4-1.9-1.1l-.8-1.2H5.2l-.8 1.2c-.5.7-1.1 1.1-1.9 1.1-1.4 0-2.3-1.3-1.9-2.9l1-4.3c.4-1.5 1.5-2.4 3-2.4z"
                opacity="0.45"
            />
            <path d="M4.5 4.9h1.4v1.2h1.2v1.4H5.9v1.2H4.5V7.5H3.3V6.1h1.2z" />
            <circle cx="10" cy="7.8" r="0.95" />
            <circle cx="11.9" cy="5.8" r="0.95" />
        </Icon>
    );
}

export function AboutIcon() {
    return (
        <Icon size="size-[22px] shrink-0" className="text-[#e5447a] dark:text-[#f57fa6]">
            <path d="M12.7 1.3c.6-.5 1.3-.4 1.8 0 .5.5.5 1.2.1 1.8L9.4 9.6 6.6 6.8z" />
            <path
                d="M5.7 7.7l2.7 2.7c.3 2.6-1.6 4.4-4.2 4.4-1.4 0-2.7-.4-3.5-1.2 1.2-.2 1.6-1 1.7-2.2.2-2 1.5-3.5 3.3-3.7z"
                opacity="0.45"
            />
        </Icon>
    );
}

export function YCIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="ml-1.5 inline-block size-3 rounded-[2.5px] align-[-0.12em]"
        >
            <path
                fill="#F26522"
                d="M0 24V0h24v24H0zM6.951 5.896l4.112 7.708v5.064h1.583v-4.972l4.148-7.799h-1.749l-2.457 4.875c-.372.745-.688 1.434-.688 1.434s-.297-.708-.651-1.434L8.831 5.896h-1.88z"
            />
        </svg>
    );
}
