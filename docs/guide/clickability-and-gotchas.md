---
id: clickability-and-gotchas
title: Кликабельность и частые грабли
sidebar_label: Кликабельность и грабли
sidebar_position: 2
---

# Кликабельность и частые грабли

Здесь собраны проверенные на живом клиенте правила работы с нажатиями, анимациями, очередями событий и ограничениями Luau API Null’s Brawl v70.

## 1. Подписка на нажатия (`InputListener`)

Все **30** виджетов `nw_*` и все **48** эмодзи `nw_emoji_*` сгенерированы с полями `interactive = [""]` и `[buttons]`. Чтобы получать нажатия на сервере, зарегистрируйте `InputListener`:

```lua
local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == 1001 then
        log("Игрок " .. tostring(index) .. " нажал кнопку 1001")
    end
end)
server.customInputListeners:add(inputCb)
```

Вторым шагом привяжите `client_input_value` к нужному имени кнопки в массиве `buttons`:

| Группа виджетов | Какие `binding` использовать в `buttons` | Способ объявления в `.ui` |
|---|---|---|
| Однокнопочные и display-only (`nw_elevated_button`, `nw_outlined_button`, `nw_text_button`, `nw_icon_button`, `nw_fab`, `nw_switch`, `nw_checkbox`, `nw_radio`, `nw_chip`, `nw_list_tile`, `nw_text*`, `nw_container*`, `nw_card`, `nw_divider`, `nw_linear_progress`, `nw_circular_loader`, `nw_badge`, `nw_snackbar`, `nw_avatar`) | `button` | `button = { path = "" }` |
| `nw_app_bar` | `leading_btn`, `action_btn` | `path = "leading_btn"` / `"action_btn"` |
| `nw_nav_bar` | `tab_0`, `tab_1`, `tab_2` | `path = "tab_0"` .. `"tab_2"` |
| `nw_dialog` | `btn_ok`, `btn_cancel` | `path = "btn_ok"` / `"btn_cancel"` |
| `nw_segmented_button` | `seg_0`, `seg_1`, `seg_2` | `path = "seg_0"` .. `"seg_2"` |
| `nw_stepper`, `nw_slider` | `btn_minus`, `btn_plus` | `path = "btn_minus"` / `"btn_plus"` |
| Все эмодзи `nw_emoji_*` | `self` | `self = { binding = "self" }` |

:::warning `interactive = [""]` обязателен
Без строки `interactive = [""]` в `.ui` клиент игнорирует клики по элементам в `sc/sprays_68.sc`. В NullsWidgets это поле добавлено **в каждый из 89 `.ui`-файлов**.
:::

## 2. Обязательный `animation` у многокадровых клипов

Если не передать поле `animation` в `updateUIItem` для многокадрового виджета, клиент зациклит все кадры клипа — кнопка начнёт мигать всеми цветами подряд, а слайдер или чекбокс «поедут» по всем состояниям.

Обязательно задавайте `animation` для этих **16** виджетов:

- **Layout:** `nw_nav_bar` (`active_0..2`)
- **Buttons:** `nw_elevated_button` (`blue`, `green`, `yellow`, `red`, `purple`, `disabled`), `nw_outlined_button` (`blue`, `yellow`, `disabled`), `nw_icon_button` (8 иконок), `nw_fab` (`green`, `yellow`, `blue`, `red`), `nw_segmented_button` (`sel_0..2`)
- **Inputs:** `nw_switch` (`off`, `on`, `disabled`), `nw_checkbox` (`unchecked`, `checked`, `indeterminate`), `nw_radio` (`unselected`, `selected`), `nw_chip` (`idle`, `selected`, `gold`), `nw_slider` (`v0..v100`)
- **Indicators:** `nw_linear_progress` (`p0..p100`), `nw_circular_loader` (`spin`), `nw_badge` (`red`, `green`, `gold`, `dot`), `nw_avatar` (`blue`, `gold`, `purple`, `red`)
- **Feedback:** `nw_snackbar` (`info`, `success`, `warning`, `error`)
- **Composite:** `nw_list_tile` (`default`, `accent`, `bought`)

*(Итого 17 виджетов с секцией `[animations]`: 16 многокадровых состояний + зацикленный `spin` у `nw_circular_loader`.)*

## 3. Переключение `tomlId` в одном слоте

