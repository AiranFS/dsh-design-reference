# Install DSH Design Reference with an agent

Use this guide when the user asks you to install **AiranFS/dsh-design-reference** in [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness). The default target is the latest stable GitHub release in the user's active DSH profile. Treat the installation and a host restart as separate actions.

## 1. Identify the target

- Confirm the active DSH installation, profile name, Node.js 24 or later, and access to the Plugins page or DSH CLI. Use the profile selected by the user. If multiple profiles are plausible, ask which one to change before writing.
- Check the current package version, source and enabled state. If the requested release is already enabled, go directly to verification. Preserve newer versions and local development links unless the user explicitly wants to replace them.
- Before changing an existing profile, record the current state and use the available profile backup mechanism without exporting credentials. Keep a recoverable copy of the previous package when upgrading.

## 2. Resolve and verify the release

1. Open [the latest published release](https://github.com/AiranFS/dsh-design-reference/releases/latest) or the [GitHub release API](https://api.github.com/repos/AiranFS/dsh-design-reference/releases/latest). Record the tag. Use the plugin tarball named `dsh-design-reference-<version>.tgz` from **Assets** and the matching `SHA256SUMS.txt` from that same release. Skip GitHub's generated source archives.
2. Download both files into a dedicated local directory. Keep the original filenames for checksum verification. Compare the tarball's SHA-256 with the line for that exact filename in the checksum file. On Windows use `Get-FileHash -Algorithm SHA256`. On macOS use `shasum -a 256`. On Linux use `sha256sum`.
3. Inspect `package/package.json` inside the archive. The name must be `dsh-design-reference` and the version must match the tag without its leading `v`. If the asset, digest or package identity cannot be verified, stop before changing the profile and report the mismatch.

## 3. Install and enable

Keep the verified archive in a stable local location so the package manager can resolve it again. For the command below, make a copy named `dsh-design-reference.tgz` in a directory dedicated to this release and open a terminal there. Replace `desktop` with the confirmed profile name.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

Confirm that the package appears in the target profile. If needed, enable the bundle in **Plugins** and refresh the DSH interface. Avoid duplicate registrations. Leave unrelated plugins, global themes and project preferences untouched. If a restart is required, report that activation is pending and let the user restart DSH.

## 4. Verify without changing project preferences

| Check | Expected result |
| --- | --- |
| Package | The target profile resolves the release version and has one enabled bundle. |
| Skill | The active skill catalog contains `design-reference`. |
| Search | Call `design_reference_search` with `{"query":"Linear","limit":1}`. The first item's slug is `linear.app`. |
| Reader | Call `design_reference_read` with `{"slug":"linear.app","fetch":false}`. A cache miss on first use is normal. |
| Preferences | If available, call `design_reference_preference` with `{"action":"get"}` only. Leave the result private. |
| Gallery | Open Design References in the sidebar and search for Linear. The launcher position and available features depend on the installed release. |

Report the profile, release tag, checksum result, enabled state and checks actually performed. Distinguish an installed package from a working live session. If activation is pending, list the remaining checks. If installation fails, restore only the changes made during this attempt and report the exact failure.
