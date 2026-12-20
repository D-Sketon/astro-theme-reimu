import type { FireworkConfig, PlayerConfig } from "./utils/config";

export type LoaderOptions =
  | string
  | { id?: string; [key: string]: string | number | boolean | undefined };

declare global {
  interface Window {
    __FIREWORK_CONFIG__?: FireworkConfig;
    __REIMU_PLAYER_CONFIG__?: PlayerConfig;
    __reimuThemeInitialized?: boolean;
    __REIMU_POST__?: {
      title: string;
      desc: string;
      cover: string;
      author: string;
      url: string;
    };
    diffY: number;
    loadScript: (
      src: string,
      options: LoaderOptions,
      target?: HTMLElement
    ) => Promise<void>;
    loadCSS: (src: string, options: LoaderOptions) => Promise<void>;
  }
}

export {};
