<div align="center">

# Masterpiece Themes for DSH

**Eleven artwork-inspired dark color themes for DeepSeek Harness — a focused port of the [original Antigravity Masterpiece Themes](https://github.com/jcyw/antigravity-masterpiece-themes).**

[![License: MIT](https://img.shields.io/badge/License-MIT-5CB8B2.svg)](LICENSE)
[![Themes: 11](https://img.shields.io/badge/Themes-11-64A8E0.svg)](#themes)

**English** · [简体中文](docs/i18n/README.zh-CN.md) · [日本語](docs/i18n/README.ja.md) · [한국어](docs/i18n/README.ko.md)

<br/>

![DSH Masterpiece Themes preview](docs/previews/overview.webp)

</div>

---

## Highlights

- **11 artwork-inspired dark themes** based on classic paintings and nightscapes.
- **Full-bleed painting wallpaper**: the selected artwork is painted behind the whole window with a translucent frame, sidebar and panels — like the original Antigravity plugin. A blank session (Home) shows the bright painting; an ongoing conversation shows the pre-dimmed `chat` veil for comfortable reading.
- **Dedicated ambient effect**: theme 01 also layers the original drifting almond-petal SVG (hidden under `prefers-reduced-motion`).
- **Client Theme integration** registers the palettes with DSH's public Client Theme service for the theme selector.
- **DSH theme tokens** mapped per palette (base, layers, cards, composer, bubbles, code blocks, menus, states); the themes declare a dark color scheme.
- **Clean lifecycle**: registered themes, styles, wallpaper layers and the picker row are removed when the plugin is disposed.

Animated carousels and extended syntax palettes are not included. Selecting Light, Dark, or System in the stock Appearance row opts out and hides the wallpaper until a masterpiece theme is picked again.

## Themes

| # | Theme | Inspiration | Signature colors |
| :-: | :--- | :--- | :--- |
| 01 | **Midnight Almond Blossom · 暗夜杏花** | Van Gogh, *Almond Blossom* | `#0B171D` · `#5CB8B2` · `#E5C794` |
| 02 | **Twilight Water Lilies · 暮色睡莲** | Monet, *Water Lilies* | `#10101D` · `#A69BE8` · `#9CD1AE` |
| 03 | **Midnight Great Wave · 浮世沧浪** | Hokusai, *The Great Wave off Kanagawa* | `#091321` · `#64A8E0` · `#E6C487` |
| 04 | **Starry Night Rhône · 罗纳星夜** | Van Gogh, *Starry Night Over the Rhône* | `#08111F` · `#E6C36A` · `#82BDF0` |
| 05 | **School of Athens · 雅典学院** | Raphael, *The School of Athens* | `#171310` · `#DFB374` · `#8AC0DE` |
| 06 | **Birth of Venus · 维纳斯的诞生** | Botticelli, *The Birth of Venus* | `#101818` · `#E5A9A6` · `#8AD0C8` |
| 07 | **Sierra Nevada Dawn · 内华达晨光** | Bierstadt, *Among the Sierra Nevada* | `#131210` · `#E4B974` · `#8DC4D8` |
| 08 | **Rainy Street Boston · 雨中波士顿** | Hassam, *Rainy Day, Boston* | `#141418` · `#D89E7E` · `#92BFE0` |
| 09 | **Architect's Dream · 建筑师之梦** | Thomas Cole, *The Architect's Dream* | `#101614` · `#8AC49A` · `#E8CA8C` |
| 10 | **Observatory Star Trails · 穹顶星轨** | Observatory nightscape | `#090F1A` · `#7CB4F0` · `#F0C684` |
| 11 | **Polar Aurora Glacier · 极光冰原** | Arctic aurora and glacier | `#0A0D18` · `#64D4A0` · `#7CD4F5` |

## Wallpaper & palette gallery

![All eleven DSH theme wallpapers and palettes](docs/previews/palettes.webp)

## Install

Add this repository's [`dsh/`](dsh/) directory using DSH's **Plugins → Add plugin** flow, then enable the **masterpiece-themes** plugin row. After the Web UI reloads, the plugin registers the palettes with DSH's Client Theme service, applies the last chosen palette (or **01 Midnight Almond Blossom** on first run) and remembers it across restarts, paints its artwork as the window wallpaper, and adds a **Masterpiece themes** picker row to **Settings → General** with each painting's thumbnail for switching between the eleven themes. Selecting Light, Dark, or System in the stock Appearance row opts out of the custom palette (and wallpaper) until you pick one again.

See the [plugin details](dsh/docs/DETAIL.md) for scope and compatibility notes.

## Compatibility

DSH `0.4.0-rc.1` and compatible releases, with the public Client Theme service and `@deepseek-ai/dsh-client-ui-theme` available.

## Development checks

Run from `dsh/`:

```sh
node --check index.js
node --check client.js
```

## License

MIT. See [LICENSE](LICENSE).
