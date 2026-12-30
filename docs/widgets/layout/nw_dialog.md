---
id: nw_dialog
title: nw_dialog
sidebar_label: nw_dialog
---

# `nw_dialog`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Layout</span><span class="nw-pill nw-pill--green">bindings: 4</span><span class="nw-pill nw-pill--green">buttons: 2</span></div>

Модальное окно (OK / Cancel)

## Зачем нужен

Готовое модальное окно подтверждения в фирменном стиле Brawl Stars. Используется, когда перед важным действием (сброс прогресса, Rebirth, покупка за гемы, получение награды) нужно показать описание и получить явное `OK` или `CANCEL`.

**Типовые сценарии:**
- подтверждение Rebirth или сброса статистики;
- окно ежедневной награды (поверх него на `y = 138` можно добавить `nw_emoji_lny_moneyrain`);
- предупреждение перед дорогой покупкой.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_dialog` |
| `export_name` | `nw_dialog` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_dialog.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Модальное окно `360×240 px` с фиолетовой шапкой (`52 px`), полями `title_txt` (`320×40 px`, `24 pt`) и `body_txt` (`316×92 px`, `18 pt`), и двумя кнопками `132×50 px`: зелёная `btn_ok` и красная `btn_cancel`. |

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `title_txt` | `"title_txt"` | Заголовок |
| `body_txt` | `"body_txt"` | Основной текст |
| `btn_ok` | `"btn_ok"` | Кнопка подтверждения (`OK`) |
| `btn_cancel` | `"btn_cancel"` | Кнопка отмены (`CANCEL`) |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `btn_ok` | `"btn_ok"` |
| `btn_cancel` | `"btn_cancel"` |

### `animations`

По умолчанию (`default_animation`): `md`.

Доступные значения: `md`, `sm`, `lg`, `xl`.

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_dialog.png" alt="nw_dialog — nw_dialog" /><span><code>nw_dialog</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local DIALOG_ID = 699
local BTN_OPEN = 510
local BTN_OK = 511
local BTN_CANCEL = 512

local function toast(msg, kind)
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
            { action = "removeUIItem", id = 9900, delay = 2.0 },
        },
    })
end

local function openDialog()
    event("updateUIItem", {
        id = DIALOG_ID,
        tomlId = "nw_dialog",
        x = 540.0,
        y = 275.0,
        texts = {
            { binding = "title_txt", text = "Подтверждение" },
            { binding = "body_txt", text = "Потратить 100 монет?\nДействие нельзя отменить." },
        },
        buttons = {
            { binding = "btn_ok", client_input_value = BTN_OK },
            { binding = "btn_cancel", client_input_value = BTN_CANCEL },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_OPEN then
        openDialog()
    elseif input == BTN_OK then
        event("removeUIItem", { id = DIALOG_ID })
        toast("Подтверждено!", "success")
    elseif input == BTN_CANCEL then
        event("removeUIItem", { id = DIALOG_ID })
        toast("Отменено", "warning")
    end
end)
server.customInputListeners:add(inputCb)

event("updateUIItem", {
    id = 604,
    tomlId = "nw_elevated_button",
    x = 540.0,
    y = 400.0,
    animation = "purple",
    texts = { { binding = "txt", text = "OPEN DIALOG" } },
    buttons = { { binding = "button", client_input_value = BTN_OPEN } },
})
```

## Варианты состояний и советы

- Подписи внутри зелёной и красной кнопок зашиты в SC (`OK` и `CANCEL`), а их `binding` — `btn_ok` и `btn_cancel`.
- В `body_txt` удобно передавать 2–3 строки через `\n` (`316×92 px`).
- Открывайте на `x = 540.0, y = 275.0` и закрывайте через `event("removeUIItem", { id = ... })`. Смотрите также готовый пример [«Модальный диалог»](/docs/examples/modal-dialog).
