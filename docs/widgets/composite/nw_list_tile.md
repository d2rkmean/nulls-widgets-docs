---
id: nw_list_tile
title: nw_list_tile
sidebar_label: nw_list_tile
---

# `nw_list_tile`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Composite</span><span class="nw-pill nw-pill--green">bindings: 4</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 3</span></div>

Строка списка/магазина с ценой

## Зачем нужен

Составная строка списка / магазина с заголовком, описанием и яркой жёлтой плашкой цены справа. Заменяет сборку из фона, трёх текстов и кнопки покупки одним кликабельным элементом.

**Типовые сценарии:**
- товары и апгрейды в магазине (смотрите [«Мини-магазин»](/docs/examples/shop-list));
- список квестов с наградой вместо цены (`+25 G`);
- строки достижений с переключением `default → accent → bought`.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_list_tile` |
| `export_name` | `nw_list_tile` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_list_tile.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Строка `314×70 px` (3 стиля: `default`, `accent`, `bought`), поля `title_txt` (`196×26 px`, `18 pt`), `subtitle_txt` (`196×22 px`, `13 pt`, `#CFE0FF`) и жёлтая бирка цены `92×42 px` с `price_txt` (`82×26 px`, `17 pt`). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`default`, `accent`, `bought`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
:::

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `title_txt` | `"title_txt"` | Заголовок |
| `subtitle_txt` | `"subtitle_txt"` | Подзаголовок |
| `price_txt` | `"price_txt"` | Текст цены / награды |
| `self` | `""` | Корневой объект клипа (для кликабельности) |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `button` | `""` |

### `animations`

| Состояние (`animation`) | `start` | `end` |
|---|---|---|
| `default` | `"default"` | `"default"` |
| `accent` | `"accent"` | `"accent"` |
| `bought` | `"bought"` | `"bought"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_list_tile_f0.png" alt="nw_list_tile — nw_list_tile (default)" /><span><code>nw_list_tile (default)</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local states = { "default", "accent", "bought" }
local stateIdx = 1
local BTN_TILE = 501

local function renderTile()
    local st = states[stateIdx]
    local price = (st == "bought") and "DONE" or "100 C"
    event("updateUIItem", {
        id = 601,
        tomlId = "nw_list_tile",
        x = 540.0,
        y = 304.0,
        animation = st,
        texts = {
            { binding = "title_txt", text = "Power Sword" },
            { binding = "subtitle_txt", text = "+15% damage (" .. st .. ")" },
            { binding = "price_txt", text = price },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_TILE },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_TILE then
        stateIdx = (stateIdx % #states) + 1
        renderTile()
    end
end)
server.customInputListeners:add(inputCb)

renderTile()
```

## Варианты состояний и советы

- Всегда передавайте `animation`: `default` (тёмный), `accent` (синий выделенный) или `bought` (зелёный купленный).
- Шаг по вертикали между строками: `76..86 px`.
- Слева от строки можно поставить иконку `nw_emoji_*` и привязать ей тот же `client_input_value`.
