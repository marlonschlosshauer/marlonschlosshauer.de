import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    pageExtensions: ["mdx", "ts", "tsx"],
    outputFileTracingIncludes: {
        "/blog/[slug]/opengraph-image": ["./public/font/**/*"],
        "/opengraph-image": ["./public/font/**/*"],
    },
    htmlLimitedBots: /.*/,
    agentRules: false,
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
