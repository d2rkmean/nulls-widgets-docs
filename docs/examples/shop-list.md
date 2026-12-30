---
id: shop-list
title: Мини-магазин
sidebar_label: Мини-магазин
sidebar_position: 5
---

# Мини-магазин (`nw_list_tile` + `nw_badge` + `nw_chip` + `nw_emoji_*`)

Пример компактной витрины товаров с балансом в чипах, иконками из `emoji_*.sc`, тремя строками `nw_list_tile` и золотым/красным бейджем доступных покупок.

```lua
local SHOP = {
    started = false,
    coins = 350,
    gems = 40,
    bought = { false, false, false },
}

local ITEMS = {
    {
        title = "Power Sword",
        sub = "+15% damage",
        price = 100,
        currency = "coins",
        icon = "nw_emoji_mecha_sword",
        accent = false,
    },
    {
        title = "Starr Boost",
        sub = "2x reward drop",
        price = 20,
        currency = "gems",
        icon = "nw_emoji_starr_special",
        accent = true,
    },
    {
        title = "Trophy Aura",
        sub = "Golden trail",
        price = 250,
        currency = "coins",
        icon = "nw_emoji_champie_holdthetrophy",
        accent = false,
    },
}

local BTN_BUY_BASE = 2000 -- 2001..2003

local function toast(msg, kind)
    event("scheduleTasks", {
        tasks = {
            {
                action = "updateUIItem",
                tomlId = "nw_snackbar",
                id = 9900,
                x = 540.0,
                y = 112.0,
                animation = kind or "info",
                texts = { { binding = "txt", text = msg } },
            },
            { action = "removeUIItem", id = 9900, delay = 2.0 },
        },
    })
end

local function canBuy(item)
    if item.currency == "coins" then
        return SHOP.coins >= item.price
    end
    return SHOP.gems >= item.price
end

local function renderShop()
    event("updateUIItem", {
        id = 100,
        tomlId = "nw_emoji_moneygale",
        x = 300.0,
        y = 56.0,
        buttons = { { binding = "self", client_input_value = 2100 } },
    })
    event("updateUIItem", {
        id = 101,
        tomlId = "nw_chip",
        x = 400.0,
        y = 56.0,
        animation = "gold",
        texts = { { binding = "txt", text = tostring(SHOP.coins) } },
    })
    event("updateUIItem", {
        id = 102,
        tomlId = "nw_emoji_scstore_gems",
        x = 560.0,
        y = 56.0,
        buttons = { { binding = "self", client_input_value = 2101 } },
    })
    event("updateUIItem", {
        id = 103,
        tomlId = "nw_chip",
        x = 660.0,
        y = 56.0,
        animation = "selected",
        texts = { { binding = "txt", text = tostring(SHOP.gems) } },
    })

    local affordable = 0
    for i = 1, #ITEMS do
        local item = ITEMS[i]
        local isBought = SHOP.bought[i]
        local y = 185.0 + (i - 1) * 86.0
        local anim = isBought and "bought" or (item.accent and "accent" or "default")
        local suffix = (item.currency == "coins") and " C" or " G"
        local priceText = isBought and "DONE" or (tostring(item.price) .. suffix)

        if not isBought and canBuy(item) then
            affordable = affordable + 1
        end

        event("updateUIItem", {
            id = 200 + i,
            tomlId = item.icon,
            x = 330.0,
            y = y,
            buttons = { { binding = "self", client_input_value = BTN_BUY_BASE + i } },
        })
        event("updateUIItem", {
            id = 210 + i,
            tomlId = "nw_list_tile",
            x = 560.0,
            y = y,
            animation = anim,
            texts = {
                { binding = "title_txt", text = item.title },
                { binding = "subtitle_txt", text = item.sub },
                { binding = "price_txt", text = priceText },
            },
            buttons = { { binding = "button", client_input_value = BTN_BUY_BASE + i } },
        })
    end

    event("updateUIItem", {
        id = 250,
        tomlId = "nw_badge",
        x = 760.0,
        y = 56.0,
        animation = (affordable > 0) and "red" or "green",
        texts = { { binding = "txt", text = tostring(affordable) } },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input >= BTN_BUY_BASE + 1 and input <= BTN_BUY_BASE + #ITEMS then
        local idx = input - BTN_BUY_BASE
        local item = ITEMS[idx]
        if SHOP.bought[idx] then
            toast("Already bought!", "warning")
            return
        end
        if not canBuy(item) then
            toast("Not enough " .. item.currency .. "!", "error")
            return
        end
        if item.currency == "coins" then
            SHOP.coins = SHOP.coins - item.price
        else
            SHOP.gems = SHOP.gems - item.price
        end
        SHOP.bought[idx] = true
        toast("Bought: " .. item.title, "success")
        renderShop()
    elseif input == 2100 then
        toast("Coins: " .. tostring(SHOP.coins), "info")
    elseif input == 2101 then
        toast("Gems: " .. tostring(SHOP.gems), "info")
    end
end)
server.customInputListeners:add(inputCb)

function tick()
    if server.isBattleEnded then return end
    if not SHOP.started and (server:isIntroFinished() or server.tick >= 2) then
        SHOP.started = true
        renderShop()
    end
end
```

Обратите внимание: нажатие как по самой строке `nw_list_tile` (`binding = "button"`), так и по иконке `nw_emoji_*` слева (`binding = "self"`) привязано к одному `client_input_value`, что делает клик удобнее.
