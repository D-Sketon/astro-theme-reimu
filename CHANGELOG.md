## 0.5.0

**2026-12-20**

### 修复

- 修复站内跳转后图片墙、标签页、分享、侧边栏目录、热力图及鼠标特效等交互可能重复初始化或失效的问题
- 修复 Mermaid 图表在切换主题时重复渲染和闪烁的问题
- 修复站内跳转时加载动画重复显示的问题
- 修复侧边栏目录在标题锚点缺失时高亮错位的问题
- 修复分类、标签名称包含特殊字符时链接无法正确访问的问题
- 修复 Waline 评论在未配置服务器地址时仍被加载的问题
- 修复快速重复点击微信分享时可能重复生成分享图的问题
- 修复文章未设置摘要时分享描述为空的问题
- 修复配置对象未进行类型约束导致的 TypeScript 类型错误
- 修复暗色模式下首页偶数文章卡片缺少卡片阴影的问题
- 修复暗色模式下社交栏 X 图标不可见的问题
- 修复搜索输入框与微信分享卡片未继承站点正文字体的问题
- 修复顶部导航菜单点击图标无法跳转的问题

### 特性

- 主题切换支持在自动、浅色、深色模式间循环，并支持多标签页同步主题状态
- 分类页和标签页补全分页导航，每页显示 10 篇文章
- HeatMapCard 支持在同一页面渲染多个实例
  ```mdx
  <HeatMapCard />
  <HeatMapCard levelStandard="1000,5000,10000" />
  ```
- 新增灵梦鼠标指针支持，可通过 `reimu_cursor` 配置项启用并自定义光标图片
  ```typescript
  export default {
    reimu_cursor: {
      enable: true,
      cursor: {
        default: "/images/cursor/reimu-cursor-default.png",
        pointer: "/images/cursor/reimu-cursor-pointer.png",
        text: "/images/cursor/reimu-cursor-text.png",
      },
    },
  };
  ```
- Giscus 评论区支持 Reimu 自定义明暗主题，并支持通过 `giscus.theme` 自定义主题、`giscus.lang` 配置语言；主题 CSS 在构建期根据光标配置生成，主题 CSS 不满足 CORS 时自动回退 GitHub 内置主题
  ```typescript
  export default {
    giscus: {
      lang: "zh-CN",
      theme: {
        light: "", // 留空使用内置 Reimu 浅色主题
        dark: "", // 留空使用内置 Reimu 深色主题
      },
    },
  };
  ```
- FriendCard 支持 `standard`、`compact`、`detailed` 三种展示样式，并支持友链 `badge`、`remark` 字段
  ```mdx
  <FriendCard />
  <FriendCard variant="compact" />
  <FriendCard variant="detailed" />
  ```
  ```typescript
  export default {
    friend: [
      {
        name: "Example",
        avatar: "/images/avatar.webp",
        url: "https://example.com",
        desc: "Example site",
        badge: "Friend",
        remark: "Met via GitHub",
      },
    ],
  };
  ```
- 新增 Waline、Valine、Gitalk 评论正文公共 Markdown 样式
- 社交链接补充 Bluesky、Mastodon、TikTok、微信、QQ 图标配色，Twitter 图标更新为 X
- 支持通过文章 Front Matter 的 `sticky` 字段将文章置顶到首页，并在首页卡片显示置顶标记
  ```yaml
  ---
  sticky: true
  ---
  ```
  `sticky` 仅影响首页排序，归档、分类、标签等列表仍按发布时间排序。
- 新增基于 APlayer 的音乐播放器支持，支持通过音频列表或 Meting API 加载歌曲，可配置侧边栏位置或固定展示以及移动端禁用，并在站内页面切换时保持播放不中断
  ```typescript
  export default {
    player: {
      disable_on_mobile: false,
      position: "before_sidebar", // before_sidebar / after_sidebar / after_widget
      aplayer: {
        enable: true,
        options: {
          audio: [
            {
              name: "Song",
              artist: "Artist",
              url: "/music/song.mp3",
              cover: "/music/cover.jpg",
              lrc: "/music/song.lrc",
            },
          ],
          fixed: false,
          // lrcType: 0, // 可选，APlayer 默认 0，Meting 默认 3
        },
      },
      meting: {
        enable: false, // 需同时启用 aplayer.enable
        meting_api: "", // 自定义 Meting API，留空使用默认 API
        options: {
          id: "",
          server: "netease",
          type: "playlist",
          auto: "",
        },
      },
    },
  };
  ```
  `fixed: true` 时固定在页面中，否则按 `position` 显示在侧边栏；启用 `meting.enable` 后会通过 API 加载歌单并覆盖 `audio`。完整配置见 README 的音乐播放器章节。

