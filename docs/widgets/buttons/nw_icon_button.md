---
id: nw_icon_button
title: nw_icon_button
sidebar_label: nw_icon_button
---

# `nw_icon_button`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Buttons</span><span class="nw-pill nw-pill--green">bindings: 1</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 8</span></div>

Квадратная кнопка с иконкой (8 иконок)

## Зачем нужен

Компактная квадратная кнопка с одной из **8 встроенных векторных иконок**: `shop`, `settings`, `star`, `trophy`, `gift`, `close`, `back`, `plus`. Идеально подходит для бокового сайдбара и панелей инструментов.

**Типовые сценарии:**
- левый вертикальный сайдбар в стиле Roblox Simulator (`shop`, `trophy`, `gift`, `settings` на `x = 68.0`, шаг `75 px`);
- угловые кнопки закрытия (`close`) или возврата (`back`);
- быстрая кнопка добавления (`plus`) рядом с элементом.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_icon_button` |
| `export_name` | `nw_icon_button` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_icon_button.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Квадратная кнопка `62×62 px` (тёмно-синяя база `icon_btn_bg`, скругление `14 px`) + векторная иконка `44×44 px` (8 вариантов). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`shop`, `settings`, `star`, `trophy`, `gift`, `close`, `back`, `plus`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
:::

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `self` | `""` | Корневой объект клипа (для кликабельности) |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `button` | `""` |

### `animations`

| Состояние (`animation`) | `start` | `end` |
|---|---|---|
| `shop` | `"shop"` | `"shop"` |
| `settings` | `"settings"` | `"settings"` |
| `star` | `"star"` | `"star"` |
| `trophy` | `"trophy"` | `"trophy"` |
| `gift` | `"gift"` | `"gift"` |
| `close` | `"close"` | `"close"` |
| `back` | `"back"` | `"back"` |
| `plus` | `"plus"` | `"plus"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_icon_button_shop.png" alt="nw_icon_button — nw_icon_button (shop)" /><span><code>nw_icon_button (shop)</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local icons = { "shop", "settings", "star", "trophy", "gift", "close", "back", "plus" }
local BTN_BASE = 230 -- 231..238

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input >= BTN_BASE + 1 and input <= BTN_BASE + #icons then
        local name = icons[input - BTN_BASE]
        event("scheduleTasks", {
            tasks = {
                {
                    action = "updateUIItem",
                    tomlId = "nw_snackbar",
                    id = 9900,
                    x = 540.0,
                    y = 108.0,
                    animation = "success",
                    texts = { { binding = "txt", text = "Icon: " .. name } },
                },
                { action = "removeUIItem", id = 9900, delay = 1.8 },
            },
        })
    end
end)
server.customInputListeners:add(inputCb)

for i = 1, #icons do
    event("updateUIItem", {
        id = 320 + i,
        tomlId = "nw_icon_button",
        x = 190.0 + (i - 1) * 100.0,
        y = 304.0,
        animation = icons[i],
        buttons = {
            { binding = "button", client_input_value = BTN_BASE + i },
        },
    })
end
```

## Варианты состояний и советы

- **Всегда задавайте `animation`** — именно оно выбирает иконку (`shop` / `settings` / `star` / `trophy` / `gift` / `close` / `back` / `plus`).
- Текстовых биндингов у `nw_icon_button` нет.
- Для индикации непрочитанных наград или доступных покупок накладывайте сверху [nw_badge](/docs/widgets/indicators/nw_badge) со смещением примерно `(+26, -24)`.
