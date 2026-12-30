---
id: nw_divider
title: nw_divider
sidebar_label: nw_divider
---

# `nw_divider`

<div class="nw-pill-row"><span class="nw-pill nw-pill--blue">Layout</span><span class="nw-pill nw-pill--green">bindings: 1</span><span class="nw-pill nw-pill--green">buttons: 1</span></div>

Горизонтальный разделитель

## Зачем нужен

Минималистичный визуальный разделитель для аккуратной группировки блоков интерфейса: отделяет шапку с типографикой от панелей, список настроек от нижней кнопки действия или категории товаров.

**Типовые сценарии:**
- отделение заголовка/подписи от блока карточек (например, на `y = 260.0`);
- визуальный разделитель между группами переключателей внутри меню.

## ID и контракт

| Параметр | Значение |
|---|---|
| `tomlId` | `nw_divider` |
| `export_name` | `nw_divider` |
| `sc_file` | `sc/sprays_68.sc` |
| Файл в моде | `toml/nw_divider.ui` |
| `priority` | `10` |
| `interactive` | `[""]` |
| Геометрия / стиль | Горизонтальная полоса `260×8 px` (`divider_bar`, тёмная обводка + серо-синяя сердцевина `#52648E`). |

### `bindings`

| Имя `binding` | `path` в `.ui` | Назначение |
|---|---|---|
| `self` | `""` | Корневой объект клипа (для кликабельности) |

### `buttons`

| Имя `binding` | `path` в `.ui` |
|---|---|
| `button` | `""` |

### `animations`

По умолчанию (`default_animation`): `md`.

Доступные значения: `md`, `sm`, `lg`, `xl`.

## Превью

<div class="nw-preview-box"><div class="nw-preview-grid"><div class="nw-preview-item"><img src="/nulls-widgets-docs/img/widgets/nw_divider.png" alt="nw_divider — nw_divider" /><span><code>nw_divider</code></span></div></div></div>

## Полный пример кода (Luau)

```lua
event("updateUIItem", {
    id = 205,
    tomlId = "nw_text_caption",
    x = 540.0,
    y = 236.0,
    texts = {
        { binding = "txt", text = "Секция ниже" },
    },
})

event("updateUIItem", {
    id = 206,
    tomlId = "nw_divider",
    x = 540.0,
    y = 260.0,
})
```

## Варианты состояний и советы

- У виджета нет текстовых биндингов и анимаций — передаётся только позиция (и при желании `button`).
- Поскольку `interactive = [""]` присутствует во всех `.ui`, при необходимости можно даже обработать клик по `binding = "button"`, но обычно `buttons` оставляют пустым.
