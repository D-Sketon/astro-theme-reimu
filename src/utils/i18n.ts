import en from "../languages/en";
import ja from "../languages/ja";
import zhCn from "../languages/zh-cn";
import zhTw from "../languages/zh-tw";

import { SITE } from "./config";

type I18nDictionary = typeof en;
type Language = "en" | "ja" | "zh-cn" | "zh-tw";

const langMap: Record<Language, I18nDictionary> = {
  en,
  ja,
  "zh-cn": zhCn,
  "zh-tw": zhTw,
};

const language = SITE.language.toLowerCase();
const i18n: I18nDictionary =
  language in langMap ? langMap[language as Language] : en;

const lookup = (key: string): unknown => {
  let result: unknown = i18n;
  for (const part of key.split(".")) {
    if (result === null || typeof result !== "object") return undefined;
    result = (result as Record<string, unknown>)[part];
  }
  return result;
};

const format = (value: string, params: string | number, fallback: string) =>
  value.replace("%s", String(params)) || fallback;

export const __ = (key: string): string => {
  const result = lookup(key);
  return typeof result === "string" ? result : key;
};

export const _p = (key: string, params: string | number): string => {
  const result = lookup(key);
  if (typeof result === "string") {
    return format(result, params, key);
  }
  if (result && typeof result === "object") {
    const forms = result as { one?: string; other?: string };
    const template =
      Number(params) <= 1 ? (forms.one ?? forms.other) : forms.other;
    if (template) return format(template, params, key);
  }
  return key;
};

export const getI18n = (): I18nDictionary => i18n;
