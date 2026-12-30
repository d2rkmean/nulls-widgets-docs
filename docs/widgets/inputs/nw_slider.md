---
id: nw_slider
title: nw_slider
sidebar_label: nw_slider
---

# `nw_slider`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Inputs</span><span class="nw-pill nw-pill--green">bindings: 3</span><span class="nw-pill nw-pill--green">buttons: 2</span><span class="nw-pill nw-pill--yellow">animations: 11</span></div>

Слайдер 0..100% (шаг 10%)

## Зачем нужен

Дискретный слайдер от `0%` до `100%` с шагом **`10%`** (11 кадров `v0..v100`). Поскольку drag-жесты по UI-клипам недоступны в серверном API, управление реализовано удобными кнопками `-` и `+` по краям.

**Типовые сценарии:**
- настройка громкости, скорости бега или прозрачности;
- выбор множителя награды или силы ботов (`0%..100%`);
- визуальный регулятор внутри [экрана настроек](/docs/examples/settings-panel).

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_slider` |
| `export_name` | `nw_slider` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_slider.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Шкала `148×20 px` с жёлтой заливкой (`140×14 px`) и бегунком `28×28 px`, кнопки `btn_minus`/`btn_plus` (`42×42 px`, `x = ±104`) и текст `value_txt` сверху (`76×22 px`, `15 pt`, `y=-18`). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`v0`, `v10`, `v20`, `v30`, `v40`, `v50`, `v60`, `v70`, `v80`, `v90`, `v100`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
:::

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `value_txt` | `"value_txt"` | Текущее числовое значение |
| `btn_minus` | `"btn_minus"` | Кнопка уменьшения (`-`) |
| `btn_plus` | `"btn_plus"` | Кнопка увеличения (`+`) |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `btn_minus` | `"btn_minus"` |
| `btn_plus` | `"btn_plus"` |

### `animations`

| Состояние (`animation`) | `start` | `end` |
|---|---|---|
| `v0` | `"v0"` | `"v0"` |
| `v10` | `"v10"` | `"v10"` |
| `v20` | `"v20"` | `"v20"` |
| `v30` | `"v30"` | `"v30"` |
| `v40` | `"v40"` | `"v40"` |
| `v50` | `"v50"` | `"v50"` |
| `v60` | `"v60"` | `"v60"` |
| `v70` | `"v70"` | `"v70"` |
| `v80` | `"v80"` | `"v80"` |
| `v90` | `"v90"` | `"v90"` |
| `v100` | `"v100"` | `"v100"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_slider_f0.png" alt="nw_slider — v0" /><span><code>v0</code></span></div><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_slider_60.png" alt="nw_slider — v60" /><span><code>v60</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local sliderVal = 50
local BTN_MINUS = 340
local BTN_PLUS = 341

local function renderSlider()
    event("updateUIItem", {
        id = 422,
        tomlId = "nw_slider",
        x = 540.0,
        y = 304.0,
        animation = "v" .. tostring(sliderVal),
        texts = {
            { binding = "value_txt", text = tostring(sliderVal) .. "%" },
        },
        buttons = {
            { binding = "btn_minus", client_input_value = BTN_MINUS },
            { binding = "btn_plus", client_input_value = BTN_PLUS },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_MINUS then
        sliderVal = math.max(0, sliderVal - 10)
        renderSlider()
    elseif input == BTN_PLUS then
        sliderVal = math.min(100, sliderVal + 10)
        renderSlider()
    end
end)
server.customInputListeners:add(inputCb)

renderSlider()
```

## Варианты состояний и советы

- Всегда передавайте `animation = "v" .. tostring(step)` (значения строго кратные `10`: `v0`, `v10`, ..., `v100`).
- Кнопки называются `btn_minus` и `btn_plus`, текст над бегунком — `value_txt`.
- Для произвольных целых чисел вне диапазона `0..100` используйте [nw_stepper](/docs/widgets/inputs/nw_stepper).
