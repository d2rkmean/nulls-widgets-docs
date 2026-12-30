---
id: nw_badge
title: nw_badge
sidebar_label: nw_badge
---

# `nw_badge`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Indicators</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 4</span></div>

Бейдж-счётчик / точка уведомлений

## Зачем нужен

Миниатюрный счётчик уведомлений или индикатор статуса. Обычно накладывается в правый верхний угол `nw_icon_button`, чтобы сигнализировать о доступной покупке, непрочитанной награде или готовом Rebirth.

**Типовые сценарии:**
- красный `!` или число доступных апгрейдов поверх кнопки магазина;
- золотой `R` на кнопке Rebirth, когда монет достаточно;
- красная точка `dot` на кнопке ежедневной награды.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_badge` |
| `export_name` | `nw_badge` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_badge.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Круглый бейдж `38×38 px` (`red`, `green`, `gold`) с текстом `txt` (`34×24 px`, `16 pt`) либо компактная красная точка `18×18 px` (`dot`). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`red`, `green`, `gold`, `dot`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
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
| `red` | `"red"` | `"red"` |
| `green` | `"green"` | `"green"` |
| `gold` | `"gold"` | `"gold"` |
| `dot` | `"dot"` | `"dot"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_badge_f0.png" alt="nw_badge — nw_badge (red)" /><span><code>nw_badge (red)</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local colors = { "red", "green", "gold", "dot" }
local colorIdx = 1
local count = 3
local BTN_BADGE = 411

local function renderBadge()
    local anim = colors[colorIdx]
    event("updateUIItem", {
        id = 511,
        tomlId = "nw_badge",
        x = 540.0,
        y = 304.0,
        animation = anim,
        texts = {
            { binding = "txt", text = (anim == "dot") and "" or tostring(count) },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_BADGE },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_BADGE then
        count = (count + 1) % 100
        colorIdx = (colorIdx % #colors) + 1
        renderBadge()
    end
end)
server.customInputListeners:add(inputCb)

renderBadge()
```

## Варианты состояний и советы

- Всегда передавайте `animation`: `red`, `green`, `gold` или `dot`.
- В режиме `dot` текстовый биндинг `txt` не отображается — передавайте `""`.
- Для `nw_icon_button` на `(x, y)` хорошо садится смещение `(x + 26, y - 24)`.
