---
id: helper-lib
title: Luau-хелпер NW
sidebar_label: Хелпер NW
sidebar_position: 2
---

# Luau-хелпер `NW`

Готовый встраиваемый блок (без `require`), который убирает рутину при работе с NullsWidgets из Luau:

- **очередь `<= 10/сек`**, coalescing по `id` и дедупликация `sentSig`;
- **`onClick` / `onToggle` / `onSelect`** прямо в виджете (без ручных `BTN.*` кодов и `if/elseif`);
- **автоматическая замена `id` + `removeUIItem`** при смене `tomlId` на одном ключе (например, переключение эмодзи);
- **группы** (`group = "modal"`, `NW.clearGroup("modal")`) для модалок и страниц;
- **размеры `size`** (`"sm" | "md" | "lg" | "xl"`) через `animation`;
- **раскладки** `NW.row` и `NW.column`.

## Быстрый пример

```lua
-- Вставьте блок NW (ниже) в начало скрипта

local modalOpen = false

local function render()
    NW.appBar("bar", {
        title = "NW Helper Demo",
        onBack = function() NW.toast("Back!", "info") end,
        onClose = function() NW.toast("Close!", "warning") end,
    })

    NW.row({ x = 540.0, y = 160.0, gap = 215.0 }, {
        function(x, y)
            NW.button("b_sm", { x = x, y = y, color = "green", size = "sm", text = "SMALL",
                onClick = function() NW.toast("size = sm", "success") end })
        end,
        function(x, y)
            NW.button("b_md", { x = x, y = y, color = "blue", size = "md", text = "MEDIUM",
                onClick = function() NW.toast("size = md", "info") end })
        end,
        function(x, y)
            NW.button("b_lg", { x = x, y = y, color = "yellow", size = "lg", text = "LARGE",
                onClick = function() NW.toast("size = lg", "warning") end })
        end,
    })

    NW.button("open", {
        x = 540.0, y = 320.0, color = "purple", text = "OPEN DIALOG",
        onClick = function()
            modalOpen = true
            NW.dialog("dlg", {
                group = "modal",
                title = "Confirm",
                body = "Opened in 5 lines!",
                onOk = function()
                    modalOpen = false
                    NW.clearGroup("modal")
                    NW.toast("OK!", "success")
                end,
                onCancel = function()
                    modalOpen = false
                    NW.clearGroup("modal")
                end,
            })
        end,
    })
end

NW.init({ skipIntro = true, disablePoison = true, botsDifficulty = -1 })

local started = false
function tick()
    if server.isBattleEnded then return end
    if not started and (server:isIntroFinished() or server.tick >= 2) then
        started = true
        render()
    end
    NW.flush()
end
```

## Поддержка `size` через `animation`

| Группа виджетов | Доступные анимации размера |
|---|---|
| `nw_container`, `nw_container_outlined`, `nw_card`, `nw_dialog`, `nw_app_bar`, `nw_divider`, `nw_text_button` | `md` (по умолчанию, `1.0×`), `sm` (`0.78×`), `lg` (`1.22×`), `xl` (`1.42×`) |
| `nw_elevated_button`, `nw_outlined_button`, `nw_fab`, `nw_chip`, `nw_avatar` | `<color>` (`1.0×`), `<color>_sm` (`0.78×`), `<color>_lg` (`1.22×`) |

Во всех многокадровых `.ui` также прописан `default_animation`.

## Код модуля `NW` (copy-paste)

