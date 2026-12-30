---
id: nw_checkbox
title: nw_checkbox
sidebar_label: nw_checkbox
---

# `nw_checkbox`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Inputs</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 3</span></div>

Чекбокс (3 состояния)

## Зачем нужен

Флажок выбора с поддержкой **трёх состояний**: `unchecked`, `checked` и `indeterminate` (частичный выбор). Хорошо подходит для списков независимых опций в окне настроек или фильтров.

**Типовые сценарии:**
- флажки «Sound FX», «Toasts», «Show FPS» в настройках;
- фильтр нескольких категорий предметов;
- «выбрать все» с промежуточным состоянием `indeterminate`.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_checkbox` |
| `export_name` | `nw_checkbox` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_checkbox.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Квадрат `38×38 px` (3 варианта: пустой, зелёный с галочкой, жёлтый с минусом) + подпись `label` справа (`152×34 px`, `18 pt`, выравнивание влево). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`unchecked`, `checked`, `indeterminate`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
:::

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `label` | `"label"` | Текстовая подпись рядом с контролом |
| `self` | `""` | Корневой объект клипа (для кликабельности) |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `button` | `""` |

### `animations`

| Состояние (`animation`) | `start` | `end` |
|---|---|---|
| `unchecked` | `"unchecked"` | `"unchecked"` |
| `checked` | `"checked"` | `"checked"` |
| `indeterminate` | `"indeterminate"` | `"indeterminate"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_checkbox_f0.png" alt="nw_checkbox — unchecked" /><span><code>unchecked</code></span></div><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_checkbox_on.png" alt="nw_checkbox — checked" /><span><code>checked</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local states = { "unchecked", "checked", "indeterminate" }
local cbIdx = 1
local BTN_CB = 303

local function renderCheckbox()
    local st = states[cbIdx]
    event("updateUIItem", {
        id = 403,
        tomlId = "nw_checkbox",
        x = 540.0,
        y = 304.0,
        animation = st,
        texts = {
            { binding = "label", text = st },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_CB },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_CB then
        cbIdx = (cbIdx % #states) + 1
        renderCheckbox()
    end
end)
server.customInputListeners:add(inputCb)

renderCheckbox()
```

## Варианты состояний и советы

- Всегда передавайте `animation`: `unchecked`, `checked` или `indeterminate`.
- Текстовый биндинг называется **`label`**.
- Для взаимоисключающего выбора «1 из N» используйте [nw_radio](/docs/widgets/inputs/nw_radio).
