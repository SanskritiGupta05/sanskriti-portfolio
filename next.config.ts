import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    async redirects() {
        return [
            { source: "/work", destination: "/#work", permanent: false },
            { source: "/work/appx", destination: "/#work", permanent: false },
            { source: "/work/appx/:path*", destination: "/#work", permanent: false },
        ];
    },
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
};

export default nextConfig;

initOpenNextCloudflareForDev();