### 性能优化

- 优化文章头图预加载策略，避免移动端提前下载大尺寸图片
- 友情链接头像启用懒加载和异步解码
- 图片墙改为 CSS 自适应布局，缩放时不再重建图片节点，减少闪烁和布局跳动
- 合并文章数据查询与阅读统计，减少重复计算，提升构建效率
- Mermaid 改为按需加载，无图文章页初始 JS 降至约 52KB

### 重构

- 升级至 Astro v7，Node.js 最低版本要求提升至 22.23.4
- Markdown/MDX 处理器迁移至 Sätteri，KaTeX 与图片懒加载改用 Sätteri 插件，并新增表格横向滚动 wrapper 插件，Mermaid 改用 `astro-mermaid`
- 移除 React 运行时与 FontAwesome React 依赖，搜索、主题切换、回到顶部等交互改用 Astro 原生组件与脚本实现；文章页初始 JS 减少约 25%
- 清理配置与 i18n 类型定义、React 遗留样式和文档说明
- 主题配置改用 `satisfies ThemeConfig` 进行类型校验
- 同步 Hexo 最新样式细节：更新全局阴影与暗色变量、AOS 动画幅度、主内容宽度、`h4` 字号、代码块卡片阴影及搜索/分享/赞助/侧边栏/回到顶部/移动端样式与过渡

---

### Fixes

- Fixed interactions such as gallery, tabs, share buttons, sidebar TOC, heatmaps, and mouse fireworks potentially being initialized repeatedly or breaking after client-side navigation
- Fixed Mermaid diagrams re-rendering and flickering when switching themes
- Fixed loading animation reappearing during client-side navigation
- Fixed sidebar TOC highlighting when heading anchors are missing
- Fixed category and tag URLs not working correctly when names contain special characters
- Fixed Waline comments loading even when no server URL is configured
- Fixed duplicate WeChat share images being generated on rapid repeated clicks
- Fixed empty share descriptions when posts have no excerpt
- Fixed TypeScript type errors caused by untyped theme configuration
- Fixed missing card shadows on even home post cards in dark mode
- Fixed invisible X icon in the social sidebar in dark mode
- Fixed search input and WeChat share card not inheriting the site body font
- Fixed clicking the header navigation icon not navigating

### Features

- Theme toggle now cycles through auto, light, and dark modes and syncs theme state across tabs
- Added pagination controls to category and tag pages, showing 10 posts per page
- Added support for multiple HeatMapCard instances on the same page
  ```mdx
  <HeatMapCard />
  <HeatMapCard levelStandard="1000,5000,10000" />
  ```
- Added Reimu cursor support, configurable via `reimu_cursor` with custom cursor images
  ```typescript
  export default {
    reimu_cursor: {
      enable: true,
      cursor: {
        default: "/images/cursor/reimu-cursor-default.png",
        pointer: "/images/cursor/reimu-cursor-pointer.png",
        text: "/images/cursor/reimu-cursor-text.png",
      },
    },
  };
  ```
- Added Reimu custom light/dark themes for Giscus, configurable via `giscus.theme` and `giscus.lang`, with theme CSS generated at build time from the cursor configuration and automatic fallback to GitHub built-in themes when CORS headers are unavailable
  ```typescript
  export default {
    giscus: {
      lang: "zh-CN",
      theme: {
        light: "", // Leave empty to use the built-in Reimu light theme
        dark: "", // Leave empty to use the built-in Reimu dark theme
      },
    },
  };
  ```
