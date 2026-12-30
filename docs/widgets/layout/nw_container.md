---
id: nw_container
title: nw_container
sidebar_label: nw_container
---

# `nw_container`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Layout</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span></div>

Тёмная панель Brawl Stars

## Зачем нужен

Универсальная тёмная подложка для блоков текста, показателей, табличек и групп контролов. Даёт высокий контраст поверх яркой карты и сразу выглядит «родным» элементом интерфейса Brawl Stars.

**Типовые сценарии:**
- информационный блок со статистикой матча (убийства, очки, время);
- фон под набор иконок `nw_emoji_*` или счётчик;
- кликабельная карточка выбора режима/класса.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_container` |
| `export_name` | `nw_container` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_container.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Панель `260×120 px` (`container_panel`, скругление `18 px`, тёмно-синий стиль Brawl Stars с объёмной нижней кромкой) + текст `224×86 px` (`18 pt`, центр). |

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

По умолчанию (`default_animation`): `md`.

Доступные значения: `md`, `sm`, `lg`, `xl`.

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_container.png" alt="nw_container — nw_container" /><span><code>nw_container</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local clicks = 0
local BTN_BOX = 1050

local function renderPanel()
    event("updateUIItem", {
        id = 207,
        tomlId = "nw_container",
        x = 220.0,
        y = 342.0,
        texts = {
            { binding = "txt", text = "Stats\nClicks: " .. tostring(clicks) },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_BOX },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_BOX then
        clicks = clicks + 1
        renderPanel()
    end
end)
server.customInputListeners:add(inputCb)

renderPanel()
```

## Варианты состояний и советы

- Подложка имеет область текста `224×86 px` — в ней свободно умещаются 2–3 строки через `\n`.
- Если нужен визуально более лёгкий вариант с яркой синей рамкой, возьмите [nw_container_outlined](/docs/widgets/layout/nw_container_outlined).
- Для блоков с отдельной шапкой, жёлтым подзаголовком и телом лучше подходит [nw_card](/docs/widgets/layout/nw_card).
