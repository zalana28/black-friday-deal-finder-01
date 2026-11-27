// Friday Lantern — a Black Friday deal finder for make.fun's
// black-friday-deal-finder-01 bounty (Node 22, standard library only).
//
// What this program does: it takes the site in this repository's app/
// directory and the screenshots in screenshots/, copies both into the
// output directory, and writes output/dossier.json — the summary the
// judge reads (screenshots, first-load files and bytes, and the site's
// source) — using the vendored make.fun library. The library file in
// vendor/ is the kit's copy, unchanged; the scorer rebuilds the dossier
// with its own copy and compares the two byte for byte, so this file
// must not be edited.
//
// The site itself is plain static files: index.html, one stylesheet,
// and four small ES modules (deals, verdict maths, filtering, rendering)
// with no build step and no network requests. Nothing here fetches
// anything at run time.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Start from a clean output directory so a stale file from an earlier
// run can never leak into the hand-in.
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

// The site, exactly as it ships.
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });

// The screenshots, if any are present.
const shotsDir = join(repoRoot, "screenshots");
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });
}

// The dossier, built from the copied files with the kit's own limits:
// at most 4 screenshots of 256 KiB each, at most 993 files and 16 MiB
// in app/, and the dossier text capped at 160 KiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

// Report the hand-in on stdout so a run's log shows what was built.
const shotCount = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f) => /\.(png|jpe?g)$/i.test(f)).length
  : 0;
console.log(
  `Friday Lantern: wrote dossier.json (${dossier.length} bytes) from app/ + ${shotCount} screenshot(s) into ${outDir}`,
);
