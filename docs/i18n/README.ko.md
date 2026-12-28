<div align="center">

# DSH Masterpiece Themes

**[Antigravity Masterpiece Themes](https://github.com/jcyw/antigravity-masterpiece-themes)를 DeepSeek Harness용으로 포팅한, 명화와 밤 풍경에서 영감을 받은 11종 다크 테마입니다.**

[![License: MIT](https://img.shields.io/badge/License-MIT-5CB8B2.svg)](../../LICENSE)
[![Themes: 11](https://img.shields.io/badge/Themes-11-64A8E0.svg)](#themes)

[English](../../README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · **한국어**

<br/>

![DSH Masterpiece Themes preview](../previews/overview.svg)

</div>

---

## 주요 기능

- **명화와 밤 풍경에서 영감을 받은 11종의 다크 테마**: 반 고흐, 모네, 호쿠사이, 라파엘로, 보티첼리 등의 작품과 별 궤적·오로라 밤 풍경을 담았습니다.
- **DSH Client Theme 연동**: 공개 테마 서비스에 팔레트를 등록해 테마 선택기에서 사용할 수 있도록 합니다.
- **각 팔레트에 DSH 테마 토큰 14개 매핑**, 다크 색상 스킴을 사용합니다.
- **플러그인 정리 지원**: 플러그인이 해제되면 등록한 테마를 제거합니다.

이 프로젝트는 테마 색상에 집중한 포팅이며 Antigravity 기능 전체를 그대로 재현하지는 않습니다. DSH에 대응하는 네이티브 확장 지점이 없어 배경화면, 애니메이션 캐러셀, 장식 효과, 확장 구문 강조 색상은 포함하지 않습니다.

## Themes

| # | 테마 | 모티프 | 대표 색상 |
| :-: | :--- | :--- | :--- |
| 01 | **Midnight Almond Blossom · 暗夜杏花** | 반 고흐, *아몬드 꽃* | `#0B171D` · `#5CB8B2` · `#E5C794` |
| 02 | **Twilight Water Lilies · 暮色睡莲** | 모네, *수련* | `#10101D` · `#A69BE8` · `#9CD1AE` |
| 03 | **Midnight Great Wave · 浮世沧浪** | 호쿠사이, *가나가와 해변의 높은 파도 아래* | `#091321` · `#64A8E0` · `#E6C487` |
| 04 | **Starry Night Rhône · 罗纳星夜** | 반 고흐, *론강의 별이 빛나는 밤* | `#08111F` · `#E6C36A` · `#82BDF0` |
| 05 | **School of Athens · 雅典学院** | 라파엘로, *아테네 학당* | `#171310` · `#DFB374` · `#8AC0DE` |
| 06 | **Birth of Venus · 维纳斯的诞生** | 보티첼리, *비너스의 탄생* | `#101818` · `#E5A9A6` · `#8AD0C8` |
| 07 | **Sierra Nevada Dawn · 内华达晨光** | 비어슈타트, *시에라네바다 산맥* | `#131210` · `#E4B974` · `#8DC4D8` |
| 08 | **Rainy Street Boston · 雨中波士顿** | 해섬, *비 오는 날의 보스턴* | `#141418` · `#D89E7E` · `#92BFE0` |
| 09 | **Architect's Dream · 建筑师之梦** | 토머스 콜, *건축가의 꿈* | `#101614` · `#8AC49A` · `#E8CA8C` |
| 10 | **Observatory Star Trails · 穹顶星轨** | 천문대 별 궤적 야경 | `#090F1A` · `#7CB4F0` · `#F0C684` |
| 11 | **Polar Aurora Glacier · 极光冰原** | 오로라와 빙하의 밤 풍경 | `#0A0D18` · `#64D4A0` · `#7CD4F5` |

## 팔레트 갤러리

![DSH 테마 팔레트 11종](../previews/palettes.svg)

## 설치 및 사용

DSH의 **Plugins → Add plugin**에서 이 저장소의 [`dsh/`](../../dsh/) 디렉터리를 추가한 뒤 **masterpiece-themes** 플러그인 항목을 활성화하세요. 11종 팔레트가 테마 선택기에 등록되도록 설계했으며, 실제 UI 동작은 아직 별도로 확인하지 않았습니다.

호환성과 포팅 범위는 [플러그인 상세](../../dsh/docs/DETAIL.zh.md)를 참고하세요.

## 호환 버전

DSH `0.4.0-rc.1` 및 호환 버전. 공개 Client Theme Service와 `@deepseek-ai/dsh-client-ui-theme`가 필요합니다.

## 라이선스

MIT. 자세한 내용은 [LICENSE](../../LICENSE)를 확인하세요.
