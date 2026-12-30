---
id: nw_text
title: nw_text
sidebar_label: nw_text
---

# `nw_text`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Typography</span><span class="nw-pill nw-pill--green">bindings: 2</span><span class="nw-pill nw-pill--green">buttons: 1</span></div>

Обычный текст Brawl Stars

## Зачем нужен

Базовый текстовый виджет для обычных надписей, описаний, счётчиков и пояснений на экране. Он легче карточки или контейнера и подходит, когда нужно просто вывести строку шрифтом Brawl Stars поверх игрового поля или внутри `nw_container` / `nw_container_outlined`.

**Типовые сценарии:**
- подписи рядом с переключателями, иконками эмодзи и прогресс-барами;
- вывод текущего счёта, таймера раунда или короткого статуса матча;
- текстовое содержимое, размещённое поверх тёмной панели `nw_container`.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_text` |
| `export_name` | `nw_text` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_text.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Текстовое поле `320×40 px`, шрифт `20 pt`, белый (`#FFFFFF`), обводка `#111522`, выравнивание по центру (`align = 18`). |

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

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_text.png" alt="nw_text" /><span><code>nw_text</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
local clicks = 0
local BTN_TEXT = 1001

local function renderText(msg)
    event("updateUIItem", {
        id = 204,
        tomlId = "nw_text",
        x = 540.0,
        y = 304.0,
        texts = {
            { binding = "txt", text = msg },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_TEXT },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_TEXT then
        clicks = clicks + 1
        renderText("Нажатий по тексту: " .. tostring(clicks))
    end
end)
server.customInputListeners:add(inputCb)

renderText("Обычный текст Brawl Stars")
```

## Варианты состояний и советы

- При необходимости виджет кликабелен через `binding = "button"` (например, чтобы открыть подсказку по тапу на текст).
- Для заголовков берите [nw_text_title](/docs/widgets/typography/nw_text_title), для мелких примечаний — [nw_text_caption](/docs/widgets/typography/nw_text_caption).
- Старайтесь укладывать строку в ширину `320 px`, чтобы текст не переносился за пределы `40 px` по высоте.
