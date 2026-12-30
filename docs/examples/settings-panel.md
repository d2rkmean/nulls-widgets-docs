---
id: settings-panel
title: Экран настроек
sidebar_label: Экран настроек
sidebar_position: 4
---

# Экран настроек

Полноценный экран параметров, собранный из `nw_app_bar`, `nw_card`, `nw_switch`, `nw_checkbox`, `nw_radio`, `nw_slider` и `nw_segmented_button`. Координаты уложены в безопасный коридор `y = 56..430`, чтобы не задевать системную кнопку `Exit`.

```lua
local CFG = {
    started = false,
    autoAim = true,
    sfx = true,
    toasts = true,
    quality = 2,   -- 1..3
    volume = 60,   -- 0..100 step 10
    diffIdx = 1,   -- 0=Easy, 1=Norm, 2=Pro
}

local BTN = {
    BACK      = 1001,
    CLOSE     = 1002,
    SW_AIM    = 1010,
    CB_SFX    = 1011,
    CB_TOAST  = 1012,
    RD_LOW    = 1021,
    RD_MED    = 1022,
    RD_HIGH   = 1023,
    VOL_MIN   = 1030,
    VOL_PLS   = 1031,
    SEG_0     = 1040,
    SEG_1     = 1041,
    SEG_2     = 1042,
}

local function toast(msg, kind)
    if not CFG.toasts then return end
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
            { action = "removeUIItem", id = 9900, delay = 1.8 },
        },
    })
end

local function renderSettings()
    event("updateUIItem", {
        id = 100,
        tomlId = "nw_app_bar",
        x = 540.0,
        y = 56.0,
        texts = { { binding = "title_txt", text = "SETTINGS" } },
        buttons = {
            { binding = "leading_btn", client_input_value = BTN.BACK },
            { binding = "action_btn", client_input_value = BTN.CLOSE },
        },
    })

    event("updateUIItem", {
        id = 101,
        tomlId = "nw_card",
        x = 295.0,
        y = 225.0,
        texts = {
            { binding = "title_txt", text = "General" },
            { binding = "subtitle_txt", text = "Switches & Checks" },
            { binding = "body_txt", text = "" },
        },
    })

    event("updateUIItem", {
        id = 102,
        tomlId = "nw_switch",
        x = 295.0,
        y = 205.0,
        animation = CFG.autoAim and "on" or "off",
        texts = { { binding = "label", text = CFG.autoAim and "Aim: ON" or "Aim: OFF" } },
        buttons = { { binding = "button", client_input_value = BTN.SW_AIM } },
    })

    event("updateUIItem", {
        id = 103,
        tomlId = "nw_checkbox",
        x = 295.0,
        y = 250.0,
        animation = CFG.sfx and "checked" or "unchecked",
        texts = { { binding = "label", text = "Sound FX" } },
        buttons = { { binding = "button", client_input_value = BTN.CB_SFX } },
    })

    event("updateUIItem", {
        id = 104,
        tomlId = "nw_checkbox",
        x = 295.0,
        y = 292.0,
        animation = CFG.toasts and "checked" or "unchecked",
        texts = { { binding = "label", text = "Toasts" } },
        buttons = { { binding = "button", client_input_value = BTN.CB_TOAST } },
    })

    local qLabels = { "Low GFX", "Med GFX", "High GFX" }
    for i = 1, 3 do
        event("updateUIItem", {
            id = 110 + i,
            tomlId = "nw_radio",
            x = 760.0,
            y = 172.0 + (i - 1) * 48.0,
            animation = (CFG.quality == i) and "selected" or "unselected",
            texts = { { binding = "label", text = qLabels[i] } },
            buttons = { { binding = "button", client_input_value = BTN.RD_LOW + (i - 1) } },
        })
    end

    event("updateUIItem", {
        id = 120,
        tomlId = "nw_slider",
        x = 340.0,
        y = 392.0,
        animation = "v" .. tostring(CFG.volume),
        texts = { { binding = "value_txt", text = "Vol " .. tostring(CFG.volume) .. "%" } },
        buttons = {
            { binding = "btn_minus", client_input_value = BTN.VOL_MIN },
            { binding = "btn_plus", client_input_value = BTN.VOL_PLS },
        },
    })

    event("updateUIItem", {
        id = 121,
        tomlId = "nw_segmented_button",
        x = 760.0,
        y = 392.0,
        animation = "sel_" .. tostring(CFG.diffIdx),
        texts = {
            { binding = "txt_0", text = "Easy" },
            { binding = "txt_1", text = "Norm" },
            { binding = "txt_2", text = "Pro" },
        },
        buttons = {
            { binding = "seg_0", client_input_value = BTN.SEG_0 },
            { binding = "seg_1", client_input_value = BTN.SEG_1 },
            { binding = "seg_2", client_input_value = BTN.SEG_2 },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN.BACK or input == BTN.CLOSE then
        toast("Settings saved", "success")
    elseif input == BTN.SW_AIM then
        CFG.autoAim = not CFG.autoAim
        renderSettings()
    elseif input == BTN.CB_SFX then
        CFG.sfx = not CFG.sfx
        renderSettings()
    elseif input == BTN.CB_TOAST then
        CFG.toasts = not CFG.toasts
        renderSettings()
    elseif input >= BTN.RD_LOW and input <= BTN.RD_HIGH then
        CFG.quality = input - BTN.RD_LOW + 1
        renderSettings()
    elseif input == BTN.VOL_MIN then
        CFG.volume = math.max(0, CFG.volume - 10)
        renderSettings()
    elseif input == BTN.VOL_PLS then
        CFG.volume = math.min(100, CFG.volume + 10)
        renderSettings()
    elseif input >= BTN.SEG_0 and input <= BTN.SEG_2 then
        CFG.diffIdx = input - BTN.SEG_0
        renderSettings()
    end
end)
server.customInputListeners:add(inputCb)

function tick()
    if server.isBattleEnded then return end
    if not CFG.started and (server:isIntroFinished() or server.tick >= 2) then
        CFG.started = true
        renderSettings()
    end
end
```

:::tip В реальном скрипте добавьте `sentSig`
Здесь вызов `renderSettings()` напрямую упрощён ради читаемости. Для продакшн-скриптов оборачивайте `event("updateUIItem", ...)` в [очередь с дедупликацией `sentSig`](/docs/examples/queue-and-dedupe), чтобы отправлять только изменившийся контрол.
:::
