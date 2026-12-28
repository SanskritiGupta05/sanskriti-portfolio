const KEYCAP = [
    "inline-flex h-9 items-center gap-2 rounded-[10px] pr-3.5 pl-2.5 text-base leading-none whitespace-nowrap select-none",
    "transition-[rotate,translate,box-shadow,color,background-color] duration-200 ease-out group-hover/key:-translate-y-0.5 group-hover/key:-rotate-3 motion-reduce:group-hover/key:translate-y-0 motion-reduce:group-hover/key:rotate-0",
    "bg-white text-[#1c1b19] shadow-[0_0_0_1px_rgba(20,20,30,0.045),0_2px_0_#e4e4e7,0_6px_10px_-6px_rgba(20,20,30,0.18)]",
    "group-hover/key:shadow-[0_0_0_1px_rgba(20,20,30,0.045),0_2px_0_#e4e4e7,0_12px_16px_-8px_rgba(20,20,30,0.24)]",
    "dark:bg-[#312c38] dark:text-[#faf3e6] dark:shadow-[inset_0_1.5px_0_rgba(255,255,255,0.18),inset_0_-8px_10px_-8px_rgba(0,0,0,0.5),0_0_0_0.5px_rgba(0,0,0,0.5),0_3px_0_#17141b,0_5px_5px_-1px_rgba(0,0,0,0.4),0_14px_18px_-10px_rgba(0,0,0,0.7)]",
    "dark:group-hover/key:bg-[#f1eeea] dark:group-hover/key:text-[#1c1b19] dark:group-hover/key:shadow-[inset_0_1.5px_0_#ffffff,0_3px_0_#b9b2a8,0_9px_9px_-2px_rgba(0,0,0,0.4),0_22px_24px_-12px_rgba(0,0,0,0.8)]",
].join(" ");

export function AppXChip() {
    return (
        <span className="group/key inline-flex cursor-default">
            <span className={KEYCAP}>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 rounded-[3.5px]">
                    <path
                        fill="#F26522"
                        d="M0 24V0h24v24H0zM6.951 5.896l4.112 7.708v5.064h1.583v-4.972l4.148-7.799h-1.749l-2.457 4.875c-.372.745-.688 1.434-.688 1.434s-.297-.708-.651-1.434L8.831 5.896h-1.88z"
                    />
                </svg>
                <span className="[-webkit-text-stroke:0.3px_currentColor]">AppX (YC&rsquo;21)</span>
            </span>
        </span>
    );
}
