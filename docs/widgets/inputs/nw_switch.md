---
id: nw_switch
title: nw_switch
sidebar_label: nw_switch
---

# `nw_switch`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Inputs</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 3</span></div>

Переключатель on/off/disabled

## Зачем нужен

Классический бинарный тумблер «включено / выключено» (плюс визуальное состояние `disabled`). Немедленно показывает статус булевой опции без необходимости читать длинный текст.

**Типовые сценарии:**
- включение/выключение автокликера (`AUTO ON` / `AUTO OFF`);
- переключатели параметров игры (звук, подсказки, авто-бой, PvP);
- заблокированная опция с анимацией `disabled`.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_switch` |
| `export_name` | `nw_switch` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_switch.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Дорожка `76×40 px` (серая/зелёная/тёмно-серая), круглый бегунок `34×34 px` и подпись `label` справа (`128×34 px`, `18 pt`, выравнивание влево). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`off`, `on`, `disabled`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
:::

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `label` | `"label"` | Текстовая подпись рядом с контролом |
| `self` | `""` | Корневой объект клипа (для кликабельности) |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `button` | `""` |

### `animations`

| Состояние (`animation`) | `start` | `end` |
|---|---|---|
| `off` | `"off"` | `"off"` |
| `on` | `"on"` | `"on"` |
| `disabled` | `"disabled"` | `"disabled"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_switch_f0.png" alt="nw_switch — off" /><span><code>off</code></span></div><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_switch_on.png" alt="nw_switch — on" /><span><code>on</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local autoOn = false
local BTN_SWITCH = 301

local function renderSwitch()
    event("updateUIItem", {
        id = 401,
        tomlId = "nw_switch",
        x = 540.0,
        y = 304.0,
        animation = autoOn and "on" or "off",
        texts = {
            { binding = "label", text = autoOn and "Auto: ON" or "Auto: OFF" },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_SWITCH },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_SWITCH then
        autoOn = not autoOn
        renderSwitch()
    end
end)
server.customInputListeners:add(inputCb)

renderSwitch()
```

## Варианты состояний и советы

- Всегда передавайте `animation`: `off`, `on` или `disabled`.
- Обратите внимание, что текстовый биндинг называется **`label`** (не `txt`!).
- Состояние `disabled` только перекрашивает дорожку — в `InputListener` проверяйте, можно ли менять опцию.
