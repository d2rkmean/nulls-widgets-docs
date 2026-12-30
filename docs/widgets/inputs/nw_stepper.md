---
id: nw_stepper
title: nw_stepper
sidebar_label: nw_stepper
---

# `nw_stepper`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Inputs</span><span class="nw-pill nw-pill--green">bindings: 3</span><span class="nw-pill nw-pill--green">buttons: 2</span></div>

Счётчик - / значение / +

## Зачем нужен

Числовой счётчик с шагом `-` / `+`. Главная замена текстового ввода чисел в условиях отсутствия системного `TextField` в Luau API Null’s Brawl.

**Типовые сценарии:**
- выбор количества покупаемых предметов или уровня сложности;
- настройка числа раундов, таймера или HP ботов;
- ручное ограничение диапазона `math.max` / `math.min` на сервере.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_stepper` |
| `export_name` | `nw_stepper` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_stepper.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Красная кнопка `btn_minus` (`42×42 px`, `x=-68`), тёмное окно значения `82×42 px` (`value_txt`, `19 pt`) и зелёная кнопка `btn_plus` (`42×42 px`, `x=+68`). |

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

Анимаций нет — поле `animation` в `updateUIItem` можно не передавать.

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_stepper.png" alt="nw_stepper — nw_stepper" /><span><code>nw_stepper</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local value = 5
local BTN_MINUS = 330
local BTN_PLUS = 331

local function renderStepper()
    event("updateUIItem", {
        id = 421,
        tomlId = "nw_stepper",
        x = 540.0,
        y = 304.0,
        texts = {
            { binding = "value_txt", text = tostring(value) },
        },
        buttons = {
            { binding = "btn_minus", client_input_value = BTN_MINUS },
            { binding = "btn_plus", client_input_value = BTN_PLUS },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_MINUS then
        value = math.max(0, value - 1)
        renderStepper()
    elseif input == BTN_PLUS then
        value = math.min(99, value + 1)
        renderStepper()
    end
end)
server.customInputListeners:add(inputCb)

renderStepper()
```

## Варианты состояний и советы

- Секции `[animations]` нет — поле `animation` опускается.
- Слушайте **`btn_minus`** и **`btn_plus`**, обновляйте биндинг **`value_txt`**.
- Если нужен визуальный процентный ползунок `0..100%` с шагом `10%`, используйте [nw_slider](/docs/widgets/inputs/nw_slider).
