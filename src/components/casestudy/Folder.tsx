const url = (name: string) => `url(/assets/cases/folder/${name}.webp)`;
const art = (name: string) => ({ backgroundImage: url(name) });
const mask = (name: string) => ({ maskImage: url(name), WebkitMaskImage: url(name) });

export function Folder() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 dark:brightness-[0.6]"
        >
            <div
                className="absolute top-20 bottom-[62px] -left-4 w-10 bg-[length:40px_1400px] bg-bottom-left bg-repeat-y md:-left-[22px]"
                style={art("back-side")}
            />
            <div
                className="absolute -bottom-[18px] -left-4 size-20 bg-[length:80px_80px] md:-left-[22px]"
                style={art("back-foot")}
            />
            <div
                className="absolute -right-10 -bottom-[18px] left-16 h-10 bg-[length:1400px_40px] bg-repeat-x md:left-[58px]"
                style={art("back-bottom")}
            />
            <div className="absolute -top-5 -right-10 -left-[60px] h-[1200px] origin-top-left rotate-[-1.9deg]">
                <div
                    className="absolute top-0 right-0 left-32 h-[120px] bg-[length:2572px_120px] bg-no-repeat"
                    style={art("folder-top")}
                />
                <div
                    className="absolute top-0 left-0 h-[1200px] w-[130px] bg-[length:130px_1200px]"
                    style={art("folder-left")}
                />
                <div
                    className="absolute -top-[17px] left-[136px] h-[26px] w-[120px] bg-[length:120px_26px] md:hidden"
                    style={art("folder-tab")}
                />
            </div>
            <div className="absolute -top-3.5 -right-10 -left-5 h-[900px] origin-top-left rotate-[-0.9deg]">
                <div
                    className="absolute top-0 right-0 left-[98px] h-[90px] bg-[length:2602px_90px] bg-no-repeat"
                    style={art("grid-top")}
                />
                <div
                    className="absolute top-0 left-0 h-[900px] w-[100px] bg-[length:100px_900px]"
                    style={art("grid-left")}
                />
            </div>
        </div>
    );
}

const SIDE = "absolute inset-y-1 left-0 w-2.5";
const TOP = "absolute right-0 left-1 h-2.5";

export function PaperEdge() {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute top-[9px] right-0 bottom-[9px] left-[9px] bg-bg" />
            <div
                className={`${SIDE} bg-bg mask-repeat-y mask-size-[10px_1400px]`}
                style={mask("paper-side-mask")}
            />
            <div
                className={`${TOP} top-0 bg-bg mask-repeat-x mask-size-[1400px_10px]`}
                style={mask("paper-top-mask")}
            />
            <div
                className={`${TOP} bottom-0 -scale-y-100 bg-bg mask-repeat-x mask-size-[1400px_10px]`}
                style={mask("paper-top-mask")}
            />
            <div
                className={`${SIDE} bg-[length:10px_1400px] bg-repeat-y opacity-45`}
                style={art("paper-side-line")}
            />
            <div
                className={`${TOP} top-0 bg-[length:1400px_10px] bg-repeat-x opacity-45`}
                style={art("paper-top-line")}
            />
            <div
                className={`${TOP} bottom-0 -scale-y-100 bg-[length:1400px_10px] bg-repeat-x opacity-45`}
                style={art("paper-top-line")}
            />
        </div>
    );
}
