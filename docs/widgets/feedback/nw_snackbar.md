---
id: nw_snackbar
title: nw_snackbar
sidebar_label: nw_snackbar
---

# `nw_snackbar`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Feedback</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 4</span></div>

Тост/снекбар (info/success/warning/error)

## Зачем нужен

Всплывающий тост/снекбар для мгновенной обратной связи после действий игрока: «Покупка успешна», «Не хватает монет», «Настройки сохранены». Идеально сочетается с `scheduleTasks` для автоматического скрытия.

**Типовые сценарии:**
- подтверждение клика или сохранения настроек (`success`);
- предупреждение о повторной покупке или отмене (`warning`);
- сообщение о нехватке валюты (`error`) и справочные подсказки (`info`).

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_snackbar` |
| `export_name` | `nw_snackbar` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_snackbar.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Плашка уведомления `340×58 px` с объёмной нижней кромкой (4 цвета: `info` синий, `success` зелёный, `warning` жёлтый, `error` красный) и текстом `txt` (`316×40 px`, `17 pt`). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`info`, `success`, `warning`, `error`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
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
| `info` | `"info"` | `"info"` |
| `success` | `"success"` | `"success"` |
| `warning` | `"warning"` | `"warning"` |
| `error` | `"error"` | `"error"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_snackbar_f0.png" alt="nw_snackbar — nw_snackbar (info)" /><span><code>nw_snackbar (info)</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local kinds = { "info", "success", "warning", "error" }
local BTN_BASE = 430 -- 431..434

local function showToast(msg, kind)
    event("scheduleTasks", {
        tasks = {
            {
                action = "updateUIItem",
                tomlId = "nw_snackbar",
                id = 9900,
                x = 540.0,
                y = 108.0,
                animation = kind,
                texts = { { binding = "txt", text = msg } },
            },
            {
                action = "removeUIItem",
                id = 9900,
                delay = 2.2,
            },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input >= BTN_BASE + 1 and input <= BTN_BASE + #kinds then
        local kind = kinds[input - BTN_BASE]
        showToast("Toast: " .. kind, kind)
    end
end)
server.customInputListeners:add(inputCb)

for i = 1, #kinds do
    local col = (i % 2 == 1) and 330.0 or 750.0
    local row = (i <= 2) and 270.0 or 340.0
    event("updateUIItem", {
        id = 530 + i,
        tomlId = "nw_snackbar",
        x = col,
        y = row,
        animation = kinds[i],
        texts = { { binding = "txt", text = "Tap: " .. kinds[i] } },
        buttons = { { binding = "button", client_input_value = BTN_BASE + i } },
    })
end
```

## Варианты состояний и советы

- Всегда передавайте `animation`: `info`, `success`, `warning` или `error`.
- Удобная позиция: `x = 540.0, y = 108.0` (под `nw_app_bar` на `y = 56.0`).
- Используйте один фиксированный `id` (например, `9900`) — тогда новые тосты аккуратно перезаписывают предыдущий.
