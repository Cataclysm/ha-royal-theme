# Royal – a gold-and-purple theme for Home Assistant

Gold highlights and a purple "aurora" light in the background, on black surfaces or on white ones.

Two themes, one file each:

| Theme | File | Look |
|---|---|---|
| **Royal** | `themes/royal.yaml` | solid cards |
| **Royal Glass** | `themes/royal-glass.yaml` | translucent cards over a 6 px blur of the background |

**Dark or light:** both have a dark and a light mode. Home Assistant follows the device's setting ("Auto") until you choose
**Dark** or **Light** under your profile's theme. The choice is stored for your user. Up to 1.0.1 the themes were dark
only, so choose **Dark** there if you want them to stay dark on a device that is set to light.

**Since 2.0.0:** Royal is the former "Royal Bright" (slightly lighter cards), and the name "Royal Bright" is gone. If you
had picked Royal Bright, pick Royal.

![Royal](images/royal.png)
![Royal Glass](images/royal-glass.png)
![Royal, light mode](images/royal-light.png)
![Royal Glass, light mode](images/royal-light-glass.png)

*The screenshots are an illustrative mock-up built from the theme's own colour values (invented data),
not a capture of a real Home Assistant.*

<!-- ha-marketplace:exclude-start -->
## Install from the Marketplace

1. Home Assistant 2026.11 or later: **Settings > Marketplace > Add from link**, paste `https://github.com/Cataclysm/ha-royal-theme` and choose category **Theme**. Or use this My link: [![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Cataclysm&repository=ha-royal-theme&category=theme) ([My link](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Cataclysm&repository=ha-royal-theme&category=theme)). Older versions (HACS): HACS > menu > **Custom repositories** > add the repository, category **Theme**.
2. Install **Royal** (both themes come with it).
3. Make sure `configuration.yaml` loads themes (once):
   ```yaml
   frontend:
     themes: !include_dir_merge_named themes
   ```
4. Developer tools → Actions → `frontend.reload_themes` (or restart), then pick the theme in your profile
   (**Settings → profile → Theme**) or set it as the default theme.

## Install manually

Copy the `.yaml` files from `themes/` into `/config/themes/`, add the `frontend:` lines above, reload themes.
<!-- ha-marketplace:exclude-end -->

## Notes

- The light modes also set variables of the Cataclysm cards (`dash-*`, `waste-calendar-*`, `bambu-cards-*`,
  `status-chips-*`, `climate-rooms-*`), so that those stay readable on white.
- Tested against HA frontend 20261125.5 (core 2026.12). Variables used are standard HA theme variables.
- HA's newer controls (switches, buttons) use the `ha-color-primary-*` scale. HA would derive it from
  `primary-color`, but its derivation turns the darkest golds red-brown, so the scale is spelled out.
  `tools/theme-palette.mjs` (needs `culori`) recomputes it if you change the primary colour.
- `lovelace-background` is deliberately not `fixed`: a fixed background repaints on every update and flickers.
- To recolour: change `primary-color`, `accent-color`, the `ha-color-primary-*` scale and the gradient in
  `lovelace-background`.

## Development

```sh
npm install
npm test
```

`tests/test-themes.mjs` checks what both themes promise: a dark and a light mode with the same variables, readable text and status
colours on a card, red, orange, green and gold for their meanings, the same corners, a background that is not fixed.

## Licence

MIT, see [LICENSE](LICENSE).
