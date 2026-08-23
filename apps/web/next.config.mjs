export default {
  transpilePackages: ["@vereins-tool/domain", "@vereins-tool/db"],
  webpack(config) {
    config.resolve.extensionAlias = {
      ...config.resolve.extensionAlias,
      ".js": [".ts", ".tsx", ".js"],
    };
    return config;
  },
};
