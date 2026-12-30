---
id: nw_text_gradient
title: nw_text_gradient
sidebar_label: nw_text_gradient
---

# `nw_text_gradient`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Typography</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span></div>

Градиентный текст (set_text.gradient)

## Зачем нужен

Выделенный анимированный заголовок с фирменным огненно-золотым градиентом прямо на уровне `.ui` (`set_text` с плавно бегущей заливкой `#FFF176 → #FFB300 → #FF5722`). Не требует анимационных кадров в `updateUIItem` — клиент сам анимирует перелив.

**Типовые сценарии:**
- логотип или главное название мини-игры / события;
- акценты «MEGA WIN!», «REBIRTH!», «JACKPOT»;
- название премиум-раздела в магазине или главном меню.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_text_gradient` |
| `export_name` | `nw_text_gradient` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_text_gradient.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Текстовое поле `380×52 px`, шрифт `30 pt`, чёрная обводка в SC и настроенный в `.ui` эффект `set_text.gradient`. |

:::info Эффект градиента (`set_text`)
В `toml/nw_text_gradient.ui` настроено свойство `set_text`: анимированный градиент по `path = "txt"` с цветами `["0xFFFFF176", "0xFFFFB300", "0xFFFF5722"]`, `speed = 160`, `scale = 160` и обводкой `outline = "0xFF111522"`.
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

Анимаций нет — поле `animation` в `updateUIItem` можно не передавать.


## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_text_gradient.png" alt="nw_text_gradient" /><span><code>nw_text_gradient</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local titles = { "BRAWL EVENT", "MEGA BOOST", "TOP REWARD" }
local idx = 1
local BTN_GRAD = 1005

local function renderGradient()
    event("updateUIItem", {
        id = 202,
        tomlId = "nw_text_gradient",
        x = 540.0,
        y = 145.0,
        texts = {
            { binding = "txt", text = titles[idx] },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_GRAD },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_GRAD then
        idx = (idx % #titles) + 1
        renderGradient()
    end
end)
server.customInputListeners:add(inputCb)

renderGradient()
```

## Варианты состояний и советы

- **Не передавайте `animation`** — градиент задаётся декларативно в `toml/nw_text_gradient.ui` через `set_text`.
- Лучше всего читается в верхнем регистре (`CAPS`) на коротких фразах до 14–16 символов.
- Если нужно поменять цвета градиента под свой мод, скопируйте `toml/nw_text_gradient.ui` под новым `id` и измените массив `colors`.
