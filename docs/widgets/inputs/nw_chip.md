---
id: nw_chip
title: nw_chip
sidebar_label: nw_chip
---

# `nw_chip`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Inputs</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 3</span></div>

Чип/тег (idle/selected/gold)

## Зачем нужен

Компактная плашка-тег или капсула счётчика. В реальных скриптах используется сразу в двух ролях: как кликабельный фильтр/буст (например, `2x ACTIVE`) и как аккуратное поле для вывода баланса монет и гемов рядом с эмодзи.

**Типовые сценарии:**
- счётчик монет (`gold`) и гемов (`selected`) в верхнем HUD;
- переключатель временного буста (`idle` ↔ `gold`);
- теги категорий или фильтров.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_chip` |
| `export_name` | `nw_chip` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_chip.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Капсула `132×42 px` (скругление `21 px`, стили `idle` / `selected` / `gold`), текст `114×30 px` (`16 pt`, центр). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`idle`, `selected`, `gold`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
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
| `idle` | `"idle"` | `"idle"` |
| `selected` | `"selected"` | `"selected"` |
| `gold` | `"gold"` | `"gold"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_chip_f0.png" alt="nw_chip — nw_chip (idle)" /><span><code>nw_chip (idle)</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local boostOn = false
local BTN_CHIP = 320

local function renderChip()
    event("updateUIItem", {
        id = 420,
        tomlId = "nw_chip",
        x = 540.0,
        y = 304.0,
        animation = boostOn and "gold" or "idle",
        texts = {
            { binding = "txt", text = boostOn and "2x ACTIVE" or "2x BOOST" },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_CHIP },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_CHIP then
        boostOn = not boostOn
        renderChip()
    end
end)
server.customInputListeners:add(inputCb)

renderChip()
```

## Варианты состояний и советы

- Всегда передавайте `animation`: `idle`, `selected` или `gold`.
- Отлично встаёт справа от [эмодзи](/docs/emojis/catalog) со смещением `+90..100 px` (как `nw_emoji_moneygale` + `nw_chip`).
- Учитывайте ширину текста `114 px` — держите подписи короткими (до ~10–12 символов).
