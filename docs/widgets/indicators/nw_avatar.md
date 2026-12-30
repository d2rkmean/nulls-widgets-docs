---
id: nw_avatar
title: nw_avatar
sidebar_label: nw_avatar
---

# `nw_avatar`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Indicators</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 4</span></div>

Квадратная рамка-аватар (4 цвета)

## Зачем нужен

Акцентная квадратная плашка для короткого кода, ранга, множителя или инициалов игрока. Ярче и крупнее `nw_badge`, хорошо смотрится в углу верхнего HUD или в заголовке карточки.

**Типовые сценарии:**
- множитель Rebirth (`x1`, `x2`, `x5`) в правом углу HUD (`purple`);
- короткий тег класса/роли (`TANK`, `VIP`, `PRO`);
- номер команды или инициалы игрока (`BS`, `NW`).

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_avatar` |
| `export_name` | `nw_avatar` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_avatar.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Квадратная рамка со скруглением `68×68 px` (4 цвета: `blue`, `gold`, `purple`, `red`) и крупный текст `txt` (`56×42 px`, `26 pt`, центр). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`blue`, `gold`, `purple`, `red`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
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
| `blue` | `"blue"` | `"blue"` |
| `gold` | `"gold"` | `"gold"` |
| `purple` | `"purple"` | `"purple"` |
| `red` | `"red"` | `"red"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_avatar_f0.png" alt="nw_avatar — nw_avatar (blue)" /><span><code>nw_avatar (blue)</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local colors = { "blue", "gold", "purple", "red" }
local idx = 1
local BTN_AVATAR = 421

local function renderAvatar()
    event("updateUIItem", {
        id = 521,
        tomlId = "nw_avatar",
        x = 540.0,
        y = 304.0,
        animation = colors[idx],
        texts = {
            { binding = "txt", text = "x" .. tostring(idx) },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_AVATAR },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_AVATAR then
        idx = (idx % #colors) + 1
        renderAvatar()
    end
end)
server.customInputListeners:add(inputCb)

renderAvatar()
```

## Варианты состояний и советы

- Всегда передавайте `animation`: `blue`, `gold`, `purple` или `red`.
- Оптимальная длина строки в `txt` — 1–3 символа (`x2`, `OK`, `NW`).
- Поддерживает клик через `binding = "button"` (например, чтобы открыть окно Rebirth по тапу на множитель).