- Added `standard`, `compact`, and `detailed` styles for FriendCard, along with optional `badge` and `remark` fields
  ```mdx
  <FriendCard />
  <FriendCard variant="compact" />
  <FriendCard variant="detailed" />
  ```
  ```typescript
  export default {
    friend: [
      {
        name: "Example",
        avatar: "/images/avatar.webp",
        url: "https://example.com",
        desc: "Example site",
        badge: "Friend",
        remark: "Met via GitHub",
      },
    ],
  };
  ```
- Added shared Markdown body styles for Waline, Valine, and Gitalk comments
- Added Bluesky, Mastodon, TikTok, WeChat, and QQ icon colors, and updated the Twitter icon to X
- Added support for pinning posts to the home page via the `sticky` front matter field, with a sticky badge on home post cards
  ```yaml
  ---
  sticky: true
  ---
  ```
  `sticky` only affects home page ordering; archives, categories, tags, and other lists remain ordered by publication date.
- Added APlayer-based music player support with audio lists or Meting API playlists, configurable sidebar position or fixed display, and mobile disabling, while keeping playback uninterrupted across client-side navigation
  ```typescript
  export default {
    player: {
      disable_on_mobile: false,
      position: "before_sidebar", // before_sidebar / after_sidebar / after_widget
      aplayer: {
        enable: true,
        options: {
          audio: [
            {
              name: "Song",
              artist: "Artist",
              url: "/music/song.mp3",
              cover: "/music/cover.jpg",
              lrc: "/music/song.lrc",
            },
          ],
          fixed: false,
          // lrcType: 0, // Optional; defaults to 0 for APlayer and 3 for Meting
        },
      },
      meting: {
        enable: false, // Requires aplayer.enable
        meting_api: "", // Custom Meting API; blank uses the default API
        options: {
          id: "",
          server: "netease",
          type: "playlist",
          auto: "",
        },
      },
    },
  };
  ```
  With `fixed: true` the player is fixed on the page; otherwise it appears in the sidebar at the configured `position`. When `meting.enable` is enabled, playlists are loaded through the API and override `audio`. See the music player section in README.en.md for the full configuration.

### Performance

- Optimized post banner preloading to avoid downloading large desktop images on mobile
- Enabled lazy loading and async decoding for friend card avatars
- Reworked the gallery with responsive CSS layout so resizing no longer rebuilds image nodes, reducing flicker and layout shift
- Consolidated post queries and reading statistics to reduce duplicate computation and speed up builds
- Made Mermaid load on demand; initial JavaScript on pages without diagrams dropped to about 52KB

### Refactor

- Upgraded to Astro v7 and raised the minimum Node.js requirement to 22.23.4
- Migrated the Markdown/MDX pipeline to Sätteri, using `satteri-katex` for math, a small Sätteri HAST plugin for lazy-loaded images, a Sätteri HAST plugin for table horizontal-scroll wrappers, and `astro-mermaid` for diagrams
- Removed React runtime and FontAwesome React dependencies by migrating search, theme toggle, back-to-top, and other interactions to native Astro components and scripts; initial JavaScript on post pages decreased by about 25%
- Cleaned up config and i18n typings, leftover React styles, and documentation references
- Typed theme configuration with `satisfies ThemeConfig`
- Synced the latest Hexo style details, including global shadows and dark variables, AOS animation amplitude, main content width, `h4` size, code block card shadows, and styles/transitions for search, share, sponsor, sidebar, back-to-top, and mobile details

## 0.4.2

**2026-03-06**

### 修复

- 修复文章上一页/下一页未按发布时间排序的问题
- 修复 Utterances 评论 `issue_term` 配置项未生效的问题
- 修复预加载组件未按配置开关渲染的问题
- 修复 Gallery、Tabs、TagRoulette 的 resize 监听清理问题
- 修复 QQ 分享链接未使用动态 URL 的问题

### 特性

- 新增搜索索引 `search.json` 路由，搜索打开时按需加载索引

### 性能优化

- 搜索框改为 `client:idle` 并避免重复加载索引
- 归档列表移除不必要的排序逻辑
- 首页分类与文章封面图启用 `decoding="async"` 和 `fetchpriority="low"` 提升加载效率

