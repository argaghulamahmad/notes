// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import {site} from './src/site.config.js';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: site.title,
  tagline: site.tagline,
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: site.siteUrl,
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: site.baseUrl,
  trailingSlash: false,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'argaghulamahmad', // Usually your GitHub org/user name.
  projectName: 'notes', // Usually your repo name.

  onBrokenLinks: 'throw',

  plugins: ['./plugins/site-posts'],

  // Mermaid code blocks in MDX are rendered as diagrams.
  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  // KaTeX stylesheet for LaTeX math (remark-math + rehype-katex below).
  // Pinned to the installed katex version; integrity is its SRI hash.
  stylesheets: [
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.css',
      type: 'text/css',
      integrity:
        'sha384-nH0MfJ44wi1dd7w6jinlyBgljjS8EJAh2JBoRad8a3VDw2K69vfaaqm4WnR+gXtA',
      crossorigin: 'anonymous',
    },
  ],

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false, // blog-only site; template docs tutorial removed
        blog: {
          showReadingTime: true,
          blogSidebarCount: 0, // single-column layout, no "Recent posts" sidebar
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: site.features.editPost.enabled
            ? site.features.editPost.url
            : undefined,
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: ['./src/css/custom.css', './src/css/shell.css'],
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true,
        disableSwitch: !site.features.lightAndDarkMode,
      },
      navbar: {
        title: site.title,
        logo: {
          alt: `${site.title} Logo`,
          src: 'img/logo.svg',
        },
        items: [
          {to: '/blog', label: 'Posts', position: 'left'},
          {to: '/tags', label: 'Tags', position: 'left'},
          {to: '/about', label: 'About', position: 'left'},
          ...(site.features.showArchives
            ? [{to: '/archive', label: 'Archives', position: 'left'}]
            : []),
          ...(site.features.search === 'pagefind'
            ? [{to: '/search', label: 'Search', position: 'right'}]
            : []),
          {
            href: site.repoUrl,
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      // Mermaid: wrap long labels instead of letting them run past their box.
      // htmlLabels + wrappingWidth wrap flowchart labels; maxNodeWidth wraps mindmap nodes.
      mermaid: {
        options: {
          flowchart: {
            htmlLabels: true,
            useMaxWidth: true,
            wrappingWidth: 180,
          },
          mindmap: {
            useMaxWidth: true,
            maxNodeWidth: 200,
          },
          quadrantChart: {
            useMaxWidth: true,
            chartWidth: 560,
            chartHeight: 560,
            pointLabelFontSize: 13,
            quadrantLabelFontSize: 15,
          },
        },
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
