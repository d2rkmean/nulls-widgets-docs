---
id: nw_text_title
title: nw_text_title
sidebar_label: nw_text_title
---

# `nw_text_title`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Typography</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span></div>

Крупный заголовок

## Зачем нужен

Крупный заголовок в стиле Brawl Stars для названий экранов, режимов, волн, раундов и главных баннеров (например, «SHOP», «ROUND 3», «VICTORY!»). Благодаря крупному кеглю `32 pt` и тёмной обводке `#111522` хорошо читается на любом фоне арены.

**Типовые сценарии:**
- заголовок меню или стартового экрана;
- крупный номер волны / фазы события вверху экрана;
- название блока над рядом кнопок или карточек.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_text_title` |
| `export_name` | `nw_text_title` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_text_title.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Текстовое поле `380×54 px`, шрифт `32 pt`, белый (`#FFFFFF`), обводка `#111522`, выравнивание по центру (`align = 18`). |

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `txt` | `"txt"` | Основное текстовое поле |
| `self` | `""` | Корневой объект клипа (для кликабельности) |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `button` | `""` |

### `animations`

Анимаций нет — поле `animation` в `updateUIItem` можно не передавать.


## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_text_title.png" alt="nw_text_title" /><span><code>nw_text_title</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local round = 1
local BTN_TITLE = 1002

local function renderTitle()
    event("updateUIItem", {
        id = 201,
        tomlId = "nw_text_title",
        x = 540.0,
        y = 145.0,
        texts = {
            { binding = "txt", text = "ROUND " .. tostring(round) },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_TITLE },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_TITLE then
        round = round + 1
        renderTitle()
    end
end)
server.customInputListeners:add(inputCb)

renderTitle()
```

## Варианты состояний и советы

- Оптимально держать длину строки до 16–20 символов, чтобы она не сжималась в области `380×54 px`.
- Если нужен переливающийся акцентный заголовок, используйте [nw_text_gradient](/docs/widgets/typography/nw_text_gradient).
- В паре с [nw_text_subtitle](/docs/widgets/typography/nw_text_subtitle) хорошо работает вертикальный шаг `45..52 px` (например, `y = 145` и `y = 196`).
