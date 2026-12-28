<div align="center">

# DSH Masterpiece Themes

**[Antigravity Masterpiece Themes](https://github.com/jcyw/antigravity-masterpiece-themes) を DeepSeek Harness 向けに移植した、名画と夜景に着想を得た 11 種類のダークテーマです。**

[![License: MIT](https://img.shields.io/badge/License-MIT-5CB8B2.svg)](../../LICENSE)
[![Themes: 11](https://img.shields.io/badge/Themes-11-64A8E0.svg)](#themes)

[English](../../README.md) · [简体中文](README.zh-CN.md) · **日本語** · [한국어](README.ko.md)

<br/>

![DSH Masterpiece Themes preview](../previews/overview.svg)

</div>

---

## 特徴

- **名画と夜景に着想を得た 11 種類のダークテーマ**。ゴッホ、モネ、葛飾北斎、ラファエロ、ボッティチェリなどの作品や、星軌・オーロラの夜景をモチーフにしています。
- **DSH Client Theme 連携**：公開テーマサービスにパレットを登録し、テーマ選択に利用します。
- **各パレットで 14 個の DSH テーマトークンを設定**し、ダークカラースキームを使用します。
- **プラグイン終了時に登録を解除**します。

本プラグインは配色テーマに絞った移植であり、Antigravity の全機能を再現するものではありません。DSH に対応するネイティブ拡張ポイントがないため、壁紙、アニメーションカルーセル、装飾エフェクト、拡張シンタックス配色は含みません。

## Themes

| # | テーマ | モチーフ | キーカラー |
| :-: | :--- | :--- | :--- |
| 01 | **Midnight Almond Blossom · 暗夜杏花** | ゴッホ《花咲くアーモンドの木の枝》 | `#0B171D` · `#5CB8B2` · `#E5C794` |
| 02 | **Twilight Water Lilies · 暮色睡莲** | モネ《睡蓮》 | `#10101D` · `#A69BE8` · `#9CD1AE` |
| 03 | **Midnight Great Wave · 浮世沧浪** | 葛飾北斎《神奈川沖浪裏》 | `#091321` · `#64A8E0` · `#E6C487` |
| 04 | **Starry Night Rhône · 罗纳星夜** | ゴッホ《ローヌ川の星月夜》 | `#08111F` · `#E6C36A` · `#82BDF0` |
| 05 | **School of Athens · 雅典学院** | ラファエロ《アテネの学堂》 | `#171310` · `#DFB374` · `#8AC0DE` |
| 06 | **Birth of Venus · 维纳斯的诞生** | ボッティチェリ《ヴィーナスの誕生》 | `#101818` · `#E5A9A6` · `#8AD0C8` |
| 07 | **Sierra Nevada Dawn · 内华达晨光** | ビアスタット《シエラネバダ山脈》 | `#131210` · `#E4B974` · `#8DC4D8` |
| 08 | **Rainy Street Boston · 雨中波士顿** | ハッサム《雨のボストン》 | `#141418` · `#D89E7E` · `#92BFE0` |
| 09 | **Architect's Dream · 建筑师之梦** | トーマス・コール《建築家の夢》 | `#101614` · `#8AC49A` · `#E8CA8C` |
| 10 | **Observatory Star Trails · 穹顶星轨** | 天文台の星軌夜景 | `#090F1A` · `#7CB4F0` · `#F0C684` |
| 11 | **Polar Aurora Glacier · 极光冰原** | オーロラと氷河の夜景 | `#0A0D18` · `#64D4A0` · `#7CD4F5` |

## パレット一覧

![11 種類の DSH テーマパレット](../previews/palettes.svg)

## インストールと使い方

DSH の **Plugins → Add plugin** から、このリポジトリ内の [`dsh/`](../../dsh/) ディレクトリを追加し、**masterpiece-themes** のプラグイン行を有効にします。11 種類のテーマを選択に登録する設計ですが、実際の UI 表示はまだ独立検証していません。

互換性と移植範囲は[プラグイン詳細](../../dsh/docs/DETAIL.md)をご覧ください。

## 対応バージョン

DSH `0.4.0-rc.1` および互換バージョン。公開 Client Theme Service と `@deepseek-ai/dsh-client-ui-theme` が必要です。

## ライセンス

MIT。詳細は [LICENSE](../../LICENSE) をご覧ください。
