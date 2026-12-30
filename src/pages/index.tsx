import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import CodeBlock from '@theme/CodeBlock';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const QUICK_SNIPPET = `local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == 1001 then
        event("scheduleTasks", {
            tasks = {
                {
                    action = "updateUIItem",
                    tomlId = "nw_snackbar",
                    id = 9900,
                    x = 540.0,
                    y = 108.0,
                    animation = "success",
                    texts = { { binding = "txt", text = "Clicked!" } },
                },
                {
                    action = "removeUIItem",
                    id = 9900,
                    delay = 2.0,
                },
            },
        })
    end
end)
server.customInputListeners:add(inputCb)

event("updateUIItem", {
    id = 1,
    tomlId = "nw_elevated_button",
    x = 540.0,
    y = 304.0,
    animation = "green",
    texts = { { binding = "txt", text = "PLAY" } },
    buttons = { { binding = "button", client_input_value = 1001 } },
})`;

function HomepageHeader() {
  const logoUrl = useBaseUrl('/img/logo.png');

  return (
    <header className={styles.heroBanner}>
      <div className="container">
        <div className={styles.heroInner}>
          <img
            src={logoUrl}
            alt="Иконка мода NullsWidgets"
            className={styles.heroLogo}
          />
          <Heading as="h1" className={styles.heroTitle}>
            NullsWidgets
          </Heading>
          <p className={styles.heroSubtitle}>
            Набор из 30 кликабельных UI-виджетов в стиле Brawl Stars и 48
            иконок <code>emoji_*.sc</code> для серверных Luau-скриптов
            Null’s&nbsp;Brawl&nbsp;v70.
          </p>
          <div className={styles.buttons}>
            <Link
              className={clsx('button button--lg', styles.btnPrimary)}
              to="/docs/intro">
              Гайд и виджеты
            </Link>
            <Link
              className={clsx('button button--lg', styles.btnSecondary)}
              to="/docs/examples/quick-start">
              Примеры кода
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const galleryUrl = useBaseUrl('/img/all_widgets_gallery.png');

  return (
    <Layout
      title="NullsWidgets — документация"
      description="UI-виджеты в стиле Brawl Stars и иконки emoji_*.sc для серверных Luau-скриптов Null's Brawl v70">
      <HomepageHeader />
      <main>
        <section className={styles.section}>
          <div className="container">
            <Heading as="h2" className={styles.sectionTitle}>
              Пример: кнопка + тост
            </Heading>
            <div className={styles.codeWrap}>
              <CodeBlock language="lua" title="quick_start.lua">
                {QUICK_SNIPPET}
              </CodeBlock>
            </div>
          </div>
        </section>

        <section className={styles.sectionAlt}>
          <div className="container">
            <Heading as="h2" className={styles.sectionTitle}>
              Галерея виджетов
            </Heading>
            <div className={styles.galleryCard}>
              <img
                src={galleryUrl}
                alt="Галерея виджетов NullsWidgets"
                className={styles.galleryImg}
              />
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
