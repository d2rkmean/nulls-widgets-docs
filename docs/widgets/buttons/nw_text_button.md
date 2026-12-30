---
id: nw_text_button
title: nw_text_button
sidebar_label: nw_text_button
---

# `nw_text_button`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Buttons</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span></div>

Плоская текстовая кнопка

## Зачем нужен

Самая лёгкая по визуальному весу кнопка: подходит для действий третьего приоритета («Сбросить», «Подробнее», «Пропустить»), где массивная 3D-рамка будет лишней.

**Типовые сценарии:**
- ссылка-действие под карточкой или формой;
- кнопка «Skip» / «Reset» без перегруза HUD;
- лёгкий кликабельный лейбл на тёмном фоне.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_text_button` |
| `export_name` | `nw_text_button` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_text_button.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Плоская кнопка `160×44 px` (лёгкая полупрозрачная плашка `#FFFFFF20`), жёлтый текст `152×34 px` (`19 pt`, `#FFD84D`, обводка `#111522`). |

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

По умолчанию (`default_animation`): `md`.

Доступные значения: `md`, `sm`, `lg`, `xl`.

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_text_button.png" alt="nw_text_button — nw_text_button" /><span><code>nw_text_button</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local BTN_TEXT = 208

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_TEXT then
        event("scheduleTasks", {
            tasks = {
                {
                    action = "updateUIItem",
                    tomlId = "nw_snackbar",
                    id = 9900,
                    x = 540.0,
                    y = 108.0,
                    animation = "warning",
                    texts = { { binding = "txt", text = "Text button pressed!" } },
                },
                { action = "removeUIItem", id = 9900, delay = 2.0 },
            },
        })
    end
end)
server.customInputListeners:add(inputCb)

event("updateUIItem", {
    id = 308,
    tomlId = "nw_text_button",
    x = 540.0,
    y = 304.0,
    texts = {
        { binding = "txt", text = "DETAILS" },
    },
    buttons = {
        { binding = "button", client_input_value = BTN_TEXT },
    },
})
```

## Варианты состояний и советы

- У виджета нет секции `[animations]` — поле `animation` можно не передавать.
- Жёлтый текст `#FFD84D` хорошо выделяется на тёмных панелях [nw_container](/docs/widgets/layout/nw_container).
- На очень светлом фоне арены лучше использовать [nw_outlined_button](/docs/widgets/buttons/nw_outlined_button).