### 重构

- 迁移到 Astro v5
- 更新 Node 引擎要求为 >=22.12.0
- 统一使用 `urlFor` 处理组件链接并优化分享脚本 URL 逻辑，修复潜在的双斜杠问题

---

### Fixes

- Fixed prev/next post ordering to follow publication date
- Fixed Utterances `issue_term` configuration not being applied
- Fixed preloader rendering to respect the config toggle
- Fixed resize listener cleanup in Gallery, Tabs, and TagRoulette components
- Fixed QQ share link not using the dynamic URL

### Features

- Added `search.json` index endpoint and on-demand index loading when search opens

### Performance

- Switched SearchBox to `client:idle` and avoided redundant index loads
- Removed unnecessary sorting in archive list rendering
- Enabled `decoding="async"` and `fetchpriority="low"` for home category and post cover images

### Refactor

- Migrated to Astro v5
- Updated Node engine requirement to >=22.12.0
- Standardized component URLs with `urlFor` and optimized ShareScript URL handling to prevent double slashes

## 0.4.1

**2026-01-18**

### 修复

- 修复 mermaid 图表不居中的问题
- 修复侧边栏按钮不能正确高亮的问题
- 修复顶部导航栏按钮热区过小的问题

### 特性

- 搜索弹窗支持通过 `Escape` 键关闭
- frontmatter 新增 `sponsor`、`copyright` 和 `share` 配置项，可单独控制文章是否显示赞助信息、版权声明和分享按钮

---

### Fixes

- Fixed the issue where Mermaid diagrams were not centered
- Fixed the issue where sidebar buttons were not highlighted correctly
- Fixed the issue where the top navigation bar button hotspot area was too small

### Features

- Search popup now supports closing via `Escape` key
- Added `sponsor`, `copyright`, and `share` configuration options in frontmatter to individually control whether articles display sponsorship information, copyright notice, and share buttons

## 0.4.0

**2026-01-17**

### 特性

- 新增鼠标特效支持 (`mouse-firework`)，可通过 `firework` 配置项启用，支持移动端禁用选项
- 新增侧边栏小部件支持 (`widgets`)，支持分类、标签、标签云、归档、最近文章等小部件
- 新增首页分类卡片支持 (`home_categories`)，可展示指定分类及其封面图
- 新增 ICP 备案信息支持，包括工信部备案和萌国 ICP 备案
- 新增三角徽标支持 (`triangle_badge`)，可在页面角落显示 GitHub 等图标
- 新增 Giscus、Utterances、Twikoo、Disqus 评论系统支持
- 新增文章过期提醒功能 (`outdate`)，可自定义过期天数
- 新增文章分享功能 (`share`)，支持微博、QQ、微信、Twitter、Facebook 等平台
- 新增赞助功能 (`sponsor`)，支持展示赞助二维码
- 新增版权声明国际化支持，可自定义显示内容（作者、链接、标题、日期、许可协议等）
- 新增丰富的内置 MDX 组件：
  - `AlertBlockquote` - 警告提示框（支持 info、warning、danger、tip、important 类型）
  - `Details` - 可折叠详情组件
  - `TagRoulette` - 标签轮盘组件
  - `Grid` / `GridCell` - 网格布局组件
  - `Tabs` / `TabItem` - 标签页组件
  - `Gallery` - 照片墙组件
  - `Link` - 内部/外部链接卡片组件
  - `HeatMapCard` - 热力图卡片组件（基于访问量数据）
- 支持在 MDX 文件中展示 Mermaid 流程图，主题自动跟随网站暗色/亮色模式
- 代码块基于 Expressive Code 实现，新增以下功能：
  - 支持行号显示 (via `@expressive-code/plugin-line-numbers`)
  - 支持自动主题切换，代码高亮主题跟随网站暗色/亮色模式
- 头图随机算法改为 Fisher-Yates 洗牌算法，提高随机性和性能
- 新增自定义字体支持，使用 `vite-plugin-font` 自动扫描和优化字体加载

### 重构

