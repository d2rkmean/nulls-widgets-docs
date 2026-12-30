---
id: modal-dialog
title: Модальное окно подтверждения
sidebar_label: Модальный диалог
sidebar_position: 3
---

# Модальное окно подтверждения (`nw_dialog` + `nw_snackbar`)

Паттерн подтверждения важного действия (покупка, сброс, rebirth): пользователь нажимает кнопку действия, открывается `nw_dialog` по центру экрана `(540, 275)`, и после выбора `OK` или `Cancel` диалог удаляется, а результат выводится в `nw_snackbar`.

```lua
local STATE = {
    started = false,
    dialogOpen = false,
    rebirths = 0,
    coins = 250,
}

local BTN = {
    OPEN   = 510,
    OK     = 511,
    CANCEL = 512,
}

local function toast(text, kind)
    event("scheduleTasks", {
        tasks = {
            {
                action = "updateUIItem",
                tomlId = "nw_snackbar",
                id = 9900,
                x = 540.0,
                y = 108.0,
                animation = kind or "info",
                texts = { { binding = "txt", text = text } },
            },
            {
                action = "removeUIItem",
                id = 9900,
                delay = 2.5,
            },
        },
    })
end

local function renderBase()
    event("updateUIItem", {
        id = 10,
        tomlId = "nw_chip",
        x = 540.0,
        y = 180.0,
        animation = "gold",
        texts = {
            {
                binding = "txt",
                text = string.format("C:%d R:%d", STATE.coins, STATE.rebirths),
            },
        },
    })
    event("updateUIItem", {
        id = 11,
        tomlId = "nw_elevated_button",
        x = 540.0,
        y = 390.0,
        animation = "purple",
        texts = { { binding = "txt", text = "REBIRTH" } },
        buttons = { { binding = "button", client_input_value = BTN.OPEN } },
    })
end

local function setDialogVisible(visible)
    STATE.dialogOpen = visible
    if visible then
        event("updateUIItem", {
            id = 699,
            tomlId = "nw_dialog",
            x = 540.0,
            y = 275.0,
            texts = {
                { binding = "title_txt", text = "REBIRTH" },
                { binding = "body_txt", text = "Cost: 100 Coins\nReward: x" .. tostring(STATE.rebirths + 2) .. " mult!" },
            },
            buttons = {
                { binding = "btn_ok", client_input_value = BTN.OK },
                { binding = "btn_cancel", client_input_value = BTN.CANCEL },
            },
        })
    else
        event("removeUIItem", { id = 699 })
    end
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN.OPEN then
        setDialogVisible(not STATE.dialogOpen)
    elseif input == BTN.OK then
        if STATE.coins >= 100 then
            STATE.coins = STATE.coins - 100
            STATE.rebirths = STATE.rebirths + 1
            toast("Rebirth x" .. tostring(STATE.rebirths + 1) .. "!", "success")
            renderBase()
        else
            toast("Need 100 Coins!", "error")
        end
        setDialogVisible(false)
    elseif input == BTN.CANCEL then
        setDialogVisible(false)
        toast("Cancelled", "warning")
    end
end)
server.customInputListeners:add(inputCb)

function tick()
    if server.isBattleEnded then return end
    if not STATE.started and (server:isIntroFinished() or server.tick >= 2) then
        STATE.started = true
        renderBase()
    end
end
```

## Полезные детали

- `body_txt` внутри `nw_dialog` имеет область `316×92 px`, поэтому удобно использовать перенос строки `\n` для 2–3 коротких строк.
- Кнопка подтверждения использует `binding = "btn_ok"`, кнопка отмены — `binding = "btn_cancel"`.
- У самого `nw_dialog` нет секции `[animations]`, поэтому поле `animation` опускается.
