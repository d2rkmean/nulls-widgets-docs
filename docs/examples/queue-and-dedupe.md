---
id: queue-and-dedupe
title: Очередь событий с coalescing и sentSig
sidebar_label: Очередь и дедупликация
sidebar_position: 2
---

# Очередь событий с coalescing и `sentSig`

В Null’s Brawl действует ограничение **`≤ 20 событий/сек`**. Если на один клик обновляется сразу 6–10 виджетов или работает автокликер, прямые вызовы `event("updateUIItem", ...)` переполняют канал.

Ниже — готовый переиспользуемый хелпер:

- **Coalescing по `id`:** повторное обновление того же виджета перезаписывает ожидающую запись в очереди.
- **Дедупликация `sentSig[id]`:** если `tomlId`, координаты, анимация, тексты и кнопки не поменялись, событие вообще не отправляется.
- **Дросселирование (`server.tick - lastEvTick >= 2`):** при `20 тиках/сек` на клиент уходит не больше **`10 событий/сек`**.
- **Ограничение буфера (`>= 80`):** защита от бесконечного роста очереди при лагах.

```lua
local UI = {
    sentSig = {},
    evQueue = {},
    evHead = 1,
    evTail = 0,
    lastEvTick = -10,
}

function UI.pushEvent(action, payload)
    if (action == "updateUIItem" or action == "removeUIItem") and payload.id ~= nil then
        for i = UI.evTail, UI.evHead, -1 do
            local existing = UI.evQueue[i]
            if existing ~= nil
                and (existing.action == "updateUIItem" or existing.action == "removeUIItem")
                and existing.payload.id == payload.id then
                existing.action = action
                existing.payload = payload
                return
            end
        end
    end
    if (UI.evTail - UI.evHead) >= 80 then
        return
    end
    UI.evTail = UI.evTail + 1
    UI.evQueue[UI.evTail] = { action = action, payload = payload }
end

function UI.flushEvents()
    if UI.evHead > UI.evTail then
        return
    end
    if (server.tick - UI.lastEvTick) < 2 then
        return
    end
    local ev = UI.evQueue[UI.evHead]
    UI.evQueue[UI.evHead] = nil
    UI.evHead = UI.evHead + 1
    if UI.evHead > UI.evTail then
        UI.evHead = 1
        UI.evTail = 0
    end
    UI.lastEvTick = server.tick
    event(ev.action, ev.payload)
end

local function uiSignature(tomlId, x, y, anim, texts, buttons)
    local parts = { tomlId, tostring(x), tostring(y), tostring(anim or "") }
    if texts ~= nil then
        for i = 1, #texts do
            parts[#parts + 1] = texts[i].binding .. "=" .. texts[i].text
        end
    end
    if buttons ~= nil then
        for i = 1, #buttons do
            parts[#parts + 1] = buttons[i].binding .. ":" .. tostring(buttons[i].client_input_value)
        end
    end
    return table.concat(parts, "|")
end

function UI.put(id, tomlId, x, y, anim, texts, buttons)
    local sig = uiSignature(tomlId, x, y, anim, texts, buttons)
    if UI.sentSig[id] == sig then
        return
    end
    UI.sentSig[id] = sig
    local payload = { id = id, tomlId = tomlId, x = x, y = y }
    if anim ~= nil then payload.animation = anim end
    if texts ~= nil then payload.texts = texts end
    if buttons ~= nil then payload.buttons = buttons end
    UI.pushEvent("updateUIItem", payload)
end

function UI.rm(id)
    if UI.sentSig[id] == nil then
        return
    end
    UI.sentSig[id] = nil
    UI.pushEvent("removeUIItem", { id = id })
end

function UI.toast(msg, kind)
    UI.pushEvent("scheduleTasks", {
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
            {
                action = "removeUIItem",
                id = 9900,
                delay = 2.2,
            },
        },
    })
end

-- Пример использования со счётчиком
local score = 0
local BTN_ADD = 1001

local function render()
    UI.put(10, "nw_chip", 540.0, 210.0, "gold", {
        { binding = "txt", text = "Score: " .. tostring(score) },
    }, nil)
    UI.put(11, "nw_elevated_button", 540.0, 304.0, "green", {
        { binding = "txt", text = "+1" },
    }, {
        { binding = "button", client_input_value = BTN_ADD },
    })
end

local inputCb = createCallback("InputListener", function(index, spec0, input)
    if input == BTN_ADD then
        score = score + 1
        -- Кнопка не поменялась, поэтому sentSig автоматически пропустит её повторную отправку!
        render()
        if score % 10 == 0 then
            UI.toast("Milestone: " .. tostring(score), "success")
        end
    end
end)
server.customInputListeners:add(inputCb)

local started = false
function tick()
    if server.isBattleEnded then return end
    if not started and (server:isIntroFinished() or server.tick >= 2) then
        started = true
        render()
    end
    UI.flushEvents()
end
```

## Совет по `removeUIItem`

Обратите внимание: `UI.rm(id)` очищает `UI.sentSig[id] = nil`. Если позже тот же `id` снова будет показан с тем же содержимым, он гарантированно отправится на клиент повторно.
