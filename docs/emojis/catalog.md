---
id: catalog
title: Каталог эмодзи (nw_emoji_*)
sidebar_label: Каталог (48 / 3 399)
sidebar_position: 1
---

# Каталог эмодзи (`nw_emoji_*`)

В пакет `NullsWidgets.NullsBrawlAssets` включены **48** универсальных иконок из 8 игровых архивов `sc/emoji_*.sc`.

## Зачем нужны

Готовые векторные иконки из самой игры (`sc/emoji_*.sc`) не занимают место в вашем атласе `sc/sprays_68.sc`, выглядят аутентично и сразу кликабельны. Их удобно использовать как:

- иконки валют рядом с [`nw_chip`](/docs/widgets/inputs/nw_chip) (`nw_emoji_moneygale`, `nw_emoji_scstore_gems`);
- превью товаров в [мини-магазине](/docs/examples/shop-list) (`nw_emoji_mecha_sword`, `nw_emoji_champie_holdthetrophy`);
- украшения модальных окон (`nw_emoji_lny_moneyrain` над `nw_dialog` ежедневной награды);
- реакции и статусы игроков (`nw_emoji_thumbsup`, `nw_emoji_fire`, `nw_emoji_clown`).

## Общий контракт `.ui`

Все 48 файлов `toml/nw_emoji_*.ui` имеют одинаковую структуру:

| Поле | Значение |
|---|---|
| `sc_file_source` | `"ClientFile"` |
| `priority` | `10` |
| `interactive` | `[""]` |
| `[bindings]` | `self = { path = "" }` |
| `[buttons]` | `self = { binding = "self" }` |
| `[animations]` | отсутствует (`animation` не требуется) |

:::tip Обратите внимание на имя кнопки
У всех `nw_emoji_*` кнопка называется **`self`** (а не `button`, как у большинства виджетов `nw_*`).
:::

## Пример использования

```lua
local BTN_GEM = 1010

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_GEM then
        event("scheduleTasks", {
            tasks = {
                {
                    action = "updateUIItem",
                    tomlId = "nw_snackbar",
                    id = 9900,
                    x = 540.0,
                    y = 108.0,
                    animation = "success",
                    texts = { { binding = "txt", text = "Gems tapped!" } },
                },
                { action = "removeUIItem", id = 9900, delay = 1.8 },
            },
        })
    end
end)
server.customInputListeners:add(inputCb)

event("updateUIItem", {
    id = 102,
    tomlId = "nw_emoji_scstore_gems",
    x = 340.0,
    y = 52.0,
    buttons = {
        { binding = "self", client_input_value = BTN_GEM },
    },
})
```

## Динамическая смена иконки в одном слоте

`updateUIItem` обновляет существующий элемент **по `id` на месте** и не пересоздаёт его под другой `tomlId`. При смене иконки обязательно выделяйте новый `id` и удаляйте старый через `removeUIItem`:

```lua
local icons = {
    "nw_emoji_thumbsup",
    "nw_emoji_fire",
    "nw_emoji_champie_holdthetrophy",
}
local idx = 1
local currentEmojiId = nil
local BTN_NEXT = 522

local function showEmoji()
    local newId = 6100 + idx
    if currentEmojiId ~= nil and currentEmojiId ~= newId then
        event("removeUIItem", { id = currentEmojiId })
    end
    currentEmojiId = newId
    event("updateUIItem", {
        id = newId,
        tomlId = icons[idx],
        x = 540.0,
        y = 304.0,
        buttons = { { binding = "self", client_input_value = BTN_NEXT } },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_NEXT then
        idx = (idx % #icons) + 1
        showEmoji()
    end
end)
server.customInputListeners:add(inputCb)

showEmoji()
```

Готовый пример с карточкой и кнопками `< PREV` / `NEXT >` — в разделе [«Браузер иконок»](/docs/examples/emoji-browser).

## Сводка по архивам `sc/emoji_*.sc`

| Архив | Включено по умолчанию | Всего уникальных в APK |
|---|---|---|
| `sc/emoji_1.sc` | 24 | 1994 |
| `sc/emoji_2.sc` | 10 | 882 |
| `sc/emoji_65.sc` | 1 | 54 |
| `sc/emoji_66.sc` | 3 | 111 |
| `sc/emoji_67.sc` | 1 | 104 |
| `sc/emoji_68.sc` | 1 | 82 |
| `sc/emoji_69.sc` | 2 | 66 |
| `sc/emoji_70.sc` | 6 | 106 |
| **Итого** | **48** | **3399** |

