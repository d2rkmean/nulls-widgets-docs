---
id: emoji-browser
title: Браузер иконок emoji_*.sc
sidebar_label: Браузер иконок
sidebar_position: 6
---

# Браузер иконок (`nw_emoji_*`) с заменой `id`

Ключевой приём для динамической смены `tomlId`: `updateUIItem` обновляет элемент **на месте** и **не пересоздаёт** его под новый `tomlId`. Поэтому при каждом переключении иконки нужно:

1. Вычислить новый уникальный `id` (`6100 + emojiIdx`).
2. Удалить предыдущий `currentEmojiId` через `removeUIItem`.
3. Отправить новую иконку с `binding = "self"`.

```lua
local EMOJI_SHOWCASE = {
    { id = "nw_emoji_thumbsup",              label = "ThumbsUp" },
    { id = "nw_emoji_fire",                  label = "Fire" },
    { id = "nw_emoji_laugh",                 label = "Laugh" },
    { id = "nw_emoji_skull_mindblown",       label = "MindBlown" },
    { id = "nw_emoji_starr_happy",           label = "StarrHappy" },
    { id = "nw_emoji_scstore_gems",          label = "Gems" },
    { id = "nw_emoji_champie_holdthetrophy", label = "Trophy" },
    { id = "nw_emoji_lny_moneyrain",         label = "MoneyRain" },
    { id = "nw_emoji_heart_gem_magical",     label = "HeartGem" },
}

local STATE = {
    started = false,
    emojiIdx = 1,
    currentEmojiId = nil,
}

local BTN = {
    PREV = 520,
    NEXT = 521,
    TAP  = 522,
}

local function toast(msg, kind)
    event("scheduleTasks", {
        tasks = {
            {
                action = "updateUIItem",
                tomlId = "nw_snackbar",
                id = 9900,
                x = 540.0,
                y = 108.0,
                animation = kind or "info",
                texts = { { binding = "txt", text = msg } },
            },
            { action = "removeUIItem", id = 9900, delay = 2.0 },
        },
    })
end

local function renderBrowser()
    local em = EMOJI_SHOWCASE[STATE.emojiIdx]

    event("updateUIItem", {
        id = 610,
        tomlId = "nw_card",
        x = 540.0,
        y = 190.0,
        texts = {
            { binding = "title_txt", text = "emoji.sc Browser" },
            { binding = "subtitle_txt", text = tostring(STATE.emojiIdx) .. "/" .. tostring(#EMOJI_SHOWCASE) .. " " .. em.label },
            { binding = "body_txt", text = em.id },
        },
        buttons = { { binding = "button", client_input_value = BTN.NEXT } },
    })

    local newEmojiId = 6100 + STATE.emojiIdx
    if STATE.currentEmojiId ~= nil and STATE.currentEmojiId ~= newEmojiId then
        event("removeUIItem", { id = STATE.currentEmojiId })
    end
    STATE.currentEmojiId = newEmojiId

    event("updateUIItem", {
        id = newEmojiId,
        tomlId = em.id,
        x = 540.0,
        y = 310.0,
        buttons = { { binding = "self", client_input_value = BTN.TAP } },
    })

    event("updateUIItem", {
        id = 612,
        tomlId = "nw_outlined_button",
        x = 430.0,
        y = 390.0,
        animation = "yellow",
        texts = { { binding = "txt", text = "< PREV" } },
        buttons = { { binding = "button", client_input_value = BTN.PREV } },
    })

    event("updateUIItem", {
        id = 613,
        tomlId = "nw_outlined_button",
        x = 650.0,
        y = 390.0,
        animation = "blue",
        texts = { { binding = "txt", text = "NEXT >" } },
        buttons = { { binding = "button", client_input_value = BTN.NEXT } },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN.PREV then
        STATE.emojiIdx = STATE.emojiIdx - 1
        if STATE.emojiIdx < 1 then STATE.emojiIdx = #EMOJI_SHOWCASE end
        renderBrowser()
    elseif input == BTN.NEXT then
        STATE.emojiIdx = STATE.emojiIdx + 1
        if STATE.emojiIdx > #EMOJI_SHOWCASE then STATE.emojiIdx = 1 end
        renderBrowser()
    elseif input == BTN.TAP then
        local em = EMOJI_SHOWCASE[STATE.emojiIdx]
        toast("Emoji: " .. em.label, "success")
    end
end)
server.customInputListeners:add(inputCb)

function tick()
    if server.isBattleEnded then return end
    if not STATE.started and (server:isIntroFinished() or server.tick >= 2) then
        STATE.started = true
        renderBrowser()
    end
end
```

Полный список всех 48 включённых иконок находится в разделе [«Каталог эмодзи»](/docs/emojis/catalog).
