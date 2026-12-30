---
id: nw_container_outlined
title: nw_container_outlined
sidebar_label: nw_container_outlined
---

# `nw_container_outlined`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Layout</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span></div>

Контурный контейнер

## Зачем нужен

Полупрозрачный контейнер с выразительной синей обводкой. Выглядит легче сплошного `nw_container` и хорошо выделяет активную зону, выбранный слот или рамку для кастомного ввода.

**Типовые сценарии:**
- рамка «дисплея» для самодельной цифровой клавиатуры (замена недоступного `TextField`);
- выделенный слот предмета / награды;
- аккуратный блок подсказки поверх арены без полного перекрытия фона.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_container_outlined` |
| `export_name` | `nw_container_outlined` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_container_outlined.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Контурная панель `260×120 px` (`container_out`, полупрозрачная заливка `#161E33D8` + синяя рамка `6 px`) + текст `224×86 px` (`18 pt`, центр). |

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

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_container_outlined.png" alt="nw_container_outlined — nw_container_outlined" /><span><code>nw_container_outlined</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local selected = false
local BTN_OUT = 1060

local function renderOutlined()
    local label = selected and "Слот: АКТИВЕН\n(нажми для сброса)" or "Пустой слот\n(нажми для выбора)"
    event("updateUIItem", {
        id = 208,
        tomlId = "nw_container_outlined",
        x = 540.0,
        y = 342.0,
        texts = {
            { binding = "txt", text = label },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_OUT },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_OUT then
        selected = not selected
        renderOutlined()
    end
end)
server.customInputListeners:add(inputCb)

renderOutlined()
```

## Варианты состояний и советы

- Отлично комбинируется рядом с [nw_container](/docs/widgets/layout/nw_container) и [nw_card](/docs/widgets/layout/nw_card) в 3-колоночной сетке (`x = 220 / 540 / 860` при ширине `~1080`).
- В отличие от обычного `nw_container`, через фон слегка просвечивает арена.
- Поддерживает обработку клика через `binding = "button"`.
