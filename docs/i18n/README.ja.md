<div align="center">

# DSH Masterpiece Themes

**[Antigravity Masterpiece Themes](https://github.com/jcyw/antigravity-masterpiece-themes) を DeepSeek Harness 向けに移植した、名画と夜景に着想を得た 11 種類のダークテーマです。**

[![License: MIT](https://img.shields.io/badge/License-MIT-5CB8B2.svg)](../../LICENSE)
[![Themes: 11](https://img.shields.io/badge/Themes-11-64A8E0.svg)](#themes)

[English](../../README.md) · [简体中文](README.zh-CN.md) · **日本語** · [한국어](README.ko.md)

<br/>

![DSH Masterpiece Themes preview](../previews/overview.webp)

</div>

---

## 特徴

- **名画と夜景に着想を得た 11 種類のダークテーマ**。ゴッホ、モネ、葛飾北斎、ラファエロ、ボッティチェリなどの作品や、星軌・オーロラの夜景をモチーフにしています。
- **全面絵画壁紙**：選んだ作品をウィンドウ全体の背景に敷き、フレーム・サイドバー・パネルを半透明にします。新規セッション（Home）では明るい原画、会話中は読みやすさのため事前に暗くした `chat` 版へ自動で切り替わります。
- **装飾エフェクト**：テーマ 01 ではオリジナルの花びらが舞う SVG アニメーションを重ねます（`prefers-reduced-motion` では非表示）。
- **DSH Client Theme 連携**：公開テーマサービスにパレットを登録し、テーマ選択に利用します。
- **各パレットで DSH テーマトークンを設定**（ベース、レイヤー、カード、入力欄、バブル、コードブロック、メニュー、状態色など）し、ダークカラースキームを使用します。
- **プラグイン終了時にクリーンアップ**：テーマ、スタイル、壁紙レイヤー、設定行をすべて解除します。

アニメーションカルーセルと拡張シンタックス配色は含みません。標準の外観設定で Light / Dark / System を選ぶと本テーマと壁紙は解除され、名画テーマを選び直すまで維持されます。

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

## 壁紙とパレット一覧

![11 種類の DSH テーマ壁紙とパレット](../previews/palettes.webp)

## インストールと使い方

DSH の **Plugins → Add plugin** から、このリポジトリ内の [`dsh/`](../../dsh/) ディレクトリを追加し、**masterpiece-themes** のプラグイン行を有効にします。Web UI の再読み込み後、11 種類のパレットを登録し、前回の選択（初回は **01 暗夜杏花**）を適用して対応する絵画を壁紙として敷き、**設定 → 一般** にサムネイル付きの「名画テーマ」選択行を追加します。

互換性と移植範囲は[プラグイン詳細](../../dsh/docs/DETAIL.md)をご覧ください。

## 対応バージョン

DSH `0.4.0-rc.1` および互換バージョン。公開 Client Theme Service と `@deepseek-ai/dsh-client-ui-theme` が必要です。

## ライセンス

MIT。詳細は [LICENSE](../../LICENSE) をご覧ください。
