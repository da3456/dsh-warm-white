/**
 * Warm white - a paper-toned background layer for the DSH Web UI.
 *
 * Settings > Background picks one paper tone (or the system default); every surface token is
 * derived from that single tone in CIELAB, so the ladder keeps its shipped contrast steps
 * whatever tone is chosen. Text, accent, link, border, shadow and dark-mode tokens are never
 * touched: an override row carries the same `dark` value DSH ships, so dark mode stays verbatim.
 */
window.__ModuleLoader__.load({
  id: '@da3456/dsh-warm-white',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const SOURCE = '@da3456/dsh-warm-white';
    const NS = '@da3456/dsh-warm-white';
    const STORAGE_KEY = 'dsh-warm-white.paper';
    const SYSTEM = 'system';
    const DEFAULT_PAPER = '#F1F1EE';

    /** The five light paper tones of the Eye Comfort plugin, verbatim. */
    const PRESETS = [
      { id: 'warm', paper: '#F1F1EE' },
      { id: 'paper', paper: '#F2EBDC' },
      { id: 'green', paper: '#E1E7DB' },
      { id: 'mist', paper: '#E0E6ED' },
      { id: 'stone', paper: '#EDECEA' },
    ];

    /**
     * One row per background token: [name, dL*, da*, db*, alpha?, darkValue].
     * The Lab offsets are measured from the shipped warm palette, so the default tone reproduces
     * that palette exactly and any other tone shifts the whole ladder by the same amount while
     * keeping every step's perceptual weight. `alpha` is only present on translucent fills, whose
     * computed colour is wrapped in rgba(); `dark` is a verbatim copy of what DSH ships.
     */
    const RAMP = [
      ['--dsw-alias-bg-base', 0, 0, 0, 'var(--dsw-static-neutral-bluish-950)'],
      ['--dsw-alias-bg-layer-1', 2.14, 0.35, -0.97, 'var(--dsw-static-neutral-bluish-875)'],
      ['--dsw-alias-bg-layer-2', 2.14, 0.35, -0.97, 'var(--dsw-static-neutral-bluish-850)'],
      ['--dsw-alias-bg-layer-3', 2.14, 0.35, -0.97, 'var(--dsw-static-neutral-bluish-800)'],
      ['--dsw-alias-bg-module-platform', -1.4, 0, 0, 'var(--dsw-static-neutral-bluish-800)'],
      ['--dsw-alias-bg-overlay', -3.53, -0.18, 0.5, 'var(--dsw-static-neutral-bluish-700)'],
      ['--dsw-alias-bg-multi-select', -1.4, 0, 0, 'var(--dsw-static-neutral-850)'],
      ['--dsw-alias-bg-document-preview', -1.4, 0, 0, 'var(--dsw-static-neutral-bluish-950)'],
      ['--dsw-alias-bg-mask-drop', 0, 0, 0, '0.7', 'rgba(39, 39, 48, 0.7)'],
      ['--dsw-specific-sidebar-fill', -3.15, 0, 0.01, 'var(--dsw-static-neutral-bluish-900)'],
      ['--dsw-specific-sidebar-nav-item-active', -7.06, -0.19, 0.51, 'var(--dsw-static-neutral-bluish-750)'],
      ['--dsw-specific-bubble', 2.14, 0.35, -0.97, 'var(--dsw-static-neutral-bluish-850)'],
      ['--dsw-specific-bubble-highlight', -3.88, -0.18, 0.5, 'var(--dsw-static-neutral-bluish-750)'],
      ['--dsw-specific-input-major', 1.76, 0.18, -0.49, 'var(--dsw-static-neutral-bluish-850)'],
      ['--dsw-specific-selector', -0.7, 0, 0, 'var(--dsw-static-neutral-bluish-800)'],
      ['--dsw-specific-tip', -1.4, 0, 0, 'var(--dsw-static-neutral-bluish-800)'],
      ['--dsw-menu-surface-fill', 2.14, 0.35, -0.97, '0.7', 'rgba(48, 49, 54, 0.64)'],
      ['--dsw-alias-menu-group-header-fill', 2.14, 0.35, -0.97, '0.94', 'rgba(48, 49, 54, 0.94)'],
      ['--dsw-alias-card-fill', -0.7, 0, 0, 'var(--dsw-static-neutral-850)'],
      ['--dsw-alias-card-fill-hover', -2.8, 0, 0.01, 'var(--dsw-static-neutral-800)'],
      ['--dsw-alias-card-tile-fill', 3.18, 0.35, -0.97, '0.5', 'color-mix(in srgb, var(--dsw-static-neutral-00) 5%, transparent)'],
      ['--dsw-alias-button-elevated-fill', 2.14, 0.35, -0.97, 'var(--dsw-static-neutral-bluish-750)'],
      ['--dsw-alias-button-floating-fill', 2.14, 0.35, -0.97, 'var(--dsw-static-neutral-bluish-850)'],
      ['--dsw-alias-button-floating-hover', -0.7, 0, 0, 'var(--dsw-static-neutral-bluish-800)'],
      ['--dsw-alias-button-ghost-active-fill', -1.4, 0, 0, 'var(--dsw-static-neutral-bluish-750)'],
      ['--dsw-alias-button-ghost-active-hover', -3.53, -0.18, 0.5, 'var(--dsw-static-neutral-bluish-700)'],
      ['--dsw-alias-interactive-bg-hover-solid', -0.7, 0, 0, 'var(--dsw-static-neutral-bluish-800)'],
      ['--dsw-alias-interactive-bg-hover', -77.13, -0.15, 1.97, '0.06', 'rgba(255, 255, 255, 0.08)'],
      ['--dsw-alias-interactive-bg-active', -77.13, -0.15, 1.97, '0.1', 'rgba(255, 255, 255, 0.14)'],
      ['--dsw-alias-interactive-bg-hover-accent', -77.13, -0.15, 1.97, '0.14', 'rgba(255, 255, 255, 0.24)'],
      ['--dsw-alias-markdown-code-block', -1.75, 0, 0.01, 'var(--dsw-static-neutral-bluish-900)'],
      ['--dsw-alias-markdown-code-block-banner', -1.75, 0, 0.01, 'var(--dsw-static-neutral-bluish-850)'],
      ['--dsw-alias-markdown-inline-code', -0.7, 0, 0, 'var(--dsw-static-neutral-800)'],
      ['--dsw-alias-markdown-citation', -1.4, 0, 0, 'var(--dsw-static-neutral-bluish-800)'],
      ['--dsw-alias-markdown-code-segment-selected', 2.14, 0.35, -0.97, 'var(--dsw-static-neutral-bluish-800)'],
      ['--dsw-alias-markdown-code-segment-unselected', -0.7, 0, 0, 'var(--dsw-static-neutral-bluish-900)'],
      ['--dsw-alias-markdown-tag', -0.7, 0, 0, 'var(--dsw-static-neutral-bluish-850)'],
      ['--dsw-alias-markdown-placeholder', -1.4, 0, 0, 'var(--dsw-static-neutral-bluish-850)'],
      ['--dsw-alias-scrollbar-bg-l1', -9.9, -0.19, 0.53, 'var(--dsw-static-neutral-700)'],
      ['--dsw-alias-scrollbar-bg-l2', -9.9, -0.19, 0.53, 'var(--dsw-static-neutral-600)'],
      ['--dsw-alias-scrollbar-hover-l1', -15.65, -0.2, 0.56, 'var(--dsw-static-neutral-600)'],
      ['--dsw-alias-scrollbar-hover-l2', -15.65, -0.2, 0.56, 'var(--dsw-static-neutral-550)'],
    ];

    /** A tone keeps its hue but stays paper-like and light enough for dark text. */
    const CHROMA_CAP = 12;
    const LIGHTNESS_FLOOR = 78;
    const LIGHTNESS_CEILING = 99;

    const WHITE = [0.95047, 1, 1.08883];

    function srgbToLinear(channel) {
      const value = channel / 255;
      return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    }

    function linearToSrgb(value) {
      const encoded = value <= 0.0031308 ? value * 12.92 : 1.055 * Math.pow(value, 1 / 2.4) - 0.055;
      return Math.round(Math.min(1, Math.max(0, encoded)) * 255);
    }

    function labFromHex(hex) {
      const packed = parseInt(hex.slice(1), 16);
      const r = srgbToLinear((packed >> 16) & 255);
      const g = srgbToLinear((packed >> 8) & 255);
      const b = srgbToLinear(packed & 255);
      const x = (0.4124 * r + 0.3576 * g + 0.1805 * b) / WHITE[0];
      const y = (0.2126 * r + 0.7152 * g + 0.0722 * b) / WHITE[1];
      const z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / WHITE[2];
      const pivot = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
      const fx = pivot(x);
      const fy = pivot(y);
      const fz = pivot(z);
      return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
    }

    function hexFromLab(lightness, a, b) {
      const fy = (lightness + 16) / 116;
      const fx = fy + a / 500;
      const fz = fy - b / 200;
      const unpivot = (t) => (t * t * t > 0.008856 ? t * t * t : (t - 16 / 116) / 7.787);
      const x = unpivot(fx) * WHITE[0];
      const y = unpivot(fy) * WHITE[1];
      const z = unpivot(fz) * WHITE[2];
      const rgb = [
        3.2406 * x - 1.5372 * y - 0.4986 * z,
        -0.9689 * x + 1.8758 * y + 0.0415 * z,
        0.0557 * x - 0.204 * y + 1.0570 * z,
      ];
      return '#' + rgb.map((channel) => linearToSrgb(channel).toString(16).padStart(2, '0')).join('').toUpperCase();
    }

    function paperLab(hex) {
      const [lightness, a, b] = labFromHex(hex);
      const chroma = Math.sqrt(a * a + b * b);
      const scale = chroma > CHROMA_CAP ? CHROMA_CAP / chroma : 1;
      const level = Math.min(LIGHTNESS_CEILING, Math.max(LIGHTNESS_FLOOR, lightness));
      return [level, a * scale, b * scale];
    }

    function withAlpha(hex, alpha) {
      const packed = parseInt(hex.slice(1), 16);
      return 'rgba(' + ((packed >> 16) & 255) + ', ' + ((packed >> 8) & 255) + ', ' + (packed & 255) + ', ' + alpha + ')';
    }

    /** Override map for one paper tone: 42 background tokens, dark twins untouched. */
    function tokensFor(paper) {
      const [lightness, a, b] = paperLab(paper);
      const tokens = {};
      for (const row of RAMP) {
        const alpha = row.length === 6 ? row[4] : null;
        const dark = row.length === 6 ? row[5] : row[4];
        const hex = hexFromLab(lightness + row[1], a + row[2], b + row[3]);
        tokens[row[0]] = { light: alpha === null ? hex : withAlpha(hex, alpha), dark };
      }
      return tokens;
    }

    const HEX = /^#[0-9a-fA-F]{6}$/;

    /** Stored choice: the system sentinel or a paper hex; anything else means the default tone. */
    function readStored() {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === SYSTEM) return SYSTEM;
        if (typeof stored === 'string' && HEX.test(stored)) return stored.toUpperCase();
      } catch (error) {
        /* storage unavailable: fall back to the default tone */
      }
      return DEFAULT_PAPER;
    }

    function writeStored(value) {
      try {
        localStorage.setItem(STORAGE_KEY, value);
      } catch (error) {
        /* keep the value for this session only */
      }
    }

    /** Tiny observable holding the chosen tone; `set` persists and notifies. */
    function createStore() {
      const listeners = new Set();
      let value = readStored();
      return {
        getSnapshot: () => value,
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        set(next) {
          if (next === value) return;
          value = next;
          writeStored(next);
          for (const listener of [...listeners]) listener();
        },
      };
    }

    const store = createStore();

    /** Mirror of the strings this section needs, for keys the bundle locale does not carry. */
    const DICT = {
      zh: {
        nav: '底色',
        title: '底色',
        intro: '把界面里原本纯白与冷蓝灰的底色换成同一个纸色阶梯：正文纸面、侧栏、卡片、输入框、菜单、代码块一起移动。文字颜色、强调色、链接、边框、阴影、字体与深色模式都保持原样。',
        note: '选择保存在当前浏览器的 localStorage（键 ' + STORAGE_KEY + '）。选「系统默认」会移除全部覆盖，界面回到原版配色；换色后立即重绘，不需要重启。',
        system: '系统默认',
        'system.hint': '不覆盖，保持 DSH 原本的白色与冷灰',
        warm: '暖白',
        'warm.hint': '默认',
        paper: '米纸',
        'paper.hint': '偏黄的纸感',
        green: '豆沙绿',
        'green.hint': '低饱和绿',
        mist: '雾蓝',
        'mist.hint': '保留一点冷意',
        stone: '石墨',
        'stone.hint': '中性浅灰',
        custom: '自定义',
        'custom.hint': '用系统取色器选色，色相保留，明度与饱和度被限制在纸色范围内',
      },
      en: {
        nav: 'Background',
        title: 'Background',
        intro: 'Paints the white and blue-grey surfaces — transcript paper, sidebar, cards, inputs, menus, code blocks — on one paper tone, so the whole ladder moves together. Text colours, accent, links, borders, shadows, fonts and dark mode stay exactly as they ship.',
        note: 'The choice lives in this browser\'s localStorage (key ' + STORAGE_KEY + '). System default removes every override, so the app looks exactly as it does without the plugin; switching tone repaints immediately, with no reload.',
        system: 'System default',
        'system.hint': 'No override; DSH keeps its own white and cool grey',
        warm: 'Warm white',
        'warm.hint': 'default',
        paper: 'Cream paper',
        'paper.hint': 'yellowish paper feel',
        green: 'Bean green',
        'green.hint': 'low-chroma green',
        mist: 'Mist blue',
        'mist.hint': 'keeps a little coolness',
        stone: 'Graphite',
        'stone.hint': 'neutral light grey',
        custom: 'Custom',
        'custom.hint': 'pick any colour; the hue is kept, lightness and chroma clamped to paper range',
      },
    };

    /** Active UI language, best effort: locale service first, navigator second. */
    function language() {
      let id = '';
      try {
        const snapshot = typeof localeService.getLocale === 'function' ? localeService.getLocale() : null;
        id = String((snapshot && (snapshot.id || snapshot.locale || snapshot.language)) || '');
      } catch (error) {
        id = '';
      }
      if (!id && typeof navigator === 'object') id = String(navigator.language || '');
      return id.toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
    }

    let localeService = {};

    /**
     * Text lookup: the bundle locale wins, and a missing key (the shipped files only carry
     * `meta.*`) falls back to the dictionary above instead of rendering a raw key.
     */
    function translate(key) {
      let value;
      try {
        value = typeof boundTranslate === 'function' ? boundTranslate(key) : undefined;
      } catch (error) {
        value = undefined;
      }
      if (typeof value === 'string' && value && value !== key) return value;
      const dict = DICT[language()] || DICT.en;
      return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : key;
    }

    let boundTranslate = null;

    /** Styles for the section, scoped by the `dsww-` prefix and built from theme tokens only. */
    const CSS = [
      '.dsww-section{display:flex;flex-direction:column;gap:14px;max-width:760px;padding:2px 2px 24px;color:var(--dsw-alias-label-primary);}',
      '.dsww-heading{margin:0;font-size:15px;font-weight:600;line-height:22px;}',
      '.dsww-intro{margin:0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary);}',
      '.dsww-list{display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none;}',
      '.dsww-row{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;padding:9px 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:inherit;font:inherit;text-align:left;cursor:pointer;}',
      '.dsww-row:hover{background:var(--dsw-alias-bg-layer-2);}',
      '.dsww-row:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px;}',
      '.dsww-row[data-active=true]{border-color:var(--dsw-alias-brand-primary);}',
      '.dsww-swatch{flex:0 0 auto;width:28px;height:28px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);}',
      '.dsww-text{display:flex;flex-direction:column;gap:2px;flex:1 1 auto;min-width:0;}',
      '.dsww-title{font-size:13px;font-weight:600;line-height:18px;}',
      '.dsww-desc{font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary);}',
      '.dsww-check{flex:0 0 auto;width:16px;height:16px;color:var(--dsw-alias-brand-primary);}',
      '.dsww-color{flex:0 0 auto;width:28px;height:28px;margin:0;padding:0;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:none;cursor:pointer;}',
      '.dsww-color::-webkit-color-swatch-wrapper{padding:2px;}',
      '.dsww-color::-webkit-color-swatch{border:none;border-radius:6px;}',
      '.dsww-note{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);}',
    ].join('\n');

    function Check() {
      return h('svg', {
        className: 'dsww-check', viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': true,
      }, h('path', {
        d: 'M3.5 8.5 6.5 11.5 12.5 5', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round',
      }));
    }

    /** One tone choice: swatch, name, hint, and a tick when it is the active one. */
    function Row(props) {
      return h('li', null, h('button', {
        type: 'button',
        className: 'dsww-row',
        'data-active': props.active ? 'true' : 'false',
        'aria-pressed': props.active ? 'true' : 'false',
        onClick: props.onSelect,
      },
      h('span', { className: 'dsww-swatch', style: { background: props.tone }, 'aria-hidden': true }),
      h('span', { className: 'dsww-text' },
        h('span', { className: 'dsww-title' }, props.label),
        h('span', { className: 'dsww-desc' }, props.description)),
      props.active ? h(Check) : null));
    }

    /** Custom tone: the row itself opens the native colour picker. */
    function CustomRow(props) {
      return h('li', null, h('label', {
        className: 'dsww-row',
        'data-active': props.active ? 'true' : 'false',
      },
      h('input', {
        type: 'color',
        className: 'dsww-color',
        value: props.tone,
        'aria-label': props.label,
        onChange: (event) => { props.onSelect(String(event.target.value || '').toUpperCase()); },
      }),
      h('span', { className: 'dsww-text' },
        h('span', { className: 'dsww-title' }, props.label),
        h('span', { className: 'dsww-desc' }, props.description)),
      props.active ? h(Check) : null));
    }

    /** Nav glyph for the settings sidebar; the shell keeps its default if this is absent. */
    function BackgroundIcon(props) {
      const size = props.size || 16;
      const color = props.active
        ? 'var(--dsw-alias-label-primary)'
        : 'var(--dsw-alias-label-tertiary)';
      return h('span', { style: { display: 'block', color } }, h('svg', {
        viewBox: '0 0 16 16', width: size, height: size, 'aria-hidden': true,
        style: { display: 'block' },
      }, h('path', {
        d: 'M8 2.1c2.35 2.62 3.7 4.5 3.7 6.3a3.7 3.7 0 0 1-7.4 0c0-1.8 1.35-3.68 3.7-6.3z',
        fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinejoin: 'round',
      })));
    }

    /** The section reads and writes the module store directly, so repaint and UI cannot diverge. */
    function useTone() {
      const [value, setValue] = React.useState(() => store.getSnapshot());
      React.useEffect(() => {
        setValue(store.getSnapshot());
        return store.subscribe(() => { setValue(store.getSnapshot()); });
      }, []);
      return value;
    }

    function BackgroundSection() {
      const value = useTone();
      const pick = (next) => { store.set(next); };
      const isSystem = value === SYSTEM;
      const isPreset = PRESETS.some((preset) => preset.paper === value);
      const isCustom = !isSystem && !isPreset;
      const rows = [
        h(Row, {
          key: 'system',
          active: isSystem,
          tone: 'linear-gradient(135deg, #FFFFFF 0 50%, #E7E7E3 50% 100%)',
          label: translate('system'),
          description: translate('system.hint'),
          onSelect: () => { pick(SYSTEM); },
        }),
      ];
      for (const preset of PRESETS) {
        rows.push(h(Row, {
          key: preset.id,
          active: value === preset.paper,
          tone: preset.paper,
          label: translate(preset.id),
          description: preset.paper + ' · ' + translate(preset.id + '.hint'),
          onSelect: () => { pick(preset.paper); },
        }));
      }
      rows.push(h(CustomRow, {
        key: 'custom',
        active: isCustom,
        tone: HEX.test(value) ? value : DEFAULT_PAPER,
        label: translate('custom'),
        description: (isCustom ? value + ' · ' : '') + translate('custom.hint'),
        onSelect: (tone) => { if (HEX.test(tone)) pick(tone); },
      }));
      return h('div', { className: 'dsww-section' },
        h('style', null, CSS),
        h('h2', { className: 'dsww-heading' }, translate('title')),
        h('p', { className: 'dsww-intro' }, translate('intro')),
        h('ul', { className: 'dsww-list' }, rows),
        h('p', { className: 'dsww-note' }, translate('note')));
    }

    return {
      inject: ['theme', 'slots', 'locale'],
      apply(ctx) {
        localeService = ctx.locale || {};
        try {
          boundTranslate = ctx.locale.bind(NS);
        } catch (error) {
          boundTranslate = null;
        }

        let remove;

        /** Re-apply the ladder for the current tone; the system choice only tears it down. */
        const paint = () => {
          if (remove) {
            remove();
            remove = undefined;
          }
          const value = store.getSnapshot();
          if (value === SYSTEM) return;
          try {
            remove = ctx.theme.overrideTokens(SOURCE, tokensFor(value));
          } catch (error) {
            remove = undefined;
            console.error('background override failed', error);
          }
        };

        ctx.effect(() => {
          const stop = store.subscribe(paint);
          paint();
          return () => {
            stop();
            if (remove) {
              remove();
              remove = undefined;
            }
          };
        }, 'dsh-warm-white: palette');

        const injected = () => ({});

        ctx.effect(() => ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'warm-white',
          order: 50,
          locale: NS,
          label: () => translate('nav'),
          inject: injected,
        }, BackgroundSection)), 'dsh-warm-white: settings section');

        ctx.effect(() => ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon',
          id: 'warm-white',
          locale: NS,
          inject: () => ({}),
        }, BackgroundIcon)), 'dsh-warm-white: settings icon');
      },
    };
  },
});
