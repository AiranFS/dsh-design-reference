# Contributing

Use Node 24 and the pnpm version pinned in package.json. Run these checks from the repository root before opening a pull request.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
~~~

The browser test needs Chrome. The preview binds to a loopback port and uses a separate data folder under .preview. Run pnpm run preview to explore it. Production integrations use the DSH Web API and slot lifecycle.

## Changes

- For a locale, start with src/locales/en.json and cover the sidebar, main panel, labels, accessibility names, status messages, search synonyms, tool descriptions, skill and documentation. Keep canonical slugs, token values and source text unchanged.
- For a parser fix, add a minimal synthetic fixture and check that unrelated entries keep their metadata. Never include local settings, full upstream documents or personal paths in a report. Include the public slug, language, plugin and DSH versions, steps and expected behavior.
- To regenerate the bundled index, use an exact checkout of the revision recorded in data/source-tree.json with original line endings. Run the following command with its path. Verify the source notices and update counts, tests and documentation whenever the snapshot changes.

~~~sh
node scripts/update-index.mjs --tree data/source-tree.json --source /path/to/awesome-design-md
~~~

Generated timestamps can vary. Compare indexId, computed from the versioned source and entries. Ship only metadata, attribution and reference values. The original documents stay upstream. Keep the release tarball separate from the Git tree.

## Distribution badges

GitHub Releases and the npm registry are separate distribution channels. Keep the npm badge linked to the latest GitHub release while the package is unpublished. After the first public npm release, verify the package identity and latest version with the command below. Then replace the unpublished badge in the root and localized guides with the live version badge and link it to the npm package page.

~~~sh
npm view dsh-design-reference name version repository.url --registry=https://registry.npmjs.org
~~~

~~~html
<a href="https://www.npmjs.com/package/dsh-design-reference"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-design-reference?style=flat-square&amp;logo=npm&amp;logoColor=white&amp;color=CB3837"></a>
~~~

Verify the registry version separately from the package manifest and GitHub release tag. Run the documentation tests after changing the badges.
