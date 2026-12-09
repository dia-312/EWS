// `pnpm build`: next build with a safe place for the SWC native addon.
//
// next-intl loads @swc/core, which refuses a cache folder whose parent another user
// can write to (ERR_SWC_NATIVE_CACHE). That is the case on Cloudflare's build machines
// (/opt/buildhome/.cache) and in the Windows desktop app (%LOCALAPPDATA%).
//   - Linux: a folder in /tmp, whose sticky bit SWC trusts.
//   - Windows: a git-ignored folder inside the project.
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const cache = process.platform === "win32" ? resolve(".swc-cache") : join(tmpdir(), `swc-cache-${process.getuid?.() ?? "build"}`);
mkdirSync(cache, { recursive: true, mode: 0o700 });
console.log(`SWC cache: ${cache}`);

const result = spawnSync("next", ["build", ...process.argv.slice(2)], {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, SWC_NATIVE_BINDING_CACHE: process.env.SWC_NATIVE_BINDING_CACHE || cache },
});
process.exit(result.status ?? 1);
