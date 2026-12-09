import path from "node:path";
import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { defaultLocale } from "./src/config/i18n";

/**
 * next-intl needs one thing from the build: `next-intl/config` must point at our
 * request config. Its `createNextIntlPlugin` does exactly that, but it also loads
 * @swc/core (for a message-extraction feature we do not use), and the native addon
 * of @swc/core refuses to start on Cloudflare's build machines (ERR_SWC_NATIVE_CACHE).
 * So the alias is set here directly, with the same effect as the plugin without
 * its options: Turbopack gets a relative path, webpack an absolute one.
 */
const I18N_REQUEST_CONFIG = "./src/i18n/request.ts";

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: { "next-intl/config": I18N_REQUEST_CONFIG },
  },
  webpack(config) {
    config.resolve ??= {};
    config.resolve.alias ??= {};
    config.resolve.alias["next-intl/config"] = path.resolve(config.context, I18N_REQUEST_CONFIG);
    return config;
  },
  async redirects() {
    // The public site lives under /ar and /en; "/" goes to the default language.
    return [{ source: "/", destination: `/${defaultLocale}`, permanent: false }];
  },
};

// Only wire up the Cloudflare bindings emulation for `next dev`.
if (process.env.NODE_ENV === "development") {
  initOpenNextCloudflareForDev();
}

export default nextConfig;
