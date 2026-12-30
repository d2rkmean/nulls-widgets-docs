---
id: intro
title: Введение в NullsWidgets
sidebar_label: Введение
sidebar_position: 1
---

# NullsWidgets

**NullsWidgets** (`NullsWidgets.NullsBrawlAssets`) — это клиентский мод с набором UI-виджетов в стиле Brawl Stars (по аналогии с Flutter) и готовыми `.ui`-файлами для иконок из `emoji_*.sc`. Пакет предназначен для серверных **Luau-скриптов Null’s Brawl v70**.

## Что входит в пакет

| Параметр | Значение |
|---|---|
| Архив мода | `NullsWidgets.NullsBrawlAssets` |
| Целевой `.sc`-слот | `sc/sprays_68.sc` |
| Оригинальные спреи | Все 40 спреев сезона 68 сохранены |
| Пользовательские виджеты | **30** кликабельных `.ui` с префиксом `nw_*` (7 категорий) |
| Нативные элементы `sc/ui.sc` | **18** прямых ссылок с префиксом `nw_ui_*` |
| Иконки `emoji_*.sc` | **48** `.ui` с префиксом `nw_emoji_*` |
| Шрифт | `Lilita One` с обводкой |
| Версия игры (`@gv`) | `70` |

Внутри ZIP-архива лежат:

- `content.json` и `build/main/content.json` — метаданные мода (`@title`, `@description`, `@author`, `@gv: 70`).
- `icon.png` — иконка мода.
- `sc/sprays_68.sc` — объединённый SC v6.0 с оригинальными спреями и атласом NullsWidgets.
- `toml/*.ui` — 96 файлов определений UI (`30` виджетов + `18` нативных `nw_ui_*` + `48` эмодзи).

## Быстрый старт за 1 минуту

1. [Установите мод](/docs/guide/install-and-coords) и перезапустите Null’s Brawl.
2. Подпишитесь на `InputListener` и отправьте первый виджет через `event("updateUIItem", ...)`:

```lua
local inputCb = createCallback("InputListener", function(index, spec0, input)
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
                    texts = { { binding = "txt", text = "Нажатие обработано!" } },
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
})
```

:::tip Важно про многокадровые клипы
Всегда передавайте `animation` для виджетов, у которых есть несколько кадров (например, `nw_elevated_button`, `nw_switch`, `nw_slider`, `nw_linear_progress`). Иначе клиент начнёт перебирать все кадры каждый тик. Подробности — в разделе [«Кликабельность и грабли»](/docs/guide/clickability-and-gotchas).
:::

## Навигация по документации

| Раздел | О чём он |
|---|---|
| [Установка и координаты](/docs/guide/install-and-coords) | Установка в клиент, сетка `~1080×608`, зона кнопки `Exit` |
| [Кликабельность и грабли](/docs/guide/clickability-and-gotchas) | `InputListener`, `interactive = [""]`, `animation`, смена `tomlId`, очередь `<= 20/сек`, `TextField` |
| [Виджеты (30)](/docs/widgets) | Отдельная страница для каждого `nw_*` с реальным контрактом, превью и Luau-примером |
| [Хелпер `NW`](/docs/helper-lib) | Декларативная Luau-обёртка (`onClick`, `size`, `row`/`column`, очередь, `sentSig`, группы) |
| [Нативные (`sc/ui.sc`)](/docs/native-ui/catalog) | 18 прямых ссылок `nw_ui_*` на встроенные клипы `sc/ui.sc` |
| [Эмодзи (`nw_emoji_*`)](/docs/emojis/catalog) | Контракт `self`, динамическая смена иконок, таблица всех 48 иконок |
| [Примеры кода (6)](/docs/examples/quick-start) | Готовые сценарии: быстрый старт, очередь с coalescing, диалог, настройки, магазин, браузер иконок |

## Превью

![Галерея виджетов NullsWidgets](/img/all_widgets_gallery.png)
