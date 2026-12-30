import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    'helper-lib',
    {
      type: 'category',
      label: 'Руководство',
      collapsed: false,
      items: [
        'guide/install-and-coords',
        'guide/clickability-and-gotchas',
      ],
    },
    {
      type: 'category',
      label: 'Виджеты (30)',
      collapsed: false,
      link: {
        type: 'generated-index',
        title: 'Каталог виджетов NullsWidgets',
        description:
          'Все 30 кликабельных виджетов в стиле Brawl Stars (слот sc/sprays_68.sc), разложенные по 7 категориям.',
        slug: '/widgets',
      },
      items: [
        {
          type: 'category',
          label: 'Typography',
          items: [
            'widgets/typography/nw_text',
            'widgets/typography/nw_text_title',
            'widgets/typography/nw_text_subtitle',
            'widgets/typography/nw_text_caption',
            'widgets/typography/nw_text_gradient',
          ],
        },
        {
          type: 'category',
          label: 'Layout',
          items: [
            'widgets/layout/nw_container',
            'widgets/layout/nw_container_outlined',
            'widgets/layout/nw_card',
            'widgets/layout/nw_app_bar',
            'widgets/layout/nw_nav_bar',
            'widgets/layout/nw_divider',
            'widgets/layout/nw_dialog',
          ],
        },
        {
          type: 'category',
          label: 'Buttons',
          items: [
            'widgets/buttons/nw_elevated_button',
            'widgets/buttons/nw_outlined_button',
            'widgets/buttons/nw_text_button',
            'widgets/buttons/nw_icon_button',
            'widgets/buttons/nw_fab',
            'widgets/buttons/nw_segmented_button',
          ],
        },
        {
          type: 'category',
          label: 'Inputs',
          items: [
            'widgets/inputs/nw_switch',
            'widgets/inputs/nw_checkbox',
            'widgets/inputs/nw_radio',
            'widgets/inputs/nw_chip',
            'widgets/inputs/nw_stepper',
            'widgets/inputs/nw_slider',
          ],
        },
        {
          type: 'category',
          label: 'Indicators',
          items: [
            'widgets/indicators/nw_linear_progress',
            'widgets/indicators/nw_circular_loader',
            'widgets/indicators/nw_badge',
            'widgets/indicators/nw_avatar',
          ],
        },
        {
          type: 'category',
          label: 'Feedback',
          items: ['widgets/feedback/nw_snackbar'],
        },
        {
          type: 'category',
          label: 'Composite',
          items: ['widgets/composite/nw_list_tile'],
        },
      ],
    },
    {
      type: 'category',
      label: 'Нативные (sc/ui.sc)',
      collapsed: false,
      items: ['native-ui/catalog'],
    },
    {
      type: 'category',
      label: 'Эмодзи',
      collapsed: false,
      items: ['emojis/catalog'],
    },
    {
      type: 'category',
      label: 'Примеры кода',
      collapsed: false,
      items: [
        'examples/quick-start',
        'examples/queue-and-dedupe',
        'examples/modal-dialog',
        'examples/settings-panel',
        'examples/shop-list',
        'examples/emoji-browser',
      ],
    },
  ],
};

export default sidebars;
