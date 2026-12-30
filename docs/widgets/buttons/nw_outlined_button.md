---
id: nw_outlined_button
title: nw_outlined_button
sidebar_label: nw_outlined_button
---

# `nw_outlined_button`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Buttons</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 3</span></div>

Контурная кнопка

## Зачем нужен

Второстепенная кнопка с цветным контуром и спокойной тёмной заливкой. Не перебивает главную 3D-кнопку `nw_elevated_button`, но при этом остаётся чёткой и удобной для нажатия.

**Типовые сценарии:**
- пара навигационных кнопок `< PREV` (`yellow`) и `NEXT >` (`blue`) в браузере иконок;
- кнопка «Отмена» или «Назад» рядом с яркой основной кнопкой;
- альтернативные действия в карточках.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_outlined_button` |
| `export_name` | `nw_outlined_button` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_outlined_button.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Контурная кнопка `180×56 px` (тёмная полупрозрачная заливка `#141C2EE8` + рамка `5 px`), текст `160×36 px` (`19 pt`). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`blue`, `yellow`, `disabled`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
:::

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

| Состояние (`animation`) | `start` | `end` |
|---|---|---|
| `blue` | `"blue"` | `"blue"` |
| `yellow` | `"yellow"` | `"yellow"` |
| `disabled` | `"disabled"` | `"disabled"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_outlined_button_f0.png" alt="nw_outlined_button — nw_outlined_button (blue)" /><span><code>nw_outlined_button (blue)</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local states = { "blue", "yellow", "disabled" }
local idx = 1
local BTN_OUT = 207

local function renderOutlinedBtn()
    local anim = states[idx]
    event("updateUIItem", {
        id = 307,
        tomlId = "nw_outlined_button",
        x = 540.0,
        y = 304.0,
        animation = anim,
        texts = {
            { binding = "txt", text = string.upper(anim) },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_OUT },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_OUT then
        idx = (idx % #states) + 1
        renderOutlinedBtn()
    end
end)
server.customInputListeners:add(inputCb)

renderOutlinedBtn()
```

## Варианты состояний и советы

- Доступны 3 варианта: `blue`, `yellow`, `disabled` — всегда передавайте один из них в `animation`.
- Хорошо встаёт в пару на одной линии с шагом `220 px` (`x = 430` и `x = 650`).
- Логику отключения `disabled` реализуйте на сервере.
