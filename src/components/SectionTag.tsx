import type { ReactNode } from "react";

export function SectionTag({ icon, children }: { icon: ReactNode; children: ReactNode }) {
    return (
        <div className="flex items-center gap-3">
            <span
                aria-hidden="true"
                className="grid h-8 w-10 -rotate-6 place-items-center rounded-md border border-[#ecd2b0] bg-[#fdf1df] font-mono text-sm text-[#9b6a3a] shadow-[0_3px_0_#ecd2b0] dark:border-[#5c4626] dark:bg-[#2f2617] dark:text-[#e6bb84] dark:shadow-[0_3px_0_#5c4626]"
            >
                {icon}
            </span>
            <span className="label rounded-sm bg-[#fdece6] px-2.5 py-1 !text-[#b53424] dark:bg-[#3a201d] dark:!text-[#f2a593]">
                {children}
            </span>
        </div>
    );
}