- 配置文件从 YAML 格式迁移到 TypeScript 格式，提供更好的类型安全和智能提示
- 图片灯箱从 baguettebox 迁移到 PhotoSwipe
- 移除 Lozad 懒加载库，改用原生 `loading="lazy"`
- 更换默认头图
- 更换默认字体为霞鹜文楷 (LXGWWenKai SC)，提升中文显示效果

---

### Features

- Added mouse firework effects support (`mouse-firework`) configurable via `firework` option with mobile disable capability
- Added sidebar widgets support (`widgets`) including category, tag, tag cloud, archive, and recent posts widgets
- Added home category cards support (`home_categories`) to display specified categories with cover images
- Added ICP filing information support including MIIT filing and Moe ICP filing
- Added triangle badge support (`triangle_badge`) to display GitHub or other icons in page corners
- Added support for Giscus, Utterances, Twikoo, and Disqus comment systems
- Added post outdated warning feature (`outdate`) with customizable expiration days
- Added post sharing feature (`share`) supporting Weibo, QQ, WeChat, Twitter, Facebook, and more platforms
- Added sponsorship feature (`sponsor`) with QR code display support
- Added internationalized copyright notice with customizable content (author, link, title, date, license, etc.)
- Added rich built-in MDX components:
  - `AlertBlockquote` - Alert boxes (supports info, warning, danger, tip, important types)
  - `Details` - Collapsible details component
  - `TagRoulette` - Tag roulette component
  - `Grid` / `GridCell` - Grid layout components
  - `Tabs` / `TabItem` - Tab components
  - `Gallery` - Photo gallery component
  - `Link` - Internal/external link card component
  - `HeatMapCard` - Heatmap card component (based on visit data)
  - `FriendCard` - Friend link card component
- Added support for Mermaid diagrams in MDX files with automatic theme switching for dark/light mode
- Reimplemented code blocks with Expressive Code featuring:
  - Line numbers display (via `@expressive-code/plugin-line-numbers`)
  - Automatic theme switching with syntax highlighting following site dark/light mode
- Improved banner randomization using Fisher-Yates shuffle algorithm for better randomness and performance
- Added custom font support using `vite-plugin-font` for automatic font scanning and optimization

### Refactor

- Migrated configuration files from YAML to TypeScript for better type safety and IntelliSense
- Migrated image lightbox from baguettebox to PhotoSwipe
- Removed Lozad lazy loading library in favor of native `loading="lazy"`
- Updated default banner image
- Changed default font to LXGWWenKai SC for improved Chinese text rendering

## 0.3.0

**2025-12-14**

### 修复

- 修复之前 valine 和 gitalk 评论系统加载错误的问题

### 特性

- 同步 hexo-theme-reimu 样式
- 支持 sidebar 和 toc，可通过 `sidebar` 配置
- 支持 category 分类
- 支持 preloader 加载动画, 可通过 `preload` 配置
- 新增 `banner` 和 `banner_srcset` 配置项，支持文章头图自定义
- 新增 `menu` 配置项，支持自定义导航栏菜单
- waline 评论系统支持自定义 `serverURLs`

---

### Fixes

- Fixed previous issues where the Valine and Gitalk comment systems failed to load correctly .

### Features

- Synced styles from `hexo-theme-reimu`
- Added support for `sidebar` and table of contents (`toc`), configurable via the `sidebar` option
- Added support for post categorization (`category`)
- Added support for `preloader` animation, configurable via the `preload` option
- Introduced new configuration options `banner` and `banner_srcset` for customizing post header images
- Introduced a new `menu` configuration option for customizing navigation bar menus
- Added support for custom `serverURLs` in the Waline comment system

## 0.2.0

**2024-12-07**

### 修复

- 修复部分错误的样式
- 标准化 token 名称和值

### 特性

- 优化蒙层遮罩效果

### 重构

- 将 tabler 替换为 fontawesome 图标库

---

### Fixes

- Fixed some incorrect styles
- Standardized token names and values

### Features

- Optimized the overlay mask effect

### Refactor

- Replaced the `tabler` icon library with `fontawesome`

## 0.1.0

**2024-10-21**

首次发布

---

First release
