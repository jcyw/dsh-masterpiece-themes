/**
 * Masterpiece Themes for DSH — browser client bundle.
 *
 * DSH serves `exports["./client"]` as a classic script (concatenated into a
 * combo script, never transformed), so this file must register itself through
 * `window.__ModuleLoader__.load` instead of using ESM import/export.
 *
 * The plugin:
 *   1. registers the eleven palettes with the public `ctx.theme` service;
 *   2. applies the last selected palette (or theme 01 on first run) through
 *      `ctx.theme.setTheme`, because DSH only persists light/dark/system and
 *      the stock Appearance row does not list third-party themes;
 *   3. paints the matching artwork as a full-bleed wallpaper behind the
 *      translucent frame (the `home` painting while a blank session shows the
 *      hero, the pre-dimmed `chat` painting during a conversation);
 *   4. contributes a picker row to Settings → General → `settings.general.item`.
 */
window.__ModuleLoader__.load({
  id: '@local/antigravity-masterpiece-themes-dsh',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const STORAGE_KEY = 'dsh.masterpiece-themes.selection';
    const STYLE_ID = 'dsh-masterpiece-themes-style';
    const SLOT_ID = 'masterpiece-themes';
    const ASSET_BASE = 'plugins/@local/antigravity-masterpiece-themes-dsh/assets/';
    const BUILTIN_IDS = ['light', 'dark', 'system'];
    const DEFAULT_THEME_ID = '01-midnight-almond-blossom';

    /* Document-relative so the desktop (dsh-app://) and web origins both resolve it. */
    const thumbUrl = (id) => `${ASSET_BASE}${id}.webp`;

    const palette = (id, label, seeds) => ({
      id,
      label,
      colorScheme: 'dark',
      tokens: {
        '--dsw-alias-bg-base': seeds.background,
        '--dsw-alias-bg-layer-1': seeds.card,
        '--dsw-alias-bg-layer-2': seeds.cardStrong,
        '--dsw-alias-bg-overlay': seeds.sidebarStrong,
        '--dsw-alias-bg-module-platform': seeds.card,
        '--dsw-alias-card-fill': seeds.card,
        '--dsw-alias-settings-card-fill': seeds.card,
        '--dsw-alias-appearance-selected-fill': `${seeds.primary}2E`,
        '--dsw-alias-appearance-selected-border': `${seeds.primary}99`,
        '--dsw-specific-menu': seeds.sidebarStrong,
        '--dsw-alias-menu-group-header-fill': seeds.sidebarStrong,
        '--dsw-alias-border-l1': seeds.border,
        '--dsw-alias-border-l2': seeds.borderStrong,
        '--dsw-alias-brand-primary': seeds.primary,
        '--dsw-alias-label-primary': seeds.foreground,
        '--dsw-alias-label-secondary': seeds.link,
        '--dsw-alias-state-error-primary': seeds.error,
        '--dsw-alias-state-idle-primary': seeds.borderStrong,
        '--dsw-alias-state-success-primary': seeds.success,
        '--dsw-alias-state-warn-primary': seeds.warning,
        '--dsw-specific-sidebar-fill': seeds.sidebar,
        '--dsw-specific-input-major': seeds.cardStrong,
        '--dsw-specific-bubble': seeds.card,
        '--dsw-alias-markdown-code-block': `${seeds.background}CC`,
        '--dsw-alias-markdown-code-block-banner': `${seeds.background}E6`,
        '--dsw-alias-markdown-inline-code': `${seeds.background}B3`
      }
    });

    const THEMES = [
      palette('01-midnight-almond-blossom', 'Midnight Almond Blossom · 暗夜杏花', {
        background: '#0B171D', foreground: '#F2EFE6', primary: '#5CB8B2', sidebar: '#0D1D24D9', card: '#11242DD4', cardStrong: '#10222BF0', sidebarStrong: '#0B181FF2', border: '#7FD4CE2E', borderStrong: '#8BE0D859', link: '#7CD4CE', success: '#7FC99B', warning: '#E6C485', error: '#E5989B'
      }),
      palette('02-twilight-water-lilies', 'Twilight Water Lilies · 暮色睡莲', {
        background: '#10101D', foreground: '#F3EFEA', primary: '#A69BE8', sidebar: '#131323D9', card: '#18182BD4', cardStrong: '#161629F0', sidebarStrong: '#10101EF2', border: '#B8AFE82E', borderStrong: '#C6BEF059', link: '#B3A8F0', success: '#8BC9A3', warning: '#E8CF8E', error: '#E899B0'
      }),
      palette('03-midnight-great-wave', 'Midnight Great Wave · 浮世沧浪', {
        background: '#091321', foreground: '#F4EFE4', primary: '#64A8E0', sidebar: '#0C1829D9', card: '#102036D4', cardStrong: '#0E1D32F0', sidebarStrong: '#091423F2', border: '#88BCE82E', borderStrong: '#9AC8F059', link: '#7EC0F0', success: '#7ECBB7', warning: '#E8C584', error: '#E6958A'
      }),
      palette('04-starry-night-rhone', 'Starry Night Rhône · 罗纳星夜', {
        background: '#08111F', foreground: '#F2EFE6', primary: '#E6C36A', sidebar: '#0B1628D9', card: '#0F1E34D4', cardStrong: '#0D1B30F0', sidebarStrong: '#091324F2', border: '#8EB4E02E', borderStrong: '#9CC0EB59', link: '#82BDF0', success: '#7ECBA8', warning: '#F0CC78', error: '#E89894'
      }),
      palette('05-school-of-athens', 'School of Athens · 雅典学院', {
        background: '#171310', foreground: '#F4EFE6', primary: '#DFB374', sidebar: '#1D1814D9', card: '#251E19D4', cardStrong: '#211B16F0', sidebarStrong: '#181411F2', border: '#DFC29B2E', borderStrong: '#E8CFA859', link: '#8AC0DE', success: '#93C998', warning: '#E8C17A', error: '#E59688'
      }),
      palette('06-birth-of-venus', 'Birth of Venus · 维纳斯的诞生', {
        background: '#101818', foreground: '#F5F0E8', primary: '#E5A9A6', sidebar: '#141F1FD9', card: '#1A2727D4', cardStrong: '#172323F0', sidebarStrong: '#111A1AF2', border: '#A6CEC62E', borderStrong: '#B8DDD559', link: '#8AD0C8', success: '#8ECAA2', warning: '#E8CA8C', error: '#E89698'
      }),
      palette('07-sierra-nevada-dawn', 'Sierra Nevada Dawn · 内华达晨光', {
        background: '#131210', foreground: '#F4EFE6', primary: '#E4B974', sidebar: '#181714D9', card: '#201E19D4', cardStrong: '#1C1A16F0', sidebarStrong: '#141311F2', border: '#D8C5A42E', borderStrong: '#E4D2B259', link: '#8DC4D8', success: '#8FC99E', warning: '#ECC67E', error: '#E5968C'
      }),
      palette('08-rainy-street-boston', 'Rainy Street Boston · 雨中波士顿', {
        background: '#141418', foreground: '#F3F0EA', primary: '#D89E7E', sidebar: '#19191FD9', card: '#212128D4', cardStrong: '#1D1D24F0', sidebarStrong: '#15151AF2', border: '#B8B8C82E', borderStrong: '#C8C8D859', link: '#92BFE0', success: '#8EC9A6', warning: '#E8C688', error: '#E6948E'
      }),
      palette('09-architects-dream', "Architect's Dream · 建筑师之梦", {
        background: '#101614', foreground: '#F3F0E6', primary: '#8AC49A', sidebar: '#141C1AD9', card: '#1A2421D4', cardStrong: '#17201DF0', sidebarStrong: '#111816F2', border: '#A4C8B42E', borderStrong: '#B6D8C459', link: '#84C6D8', success: '#88CE9C', warning: '#E8C884', error: '#E59690'
      }),
      palette('10-observatory-star-trails', 'Observatory Star Trails · 穹顶星轨', {
        background: '#090F1A', foreground: '#F0F2F7', primary: '#7CB4F0', sidebar: '#0C1422D9', card: '#111C2ED4', cardStrong: '#0F1929F0', sidebarStrong: '#0A111DF2', border: '#90B8E82E', borderStrong: '#A2C6F259', link: '#8CC4FA', success: '#7ECDA8', warning: '#F0C47C', error: '#E8949A'
      }),
      palette('11-polar-aurora-glacier', 'Polar Aurora Glacier · 极光冰原', {
        background: '#0A0D18', foreground: '#EEF4F6', primary: '#64D4A0', sidebar: '#0E1220D9', card: '#13192BD4', cardStrong: '#101626F0', sidebarStrong: '#0B0F1BF2', border: '#78D8B82E', borderStrong: '#8CE4C859', link: '#7CD4F5', success: '#6CD8A6', warning: '#EAD08A', error: '#E896A8'
      })
    ];

    const THEME_IDS = new Set(THEMES.map(theme => theme.id));

    /*
     * Wallpaper files live flat in assets/ next to the picker thumbnails.
     * `home` is the bright painting shown on a blank session (hero phase),
     * `chat` is the pre-dimmed veil shown behind an ongoing conversation,
     * `effect` is the optional drifting-petal SVG layer (theme 01 only).
     */
    const WALLPAPERS = {
      '01-midnight-almond-blossom': { home: 'wall-almond-home.webp', chat: 'wall-almond-chat.webp', effect: 'wall-petals.svg' },
      '02-twilight-water-lilies': { home: 'wall-lilies-home.webp', chat: 'wall-lilies-chat.webp' },
      '03-midnight-great-wave': { home: 'wall-wave-home.webp', chat: 'wall-wave-chat.webp' },
      '04-starry-night-rhone': { home: 'wall-rhone-home.webp', chat: 'wall-rhone-chat.webp' },
      '05-school-of-athens': { home: 'wall-athens-home.webp', chat: 'wall-athens-chat.webp' },
      '06-birth-of-venus': { home: 'wall-venus-home.webp', chat: 'wall-venus-chat.webp' },
      '07-sierra-nevada-dawn': { home: 'wall-sierra-home.webp', chat: 'wall-sierra-chat.webp' },
      '08-rainy-street-boston': { home: 'wall-boston-home.webp', chat: 'wall-boston-chat.webp' },
      '09-architects-dream': { home: 'wall-architect-home.webp', chat: 'wall-architect-chat.webp' },
      '10-observatory-star-trails': { home: 'wall-startrails-home.webp', chat: 'wall-startrails-chat.webp' },
      '11-polar-aurora-glacier': { home: 'wall-aurora-home.webp', chat: 'wall-aurora-chat.webp' }
    };

    const wallpaperUrl = (file) => `${ASSET_BASE}${file}`;

    const CSS = `
.dsh-mpt-row {
  container: dsh-mpt / inline-size;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
}
.dsh-mpt-title {
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  color: var(--dsw-alias-label-primary);
}
.dsh-mpt-desc {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}
.dsh-mpt-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin-top: 2px;
}
@container dsh-mpt (max-width: 420px) {
  .dsh-mpt-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@container dsh-mpt (max-width: 260px) {
  .dsh-mpt-grid { grid-template-columns: minmax(0, 1fr); }
}
.dsh-mpt-card {
  box-sizing: border-box;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 2px;
  padding: 10px;
  border: 0.5px solid transparent;
  border-radius: var(--dsw-radius-xl, 12px);
  background: var(--dsw-alias-bg-module-platform);
  font: inherit;
  text-align: left;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
}
@media (hover: hover) {
  .dsh-mpt-card:hover:not(.dsh-mpt-selected) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}
.dsh-mpt-selected {
  background: var(--dsw-alias-appearance-selected-fill);
  border-color: var(--dsw-alias-appearance-selected-border);
}
.dsh-mpt-card:focus-visible {
  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}
.dsh-mpt-thumb-wrap {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 6px;
  background: var(--dsw-alias-bg-module-platform);
}
.dsh-mpt-thumb {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.dsh-mpt-dots {
  position: absolute;
  left: 6px;
  bottom: 6px;
  display: inline-flex;
  gap: 4px;
  padding: 3px 5px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.42);
}
.dsh-mpt-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.35);
}
.dsh-mpt-name {
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dsh-mpt-en {
  font-size: 11px;
  line-height: 15px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ---- Full-bleed artwork wallpaper ---------------------------------------- */

/* Fixed layers appended to body at z-index -2/-1: negative z-index stacking
   contexts paint above the canvas (body's propagated) background yet below
   every in-flow panel, so the painting sits behind the whole window. */
.dsh-mpt-bg,
.dsh-mpt-effect {
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity 420ms ease;
}
.dsh-mpt-bg { z-index: -2; }
.dsh-mpt-effect { z-index: -1; }
.dsh-mpt-bg > img,
.dsh-mpt-effect > img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
html[data-mpt-theme] .dsh-mpt-bg[data-mpt-view='chat'] { opacity: 1; }
html[data-mpt-theme] .dsh-mpt-effect[data-mpt-active='true'] { opacity: 0.9; }
/* Blank session (hero) swaps the dimmed chat veil for the bright home painting. */
html[data-mpt-theme]:has([data-phase='hero']) .dsh-mpt-bg[data-mpt-view='chat'] { opacity: 0; }
html[data-mpt-theme]:has([data-phase='hero']) .dsh-mpt-bg[data-mpt-view='home'] { opacity: 1; }
html:not([data-mpt-theme]) .dsh-mpt-bg,
html:not([data-mpt-theme]) .dsh-mpt-effect { display: none; }

/* The frame, the centre column and the conversation root all paint
   var(--dsw-alias-bg-base) as their own opaque ground; clear them so the
   wallpaper shows through. Hashed CSS-module classes keep their local name
   after an underscore (e.g. "Xxxxx_frame"), hence the substring attribute
   selectors. */
html[data-mpt-theme] #root { background: none !important; }
html[data-mpt-theme] [class*="_frame"] { background: transparent !important; }
html[data-mpt-theme] [class*="_centerCol"] { background: transparent !important; }
html[data-mpt-theme] [data-phase][class*="_root"] { background: transparent !important; }

/* The docked composer seat fades the transcript into an opaque base-colour
   band; over a wallpaper that band would hide the art, so veil it softly. */
html[data-mpt-theme] [class*="_composerSeat"] {
  background: linear-gradient(
    180deg,
    transparent 0px,
    color-mix(in srgb, var(--dsw-alias-bg-base) 66%, transparent) 36px
  ) !important;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-mpt-bg,
  .dsh-mpt-effect { transition: none; }
  .dsh-mpt-effect { display: none !important; }
}
`;

    function detectChinese() {
      try {
        const lang = (document.documentElement && document.documentElement.lang) || navigator.language || 'en';
        return String(lang).toLowerCase().startsWith('zh');
      } catch (_error) {
        return false;
      }
    }

    function readSelection() {
      try {
        return window.localStorage.getItem(STORAGE_KEY);
      } catch (_error) {
        return null;
      }
    }

    function writeSelection(value) {
      try {
        window.localStorage.setItem(STORAGE_KEY, value);
      } catch (_error) {
        /* Storage unavailable (private mode); selection stays in memory only. */
      }
    }

    function installStyles() {
      try {
        const previous = document.getElementById(STYLE_ID);
        if (previous) previous.remove();
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = CSS;
        document.head.appendChild(style);
        return () => {
          style.remove();
        };
      } catch (_error) {
        return () => {};
      }
    }

    function splitLabel(label) {
      const parts = String(label).split('·').map(part => part.trim());
      return { en: parts[0] || label, zh: parts[1] || parts[0] || label };
    }

    /*
     * Owns the fixed wallpaper layers under <body> and the
     * `data-mpt-theme` attribute on <html> that the stylesheet keys on.
     * Images are preloaded off-DOM and swapped in on load so changing theme
     * never flashes an empty layer.
     */
    function createWallpaper() {
      let layers = null;
      let pendingId = null;
      let domReadyBound = false;

      function makeLayer(className, view) {
        const el = document.createElement('div');
        el.className = className;
        el.setAttribute('aria-hidden', 'true');
        if (view) el.setAttribute('data-mpt-view', view);
        const img = document.createElement('img');
        img.alt = '';
        img.draggable = false;
        img.decoding = 'async';
        el.appendChild(img);
        document.body.appendChild(el);
        return { el, img };
      }

      function ensure() {
        if (layers && layers.home.el.isConnected) return layers;
        if (!document.body) return null;
        /* Drop stray layers from an earlier activation that was never disposed. */
        if (typeof document.body.querySelectorAll === 'function') {
          for (const stale of document.body.querySelectorAll('.dsh-mpt-bg, .dsh-mpt-effect')) stale.remove();
        }
        layers = {
          home: makeLayer('dsh-mpt-bg', 'home'),
          chat: makeLayer('dsh-mpt-bg', 'chat'),
          effect: makeLayer('dsh-mpt-effect')
        };
        return layers;
      }

      function load(img, url) {
        if (img.dataset.mptSrc === url) return;
        img.dataset.mptSrc = url;
        const probe = new Image();
        const swap = () => {
          if (img.dataset.mptSrc === url) img.src = url;
        };
        probe.onload = swap;
        probe.onerror = swap;
        probe.src = url;
      }

      function show(id) {
        const files = WALLPAPERS[id];
        if (!files) { clear(); return; }
        const current = ensure();
        if (!current) {
          pendingId = id;
          if (!domReadyBound) {
            domReadyBound = true;
            document.addEventListener('DOMContentLoaded', () => {
              domReadyBound = false;
              if (pendingId) show(pendingId);
            }, { once: true });
          }
          return;
        }
        pendingId = null;
        load(current.home.img, wallpaperUrl(files.home));
        load(current.chat.img, wallpaperUrl(files.chat));
        if (files.effect) {
          load(current.effect.img, wallpaperUrl(files.effect));
          current.effect.el.setAttribute('data-mpt-active', 'true');
        } else {
          current.effect.el.removeAttribute('data-mpt-active');
        }
        document.documentElement.setAttribute('data-mpt-theme', id);
      }

      function clear() {
        pendingId = null;
        document.documentElement.removeAttribute('data-mpt-theme');
      }

      function dispose() {
        clear();
        if (layers) {
          layers.home.el.remove();
          layers.chat.el.remove();
          layers.effect.el.remove();
          layers = null;
        }
      }

      return { show, clear, dispose };
    }

    function apply(ctx) {
      const theme = ctx.theme;
      const zh = detectChinese();
      const wallpaper = createWallpaper();

      /* Read the saved selection before register() emits theme/change. */
      const stored = readSelection();

      const disposers = [];
      try {
        for (const definition of THEMES) {
          disposers.push(theme.register({
            id: definition.id,
            label: definition.label,
            colorScheme: definition.colorScheme,
            tokens: definition.tokens
          }));
        }
      } catch (error) {
        for (const dispose of disposers.reverse()) dispose();
        throw error;
      }

      const removeStyles = installStyles();

      /* Keep the wallpaper in step with whatever theme is actually active. */
      function syncWallpaper(preference) {
        if (preference && THEME_IDS.has(preference)) wallpaper.show(preference);
        else wallpaper.clear();
      }

      /*
       * DSH's ThemeRuntime only persists light/dark/system. Its host settings
       * load asynchronously and every settings write (font size, font family)
       * runs `adopt()`, which resets the active preference to that persisted
       * built-in value and emits `theme/change` — kicking out a custom theme.
       * So:
       *   - a built-in `theme/change` that did NOT come from `setTheme()` is
       *     that adopt reset: re-apply the stored masterpiece theme;
       *   - a built-in `theme/change` that DID come from `setTheme()` is the
       *     user clicking Light / Dark / System in the stock Appearance row:
       *     opt out and remember it.
       * `setTheme` is wrapped to tell the two apart; the previous method is
       * restored on dispose.
       */
      const previousSetTheme = theme.setTheme;
      const originalSetTheme = previousSetTheme.bind(theme);
      let externalSetTheme = null;   /* built-in id passed to a setTheme() call we did not make */

      function callSetTheme(id) {
        return originalSetTheme(id);
      }

      theme.setTheme = function (id) {
        const builtin = typeof id === 'string' && BUILTIN_IDS.includes(id);
        if (builtin) externalSetTheme = id;
        try {
          return originalSetTheme(id);
        } finally {
          externalSetTheme = null;
        }
      };

      /* The theme the user wants active: a masterpiece id, or null after opting out. */
      let wantedTheme = stored === 'none'
        ? null
        : (stored && THEME_IDS.has(stored) ? stored : DEFAULT_THEME_ID);

      function restoreWanted() {
        if (!wantedTheme) return;
        try {
          if (theme.getTheme().preference !== wantedTheme) callSetTheme(wantedTheme);
        } catch (error) {
          console.warn('[masterpiece-themes] could not restore theme', wantedTheme, error);
        }
        syncWallpaper(theme.getTheme().preference);
      }

      if (wantedTheme) {
        try {
          callSetTheme(wantedTheme);
        } catch (error) {
          console.warn('[masterpiece-themes] could not apply theme', wantedTheme, error);
        }
      }
      syncWallpaper(theme.getTheme().preference);

      const offThemeChange = ctx.on('theme/change', (snapshot) => {
        const preference = snapshot && snapshot.preference;
        if (BUILTIN_IDS.includes(preference)) {
          if (wantedTheme && externalSetTheme === null) {
            /* DSH adopted its own persisted built-in preference; put ours back. */
            restoreWanted();
            return;
          }
          /* The user picked Light / Dark / System (or we were already opted out). */
          wantedTheme = null;
          writeSelection('none');
          wallpaper.clear();
          return;
        }
        if (THEME_IDS.has(preference)) {
          syncWallpaper(preference);
          return;
        }
        wallpaper.clear();
      });

      function selectTheme(id) {
        wantedTheme = id;
        writeSelection(id);
        callSetTheme(id);
      }

      function ThemePicker() {
        const [, setRevision] = React.useState(0);
        React.useEffect(() => ctx.on('theme/change', () => setRevision(n => n + 1)), []);
        const activeId = theme.getTheme().preference;

        return h('div', { className: 'dsh-mpt-row', 'data-masterpiece-themes': 'picker' },
          h('div', { className: 'dsh-mpt-title' }, zh ? '名画主题' : 'Masterpiece themes'),
          h('div', { className: 'dsh-mpt-desc' },
            zh
              ? '11 款名画与夜景主题：画作整屏壁纸 + 半透明配色，点击即可即时切换；选择会被记住。'
              : 'Eleven artwork themes: full-bleed painting wallpaper with translucent palettes. Click to switch instantly; your choice is remembered.'
          ),
          h('div', { className: 'dsh-mpt-grid' },
            THEMES.map((definition) => {
              const names = splitLabel(definition.label);
              const selected = activeId === definition.id;
              return h('button', {
                key: definition.id,
                type: 'button',
                className: selected ? 'dsh-mpt-card dsh-mpt-selected' : 'dsh-mpt-card',
                'aria-pressed': selected,
                title: definition.label,
                onClick: () => selectTheme(definition.id)
              },
                h('span', { className: 'dsh-mpt-thumb-wrap' },
                  h('img', {
                    className: 'dsh-mpt-thumb',
                    src: thumbUrl(definition.id),
                    alt: definition.label,
                    draggable: false,
                    loading: 'lazy'
                  }),
                  h('span', { className: 'dsh-mpt-dots' },
                    h('span', { className: 'dsh-mpt-dot', style: { background: definition.tokens['--dsw-alias-brand-primary'] } }),
                    h('span', { className: 'dsh-mpt-dot', style: { background: definition.tokens['--dsw-alias-label-secondary'] } }),
                    h('span', { className: 'dsh-mpt-dot', style: { background: definition.tokens['--dsw-alias-label-primary'] } })
                  )
                ),
                h('span', { className: 'dsh-mpt-name' }, names.zh),
                h('span', { className: 'dsh-mpt-en' }, names.en)
              );
            })
          )
        );
      }

      const disposeSlot = ctx.slots.inject('settings.general.item', () => ctx.slots.register({
        name: 'settings.general.item',
        id: SLOT_ID,
        order: 12
      }, ThemePicker));

      return () => {
        try { offThemeChange(); } catch (_error) {}
        try { disposeSlot(); } catch (_error) {}
        try { theme.setTheme = previousSetTheme; } catch (_error) {}
        wallpaper.dispose();
        removeStyles();
        for (const dispose of disposers.reverse()) dispose();
      };
    }

    return {
      name: 'masterpiece-themes',
      inject: ['theme', 'slots'],
      apply
    };
  }
});
