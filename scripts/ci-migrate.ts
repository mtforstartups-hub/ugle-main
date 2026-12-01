import { spawnSync } from "node:child_process";

// Bun 1.3.14 (used on Vercel) hits a TDZ error in @lexical/react's minified
// `.prod.mjs` bundle when NODE_ENV=production. Running `migrate` with
// NODE_ENV=development loads `.dev.mjs` while `payload.config.ts` keeps `push`
// disabled whenever CI or VERCEL is set.
const result = spawnSync("bun", ["run", "migrate"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: {
    ...process.env,
    NODE_ENV: "development",
  },
});

process.exit(result.status ?? 1);
