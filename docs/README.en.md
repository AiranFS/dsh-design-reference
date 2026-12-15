[简体中文](../README.md) · [English](README.en.md)

# DSH Design Reference

Browse 134 design references offline in **DeepSeek Harness**. Compare palettes, typography and spacing, then copy the design values and source link as JSON for a page, app or slide deck.

![Design gallery with search results, a palette and a sample layout](gallery.png)

## Quick start

Use Node.js 24 and a DSH Web or Desktop profile with tools, skills and the web server enabled. Replace `desktop` with your profile name in the commands below.

### Install a release

Download the `.tgz` asset from the [latest release](https://github.com/AiranFS/dsh-design-reference/releases/latest). In your download folder, use the exact filename you downloaded. This example uses version 0.2.0.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.2.0.tgz
~~~

If your profile requires manual activation, enable the plugin in **Plugins** and refresh DSH.

### Explore the gallery in the 0.3.0 development build

1. Select **Design References** above **Workspaces** in the DSH sidebar. This native navigation entry opens the gallery on its own page in the main area (`main`).
2. Search for **Linear** or `#5e6ad2`. Select a card to apply its style to the entire gallery. You can also follow the DSH theme or choose light or dark mode. Chat, the sidebar and the global theme stay as they are.
3. Start with the compact example. Expand the charts, form and list to compare the same content across references. Wallpaper mode shows a translucent frosted surface only when DSH supplies a background. Switch back to a solid fill at any time.
4. Copy the values as JSON or open a section of the original `DESIGN.md`. Check the cache first and fetch the source from GitHub on demand. Saving a project preference is optional and only affects search ranking.

## Verify and install 0.3.0 from source

Use **Node.js 24**, **pnpm 11.28.5** and **Chrome**. From the repository root, install dependencies, run the checks and browser tests, then start the local preview.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Open the local URL printed in the terminal. Select two references in turn and check that the entire gallery changes style. Stop the preview with **Ctrl+C**, then build and install the local package.

~~~sh
npm pack
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

## Repository layout

| Directory | Contents |
| --- | --- |
| [src/client/](../src/client/) | Gallery, navigation and examples |
| [src/core/](../src/core/) | Indexing, search and cache |
| [src/host/](../src/host/) | DSH tools and web integration |
| [src/locales/](../src/locales/) · [skills/](../skills/) | Translations and agent instructions |
| [data/](../data/) | Bundled index and source tree |
| [scripts/](../scripts/) · [tests/](../tests/) | Preview, package checks and tests |

## Upstream, changes and licenses

The index is based on [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) at commit [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). This project extracts design values, section locations and attribution, and adds local search, the gallery and DSH integration. Full documents stay upstream.

The plugin code uses the [MIT license](../LICENSE). The [third-party notices](../THIRD-PARTY.txt) include VoltAgent’s MIT notice. Check each source for additional terms. Product names and trademarks belong to their respective owners.
