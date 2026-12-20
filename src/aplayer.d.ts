declare module "aplayer" {
  export interface APlayerAudio {
    name?: string;
    title?: string;
    artist?: string;
    author?: string;
    url: string;
    cover?: string;
    pic?: string;
    lrc?: string;
    theme?: string;
  }

  export interface APlayerOptions {
    container?: HTMLElement;
    theme?: string;
    audio?: APlayerAudio[];
    fixed?: boolean;
    autoplay?: boolean;
    loop?: "all" | "one" | "none";
    order?: "list" | "random";
    preload?: "auto" | "metadata" | "none";
    volume?: number;
    mutex?: boolean;
    listFolded?: boolean;
    lrcType?: 0 | 1 | 2 | 3;
    storageName?: string;
    [key: string]: unknown;
  }

  export default class APlayer {
    constructor(options: APlayerOptions);
    destroy(): void;
  }
}
