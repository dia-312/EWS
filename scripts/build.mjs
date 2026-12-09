// `pnpm build`: next build with a safe place for the SWC native addon.
//
// next-intl loads @swc/core, which refuses a cache folder whose parent another user
// can write to (ERR_SWC_NATIVE_CACHE). That is the case on Cloudflare's build machines
// (/opt/buildhome/.cache) and in the Windows desktop app. A folder inside the project
// (git-ignored) is always ours, so the addon loads everywhere.
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const cache = resolve(".swc-cache");
mkdirSync(cache, { recursive: true });

const result = spawnSync("next", ["build", ...process.argv.slice(2)], {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, SWC_NATIVE_BINDING_CACHE: process.env.SWC_NATIVE_BINDING_CACHE || cache },
});
process.exit(result.status ?? 1);
