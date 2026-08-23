export default {
  transpilePackages: ["@vereins-tool/domain", "@vereins-tool/db"],
  // ESLint runs as an explicit workspace/CI gate. Next.js 15 does not reliably
  // detect the monorepo's flat root config during `next build`.
  eslint: { ignoreDuringBuilds: true },
  webpack(config) {
    config.resolve.extensionAlias = {
      ...config.resolve.extensionAlias,
      ".js": [".ts", ".tsx", ".js"],
    };
    return config;
  },
};
