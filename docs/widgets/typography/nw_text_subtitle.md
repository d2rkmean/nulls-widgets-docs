---
id: nw_text_subtitle
title: nw_text_subtitle
sidebar_label: nw_text_subtitle
---

# `nw_text_subtitle`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Typography</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span></div>

Подзаголовок

## Зачем нужен

Вторичный заголовок слегка приглушённого голубоватого оттенка `#CFE0FF`. Визуально отделяет пояснение или подсекцию от основного белого заголовка `nw_text_title`, сохраняя фирменный контраст Brawl Stars.

**Типовые сценарии:**
- подзаголовок под `nw_text_title` или `nw_text_gradient`;
- название группы настроек («Audio & Controls», «Difficulty»);
- строка статуса под прогресс-баром.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_text_subtitle` |
| `export_name` | `nw_text_subtitle` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_text_subtitle.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Текстовое поле `320×34 px`, шрифт `18 pt`, светло-голубой (`#CFE0FF`), обводка `#111522`, выравнивание по центру (`align = 18`). |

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

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_text_subtitle.png" alt="nw_text_subtitle" /><span><code>nw_text_subtitle</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local tips = {
    "Нажми, чтобы сменить подсказку",
    "Используй очередь <= 10/сек",
    "Зона Exit: y = 502..552",
}
local tipIdx = 1
local BTN_SUB = 1003

local function renderSubtitle()
    event("updateUIItem", {
        id = 203,
        tomlId = "nw_text_subtitle",
        x = 540.0,
        y = 196.0,
        texts = {
            { binding = "txt", text = tips[tipIdx] },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_SUB },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_SUB then
        tipIdx = (tipIdx % #tips) + 1
        renderSubtitle()
    end
end)
server.customInputListeners:add(inputCb)

renderSubtitle()
```

## Варианты состояний и советы

- Цвет `#CFE0FF` отлично сочетается с тёмными панелями [nw_container](/docs/widgets/layout/nw_container) и [nw_card](/docs/widgets/layout/nw_card).
- Для совсем мелкого технического текста или ID лучше взять [nw_text_caption](/docs/widgets/typography/nw_text_caption).
- Если подпись не должна реагировать на клик, поле `buttons` в `updateUIItem` можно опустить.
