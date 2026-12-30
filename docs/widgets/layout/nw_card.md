---
id: nw_card
title: nw_card
sidebar_label: nw_card
---

# `nw_card`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Layout</span><span class="nw-pill nw-pill--green">bindings: 4</span><span class="nw-pill nw-pill--green">buttons: 1</span></div>

Карточка с шапкой, подзаголовком и телом

## Зачем нужен

Структурированная карточка для отображения объекта с заголовком, жёлтым подзаголовком и основным текстом. Заменяет связку из контейнера и трёх отдельных `nw_text*`, экономя лимит событий (`1 updateUIItem` вместо `4`).

**Типовые сценарии:**
- карточка описания текущей иконки в [браузере эмодзи](/docs/examples/emoji-browser);
- подложка под группу чекбоксов и свитчей в [экране настроек](/docs/examples/settings-panel);
- информационная карточка задания, квеста или бойца.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_card` |
| `export_name` | `nw_card` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_card.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Карточка `286×152 px` с синей шапкой (`44 px`), глянцевым бликом и 3 текстовыми полями: `title_txt` (`21 pt`, белый, `y=-50`), `subtitle_txt` (`15 pt`, жёлтый `#FFDF6B`, `y=-8`), `body_txt` (`16 pt`, белый, `y=+34`). |

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `title_txt` | `"title_txt"` | Заголовок |
| `subtitle_txt` | `"subtitle_txt"` | Подзаголовок |
| `body_txt` | `"body_txt"` | Основной текст |
| `self` | `""` | Корневой объект клипа (для кликабельности) |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `button` | `""` |

### `animations`

По умолчанию (`default_animation`): `md`.

Доступные значения: `md`, `sm`, `lg`, `xl`.

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_card.png" alt="nw_card — nw_card" /><span><code>nw_card</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local taps = 0
local BTN_CARD = 1070

local function renderCard()
    event("updateUIItem", {
        id = 209,
        tomlId = "nw_card",
        x = 540.0,
        y = 304.0,
        texts = {
            { binding = "title_txt", text = "Daily Quest" },
            { binding = "subtitle_txt", text = "Reward: 25 Gems" },
            { binding = "body_txt", text = "Progress: " .. tostring(taps) .. "/5 taps" },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_CARD },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_CARD then
        taps = math.min(5, taps + 1)
        renderCard()
    end
end)
server.customInputListeners:add(inputCb)

renderCard()
```

## Варианты состояний и советы

- Поле `subtitle_txt` уже окрашено в контрастный жёлтый `#FFDF6B` — удобно выводить в нём цену, счётчик или редкость.
- Если используете `nw_card` только как фон под другие виджеты, передайте пустые строки `""` в `subtitle_txt` и `body_txt` и не задавайте `buttons`.
- Вся карточка кликабельна целиком через `binding = "button"`.
