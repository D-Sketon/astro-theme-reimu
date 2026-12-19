import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { createChineseCrossPlatformFallbackCss } from "cn-font-metrics";
import { fontSplit } from "cn-font-split";

const ROOT = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const FONT_FAMILY = "LXGW WenKai Screen";
const SOURCE_FONT = path.join(ROOT, "src/assets/LXGWWenKaiScreen.ttf");
const OUT_DIR = path.join(ROOT, "public/fonts/lxgw-wenkai-screen");
const MANIFEST_PATH = path.join(OUT_DIR, ".manifest.json");
const CACHE_VERSION = 2;

const fingerprint = {
  cacheVersion: CACHE_VERSION,
  size: statSync(SOURCE_FONT).size,
  mtimeMs: statSync(SOURCE_FONT).mtimeMs,
};

function isUpToDate() {
  if (!existsSync(MANIFEST_PATH) || !existsSync(path.join(OUT_DIR, "fonts.css"))) {
    return false;
  }
  try {
    return readFileSync(MANIFEST_PATH, "utf8") === JSON.stringify(fingerprint);
  } catch {
    return false;
  }
}

if (isUpToDate()) {
  console.log("Font subsets are up to date.");
} else {
  rmSync(OUT_DIR, { recursive: true, force: true });
  mkdirSync(OUT_DIR, { recursive: true });

  console.log("Building LXGW WenKai Screen font subsets...");
  await fontSplit({
    input: SOURCE_FONT,
    outDir: OUT_DIR,
    reporter: false,
    testHtml: false,
    silent: true,
    languageAreas: true,
    autoSubset: true,
    fontFeature: true,
    reduceMins: true,
    subsetRemainChars: true,
    css: {
      fontFamily: FONT_FAMILY,
      fontWeight: "400",
      fontStyle: "normal",
      fontDisplay: "swap",
    },
  });

  const resultCssPath = path.join(OUT_DIR, "result.css");
  const resultCss = readFileSync(resultCssPath, "utf8");
  const { fontFamilyString, css: metricsCss } =
    await createChineseCrossPlatformFallbackCss(SOURCE_FONT, " lxgw");

  const fontFamily = [
    `"${FONT_FAMILY}"`,
    fontFamilyString,
    "-apple-system",
    '"PingFang SC"',
    '"Microsoft YaHei"',
    "sans-serif",
  ].join(", ");

  writeFileSync(
    path.join(OUT_DIR, "fonts.css"),
    `${metricsCss}\n${resultCss}\n:root {\n  --font-family-body: ${fontFamily};\n}\n`
  );
  rmSync(resultCssPath, { force: true });
  for (const file of [
    "index.html",
    "index.proto",
    "reporter.bin",
    "metrics.json",
  ]) {
    rmSync(path.join(OUT_DIR, file), { force: true });
  }
  writeFileSync(MANIFEST_PATH, JSON.stringify(fingerprint));
  console.log(`Font subsets built in ${path.relative(ROOT, OUT_DIR)}`);
}
