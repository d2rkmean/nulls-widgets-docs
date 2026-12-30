---
id: nw_text_caption
title: nw_text_caption
sidebar_label: nw_text_caption
---

# `nw_text_caption`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Typography</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span></div>

Мелкая подпись

## Зачем нужен

Компактная мелкая подпись для вспомогательных пометок, версий, горячих подсказок, координат или подписей под кнопками и иконками эмодзи. Не перетягивает внимание от главных кнопок и заголовков.

**Типовые сценарии:**
- техническая подпись под браузером эмодзи или версией режима;
- короткое примечание над `nw_divider` (например, на `y = 236`);
- подпись «Tap to cycle» или «Step 10%» рядом со слайдером.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_text_caption` |
| `export_name` | `nw_text_caption` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_text_caption.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Текстовое поле `260×28 px`, шрифт `14 pt`, бледно-голубой (`#E3ECFF`), обводка `#111522`, выравнивание по центру (`align = 18`). |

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

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_text_caption.png" alt="nw_text_caption" /><span><code>nw_text_caption</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local BTN_CAP = 1004

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_CAP then
        event("scheduleTasks", {
            tasks = {
                {
                    action = "updateUIItem",
                    tomlId = "nw_snackbar",
                    id = 9900,
                    x = 540.0,
                    y = 108.0,
                    animation = "info",
                    texts = { { binding = "txt", text = "Build v70 — sc/sprays_68.sc" } },
                },
                { action = "removeUIItem", id = 9900, delay = 2.0 },
            },
        })
    end
end)
server.customInputListeners:add(inputCb)

event("updateUIItem", {
    id = 205,
    tomlId = "nw_text_caption",
    x = 540.0,
    y = 236.0,
    texts = {
        { binding = "txt", text = "NullsWidgets v70 · Tap for info" },
    },
    buttons = {
        { binding = "button", client_input_value = BTN_CAP },
    },
})
```

## Варианты состояний и советы

- Поле `260×28 px` компактное: держите текст коротким (до ~28–32 символов).
- Хорошо смотрится в паре с [nw_divider](/docs/widgets/layout/nw_divider) (подпись на `y = 236`, разделитель на `y = 260`).
- Как и другие типографические виджеты, поддерживает клик по `binding = "button"`.
