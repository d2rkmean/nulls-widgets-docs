---
id: nw_circular_loader
title: nw_circular_loader
sidebar_label: nw_circular_loader
---

# `nw_circular_loader`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Indicators</span><span class="nw-pill nw-pill--green">bindings: 1</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 1</span></div>

Зацикленный спиннер загрузки

## Зачем нужен

Зацикленный индикатор ожидания / загрузки. Единственный виджет пакета, чья анимация настроена как бесконечный цикл (`loop = true`), поэтому он плавно вращается сам без обновлений с сервера.

**Типовые сценарии:**
- ожидание начала волны или подбора игроков;
- индикация активного автопроцесса (например, автофарма или перезарядки);
- индикатор паузы/возобновления рядом с `nw_linear_progress`.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_circular_loader` |
| `export_name` | `nw_circular_loader` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_circular_loader.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Жёлтая дуга `spinner_arc` (`56×56 px`, тёмная обводка) на `12` кадрах поворота (`k * π / 6`). |

:::info Зацикленная анимация `spin`
В `toml/nw_circular_loader.ui` анимация задана как `spin = { path = "", start = "spin", end_frame = 11, loop = true }` — клип плавно вращается по кругу (12 кадров).
:::

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `self` | `""` | Корневой объект клипа (для кликабельности) |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `button` | `""` |

### `animations`

| Состояние | `start` | `end_frame` | `loop` |
|---|---|---|---|
| `spin` | `"spin"` | `11` | `true` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_circular_loader_f0.png" alt="nw_circular_loader — nw_circular_loader (spin, кадр 0)" /><span><code>nw_circular_loader (spin, кадр 0)</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local paused = false
local BTN_LOAD = 402

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_LOAD then
        paused = not paused
        event("scheduleTasks", {
            tasks = {
                {
                    action = "updateUIItem",
                    tomlId = "nw_snackbar",
                    id = 9900,
                    x = 540.0,
                    y = 108.0,
                    animation = "info",
                    texts = { { binding = "txt", text = paused and "Paused" or "Running" } },
                },
                { action = "removeUIItem", id = 9900, delay = 1.6 },
            },
        })
    end
end)
server.customInputListeners:add(inputCb)

event("updateUIItem", {
    id = 502,
    tomlId = "nw_circular_loader",
    x = 540.0,
    y = 304.0,
    animation = "spin",
    buttons = {
        { binding = "button", client_input_value = BTN_LOAD },
    },
})
```

## Варианты состояний и советы

- В `toml/nw_circular_loader.ui` задано: `spin = { path = "", start = "spin", end_frame = 11, loop = true }`.
- Передавайте `animation = "spin"`, чтобы клиент проигрывал именно зацикленный диапазон.
- Текстовых биндингов нет; при желании можно повесить обработчик клика на `binding = "button"`.
