---
id: quick-start
title: Быстрый старт — кнопка и тост
sidebar_label: Быстрый старт
sidebar_position: 1
---

# Быстрый старт: кнопка и тост

Минимальный самодостаточный Luau-скрипт, который:

1. Настраивает матч (отключает яд, пропускает интро и отключает ботов).
2. Показывает зелёную 3D-кнопку `nw_elevated_button` по центру экрана `(540, 304)`.
3. При каждом нажатии увеличивает счётчик, обновляет подпись кнопки и показывает временный тост `nw_snackbar` на `2.0` секунды через `scheduleTasks`.

```lua
local STATE = {
    configured = false,
    started = false,
    clicks = 0,
}

local BTN_PLAY = 1001

local function showToast(text, kind)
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
                delay = 2.0,
            },
        },
    })
end

local function renderButton()
    event("updateUIItem", {
        id = 1,
        tomlId = "nw_elevated_button",
        x = 540.0,
        y = 304.0,
        animation = "green",
        texts = {
            {
                binding = "txt",
                text = (STATE.clicks == 0) and "TAP ME" or ("CLICKS: " .. tostring(STATE.clicks)),
            },
        },
        buttons = {
            { binding = "button", client_input_value = BTN_PLAY },
        },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_PLAY then
        STATE.clicks = STATE.clicks + 1
        renderButton()
        showToast("Нажатий: " .. tostring(STATE.clicks), "success")
    end
end)
server.customInputListeners:add(inputCb)

function tick()
    if server.isBattleEnded then
        return
    end
    if not STATE.configured then
        STATE.configured = true
        server.hasPoisonDisabled = true
        server.hasIntroSkip = true
        server.botsDifficulty = -1
    end
    if not STATE.started and (server:isIntroFinished() or server.tick >= 2) then
        STATE.started = true
        renderButton()
        showToast("HUD готов!", "info")
    end
end
```

## На что обратить внимание

- Кнопка использует `animation = "green"` — без этого поля `nw_elevated_button` начнёт перебирать все 6 цветов.
- Тост отправляется на `y = 108.0` и использует тот же `id = 9900`, поэтому повторный клик аккуратно обновляет существующее уведомление и продлевает его удаление.
- Для частых нажатий и сложных HUD используйте [очередь событий с coalescing и `sentSig`](/docs/examples/queue-and-dedupe).
