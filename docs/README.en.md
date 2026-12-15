<h1 align="center">dsh-design-reference</h1>

<p align="center"><strong>Compare design styles on the same interface in DeepSeek Harness.</strong></p>

<p align="center">
  <a href="https://github.com/AiranFS/dsh-design-reference/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AiranFS/dsh-design-reference?style=flat-square&amp;color=5454E8"></a>
  <a href="https://www.npmjs.com/package/dsh-design-reference"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-design-reference?style=flat-square&amp;logo=npm&amp;logoColor=white&amp;color=CB3837"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AiranFS/dsh-design-reference?style=flat-square&amp;logo=github&amp;color=DF8024"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-008574?style=flat-square"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/package.json"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-357940?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
</p>

<p align="center">
  <a href="../README.md">简体中文</a> · <strong>English</strong>　|　<a href="#quick-start">Quick start</a> · <a href="#gallery-preview">Gallery preview</a> · <a href="https://github.com/AiranFS/dsh-design-reference/issues">Report an issue</a>
</p>

<p align="center">
  <img src="cover.png" alt="DSH Design Reference — Color, Type, Space" width="100%">
</p>

<details>
<summary>🌐 Languages · 12</summary>

<a href="../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.ru.md">Русский</a> · <a href="README.it.md">Italiano</a> · <a href="README.id.md">Bahasa Indonesia</a>

</details>

## Project overview

DSH Design Reference adds a gallery of 134 offline design references to **[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH)**. The interface is available in 12 languages. Compare colors, typography and spacing on the same sample layout, then copy the values and a link to the source as JSON.

## Quick start

### Install with an agent

Send this prompt to an agent with access to your machine.

~~~text
Install and verify the latest stable release of AiranFS/dsh-design-reference in my active DSH profile using https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md without restarting DSH.
~~~

### Install manually

Use Node.js 24 and a DSH Web or Desktop profile with tools, skills and the web server enabled.

**[npm](https://www.npmjs.com/package/dsh-design-reference)**

~~~sh
dsh plugin --profile desktop add dsh-design-reference
~~~

**GitHub Releases · .tgz**

1. Download the `.tgz` file from the [latest release](https://github.com/AiranFS/dsh-design-reference/releases/latest) and rename it to `dsh-design-reference.tgz`.
2. Open a terminal in the download folder. If you use a different profile, replace `desktop` with its name.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

If your profile requires manual activation, enable the plugin in **Plugins** and refresh DSH. Open **Design References** in the sidebar. Its position depends on your installed release.

## Gallery preview

![Design gallery with search results, a color palette and a sample layout](gallery.png)

Compare [Linear](linear.png) and [Airbnb](airbnb.png), or see the [frosted glass effect](glass.png). Select a card or use the up/down arrow keys. The [message-bar reader](composer.png) filters light and dark references with a wheel, slider or drag.

- Search for **Linear** or `#5e6ad2` and select a card. The whole gallery takes on that style. Expand the charts, form and list to compare the same content across references.
- The gallery follows DSH or uses a light or dark theme. Its background is translucent by default. Auto respects the system transparency setting. Frosted and solid backgrounds are also available. Use the sidebar to leave the gallery.
- Copy the design values as JSON. For details, open a section of the original `DESIGN.md` from the cache or load the document from GitHub on demand. Saving a project reference is optional and only changes the order of search results.

## Settings and quick reading

Choose Sidebar, Message bar or Both in Settings → Design References. The message bar reader leaves the current draft intact. Changing references keeps the selected example tab, form values and activity filter while the gallery is open.

Use `/design Linear` to read the first page, `/design linear.app --sections` for an outline and `/design linear.app #colors` for one section. Append `--offline` for cache-only access. Otherwise a cache miss fetches the pinned source. Follow the returned command for the next 3,000 characters.

## Local verification

Use Node.js 24, the pnpm version specified by `packageManager` in [package.json](../package.json) and Chrome for the browser tests. From the repository root, run the following commands.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Open the local URL printed in the terminal. Select two cards in turn and check that the style changes throughout the gallery. Stop the preview with **Ctrl+C**, then create a local package.

~~~sh
npm pack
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

## Upstream and changes

The bundled index is based on [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) at commit [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). This project extracts design values, section locations and attribution, then adds local search, interactive previews and DSH integration. The full documents remain in the upstream repository.

The plugin code uses the [MIT license](../LICENSE). The [third-party notices](../THIRD-PARTY.txt) include VoltAgent’s MIT notice. Check each source for additional terms. Product names and trademarks belong to their respective owners.
