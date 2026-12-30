---
id: nw_radio
title: nw_radio
sidebar_label: nw_radio
---

# `nw_radio`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Inputs</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 2</span></div>

Радиокнопка

## Зачем нужен

Элемент группы взаимоисключающего выбора «один из нескольких». Группа формируется на стороне Luau: хранится индекс выбранного варианта, и активной кнопке задаётся `selected`, остальным — `unselected`.

**Типовые сценарии:**
- выбор сложности, карты или модификатора раунда;
- вертикальный список с шагом `48..54 px`;
- выбор качества графики или пресета правил.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_radio` |
| `export_name` | `nw_radio` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_radio.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Круг `38×38 px` (пустой тёмный или синий с белой точкой) + подпись `label` справа (`152×34 px`, `18 pt`, выравнивание влево). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`unselected`, `selected`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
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
| `unselected` | `"unselected"` | `"unselected"` |
| `selected` | `"selected"` | `"selected"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_radio_f0.png" alt="nw_radio — unselected" /><span><code>unselected</code></span></div><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_radio_on.png" alt="nw_radio — selected" /><span><code>selected</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local options = { "Easy Mode", "Normal Mode", "Hard Mode" }
local selectedIdx = 1
local BTN_BASE = 310 -- 311..313

local function renderRadios()
    for i = 1, #options do
        event("updateUIItem", {
            id = 410 + i,
            tomlId = "nw_radio",
            x = 540.0,
            y = 220.0 + (i - 1) * 54.0,
            animation = (selectedIdx == i) and "selected" or "unselected",
            texts = {
                { binding = "label", text = options[i] },
            },
            buttons = {
                { binding = "button", client_input_value = BTN_BASE + i },
            },
        })
    end
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input >= BTN_BASE + 1 and input <= BTN_BASE + #options then
        selectedIdx = input - BTN_BASE
        renderRadios()
    end
end)
server.customInputListeners:add(inputCb)

renderRadios()
```

## Варианты состояний и советы

- Всегда передавайте `animation`: `unselected` или `selected`.
- Текстовый биндинг называется **`label`**.
- Если вариантов ровно 3 и подписи короткие, компактнее будет [nw_segmented_button](/docs/widgets/buttons/nw_segmented_button).
