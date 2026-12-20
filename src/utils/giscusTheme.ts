import lightTemplate from "../styles/giscus/giscus_reimu_light.css?raw";
import darkTemplate from "../styles/giscus/giscus_reimu_dark.css?raw";

import { REIMU_CURSOR } from "./config";
import { urlFor } from "./urlFor";

const FONT_IMPORT =
  '@import url("../fonts/lxgw-wenkai-screen/fonts.css");';
const BODY_FONT =
  "'LXGW WenKai Screen',-apple-system,'PingFang SC','Microsoft YaHei',sans-serif";
const CODE_FONT =
  "Menlo,Monaco,Consolas,'Liberation Mono','Courier New',monospace";

const templates = {
  light: lightTemplate,
  dark: darkTemplate,
};

function escapeCssString(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function cursorUrl(path: string): string {
  return `url("${escapeCssString(urlFor(path))}")`;
}

function buildCursorVars(): string {
  if (!REIMU_CURSOR.enable) {
    return "--cursor-default: default;--cursor-pointer: pointer;--cursor-text: text";
  }

  const { default: defaultCursor, pointer, text } = REIMU_CURSOR.cursor;
  return [
    `--cursor-default: ${cursorUrl(defaultCursor)}, auto`,
    `--cursor-pointer: ${cursorUrl(pointer)}, pointer`,
    `--cursor-text: ${cursorUrl(text)}, text`,
  ].join(";");
}

export function generateGiscusTheme(mode: keyof typeof templates): string {
  const cursorVars = buildCursorVars();

  return templates[mode]
    .replace("__GISCUS_FONT_IMPORT__", () => FONT_IMPORT)
    .replace("__GISCUS_CURSOR_VARS__", () => cursorVars)
    .replace("__GISCUS_BODY_FONT__", () => BODY_FONT)
    .replace("__GISCUS_CODE_FONT__", () => CODE_FONT);
}
