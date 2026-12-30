---
id: nw_linear_progress
title: nw_linear_progress
sidebar_label: nw_linear_progress
---

# `nw_linear_progress`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Indicators</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 11</span></div>

Полоса прогресса p0..p100

## Зачем нужен

Горизонтальный индикатор прогресса для отображения заполнения шкалы опыта, прогресса до Rebirth, зарядки события или обратного отсчёта. Шаг заполнения полосы — `10%`, но в `txt` можно выводить точный процент или произвольную подпись.

**Типовые сценарии:**
- шкала `REBIRTH 73%` в верхнем HUD (с округлением анимации `math.floor(pct / 10) * 10`);
- прогресс захвата точки или заполнения босса;
- анимированная полоса, обновляемая каждые 10 тиков.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_linear_progress` |
| `export_name` | `nw_linear_progress` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_linear_progress.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Корпус `260×32 px`, зелёная полоса заполнения `248×22 px` (11 состояний `p0..p100`, шаг `10%`), текст `txt` (`240×24 px`, `15 pt`, по центру). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`p0`, `p10`, `p20`, `p30`, `p40`, `p50`, `p60`, `p70`, `p80`, `p90`, `p100`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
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
| `p0` | `"p0"` | `"p0"` |
| `p10` | `"p10"` | `"p10"` |
| `p20` | `"p20"` | `"p20"` |
| `p30` | `"p30"` | `"p30"` |
| `p40` | `"p40"` | `"p40"` |
| `p50` | `"p50"` | `"p50"` |
| `p60` | `"p60"` | `"p60"` |
| `p70` | `"p70"` | `"p70"` |
| `p80` | `"p80"` | `"p80"` |
| `p90` | `"p90"` | `"p90"` |
| `p100` | `"p100"` | `"p100"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_linear_progress_f0.png" alt="nw_linear_progress — p0" /><span><code>p0</code></span></div><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_linear_progress_70.png" alt="nw_linear_progress — p70" /><span><code>p70</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local pct = 0
local BTN_PROG = 401

local function renderProgress()
    local step = math.floor(pct / 10) * 10
    event("updateUIItem", {
        id = 501,
        tomlId = "nw_linear_progress",
        x = 540.0,
        y = 304.0,
        animation = "p" .. tostring(step),
        texts = {
            { binding = "txt", text = "PROGRESS " .. tostring(pct) .. "%" },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_PROG },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_PROG then
        pct = (pct + 10) % 110
        renderProgress()
    end
end)
server.customInputListeners:add(inputCb)

renderProgress()
```

## Варианты состояний и советы

- Всегда передавайте `animation = "p" .. tostring(step)` (`p0`, `p10`, ..., `p100`).
- При частом обновлении оборачивайте в [очередь событий с `sentSig`](/docs/examples/queue-and-dedupe).
- Поддерживает клик по `binding = "button"` (например, чтобы открыть окно Rebirth по нажатию на полосу).
