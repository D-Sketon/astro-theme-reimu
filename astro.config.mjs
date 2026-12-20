import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { satteriKatex } from 'satteri-katex';
import astroExpressiveCode from 'astro-expressive-code';
import { pluginCollapsibleSections } from '@expressive-code/plugin-collapsible-sections';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import icon from "astro-icon";
import mermaid from 'astro-mermaid';

import { satteriLazyLoadImage } from './src/plugins/lazyLoadImage.mjs';
import { satteriTableWrapper } from './src/plugins/tableWrapper.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://example.com',
  compressHTML: true,
  markdown: {
    processor: satteri({
      features: { math: true, rawHtml: true },
      mdastPlugins: [satteriKatex()],
      hastPlugins: [satteriLazyLoadImage(), satteriTableWrapper()],
    }),
    syntaxHighlight: false
  },
  integrations: [mermaid({ autoTheme: true, enableLog: false }), astroExpressiveCode({
    // You can use any of the themes bundled with Shiki by name,
    // specify a path to JSON theme file, or pass an instance
    // of the `ExpressiveCodeTheme` class here:
    themes: ['github-light', 'github-dark'],
    useDarkModeMediaQuery: false,
    themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
    shiki: {
      // You can pass additional plugin options here,
      // e.g. to load custom language grammars:
      langs: [
        // import('./some-exported-grammar.mjs'),
        // JSON.parse(fs.readFileSync('./some-json-grammar.json', 'utf-8'))
      ]
    },
    plugins: [pluginCollapsibleSections(), pluginLineNumbers()]
  }), mdx(), sitemap(), icon()],
  vite: {
    build: {
      cssTarget: ['chrome117', 'edge117', 'firefox121', 'safari16.4', 'ios16.4'],
    },
  }
});