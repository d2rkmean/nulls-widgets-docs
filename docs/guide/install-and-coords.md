---
id: install-and-coords
title: Установка и координатная сетка
sidebar_label: Установка и координаты
sidebar_position: 1
---

# Установка и координатная сетка

На этой странице — как распаковать `NullsWidgets.NullsBrawlAssets` в клиент Null’s Brawl v70 и как раскладывать виджеты по экрану без конфликтов с кнопкой `Exit`.

## 1. Установка

Неподписанные локальные моды хранятся **распакованными папками** в каталоге `/storage/emulated/0/NullsBrawlMods/<uuid>/`:

```bash
MOD_DIR=/storage/emulated/0/NullsBrawlMods/<uuid>
adb push NullsWidgets.NullsBrawlAssets /sdcard/Download/NullsWidgets.NullsBrawlAssets
adb shell "rm -rf '$MOD_DIR' && mkdir -p '$MOD_DIR' && unzip -q -o /sdcard/Download/NullsWidgets.NullsBrawlAssets -d '$MOD_DIR'"
```

После распаковки **полностью перезапустите Null’s Brawl**, чтобы клиент заново считал `sc/sprays_68.sc` и файлы `toml/*.ui`.

## 2. Логическая сетка экрана (`~1080×608`)

На стандартном экране **16:9** логическая сетка UI соответствует примерно **`1080 × 608`**:

| Ориентир | Координаты `(x, y)` | Комментарий |
|---|---|---|
| Левый верхний угол | `(0.0, 0.0)` | Начало координат |
| Центр экрана | `(540.0, 304.0)` | Удобно для `nw_dialog` (`y = 275.0`) или одиночной кнопки |
| Верхняя панель (`nw_app_bar`) | `(540.0, 56.0)` | Свободно помещается под верхним краем |
| Область тоста (`nw_snackbar`) | `(540.0, 108.0)` | Сразу под `nw_app_bar`, не перекрывает центр |
| Левый сайдбар | `x ≈ 68.0`, `y = 165..390` | Кнопки `nw_icon_button` с шагом `75 px` |
| Безопасная нижняя панель | `y ≈ 456.0` | Верхний предел для `nw_nav_bar` и нижнего HUD |
| Кнопка `Exit` в клиенте | `x ≈ 540.0`, `y ≈ 502..552` | **Не размещайте кликабельные виджеты в этой зоне** |

```mermaid
flowchart TB
    TOP["y = 56 — Верхняя панель (nw_app_bar / HUD)"]
    TOAST["y = 108 — Всплывающий тост (nw_snackbar)"]
    BODY["y = 145..410 — Основной контент (левый сайдбар x=68, центр x=540)"]
    BOTTOM["y = 456 — Безопасная нижняя граница (nw_nav_bar / кнопки действий)"]
    EXIT["y = 502..552 — ЗОНА КНОПКИ Exit (не перекрывать!)"]
    TOP --> TOAST --> BODY --> BOTTOM --> EXIT
```

## 3. Проверка раскладки на экране

Минимальный пример с безопасным размещением шапки, центральной кнопки и нижней навигации:

```lua
event("updateUIItem", {
    id = 100,
    tomlId = "nw_app_bar",
    x = 540.0,
    y = 56.0,
    texts = {
        { binding = "title_txt", text = "Demo Layout" },
    },
    buttons = {
        { binding = "leading_btn", client_input_value = 101 },
        { binding = "action_btn", client_input_value = 102 },
    },
})

event("updateUIItem", {
    id = 101,
    tomlId = "nw_elevated_button",
    x = 540.0,
    y = 290.0,
    animation = "blue",
    texts = {
        { binding = "txt", text = "CENTER" },
    },
    buttons = {
        { binding = "button", client_input_value = 103 },
    },
})

event("updateUIItem", {
    id = 102,
    tomlId = "nw_nav_bar",
    x = 540.0,
    y = 456.0,
    animation = "active_0",
    texts = {
        { binding = "txt_0", text = "Home" },
        { binding = "txt_1", text = "Shop" },
        { binding = "txt_2", text = "Set" },
    },
    buttons = {
        { binding = "tab_0", client_input_value = 110 },
        { binding = "tab_1", client_input_value = 111 },
        { binding = "tab_2", client_input_value = 112 },
    },
})
```

:::tip Адаптация под узкие и широкие экраны
Для большинства меню держите контент внутри горизонтального коридора `x ∈ [68, 980]` и вертикального `y ∈ [52, 456]`.
:::