`updateUIItem` обновляет существующий элемент **по `id` на месте** и не пересоздаёт его под другой `tomlId`. Если вы отправите другой `tomlId` (например, другую иконку `nw_emoji_*`) с тем же `id`, старый клип останется на экране.

Правильный способ — выделить **новый `id`** и удалить предыдущий через `removeUIItem`:

```lua
local EMOJI_IDS = {
    "nw_emoji_thumbsup",
    "nw_emoji_fire",
    "nw_emoji_scstore_gems",
}
local emojiIdx = 1
local currentEmojiId = nil

local function showCurrentEmoji()
    local newId = 6100 + emojiIdx
    if currentEmojiId ~= nil and currentEmojiId ~= newId then
        event("removeUIItem", { id = currentEmojiId })
    end
    currentEmojiId = newId
    event("updateUIItem", {
        id = newId,
        tomlId = EMOJI_IDS[emojiIdx],
        x = 785.0,
        y = 306.0,
        buttons = { { binding = "self", client_input_value = 522 } },
    })
end

showCurrentEmoji()
```

Готовый интерактивный пример есть в разделе [«Браузер иконок»](/docs/examples/emoji-browser).

## 4. Лимит сервера (`≤ 20 событий/сек`), coalescing и `sentSig`

В Null’s Brawl нельзя без ограничений слать `event("updateUIItem", ...)` на каждый клик или каждый тик — при превышении **`20 событий/сек`** обновления начинают теряться.

Рекомендуемая схема:

1. **Очередь с дросселированием:** отправлять не больше 1 события за `2` тика (при 20 тиках/сек это **`10 событий/сек`** — с двукратным запасом ниже лимита).
2. **Coalescing по `id`:** если в очереди уже лежит `updateUIItem` или `removeUIItem` для того же `id`, перезаписать его последними данными, а не добавлять дубль.
3. **Дедупликация `sentSig[id]`:** сохранять строковую сигнатуру `tomlId + x + y + animation + texts + buttons` и пропускать отправку, если виджет не изменился.

Полный готовый модуль вынесен на страницу [«Очередь и дедупликация»](/docs/examples/queue-and-dedupe).

## 5. Тосты через `scheduleTasks`

Для временных уведомлений удобнее всего отправлять `nw_snackbar` одной задачей `scheduleTasks`, которая сама удалит элемент через заданную задержку:

```lua
event("scheduleTasks", {
    tasks = {
        {
            action = "updateUIItem",
            tomlId = "nw_snackbar",
            id = 9900,
            x = 540.0,
            y = 108.0,
            animation = "success",
            texts = { { binding = "txt", text = "Saved!" } },
        },
        {
            action = "removeUIItem",
            id = 9900,
            delay = 2.5,
        },
    },
})
```

## 6. Правила добавления своих `.ui`

- Используйте только допустимый клиентом слот `.sc` — **`sc/sprays_68.sc`** проверен на живом клиенте (например, `sc/effects_brawler_gen.sc` клиентом игнорируется).
- На всех кликабельных `.ui` обязательно пишите `interactive = [""]`.
- Для кнопок задавайте `path = ""` (корень) или `path = "<child>"` (дочерний MovieClip/форма), а для иконок из `emoji_*.sc` — `self = { binding = "self" }`.

## 7. Ограничение `TextField` (ввод текста с клавиатуры)

:::caution Системная клавиатура недоступна
В серверном Luau API Null’s Brawl нет события или коллбэка для приёма произвольного текста с системной клавиатуры устройства. Поэтому нативный виджет `TextField` реализовать невозможно.
:::

Чем заменить текстовый ввод:
- **Числа и уровни:** [`nw_stepper`](/docs/widgets/inputs/nw_stepper) (шаг `±1`) или [`nw_slider`](/docs/widgets/inputs/nw_slider) (`0..100%` с шагом `10%`).
- **Фиксированные режимы и пресеты:** [`nw_segmented_button`](/docs/widgets/buttons/nw_segmented_button), [`nw_radio`](/docs/widgets/inputs/nw_radio), [`nw_chip`](/docs/widgets/inputs/nw_chip).
- **Своя цифровая клавиатура / ввод кода:** визуальная рамка [`nw_container_outlined`](/docs/widgets/layout/nw_container_outlined) + сетка кнопок [`nw_elevated_button`](/docs/widgets/buttons/nw_elevated_button).
