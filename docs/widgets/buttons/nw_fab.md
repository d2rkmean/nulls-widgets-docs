---
id: nw_fab
title: nw_fab
sidebar_label: nw_fab
---

# `nw_fab`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Buttons</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 4</span></div>

Круглая Floating Action Button (4 цвета)

## Зачем нужен

Круглая **Floating Action Button** для одного главного быстрого действия на экране (например, быстрая покупка апгрейда, добавление юнита, открытие быстрого меню). Доступны 4 ярких цвета: `green`, `yellow`, `blue`, `red`.

**Типовые сценарии:**
- угловая кнопка быстрого действия в правом нижнем углу (`x = 980.0, y = 452.0`, выше зоны `Exit`);
- быстрый «+1» апгрейд рядом с панелью кликера;
- заметный триггер создания или вызова действия.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_fab` |
| `export_name` | `nw_fab` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_fab.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Круглая кнопка `74×74 px` (объёмная нижняя кромка `7 px`), встроенная иконка `+` и дополнительное текстовое поле `txt` (`54×34 px`, `22 pt`, по умолчанию пустое). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`green`, `yellow`, `blue`, `red`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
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
| `green` | `"green"` | `"green"` |
| `yellow` | `"yellow"` | `"yellow"` |
| `blue` | `"blue"` | `"blue"` |
| `red` | `"red"` | `"red"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_fab_f0.png" alt="nw_fab — nw_fab (green)" /><span><code>nw_fab (green)</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local colors = { "green", "yellow", "blue", "red" }
local colorIdx = 1
local BTN_FAB = 241

local function renderFab()
    event("updateUIItem", {
        id = 341,
        tomlId = "nw_fab",
        x = 980.0,
        y = 452.0,
        animation = colors[colorIdx],
        texts = {
            { binding = "txt", text = "" },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_FAB },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_FAB then
        colorIdx = (colorIdx % #colors) + 1
        renderFab()
    end
end)
server.customInputListeners:add(inputCb)

renderFab()
```

## Варианты состояний и советы

- **Всегда передавайте `animation`**: `green`, `yellow`, `blue` или `red`.
- Иконка `+` всегда рисуется по центру, поэтому в `txt` обычно передают пустую строку `""` (либо короткий символ поверх при желании).
- Учитывайте, что на `x = 980, y = 452` кнопка не пересекается ни с центральной кнопкой, ни с зоной `Exit`.
