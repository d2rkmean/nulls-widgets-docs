---
id: nw_segmented_button
title: nw_segmented_button
sidebar_label: nw_segmented_button
---

# `nw_segmented_button`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Buttons</span><span class="nw-pill nw-pill--green">bindings: 6</span><span class="nw-pill nw-pill--green">buttons: 3</span><span class="nw-pill nw-pill--yellow">animations: 3</span></div>

3-сегментный переключатель

## Зачем нужен

Компактный переключатель из 3 взаимоисключающих режимов в одной полосе. Заменяет группу из трёх отдельных радиокнопок, когда варианты короткие (1 слово): «Easy / Norm / Pro», «1x / 2x / 5x», «Day / Night / Auto».

**Типовые сценарии:**
- выбор сложности в настройках;
- переключение режима отображения или скорости симуляции;
- фильтр из 3 категорий в магазине.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_segmented_button` |
| `export_name` | `nw_segmented_button` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_segmented_button.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Корпус `276×52 px` с подвижной синей плашкой `88×42 px`, тремя невидимыми хитбоксами `seg_0..2` (`x = -88 / 0 / +88`) и подписями `txt_0..2` (`84×30 px`, `15 pt`). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`sel_0`, `sel_1`, `sel_2`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
:::

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `txt_0` | `"txt_0"` | Подпись вкладки/сегмента 0 |
| `txt_1` | `"txt_1"` | Подпись вкладки/сегмента 1 |
| `txt_2` | `"txt_2"` | Подпись вкладки/сегмента 2 |
| `seg_0` | `"seg_0"` | Хитбокс сегмента 0 |
| `seg_1` | `"seg_1"` | Хитбокс сегмента 1 |
| `seg_2` | `"seg_2"` | Хитбокс сегмента 2 |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `seg_0` | `"seg_0"` |
| `seg_1` | `"seg_1"` |
| `seg_2` | `"seg_2"` |

### `animations`

| Состояние (`animation`) | `start` | `end` |
|---|---|---|
| `sel_0` | `"sel_0"` | `"sel_0"` |
| `sel_1` | `"sel_1"` | `"sel_1"` |
| `sel_2` | `"sel_2"` | `"sel_2"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_segmented_button_f0.png" alt="nw_segmented_button — nw_segmented_button (sel_0)" /><span><code>nw_segmented_button (sel_0)</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local segIdx = 1 -- 0=Easy, 1=Norm, 2=Pro
local BTN_SEG_0 = 220
local BTN_SEG_1 = 221
local BTN_SEG_2 = 222

local function renderSeg()
    event("updateUIItem", {
        id = 350,
        tomlId = "nw_segmented_button",
        x = 540.0,
        y = 304.0,
        animation = "sel_" .. tostring(segIdx),
        texts = {
            { binding = "txt_0", text = "Easy" },
            { binding = "txt_1", text = "Norm" },
            { binding = "txt_2", text = "Pro" },
        },
        buttons = {
            { binding = "seg_0", client_input_value = BTN_SEG_0 },
            { binding = "seg_1", client_input_value = BTN_SEG_1 },
            { binding = "seg_2", client_input_value = BTN_SEG_2 },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input >= BTN_SEG_0 and input <= BTN_SEG_2 then
        segIdx = input - BTN_SEG_0
        renderSeg()
    end
end)
server.customInputListeners:add(inputCb)

renderSeg()
```

## Варианты состояний и советы

- Всегда передавайте `animation`: `sel_0`, `sel_1` или `sel_2`.
- У этого виджета **нет** `button` — слушайте `seg_0`, `seg_1`, `seg_2`.
- Держите подписи короткими (до 6–7 символов), чтобы они красиво помещались в `84 px`.
