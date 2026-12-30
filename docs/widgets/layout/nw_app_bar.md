---
id: nw_app_bar
title: nw_app_bar
sidebar_label: nw_app_bar
---

# `nw_app_bar`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Layout</span><span class="nw-pill nw-pill--green">bindings: 3</span><span class="nw-pill nw-pill--green">buttons: 2</span></div>

Верхняя панель (назад, заголовок, действие)

## Зачем нужен

Верхняя шапка экрана или модального меню. Содержит готовые кнопки «Назад» слева и «Закрыть/Действие» справа, а по центру — крупный заголовок. Экономит три отдельных элемента и задаёт чёткую навигацию в многостраничных HUD.

**Типовые сценарии:**
- постоянная шапка многостраничной витрины на `(540.0, 56.0)`;
- заголовок всплывающего окна магазина или настроек на `(540.0, 145.0)`;
- перелистывание страниц (`<` / `>`) или выход из меню.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_app_bar` |
| `export_name` | `nw_app_bar` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_app_bar.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Широкая панель `520×68 px` с заголовком `title_txt` (`340×44 px`, `24 pt`) и двумя вложенными кнопками `48×48 px`: `leading_btn` (иконка `back`, `x=-224`) и `action_btn` (иконка `close`, `x=+224`). |

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `title_txt` | `"title_txt"` | Заголовок |
| `leading_btn` | `"leading_btn"` | Левая кнопка «Назад» |
| `action_btn` | `"action_btn"` | Правая кнопка действия («Закрыть») |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `leading_btn` | `"leading_btn"` |
| `action_btn` | `"action_btn"` |

### `animations`

По умолчанию (`default_animation`): `md`.

Доступные значения: `md`, `sm`, `lg`, `xl`.

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_app_bar.png" alt="nw_app_bar — nw_app_bar" /><span><code>nw_app_bar</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local page = 1
local totalPages = 3
local BTN_PREV = 101
local BTN_NEXT = 102

local function renderAppBar()
    event("updateUIItem", {
        id = 100,
        tomlId = "nw_app_bar",
        x = 540.0,
        y = 56.0,
        texts = {
            { binding = "title_txt", text = "Page " .. tostring(page) .. "/" .. tostring(totalPages) },
        },
        buttons = {
            { binding = "leading_btn", client_input_value = BTN_PREV },
            { binding = "action_btn", client_input_value = BTN_NEXT },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_PREV then
        page = (page > 1) and (page - 1) or totalPages
        renderAppBar()
    elseif input == BTN_NEXT then
        page = (page < totalPages) and (page + 1) or 1
        renderAppBar()
    end
end)
server.customInputListeners:add(inputCb)

renderAppBar()
```

## Варианты состояний и советы

- **Обратите внимание на имена кнопок:** здесь нет `button` — используются только дочерние `leading_btn` и `action_btn`.
- Оптимальная позиция наверху экрана: `x = 540.0, y = 56.0` (под ней на `y = 108.0` хорошо садится `nw_snackbar`).
- В паре с [nw_nav_bar](/docs/widgets/layout/nw_nav_bar) формирует готовый «каркас» приложения.
