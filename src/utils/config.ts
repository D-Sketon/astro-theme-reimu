import type { APlayerOptions } from "aplayer";
import type { FireworkOptions } from "mouse-firework";

import config from "../config";

export interface SiteConfig {
  title: string;
  subtitle: string;
  description: string;
  keywords: string | string[];
  author: string;
  language: string;
}

export interface FooterConfig {
  since: number;
  powered: boolean;
  count: boolean;
  busuanzi: boolean;
  icp?: {
    icpnumber: string;
    beian: string;
    recordcode: string;
  }
  moe_icp?: {
    icpnumber: string;
  }
}

export interface AnalyticsConfig {
  baidu_analytics: string | false;
  google_analytics: string | false;
  clarity: string | false;
}

export interface SocialConfig {
  email?: string;
  github?: string;
  google?: string;
  twitter?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  pinterest?: string;
  youtube?: string;
  vimeo?: string;
  flickr?: string;
  dribbble?: string;
  behance?: string;
  bilibili?: string;
  weibo?: string;
  zhihu?: string;
  reddit?: string;
  tumblr?: string;
  medium?: string;
  deviantart?: string;
  bluesky?: string;
  mastodon?: string;
  tiktok?: string;
  weixin?: string;
  qq?: string;
  keybase?: string;
  stackoverflow?: string;
  telegram?: string;
  discord?: string;
  steam?: string;
}

export interface ValineConfig {
  enable: boolean;
  appId: string;
  appKey: string;
  pageSize: number;
  avatar: string;
  lang: string;
  placeholder: string;
  guest_info: string;
  recordIP: boolean;
  highlight: boolean;
  visitor: boolean;
  serverURLs: string;
}

export interface WalineConfig {
  enable: boolean;
  serverURL: string;
  lang: string;
  locale: Record<string, string>;
  emoji: string[];
  meta: string[];
  requiredMeta: string[];
  wordLimit: number;
  pageSize: number;
  pageview: boolean;
}

export interface GitalkConfig {
  enable: boolean;
  clientID: string;
  clientSecret: string;
  repo: string;
  owner: string;
  admin: string[];
}

export interface GiscusConfig {
  enable: boolean;
  repo: string;
  repoId: string;
  category: string;
  categoryId: string;
  mapping: string;
  strict: number | string;
  reactionsEnabled: number | string;
  emitMetadata: number | string;
  inputPosition: string;
  lang?: string;
  theme?: {
    light?: string;
    dark?: string;
  };
}

export interface UtterancesConfig {
  enable: boolean;
  repo: string;
  issue_term: string;
  theme: string;
}

export interface TwikooConfig {
  enable: boolean;
  envId: string;
  region: string;
}

export interface DisqusConfig {
  enable: boolean;
  shortname: string;
  count: boolean;
}

export interface FriendConfig {
  name: string;
  avatar: string;
  url: string;
  desc: string;
  badge?: string;
  remark?: string;
}

export interface CopyrightConfig {
  enable: boolean;
  content: {
    author: boolean;
    link: boolean;
    title: boolean;
    date: boolean;
    updated: boolean;
    license: boolean;
    license_type: string;
  };
}

export interface PreloaderConfig {
  enable: boolean;
  text: string;
  rotate: boolean;
}

export interface ReimuCursorConfig {
  enable: boolean;
  cursor: {
    default: string;
    pointer: string;
    text: string;
  };
}

export interface SidebarConfig {
  position: "left" | "right";
  avatar: string;
}

export interface MetingOptions {
  id?: string | number;
  server?: string;
  type?: string;
  auto?: string;
  auth?: string;
}

export interface MetingConfig {
  enable: boolean;
  meting_api?: string;
  options: MetingOptions;
}

export interface PlayerConfig {
  disable_on_mobile: boolean;
  position: "before_sidebar" | "after_sidebar" | "after_widget";
  aplayer: {
    enable: boolean;
    options: APlayerOptions;
  };
  meting?: MetingConfig;
}

export interface MenuConfig {
  name: string;
  url: string;
}

export interface BannerSrcSetConfig {
  enable: boolean;
  srcset: {
    src: string;
    media: string;
  }[];
}

export interface FireworkConfig {
  enable: boolean;
  disable_on_mobile: boolean;
  options: FireworkOptions;
}

export interface HomeCategoriesConfig {
  enable: boolean;
  content: {
    categories: string;
    cover?: string;
  }[];
}

export interface TriangleBadgeConfig {
  enable: boolean;
  type: string;
  link: string;
}

export interface OutdateConfig {
  enable: boolean;
  daysAgo: number;
}

export interface SponsorConfig {
  enable: boolean;
  qr?: { name: string; src: string }[];
}

