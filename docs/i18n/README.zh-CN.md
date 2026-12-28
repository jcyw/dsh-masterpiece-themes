<div align="center">

# DSH 名画灵感主题

**为 DeepSeek Harness 移植的 11 款名画与夜景灵感深色主题，源自 [Antigravity Masterpiece Themes](https://github.com/jcyw/antigravity-masterpiece-themes)。**

[![许可证：MIT](https://img.shields.io/badge/License-MIT-5CB8B2.svg)](../../LICENSE)
[![主题：11 款](https://img.shields.io/badge/主题-11%20款-64A8E0.svg)](#主题列表)

[English](../../README.md) · **简体中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

<br/>

![DSH 名画灵感主题预览](../previews/overview.webp)

</div>

---

## 特性

- **11 款名画与夜景灵感深色主题**，包含梵高、莫奈、葛饰北斋、拉斐尔、波提切利等作品主题及星轨、极光夜景。
- **整屏画作壁纸**：所选画作铺满整个窗口，框架、侧栏与面板半透明，贴近 Antigravity 原版观感；新会话（Home）显示明亮原画，对话中自动切换为预先压暗的 `chat` 版本以保证可读性。
- **装饰效果**：主题 01 额外叠加原版的杏花飘落 SVG 动效（`prefers-reduced-motion` 下自动隐藏）。
- **接入 DSH Client Theme**：通过公开的主题服务注册配色，供主题选择器使用。
- **每套映射完整 DSH 主题 Token**（底色、层级、卡片、输入框、气泡、代码块、菜单、状态色等），并以深色方案呈现。
- **卸载时清理**：插件释放后注销主题、样式、壁纸层与设置页选择行。

动态轮播与扩展语法高亮配色未包含。在内置外观中选择 Light / Dark / System 即退出本主题并隐藏壁纸，直到再次选择名画主题。

## 主题列表

| # | 主题 | 灵感来源 | 代表色 |
| :-: | :--- | :--- | :--- |
| 01 | **Midnight Almond Blossom · 暗夜杏花** | 梵高《盛开的杏花》 | `#0B171D` · `#5CB8B2` · `#E5C794` |
| 02 | **Twilight Water Lilies · 暮色睡莲** | 莫奈《睡莲》 | `#10101D` · `#A69BE8` · `#9CD1AE` |
| 03 | **Midnight Great Wave · 浮世沧浪** | 葛饰北斋《神奈川冲浪里》 | `#091321` · `#64A8E0` · `#E6C487` |
| 04 | **Starry Night Rhône · 罗纳星夜** | 梵高《罗纳河上的星夜》 | `#08111F` · `#E6C36A` · `#82BDF0` |
| 05 | **School of Athens · 雅典学院** | 拉斐尔《雅典学院》 | `#171310` · `#DFB374` · `#8AC0DE` |
| 06 | **Birth of Venus · 维纳斯的诞生** | 波提切利《维纳斯的诞生》 | `#101818` · `#E5A9A6` · `#8AD0C8` |
| 07 | **Sierra Nevada Dawn · 内华达晨光** | 比尔施塔特《内华达山脉》 | `#131210` · `#E4B974` · `#8DC4D8` |
| 08 | **Rainy Street Boston · 雨中波士顿** | 哈萨姆《波士顿雨日》 | `#141418` · `#D89E7E` · `#92BFE0` |
| 09 | **Architect's Dream · 建筑师之梦** | 托马斯·科尔《建筑师之梦》 | `#101614` · `#8AC49A` · `#E8CA8C` |
| 10 | **Observatory Star Trails · 穹顶星轨** | 天文台星轨夜景 | `#090F1A` · `#7CB4F0` · `#F0C684` |
| 11 | **Polar Aurora Glacier · 极光冰原** | 极光与冰川夜景 | `#0A0D18` · `#64D4A0` · `#7CD4F5` |

## 壁纸与配色一览

![全部 11 款 DSH 主题壁纸与配色](../previews/palettes.webp)

## 安装与使用

在 DSH 的 **Plugins → Add plugin** 中添加本仓库的 [`dsh/`](../../dsh/) 目录，然后启用 **masterpiece-themes** 插件行。Web 界面重新加载后，插件会注册 11 款配色、应用上次选择（首次运行默认 **01 暗夜杏花**，重启后自动恢复）、铺上对应画作壁纸，并在 **设置 → 通用** 中添加带缩略图的「名画主题」选择行，点击即可即时切换。

更多兼容性与移植范围见[插件详情](../../dsh/docs/DETAIL.md)。

## 兼容版本

DSH `0.4.0-rc.1` 及兼容版本；需要公开的 Client Theme Service 与 `@deepseek-ai/dsh-client-ui-theme`。

## 开发检查

在 `dsh/` 目录运行：

```sh
node --check index.js
node --check client.js
```

## 许可证

MIT，详见 [LICENSE](../../LICENSE)。
