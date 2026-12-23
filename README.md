# Warm white

Paints the surfaces DeepSeek Harness draws white or blue-grey onto a warm paper tone. Nothing else
changes: text colours, accent and brand colours, borders, shadows, fonts, iconography, layout,
spacing and every setting stay exactly as they ship.

The default tone is the "暖白" (warm) light palette of the *Eye Comfort* plugin, reduced to its
neutral ramp — no fonts, no contrast slider, no texture, no scheduled switching.

## Install

The repository root is the package root:

```text
git+https://github.com/da3456/dsh-warm-white.git#<commit SHA>
```

Remove the existing `warm-white` plugin in Plugins (including any earlier `@local/dsh-warm-white`
install), then give that spec to `plugin_manager` `install_bundle`. The package is now named
`@da3456/dsh-warm-white`, and `engines.dsh` requires `^0.4.0-alpha.1` (verified on 0.4.0-alpha.1),
so a mismatched DSH version refuses the bundle instead of loading an incompatible theme layer.

## Settings

**Settings → 底色 / Background** offers seven choices. The five named tones are the five light themes
of the *Eye Comfort* plugin, taken verbatim:

| Choice | Tone | Eye Comfort theme |
| --- | --- | --- |
| System default | no override; DSH's own white and cool grey | — |
| 暖白 / Warm white | `#F1F1EE` — the default | `warm` |
| 米纸 / Cream paper | `#F2EBDC` | `paper` |
| 豆沙绿 / Bean green | `#E1E7DB` | `green` |
| 雾蓝 / Mist blue | `#E0E6ED` | `mist` |
| 石墨 / Graphite | `#EDECEA` | `stone` |
| 自定义 / Custom | any colour from the system colour picker | — |

Only the paper tone travels. That plugin also swaps ink, accent and link colours per theme; here those
stay DSH's own (dark ink, blue accent), so the text, buttons and links are identical in every tone.

Changing the tone repaints immediately; there is no reload. The choice is stored in this browser
(`localStorage`, key `dsh-warm-white.paper`) and survives restarts. Picking **System default** removes
the override entirely, so the app looks exactly as it does without the plugin.

## What changes

At the default tone:

| Surface | Before | After |
| --- | --- | --- |
| Transcript paper (`bg-base`) | `#FFFFFF` | `#F1F1EE` |
| Raised sheets: panels, layers, bubbles, floating buttons | `#FFFFFF` | `#F7F7F6` |
| Composer / inputs | `#FFFFFF` | `#F6F6F4` |
| Cards, selectors, inline code, pressed rows | `#FAFAFA` … | `#EFEFEC` |
| Recessed wells: platform module, tip, citation, multi-select | `#F5F6F7` | `#EDEDEA` |
| Sidebar and window frame | `#F9FAFB` | `#E8E8E5` |
| Selected sidebar row | `#EBEEF2` | `#DDDDD9` |
| Code blocks | `#F9FAFB` | `#ECECE9` |
| Menus (kept translucent for the native blur) | `rgba(252,253,254,.7)` | `rgba(247,247,246,.7)` |
| Hover / pressed wash on rows and cards | `rgba(38,49,72,.06 / .1)` | `rgba(45,44,39,.06 / .1)` |
| Scrollbar thumb / thumb hover | `#E5E5E5` / `#D4D4D4` | `#D5D5D1` / `#C5C5C1` |
| Highlighted (quoted / matched) bubble | `#D3E2FF` | `#E6E6E2` |

That is 42 alias tokens, all of them backgrounds and fills. `label-*`, `brand-*`, `link-*`,
`border-l*`, `shadow-*` and `font-*` tokens are not touched, so type stays dark ink on paper, links
stay blue, and borders keep their original contrast.

The hues are warmed, the *amounts* are not invented: each value sits at the same perceptual lightness
step as the shipped one, so a hover darkens the paper by very nearly the step it darkened white
(1.111:1 → 1.115:1), and the selected row (1.114:1 → 1.109:1) and scrollbar thumb (1.205:1 → 1.199:1)
keep their weight. One deliberate exception: a warm neutral cannot carry the pale blue of a highlighted
bubble at the same luminance without turning into a grey band, so that highlight sits at 1.17:1 where
the shipped blue was 1.31:1 — still a clearly visible tint, just softer.

## How it works

Every tone is generated from one number — the paper lightness — plus a fixed per-token offset measured
in CIELAB:

```js
const RAMP = [
  // [token, dL*, da*, db*, alpha?, darkValue]
  ['--dsw-alias-bg-base', 0, 0, 0, 'var(--dsw-static-neutral-bluish-950)'],
  ['--dsw-alias-bg-layer-1', 2.14, 0.35, -0.97, 'var(--dsw-static-neutral-bluish-875)'],
  // …
];
```

`tokensFor(tone)` converts the tone to Lab, adds each offset, and converts back to sRGB. That is why a
new tone stays coherent: the whole ladder shifts together and keeps its relative steps. Two guards
keep arbitrary picks usable — chroma is capped at 12, and lightness is clamped to 78–99, so a near
black or neon choice renders as a light, paper-like tint instead of unreadable dark text on dark
surfaces.

The override is a layer keyed by its source string, applied after the built-in theme and torn down
when the plugin is disabled or the tone is set to the system default, so nothing is left behind.

`overrideTokens` has no light-only mode — every entry must carry both `light` and `dark`, or the call
throws. Each `dark` value is a verbatim copy of what DeepSeek Harness ships for dark mode, so **dark
mode is byte-for-byte unchanged** and switching schemes does not shift anything. Because the dark
values are `var(--dsw-static-*)` references resolved on `body`, they keep following the installed
theme package if it renames a static step.

## Limitations

- Light mode only. Dark mode is deliberately identical, not "warmed".
- The choice lives in this browser's `localStorage`, not in the profile, so it does not travel to
  another machine or another browser profile.
- Windows, macOS and Linux share the same neutral ramp. On macOS the sidebar additionally reads its
  own glass tokens (`--dsw-specific-sidebar-glass-fill` and the wash layers), which this plugin leaves
  alone, so the darwin sidebar keeps more of its native translucent look than the Windows one.
- Left as they ship, on purpose: onboarding and empty-state illustration tokens (cool blue artwork),
  the disabled-primary button fill, and the semantic `label-*` / `state-*` colours.
- Native window chrome (title bar, traffic lights) is drawn by the OS and is not affected.

## Uninstall

Disable or remove `warm-white` in Plugins. The plugin writes nothing outside this browser's
`localStorage`, so no cleanup is needed.
