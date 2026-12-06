import Image, { type StaticImageData } from "next/image";

import { hand, printPhoto } from "./paper";

export function Print({
    src,
    alt,
    height,
    tilt = "",
    caption,
    sizes = "(min-width: 768px) 280px, 45vw",
    keepColor = false,
    preload = false,
}: {
    src: StaticImageData;
    alt: string;
    height: string;
    tilt?: string;
    caption?: string;
    sizes?: string;
    keepColor?: boolean;
    preload?: boolean;
}) {
    return (
        <figure
            className={`group relative w-min shrink-0 justify-self-center bg-white p-1 shadow-[0_1px_2px_rgba(40,30,20,0.08)] ring-1 ring-black/5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] md:p-1.5 [@media(hover:hover)_and_(pointer:fine)]:hover:z-10 [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.03] [@media(hover:hover)_and_(pointer:fine)]:hover:rotate-0 motion-reduce:transition-none ${tilt}`}
        >
            <Image
                src={src}
                alt={alt}
                sizes={sizes}
                placeholder="blur"
                preload={preload}
                className={`block w-auto max-w-none ${height} ${keepColor ? "" : printPhoto}`}
            />
            {caption && (
                <figcaption
                    className={`${hand.className} max-w-full px-1 pt-1 text-center text-sm leading-tight text-[#2B2A28] md:text-base`}
                >
                    {caption}
                </figcaption>
            )}
        </figure>
    );
}
