# DSH Design Reference

[English](README.md) · [简体中文](docs/README.zh-CN.md) · [繁體中文](docs/README.zh-TW.md) · [日本語](docs/README.ja.md) · [한국어](docs/README.ko.md) · [Deutsch](docs/README.de.md) · [Français](docs/README.fr.md) · [Español](docs/README.es.md) · [Português (Brasil)](docs/README.pt-BR.md) · [Русский](docs/README.ru.md) · [Italiano](docs/README.it.md) · [Bahasa Indonesia](docs/README.id.md)

Find a palette, type scale or spacing system while building a page, app or slide deck in **DeepSeek Harness**. Browse 134 references offline, compare details in the gallery and copy design values as JSON. Open the original DESIGN.md only when you need context.

![Design Reference gallery showing search, a palette and a sample layout](docs/gallery.png)

Switch between Overview, Form and Activity to compare metrics, input states and list filters. The examples use sample data, never save to a project and adapt to the selected palette, spacing, radius and available type sizes. The contrast ratio compares the sample primary button text and fill. Close the panel or press Escape to return to the conversation.

## Install

Use Node.js 24 and a DSH Web or Desktop profile with tools, skills and the Web server. The host integration targets DSH 0.2.2-rc.5. Download the **.tgz** asset from [v0.3.0](https://github.com/AiranFS/dsh-design-reference/releases/tag/v0.3.0) and run this command in the download folder. Replace desktop with your profile name if needed.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

Open **Design References** in the navigation above Workspaces. Refresh the interface if the entry has yet to appear. If your profile requires manual activation, enable the bundle in Plugins. To remove it, run **dsh plugin --profile desktop remove dsh-design-reference**. Cached data and saved preferences remain in the plugin data directory.

## Try it

1. Search for **dark tech dashboard**, **Linear**, **purple crypto** or **#5e6ad2**. Check which terms matched. The example layout uses colors from the reference and illustrative copy.
2. Choose a card to see typography, spacing, radii and components. Copy the extracted values and source link for use in your own design.
3. Choose a section. Read the cache first, or request the source to fetch and verify the selected document. Original headings, names and excerpts stay in their source language.
4. To keep a preference, enter the absolute project folder and explicitly save the selection. A preference only boosts matching results. You can clear it at any time.

The **design-reference** skill is optional. A useful prompt is “Build a compact dashboard using our existing components. If helpful, compare how a few dark interfaces handle contrast.” Existing conventions and the current brief take priority. GenUI is optional. The plugin leaves the DSH theme alone.

| Agent tool | Behavior |
|---|---|
| design_reference_search | Local, three candidates by default, up to ten. |
| design_reference_read | Exact slug such as linear.app. Cache first, fetch=true to download. Use sectionId and nextOffset to page. |
| design_reference_preference | get, set or clear for the session project. Saving and clearing require explicit user intent. |

## Languages and storage

The gallery follows DSH, the document and the browser in order, then falls back to English. Pick any of the 12 languages above or Auto. Tool descriptions and the skill use the process locale on load. The optional bundle setting language accepts these codes.

`en`, `zh-CN`, `zh-TW`, `ja`, `ko`, `de`, `fr`, `es`, `pt-BR`, `ru`, `it`, `id`

Search runs locally. The plugin stores data under **DSH_HOME/dsh-design-reference**. It uses a hash of the project path as the preference filename. Use a trusted local DSH profile. Reads and manual index checks use the configured DSH Web provider when available, otherwise Node fetch, to contact GitHub. No background updater or analytics. Check changes, review the commit and apply it explicitly. Previous indexes are retained for rollback. Index updates and plugin updates are separate.

## Sources and attribution

The [pinned VoltAgent/awesome-design-md snapshot](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc) contributes 134 entries and 4,827 section locations. The bundle carries extracted facts and provenance. Full documents remain upstream. Of the initial entries, 84 support disk caching and 50 with additional notices or terms pending review use process memory only. See each source for its own terms. The plugin code uses the [MIT license](LICENSE). See [third-party notices](THIRD-PARTY.txt). Product names belong to their owners. This project is independent of DeepSeek and the referenced brands.

## Build from source

With Node 24 and pnpm 11.28.5, run these commands from the checkout to produce the same installable format.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
npm pack
~~~

See [contributing](CONTRIBUTING.md) for browser tests and index regeneration, [changes](CHANGELOG.md) for release notes and [issues](https://github.com/AiranFS/dsh-design-reference/issues) for problems or requests.
