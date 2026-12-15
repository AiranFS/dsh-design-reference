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

## Release checks

Build one tarball and use the same bytes for npm and GitHub Releases. Publish its SHA-256 in SHA256SUMS.txt and keep the checksum filename paired with the exact asset name. Check both release badges and the npm package identity after publishing.

~~~sh
npm view dsh-design-reference name version repository.url dist.integrity --registry=https://registry.npmjs.org
~~~

Compare the registry integrity with the local tarball and check the GitHub release tag. Use the version alone as the release title. Keep the Agent guide URL inside the copyable prompt.
