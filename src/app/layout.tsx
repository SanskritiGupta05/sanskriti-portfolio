import "./globals.css";

import type { Metadata } from "next";
import localFont from "next/font/local";

import { Lantern } from "@/components/Lantern";
import { MotionProvider } from "@/components/MotionProvider";
import { ThemeProvider } from "@/components/ThemeProvider";

const redaction = localFont({
    src: "../../node_modules/@fontsource/redaction/files/redaction-latin-400-normal.woff2",
    weight: "400",
    style: "normal",
    display: "swap",
    variable: "--font-redaction",
});

const redaction35 = localFont({
    src: "../../node_modules/@fontsource/redaction-35/files/redaction-35-latin-400-normal.woff2",
    weight: "400",
    style: "normal",
    display: "swap",
    variable: "--font-redaction-35",
});

export const metadata: Metadata = {
    title: "Sanskriti",
    description: "Product designer who builds what she designs.",
    // Link previews: images come from the `opengraph-image.png` files next to each route
    // (Pixel Sanskriti site-wide, a case study folder per case study).
    metadataBase: new URL("https://www.sanskritigupta.in"),
    openGraph: { siteName: "Sanskriti Gupta", type: "website" },
    twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html
            lang="en"
            data-theme="light"
            className={`${redaction.variable} ${redaction35.variable}`}
        >
            <body className="relative min-h-screen">
                <svg width="0" height="0" className="absolute" aria-hidden="true">
                    <filter id="ink-printed" x="-5%" y="-5%" width="110%" height="110%">
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.9"
                            numOctaves={2}
                            seed={3}
                            result="noise"
                        />
                        <feDisplacementMap
                            in="SourceGraphic"
                            in2="noise"
                            scale={0.6}
                            xChannelSelector="R"
                            yChannelSelector="G"
                        />
                    </filter>
                </svg>
                <ThemeProvider>
                    <Lantern />
                    <MotionProvider>{children}</MotionProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