## Полный список включённых иконок (48)

### `sc/emoji_1.sc` (24)

| `tomlId` | Оригинальный `export_name` |
|---|---|
| `nw_emoji_angry` | `emoji_angry` |
| `nw_emoji_annoyed` | `emoji_annoyed` |
| `nw_emoji_champie_holdthetrophy` | `emoji_champie_holdthetrophy` |
| `nw_emoji_champie_thumbsdown` | `emoji_champie_thumbsdown` |
| `nw_emoji_clown` | `emoji_clown` |
| `nw_emoji_esports22_sprout_zzz` | `emoji_esports22_sprout_zzz` |
| `nw_emoji_fire` | `emoji_fire` |
| `nw_emoji_gw_skull` | `emoji_gw_skull` |
| `nw_emoji_happy` | `emoji_happy` |
| `nw_emoji_laugh` | `emoji_laugh` |
| `nw_emoji_love` | `emoji_love` |
| `nw_emoji_mutation_heart` | `emoji_mutation_heart` |
| `nw_emoji_pirates_skull` | `emoji_pirates_skull` |
| `nw_emoji_rico_loaded_gem` | `emoji_rico_loaded_gem` |
| `nw_emoji_sad` | `emoji_sad` |
| `nw_emoji_starr` | `emoji_starr` |
| `nw_emoji_starr_gg` | `emoji_starr_gg` |
| `nw_emoji_starr_happy` | `emoji_starr_happy` |
| `nw_emoji_starr_sad` | `emoji_starr_sad` |
| `nw_emoji_starr_special` | `emoji_starr_special` |
| `nw_emoji_summer_sweat` | `emoji_summer_sweat` |
| `nw_emoji_think` | `emoji_think` |
| `nw_emoji_thumbsdown` | `emoji_thumbsdown` |
| `nw_emoji_thumbsup` | `emoji_thumbsup` |

### `sc/emoji_2.sc` (10)

| `tomlId` | Оригинальный `export_name` |
|---|---|
| `nw_emoji_angel1` | `emoji_angel1` |
| `nw_emoji_bling_star` | `emoji_bling_star` |
| `nw_emoji_matcherino_cry` | `emoji_matcherino_cry` |
| `nw_emoji_mecha_sword` | `emoji_mecha_sword` |
| `nw_emoji_moneygale` | `emoji_moneygale` |
| `nw_emoji_scstore_gems` | `emoji_scstore_gems` |
| `nw_emoji_scstore_shop` | `emoji_scstore_shop` |
| `nw_emoji_skull_love` | `emoji_skull_love` |
| `nw_emoji_skull_mindblown` | `emoji_skull_mindblown` |
| `nw_emoji_street_cool` | `emoji_street_cool` |

### `sc/emoji_65.sc` (1)

| `tomlId` | Оригинальный `export_name` |
|---|---|
| `nw_emoji_lny_moneyrain` | `emoji_lny_moneyrain` |

### `sc/emoji_66.sc` (3)

| `tomlId` | Оригинальный `export_name` |
|---|---|
| `nw_emoji_propass_fire` | `emoji_propass_fire` |
| `nw_emoji_propass_flag` | `emoji_propass_flag` |
| `nw_emoji_propass_music` | `emoji_propass_music` |

### `sc/emoji_67.sc` (1)

| `tomlId` | Оригинальный `export_name` |
|---|---|
| `nw_emoji_bolt` | `emoji_bolt` |

### `sc/emoji_68.sc` (1)

| `tomlId` | Оригинальный `export_name` |
|---|---|
| `nw_emoji_propass_ice` | `emoji_propass_ice` |

### `sc/emoji_69.sc` (2)

| `tomlId` | Оригинальный `export_name` |
|---|---|
| `nw_emoji_backtoschool_sleep` | `emoji_backtoschool_sleep` |
| `nw_emoji_bp_backtoschool_clock` | `emoji_bp_backtoschool_clock` |

### `sc/emoji_70.sc` (6)

| `tomlId` | Оригинальный `export_name` |
|---|---|
| `nw_emoji_heart_gem_magical` | `emoji_heart_gem_magical` |
| `nw_emoji_heart_key_magical` | `emoji_heart_key_magical` |
| `nw_emoji_hyper_thumbsup` | `emoji_hyper_thumbsup` |
| `nw_emoji_magic_bell_magical` | `emoji_magic_bell_magical` |
| `nw_emoji_ranked_pro_26` | `emoji_ranked_pro_26` |
| `nw_emoji_rock` | `emoji_rock` |
