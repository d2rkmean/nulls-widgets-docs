---
id: catalog
title: Нативные элементы из sc/ui.sc
sidebar_label: Нативные (sc/ui.sc)
sidebar_position: 1
---

# Нативные элементы из `sc/ui.sc` (`nw_ui_*`)

Помимо 30 виджетов в стиле `ui.sc`, пакет **NullsWidgets** включает **18** прямых ссылок на экспортированные клипы самого `sc/ui.sc` (`sc_file_source = "ClientFile"`).

Для модальных окон рекомендуется использовать `nw_dialog` из основного набора.

Во всех файлах заданы `interactive = [""]` и `[buttons]`, поэтому каждый элемент можно сразу делать кликабельным.

## Сводная таблица

| `tomlId` | `export_name` в `sc/ui.sc` | `bindings` | `buttons` | `animations` |
|---|---|---|---|---|
| `nw_ui_button_try` | `button_try_item` | `txt`, `self` | `button` | — |
| `nw_ui_checkmark` | `skin_checkmark` | `self` | `button` | — |
| `nw_ui_divider` | `band_divider_new` | `txt`, `self` | `button` | — |
| `nw_ui_icon_bling` | `icon_resource_cosmetic_coins` | `self` | `button` | — |
| `nw_ui_icon_clubcoin` | `icon_resource_clubcoin` | `self` | `button` | — |
| `nw_ui_icon_coin` | `icon_resource_coin` | `self` | `button` | — |
| `nw_ui_icon_credits` | `icon_resource_recruit_token` | `self` | `button` | — |
| `nw_ui_icon_firstwin` | `icon_resource_firstwin` | `self` | `button` | — |
| `nw_ui_icon_gem` | `icon_resource_gem` | `self` | `button` | — |
| `nw_ui_icon_key` | `icon_resource_key` | `self` | `button` | — |
| `nw_ui_icon_powerpoints` | `icon_resource_powerpoints` | `self` | `button` | — |
| `nw_ui_icon_random_reward` | `icon_resource_random_reward` | `self` | `button` | — |
| `nw_ui_icon_season_trophy` | `icon_resource_season_trophy` | `self` | `button` | — |
| `nw_ui_icon_starpt` | `icon_resource_starpt` | `self` | `button` | — |
| `nw_ui_icon_trophy` | `icon_resource_trophy` | `self` | `button` | — |
| `nw_ui_loading` | `loading` | `self` | `button` | — |
| `nw_ui_switch_item` | `privacy_switch_item` | `txt`, `self` | `button` | `enable`, `disable` |
| `nw_ui_wishlist` | `button_wishlist` | `self` | `button` | `false`, `true` |

## Примеры использования

### Переключатель (`nw_ui_switch_item`)

```lua
local enabled = true

local function renderSwitch()
    event("updateUIItem", {
        id = 710,
        tomlId = "nw_ui_switch_item",
        x = 540.0,
        y = 304.0,
        animation = enabled and "enable" or "disable",
        texts = { { binding = "txt", text = "Notifications" } },
        buttons = { { binding = "button", client_input_value = 3010 } },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == 3010 then
        enabled = not enabled
        renderSwitch()
    end
end)
server.customInputListeners:add(inputCb)
renderSwitch()
```

### Кнопка, спиннер и иконки ресурсов

```lua
event("updateUIItem", {
    id = 720,
    tomlId = "nw_ui_button_try",
    x = 540.0,
    y = 260.0,
    texts = { { binding = "txt", text = "TRY" } },
    buttons = { { binding = "button", client_input_value = 3020 } },
})

event("updateUIItem", {
    id = 721,
    tomlId = "nw_ui_loading",
    x = 540.0,
    y = 340.0,
    buttons = { { binding = "button", client_input_value = 3021 } },
})

event("updateUIItem", {
    id = 722,
    tomlId = "nw_ui_icon_gem",
    x = 460.0,
    y = 180.0,
    buttons = { { binding = "button", client_input_value = 3022 } },
})

event("updateUIItem", {
    id = 723,
    tomlId = "nw_ui_icon_coin",
    x = 540.0,
    y = 180.0,
    buttons = { { binding = "button", client_input_value = 3023 } },
})

event("updateUIItem", {
    id = 724,
    tomlId = "nw_ui_icon_trophy",
    x = 620.0,
    y = 180.0,
    buttons = { { binding = "button", client_input_value = 3024 } },
})
```