```lua
-- ============================================================================
-- NullsWidgets Luau Helper (NW)
-- ============================================================================
-- Встраиваемый модуль для серверных Luau-скриптов Null's Brawl v70:
--   * Очередь событий (<= 10/сек), coalescing по id и дедупликация sentSig
--   * Автоматическая привязка onClick-функций (без ручных BTN.* кодов)
--   * Автозамена id + removeUIItem при смене tomlId на том же ключе
--   * Группы/страницы/модалки (NW.clearGroup)
--   * Поддержка size ("sm" | "md" | "lg" | "xl") и раскладок NW.row / NW.column
-- ============================================================================

local NW = {}

local _state = {
    nextId = 100,
    nextCode = 5000,
    keys = {},       -- key -> { id, tomlId, sig, group, codes = {code,...} }
    groups = {},     -- groupName -> { [key] = true }
    handlers = {},   -- code -> function(index, spec0)
    queue = {},
    head = 1,
    tail = 0,
    lastTick = -10,
    listenerAdded = false,
}

local function _push(action, payload)
    if (action == "updateUIItem" or action == "removeUIItem") and payload.id ~= nil then
        for i = _state.tail, _state.head, -1 do
            local ex = _state.queue[i]
            if ex ~= nil
                and (ex.action == "updateUIItem" or ex.action == "removeUIItem")
                and ex.payload.id == payload.id then
                ex.action = action
                ex.payload = payload
                return
            end
        end
    end
    if (_state.tail - _state.head) >= 120 then
        return
    end
    _state.tail = _state.tail + 1
    _state.queue[_state.tail] = { action = action, payload = payload }
end

local function _clearKeyHandlers(rec)
    if rec ~= nil and rec.codesByBinding ~= nil then
        for _, code in pairs(rec.codesByBinding) do
            _state.handlers[code] = nil
        end
        rec.codesByBinding = {}
    end
end

local function _allocCode(bk, fn, rec)
    _state.nextCode = _state.nextCode + 1
    local code = _state.nextCode
    _state.handlers[code] = fn
    rec.codesByBinding[bk] = code
    return code
end

local function _sig(tomlId, x, y, anim, texts, btnBindings)
    local parts = { tomlId, tostring(x), tostring(y), tostring(anim or "") }
    if texts ~= nil then
        for i = 1, #texts do
            parts[#parts + 1] = texts[i].binding .. "=" .. tostring(texts[i].text)
        end
    end
    if btnBindings ~= nil then
        for i = 1, #btnBindings do
            parts[#parts + 1] = "btn:" .. btnBindings[i]
        end
    end
    return table.concat(parts, "|")
end

local function _sizedAnim(base, size, onlySize)
    if onlySize then
        if size == "sm" or size == "lg" or size == "xl" then return size end
        return "md"
    end
    if size == "sm" then return base .. "_sm" end
    if size == "lg" then return base .. "_lg" end
    return base
end

function NW.init(opts)
    if not _state.listenerAdded then
        _state.listenerAdded = true
        local cb = createCallback("InputListener", function(index, spec0, input)
            local fn = _state.handlers[input]
            if fn ~= nil then
                fn(index, spec0, input)
            end
        end)
        server.customInputListeners:add(cb)
    end
    if opts ~= nil then
        if opts.skipIntro then server.hasIntroSkip = true end
        if opts.disablePoison then server.hasPoisonDisabled = true end
        if opts.botsDifficulty ~= nil then server.botsDifficulty = opts.botsDifficulty end
    end
end

function NW.flush()
    if _state.head > _state.tail or (server.tick - _state.lastTick) < 2 then
        return
    end
    local ev = _state.queue[_state.head]
    _state.queue[_state.head] = nil
    _state.head = _state.head + 1
    if _state.head > _state.tail then
        _state.head = 1
        _state.tail = 0
    end
    _state.lastTick = server.tick
    event(ev.action, ev.payload)
end

function NW.put(key, opts)
    local tomlId = opts.tomlId
    local rec = _state.keys[key]
    -- При смене tomlId на том же ключе удаляем старый id и выделяем новый
    if rec ~= nil and rec.tomlId ~= tomlId then
        _clearKeyHandlers(rec)
        if rec.group ~= nil and _state.groups[rec.group] ~= nil then
            _state.groups[rec.group][key] = nil
        end
        _push("removeUIItem", { id = rec.id })
        rec = nil
    end
    if rec == nil then
        _state.nextId = _state.nextId + 1
        rec = { id = _state.nextId, tomlId = tomlId, sig = nil, group = opts.group, codesByBinding = {} }
        _state.keys[key] = rec
    else
        if rec.group ~= nil and rec.group ~= opts.group and _state.groups[rec.group] ~= nil then
            _state.groups[rec.group][key] = nil
        end
        rec.group = opts.group
    end
    if opts.group ~= nil then
        if _state.groups[opts.group] == nil then _state.groups[opts.group] = {} end
        _state.groups[opts.group][key] = true
    end

    local btnBindings = {}
    local btnHandlers = {}
    if opts.buttons ~= nil then
        for binding, fn in pairs(opts.buttons) do
            btnBindings[#btnBindings + 1] = binding
            btnHandlers[binding] = fn
        end
        table.sort(btnBindings)
    end

    local sig = _sig(tomlId, opts.x, opts.y, opts.animation, opts.texts, btnBindings)
    if rec.sig == sig and #btnBindings == 0 then
        return rec.id
    end
    if rec.sig == sig then
        -- Обновляем коллбэки на существующих client_input_value без лишнего сетевого события
        for i = 1, #btnBindings do
            local bk = btnBindings[i]
            local code = rec.codesByBinding[bk]
            if code ~= nil then
                _state.handlers[code] = btnHandlers[bk]
            end
        end
        return rec.id
    end

    _clearKeyHandlers(rec)
    rec.sig = sig
    local payload = {
        id = rec.id,
        tomlId = tomlId,
        x = opts.x,
        y = opts.y,
    }
    if opts.animation ~= nil then payload.animation = opts.animation end
    if opts.texts ~= nil then payload.texts = opts.texts end
    if #btnBindings > 0 then
        payload.buttons = {}
        for i = 1, #btnBindings do
            local bk = btnBindings[i]
            payload.buttons[#payload.buttons + 1] = {
                binding = bk,
                client_input_value = _allocCode(bk, btnHandlers[bk], rec),
            }
        end
    end
    _push("updateUIItem", payload)
    return rec.id
end

function NW.remove(key)
    local rec = _state.keys[key]
    if rec == nil then return end
    _clearKeyHandlers(rec)
    if rec.group ~= nil and _state.groups[rec.group] ~= nil then
        _state.groups[rec.group][key] = nil
    end
    _state.keys[key] = nil
    _push("removeUIItem", { id = rec.id })
end

function NW.clearGroup(groupName)
    local grp = _state.groups[groupName]
    if grp == nil then return end
    local keys = {}
    for k, _ in pairs(grp) do keys[#keys + 1] = k end
    table.sort(keys)
    for i = 1, #keys do
        NW.remove(keys[i])
    end
    _state.groups[groupName] = nil
end

function NW.toast(text, kind, opts)
    local o = opts or {}
    _push("scheduleTasks", {
        tasks = {
            {
                action = "updateUIItem",
                tomlId = "nw_snackbar",
                id = o.id or 9900,
                x = o.x or 540.0,
                y = o.y or 108.0,
                animation = kind or "info",
                texts = { { binding = "txt", text = tostring(text) } },
            },
            { action = "removeUIItem", id = o.id or 9900, delay = o.delay or 2.2 },
        },
    })
end

-- ----------------------------------------------------------------------------
-- Раскладка (центрованная строка / колонка)
-- ----------------------------------------------------------------------------
function NW.row(opts, builders)
    local count = #builders
    if count == 0 then return end
    local gap = opts.gap or 120.0
    local startX = opts.x - ((count - 1) * gap) / 2.0
    for i = 1, count do
        builders[i](startX + (i - 1) * gap, opts.y)
    end
end

function NW.column(opts, builders)
    local count = #builders
    if count == 0 then return end
    local gap = opts.gap or 56.0
    local startY = opts.y - ((count - 1) * gap) / 2.0
    for i = 1, count do
        builders[i](opts.x, startY + (i - 1) * gap)
    end
end

-- ----------------------------------------------------------------------------
-- Удобные конструкторы виджетов
-- ----------------------------------------------------------------------------
function NW.text(key, o)
    return NW.put(key, {
        tomlId = o.tomlId or "nw_text", x = o.x, y = o.y, group = o.group,
        texts = { { binding = "txt", text = tostring(o.text or "") } },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.title(key, o) o.tomlId = "nw_text_title"; return NW.text(key, o) end
function NW.subtitle(key, o) o.tomlId = "nw_text_subtitle"; return NW.text(key, o) end
function NW.caption(key, o) o.tomlId = "nw_text_caption"; return NW.text(key, o) end
function NW.gradient(key, o) o.tomlId = "nw_text_gradient"; return NW.text(key, o) end

function NW.container(key, o)
    return NW.put(key, {
        tomlId = o.outlined and "nw_container_outlined" or "nw_container",
        x = o.x, y = o.y, group = o.group,
        animation = _sizedAnim("", o.size, true),
        texts = o.text and { { binding = "txt", text = tostring(o.text) } } or nil,
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.card(key, o)
    return NW.put(key, {
        tomlId = "nw_card", x = o.x, y = o.y, group = o.group,
        animation = _sizedAnim("", o.size, true),
        texts = {
            { binding = "title_txt", text = tostring(o.title or "") },
            { binding = "subtitle_txt", text = tostring(o.subtitle or "") },
            { binding = "body_txt", text = tostring(o.body or "") },
        },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.appBar(key, o)
    local btns = {}
    if o.onBack then btns.leading_btn = o.onBack end
    if o.onClose then btns.action_btn = o.onClose end
    return NW.put(key, {
        tomlId = "nw_app_bar", x = o.x or 540.0, y = o.y or 56.0, group = o.group,
        animation = _sizedAnim("", o.size, true),
        texts = { { binding = "title_txt", text = tostring(o.title or "") } },
        buttons = next(btns) ~= nil and btns or nil,
    })
end

function NW.navBar(key, o)
    local btns = {}
    local tabs = o.tabs or { "Tab 1", "Tab 2", "Tab 3" }
    if o.onSelect then
        for i = 0, 2 do
            local idx = i
            btns["tab_" .. tostring(i)] = function(pi, sp) o.onSelect(idx, pi, sp) end
        end
    end
    return NW.put(key, {
        tomlId = "nw_nav_bar", x = o.x or 540.0, y = o.y or 456.0, group = o.group,
        animation = "active_" .. tostring(o.active or 0),
        texts = {
            { binding = "txt_0", text = tostring(tabs[1] or "") },
            { binding = "txt_1", text = tostring(tabs[2] or "") },
            { binding = "txt_2", text = tostring(tabs[3] or "") },
        },
        buttons = next(btns) ~= nil and btns or nil,
    })
end

function NW.divider(key, o)
    return NW.put(key, {
        tomlId = "nw_divider", x = o.x, y = o.y, group = o.group,
        animation = _sizedAnim("", o.size, true),
    })
end

function NW.dialog(key, o)
    local btns = {}
    if o.onOk then btns.btn_ok = o.onOk end
    if o.onCancel then btns.btn_cancel = o.onCancel end
    return NW.put(key, {
        tomlId = "nw_dialog", x = o.x or 540.0, y = o.y or 275.0, group = o.group,
        animation = _sizedAnim("", o.size, true),
        texts = {
            { binding = "title_txt", text = tostring(o.title or "Dialog") },
            { binding = "body_txt", text = tostring(o.body or "") },
        },
        buttons = next(btns) ~= nil and btns or nil,
    })
end

function NW.button(key, o)
    local color = o.color or "blue"
    return NW.put(key, {
        tomlId = "nw_elevated_button", x = o.x, y = o.y, group = o.group,
        animation = _sizedAnim(color, o.size, false),
        texts = { { binding = "txt", text = tostring(o.text or "BUTTON") } },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.outlinedButton(key, o)
    local color = o.color or "blue"
    return NW.put(key, {
        tomlId = "nw_outlined_button", x = o.x, y = o.y, group = o.group,
        animation = _sizedAnim(color, o.size, false),
        texts = { { binding = "txt", text = tostring(o.text or "BUTTON") } },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.textButton(key, o)
    return NW.put(key, {
        tomlId = "nw_text_button", x = o.x, y = o.y, group = o.group,
        animation = _sizedAnim("", o.size, true),
        texts = { { binding = "txt", text = tostring(o.text or "BUTTON") } },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.iconButton(key, o)
    return NW.put(key, {
        tomlId = "nw_icon_button", x = o.x, y = o.y, group = o.group,
        animation = o.icon or "star",
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.fab(key, o)
    local color = o.color or "green"
    return NW.put(key, {
        tomlId = "nw_fab", x = o.x, y = o.y, group = o.group,
        animation = _sizedAnim(color, o.size, false),
        texts = { { binding = "txt", text = tostring(o.text or "") } },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.segmented(key, o)
    local btns = {}
    local labels = o.labels or { "A", "B", "C" }
    if o.onSelect then
        for i = 0, 2 do
            local idx = i
            btns["seg_" .. tostring(i)] = function(pi, sp) o.onSelect(idx, pi, sp) end
        end
    end
    return NW.put(key, {
        tomlId = "nw_segmented_button", x = o.x, y = o.y, group = o.group,
        animation = "sel_" .. tostring(o.active or 0),
        texts = {
            { binding = "txt_0", text = tostring(labels[1] or "") },
            { binding = "txt_1", text = tostring(labels[2] or "") },
            { binding = "txt_2", text = tostring(labels[3] or "") },
        },
        buttons = next(btns) ~= nil and btns or nil,
    })
end

function NW.switch(key, o)
    local anim = o.disabled and "disabled" or (o.value and "on" or "off")
    return NW.put(key, {
        tomlId = "nw_switch", x = o.x, y = o.y, group = o.group,
        animation = anim,
        texts = { { binding = "label", text = tostring(o.label or "") } },
        buttons = o.onToggle and { button = o.onToggle } or nil,
    })
end

function NW.checkbox(key, o)
    local anim = (o.state == "indeterminate") and "indeterminate" or (o.checked and "checked" or "unchecked")
    return NW.put(key, {
        tomlId = "nw_checkbox", x = o.x, y = o.y, group = o.group,
        animation = anim,
        texts = { { binding = "label", text = tostring(o.label or "") } },
        buttons = o.onToggle and { button = o.onToggle } or nil,
    })
end

function NW.radio(key, o)
    return NW.put(key, {
        tomlId = "nw_radio", x = o.x, y = o.y, group = o.group,
        animation = o.selected and "selected" or "unselected",
        texts = { { binding = "label", text = tostring(o.label or "") } },
        buttons = o.onSelect and { button = o.onSelect } or nil,
    })
end

function NW.chip(key, o)
    local state = o.state or "idle"
    return NW.put(key, {
        tomlId = "nw_chip", x = o.x, y = o.y, group = o.group,
        animation = _sizedAnim(state, o.size, false),
        texts = { { binding = "txt", text = tostring(o.text or "") } },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.stepper(key, o)
    local btns = {}
    if o.onMinus then btns.btn_minus = o.onMinus end
    if o.onPlus then btns.btn_plus = o.onPlus end
    return NW.put(key, {
        tomlId = "nw_stepper", x = o.x, y = o.y, group = o.group,
        texts = { { binding = "value_txt", text = tostring(o.value or 0) } },
        buttons = next(btns) ~= nil and btns or nil,
    })
end

function NW.slider(key, o)
    local val = math.max(0, math.min(100, math.floor((o.value or 0) / 10 + 0.5) * 10))
    local btns = {}
    if o.onMinus then btns.btn_minus = o.onMinus end
    if o.onPlus then btns.btn_plus = o.onPlus end
    return NW.put(key, {
        tomlId = "nw_slider", x = o.x, y = o.y, group = o.group,
        animation = "v" .. tostring(val),
        texts = { { binding = "value_txt", text = tostring(o.label or (tostring(val) .. "%")) } },
        buttons = next(btns) ~= nil and btns or nil,
    })
end

function NW.progress(key, o)
    local val = math.max(0, math.min(100, math.floor((o.value or 0) / 10) * 10))
    return NW.put(key, {
        tomlId = "nw_linear_progress", x = o.x, y = o.y, group = o.group,
        animation = "p" .. tostring(val),
        texts = { { binding = "txt", text = tostring(o.label or (tostring(val) .. "%")) } },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.loader(key, o)
    return NW.put(key, {
        tomlId = "nw_circular_loader", x = o.x, y = o.y, group = o.group,
        animation = "spin",
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.badge(key, o)
    local color = o.color or "red"
    return NW.put(key, {
        tomlId = "nw_badge", x = o.x, y = o.y, group = o.group,
        animation = color,
        texts = { { binding = "txt", text = (color == "dot") and "" or tostring(o.text or "") } },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.listTile(key, o)
    return NW.put(key, {
        tomlId = "nw_list_tile", x = o.x, y = o.y, group = o.group,
        animation = o.state or "default",
        texts = {
            { binding = "title_txt", text = tostring(o.title or "") },
            { binding = "subtitle_txt", text = tostring(o.subtitle or "") },
            { binding = "price_txt", text = tostring(o.price or "") },
        },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.avatar(key, o)
    local color = o.color or "blue"
    return NW.put(key, {
        tomlId = "nw_avatar", x = o.x, y = o.y, group = o.group,
        animation = _sizedAnim(color, o.size, false),
        texts = { { binding = "txt", text = tostring(o.text or "") } },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.emoji(key, o)
    return NW.put(key, {
        tomlId = o.tomlId, x = o.x, y = o.y, group = o.group,
        buttons = o.onClick and { self = o.onClick } or nil,
    })
end

NW.native = {}

function NW.native.icon(key, o)
    return NW.put(key, {
        tomlId = o.tomlId, x = o.x, y = o.y, group = o.group,
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.native.switchItem(key, o)
    return NW.put(key, {
        tomlId = "nw_ui_switch_item", x = o.x, y = o.y, group = o.group,
        animation = o.value and "enable" or "disable",
        texts = { { binding = "txt", text = tostring(o.label or "") } },
        buttons = o.onToggle and { button = o.onToggle } or nil,
    })
end

function NW.native.buttonTry(key, o)
    return NW.put(key, {
        tomlId = "nw_ui_button_try", x = o.x, y = o.y, group = o.group,
        texts = { { binding = "txt", text = tostring(o.text or "TRY") } },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.native.wishlist(key, o)
    return NW.put(key, {
        tomlId = "nw_ui_wishlist", x = o.x, y = o.y, group = o.group,
        animation = o.value and "true" or "false",
        buttons = o.onToggle and { button = o.onToggle } or nil,
    })
end

function NW.native.loading(key, o)
    return NW.put(key, {
        tomlId = "nw_ui_loading", x = o.x, y = o.y, group = o.group,
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.native.divider(key, o)
    return NW.put(key, {
        tomlId = "nw_ui_divider", x = o.x, y = o.y, group = o.group,
        texts = { { binding = "txt", text = tostring(o.text or "") } },
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

function NW.native.checkmark(key, o)
    return NW.put(key, {
        tomlId = "nw_ui_checkmark", x = o.x, y = o.y, group = o.group,
        buttons = o.onClick and { button = o.onClick } or nil,
    })
end

return NW
```
