---
id: nw_nav_bar
title: nw_nav_bar
sidebar_label: nw_nav_bar
---

# `nw_nav_bar`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Layout</span><span class="nw-pill nw-pill--green">bindings: 6</span><span class="nw-pill nw-pill--green">buttons: 3</span><span class="nw-pill nw-pill--yellow">animations: 3</span></div>

Нижняя панель вкладок (3 вкладки)

## Зачем нужен

Нижняя навигационная панель на 3 вкладки для быстрого переключения разделов HUD (например, «Layout», «Buttons», «More» или «Home», «Shop», «Settings»). Выбранная вкладка автоматически подсвечивается ярким жёлтым цветом Brawl Stars.

**Типовые сценарии:**
- постоянное переключение экранов в нижней части интерфейса;
- разделы мини-игры: инвентарь / магазин / квесты;
- совместная работа с верхней панелью [nw_app_bar](/docs/widgets/layout/nw_app_bar).

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_nav_bar` |
| `export_name` | `nw_nav_bar` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_nav_bar.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Нижняя панель `460×74 px` с тремя вкладками `142×54 px` (`x = -148 / 0 / +148`), текстами `txt_0..2` (`130×32 px`, `16 pt`) и жёлтой подсветкой активного таба. |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`active_0`, `active_1`, `active_2`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
:::

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `txt_0` | `"txt_0"` | Подпись вкладки/сегмента 0 |
| `txt_1` | `"txt_1"` | Подпись вкладки/сегмента 1 |
| `txt_2` | `"txt_2"` | Подпись вкладки/сегмента 2 |
| `tab_0` | `"tab_0"` | Хитбокс вкладки 0 |
| `tab_1` | `"tab_1"` | Хитбокс вкладки 1 |
| `tab_2` | `"tab_2"` | Хитбокс вкладки 2 |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `tab_0` | `"tab_0"` |
| `tab_1` | `"tab_1"` |
| `tab_2` | `"tab_2"` |

### `animations`

| Состояние (`animation`) | `start` | `end` |
|---|---|---|
| `active_0` | `"active_0"` | `"active_0"` |
| `active_1` | `"active_1"` | `"active_1"` |
| `active_2` | `"active_2"` | `"active_2"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_nav_bar_f0.png" alt="nw_nav_bar — nw_nav_bar (active_0)" /><span><code>nw_nav_bar (active_0)</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local activeTab = 0
local BTN_TAB_0 = 110
local BTN_TAB_1 = 111
local BTN_TAB_2 = 112

local function renderNav()
    event("updateUIItem", {
        id = 101,
        tomlId = "nw_nav_bar",
        x = 540.0,
        y = 456.0,
        animation = "active_" .. tostring(activeTab),
        texts = {
            { binding = "txt_0", text = "Home" },
            { binding = "txt_1", text = "Shop" },
            { binding = "txt_2", text = "Settings" },
        },
        buttons = {
            { binding = "tab_0", client_input_value = BTN_TAB_0 },
            { binding = "tab_1", client_input_value = BTN_TAB_1 },
            { binding = "tab_2", client_input_value = BTN_TAB_2 },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input >= BTN_TAB_0 and input <= BTN_TAB_2 then
        activeTab = input - BTN_TAB_0
        renderNav()
    end
end)
server.customInputListeners:add(inputCb)

renderNav()
```

## Варианты состояний и советы

- **Безопасная высота:** держите `y ≈ 456.0` — ниже (`y ≈ 502..552`) находится клиентская кнопка `Exit`.
- Всегда передавайте `animation`: `active_0`, `active_1` или `active_2`.
- Имена кнопок: `tab_0`, `tab_1`, `tab_2`. Соответствующие тексты: `txt_0`, `txt_1`, `txt_2`.
