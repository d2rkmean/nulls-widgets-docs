---
id: nw_elevated_button
title: nw_elevated_button
sidebar_label: nw_elevated_button
---

# `nw_elevated_button`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Buttons</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span><span class="nw-pill nw-pill--yellow">animations: 6</span></div>

Главная 3D-кнопка BS (6 цветов)

## Зачем нужен

Главная кнопка действия в стиле Brawl Stars — яркая, контрастная, с 6 готовыми цветовыми состояниями (`blue`, `green`, `yellow`, `red`, `purple`, `disabled`). Подходит для ключевых CTA: «PLAY», «CLICK +1», «BUY», «OPEN DIALOG».

**Типовые сценарии:**
- главная кнопка кликера внизу экрана (`y = 456.0`);
- цветовое кодирование действий (`green` — старт/подтвердить, `red` — сброс/опасно, `yellow` — награда, `purple` — спецдействие, `disabled` — недоступно);
- сетка кнопок выбора в меню.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_elevated_button` |
| `export_name` | `nw_elevated_button` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_elevated_button.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Объёмная 3D-кнопка `180×60 px` с глянцевым бликом и тёмным контуром (`4.5 px`), нижняя губа `7 px`, текст `160×38 px` (`21 pt`). |

:::warning Обязательно передавайте `animation`
У клипа несколько кадров (`blue`, `green`, `yellow`, `red`, `purple`, `disabled`). Если опустить поле `animation` в `updateUIItem`, клиент будет циклически прокручивать все кадры каждый тик.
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
| `green` | `"green"` | `"green"` |
| `yellow` | `"yellow"` | `"yellow"` |
| `red` | `"red"` | `"red"` |
| `purple` | `"purple"` | `"purple"` |
| `disabled` | `"disabled"` | `"disabled"` |

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_elevated_button_f0.png" alt="nw_elevated_button — blue" /><span><code>blue</code></span></div><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_elevated_button_green.png" alt="nw_elevated_button — green" /><span><code>green</code></span></div><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_elevated_button_yellow.png" alt="nw_elevated_button — yellow" /><span><code>yellow</code></span></div><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_elevated_button_red.png" alt="nw_elevated_button — red" /><span><code>red</code></span></div><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_elevated_button_purple.png" alt="nw_elevated_button — purple" /><span><code>purple</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local colors = { "blue", "green", "yellow", "red", "purple", "disabled" }
local colorIdx = 2
local BTN_MAIN = 201

local function renderBtn()
    local c = colors[colorIdx]
    event("updateUIItem", {
        id = 301,
        tomlId = "nw_elevated_button",
        x = 540.0,
        y = 304.0,
        animation = c,
        texts = {
            { binding = "txt", text = string.upper(c) },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_MAIN },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_MAIN then
        colorIdx = (colorIdx % #colors) + 1
        renderBtn()
    end
end)
server.customInputListeners:add(inputCb)

renderBtn()
```

## Варианты состояний и советы

- **Обязательно передавайте `animation`**, иначе кнопка будет мигать всеми 6 цветами каждый тик.
- Состояние `disabled` только меняет внешний вид на серый — блокировку нажатия проверяйте на сервере в `InputListener`.
- Для второстепенного действия лучше выбрать [nw_outlined_button](/docs/widgets/buttons/nw_outlined_button) или [nw_text_button](/docs/widgets/buttons/nw_text_button).