export interface ThemeConfig {
  site: SiteConfig;
  footer: FooterConfig;
  analytics: AnalyticsConfig;
  social: SocialConfig;
  valine: ValineConfig;
  waline: WalineConfig;
  gitalk: GitalkConfig;
  giscus: GiscusConfig;
  utterances: UtterancesConfig;
  twikoo: TwikooConfig;
  disqus: DisqusConfig;
  friend: FriendConfig[];
  copyright: CopyrightConfig;
  preloader: PreloaderConfig;
  sidebar: SidebarConfig;
  player?: PlayerConfig;
  menu: MenuConfig[];
  banner: string;
  banner_srcset: BannerSrcSetConfig;
  firework: FireworkConfig;
  reimu_cursor?: ReimuCursorConfig;
  home_categories: HomeCategoriesConfig;
  widgets: string[];
  triangle_badge: TriangleBadgeConfig;
  outdate: OutdateConfig;
  share: string[];
  sponsor: SponsorConfig;
}

const typedConfig: ThemeConfig = config;

export const SITE = typedConfig.site;
export const FOOTER = typedConfig.footer;
export const ANALYTICS = typedConfig.analytics;
export const SOCIAL = typedConfig.social;
export const VALINE = typedConfig.valine;
export const WALINE = typedConfig.waline;
export const GITALK = typedConfig.gitalk;
export const GISCUS = typedConfig.giscus;
export const UTTERANCES = typedConfig.utterances;
export const TWIKOO = typedConfig.twikoo;
export const DISQUS = typedConfig.disqus;
export const FRIEND = typedConfig.friend;
export const COPYRIGHT = typedConfig.copyright;
export const PRELOADER = typedConfig.preloader;
export const SIDEBAR = typedConfig.sidebar;
const DEFAULT_METING: MetingConfig = {
  enable: false,
  meting_api: "",
  options: {
    id: "",
    server: "netease",
    type: "playlist",
    auto: "",
  },
};

const DEFAULT_PLAYER: PlayerConfig = {
  disable_on_mobile: false,
  position: "before_sidebar",
  aplayer: {
    enable: false,
    options: {
      audio: [],
      fixed: false,
      autoplay: false,
      loop: "all",
      order: "list",
      preload: "auto",
      volume: 0.7,
      mutex: true,
      listFolded: false,
    },
  },
  meting: DEFAULT_METING,
};

export const PLAYER: PlayerConfig = {
  ...DEFAULT_PLAYER,
  ...(typedConfig.player ?? {}),
  aplayer: {
    ...DEFAULT_PLAYER.aplayer,
    ...typedConfig.player?.aplayer,
    options: {
      ...DEFAULT_PLAYER.aplayer.options,
      ...typedConfig.player?.aplayer?.options,
    },
  },
  meting: {
    ...DEFAULT_METING,
    ...typedConfig.player?.meting,
    options: {
      ...DEFAULT_METING.options,
      ...typedConfig.player?.meting?.options,
    },
  },
};
export const WIDGETS = typedConfig.widgets;
export const MENU = typedConfig.menu;
export const BANNER = typedConfig.banner;
export const BANNER_SRCSET = typedConfig.banner_srcset;
export const FIREWORK = typedConfig.firework;
export const REIMU_CURSOR = typedConfig.reimu_cursor ?? {
  enable: false,
  cursor: {
    default: "/images/cursor/reimu-cursor-default.png",
    pointer: "/images/cursor/reimu-cursor-pointer.png",
    text: "/images/cursor/reimu-cursor-text.png",
  },
};
export const HOME_CATEGORIES = typedConfig.home_categories;
export const TRIANGLE_BADGE = typedConfig.triangle_badge;
export const OUTDATE = typedConfig.outdate;
export const SHARE = typedConfig.share;
export const SPONSOR = typedConfig.sponsor;

export const COMMENT_ENABLED = {
  valine: VALINE.enable && Boolean(VALINE.appId) && Boolean(VALINE.appKey),
  waline: WALINE.enable && Boolean(WALINE.serverURL),
  gitalk: GITALK.enable,
  giscus: GISCUS.enable,
  twikoo: TWIKOO.enable && Boolean(TWIKOO.envId),
  disqus: DISQUS.enable && Boolean(DISQUS.shortname),
  utterances: UTTERANCES.enable,
};

let _BASE_URL = import.meta.env.BASE_URL;
// normalize BASE_URL, make sure it starts with '/' and does not end with '/'
if (_BASE_URL.endsWith("/")) {
  _BASE_URL = _BASE_URL.slice(0, -1);
}
if (!_BASE_URL.startsWith("/")) {
  _BASE_URL = `/${_BASE_URL}`;
}
export const BASE_URL = _BASE_URL;

export const SITE_URL = import.meta.env.SITE.endsWith("/")
  ? import.meta.env.SITE.slice(0, -1)
  : import.meta.env.SITE;
