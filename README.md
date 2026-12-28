# DSH Masterpiece Themes

Eleven artwork-inspired dark themes for DeepSeek Harness (DSH), ported from the Antigravity Masterpiece Themes project.

## What is included

- 11 dark color themes, selectable from DSH's theme selector
- 14 DSH theme tokens per palette
- English and Simplified Chinese plugin metadata

Wallpapers, animated carousels, decorative SVG effects, and extended syntax-highlighting palettes are not included: DSH does not currently expose matching native extension points.

## Install locally

Add the [`dsh/`](dsh/) directory as a local DSH plugin bundle, then enable the `masterpiece-themes` plugin row. After the Web UI reloads, choose one of the registered themes from DSH's theme selector.

See [the bundle details](dsh/docs/DETAIL.md) for compatibility and scope notes.

## Compatibility

DSH `0.4.0-rc.1` and compatible releases, with the public Client Theme service and `@deepseek-ai/dsh-client-ui-theme` available.

## Development checks

From `dsh/`:

```sh
node --check index.js
node --check client.js
node --check themes.js
```

## License

MIT. See [LICENSE](LICENSE).
