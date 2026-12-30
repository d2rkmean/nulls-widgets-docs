import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'NullsWidgets',
  tagline:
    '30 UI-виджетов в стиле Brawl Stars и каталог иконок emoji_*.sc для серверных Luau-скриптов Null’s Brawl v70',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  url: 'https://d2rkmean.github.io',
  baseUrl: '/nulls-widgets-docs/',
  organizationName: 'd2rkmean',
  projectName: 'nulls-widgets-docs',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/all_widgets_gallery.png',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: false,
      disableSwitch: false,
    },
    navbar: {
      title: 'NullsWidgets',
      logo: {
        alt: 'Логотип NullsWidgets',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'doc',
          docId: 'intro',
          position: 'left',
          label: 'Гайд',
        },
        {
          to: '/docs/widgets',
          position: 'left',
          label: 'Виджеты (30)',
        },
        {
          type: 'doc',
          docId: 'helper-lib',
          position: 'left',
          label: 'Хелпер NW',
        },
        {
          type: 'doc',
          docId: 'native-ui/catalog',
          position: 'left',
          label: 'sc/ui.sc (18)',
        },
        {
          type: 'doc',
          docId: 'emojis/catalog',
          position: 'left',
          label: 'Эмодзи (48)',
        },
        {
          to: '/docs/examples/quick-start',
          position: 'left',
          label: 'Примеры (6)',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Документация',
          items: [
            {
              label: 'Введение',
              to: '/docs/intro',
            },
            {
              label: 'Хелпер NW',
              to: '/docs/helper-lib',
            },
            {
              label: 'Установка и координаты',
              to: '/docs/guide/install-and-coords',
            },
            {
              label: 'Кликабельность и грабли',
              to: '/docs/guide/clickability-and-gotchas',
            },
          ],
        },
        {
          title: 'Каталог',
          items: [
            {
              label: 'Все 30 виджетов',
              to: '/docs/widgets',
            },
            {
              label: 'Нативные (sc/ui.sc)',
              to: '/docs/native-ui/catalog',
            },
            {
              label: 'Эмодзи (nw_emoji_*)',
              to: '/docs/emojis/catalog',
            },
          ],
        },
        {
          title: 'Примеры Luau',
          items: [
            {
              label: 'Быстрый старт',
              to: '/docs/examples/quick-start',
            },
            {
              label: 'Очередь и дедупликация',
              to: '/docs/examples/queue-and-dedupe',
            },
          ],
        },
      ],
      copyright: `NullsWidgets · Клиентский мод для Null’s Brawl v70`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['lua', 'bash', 'toml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
