<h1 align="center">dsh-design-reference</h1>

<p align="center"><strong>在 DeepSeek Harness 里，换一种风格，看同一个界面。</strong></p>

<p align="center">
  <a href="https://github.com/AiranFS/dsh-design-reference/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AiranFS/dsh-design-reference?style=flat-square&amp;color=5454E8"></a>
  <a href="https://www.npmjs.com/package/dsh-design-reference"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-design-reference?style=flat-square&amp;logo=npm&amp;logoColor=white&amp;color=CB3837"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AiranFS/dsh-design-reference?style=flat-square&amp;logo=github&amp;color=DF8024"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-008574?style=flat-square"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/package.json"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-357940?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="docs/README.en.md">English</a>　|　<a href="#快速开始">快速开始</a> · <a href="#效果浏览">效果浏览</a> · <a href="https://github.com/AiranFS/dsh-design-reference/issues">反馈问题</a>
</p>

<p align="center">
  <img src="docs/cover.png" alt="DSH Design Reference — Color, Type, Space" width="100%">
</p>

<details>
<summary>🌐 Languages · 12</summary>

<a href="README.md">简体中文</a> · <a href="docs/README.en.md">English</a> · <a href="docs/README.zh-TW.md">繁體中文</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.de.md">Deutsch</a> · <a href="docs/README.fr.md">Français</a> · <a href="docs/README.es.md">Español</a> · <a href="docs/README.pt-BR.md">Português (Brasil)</a> · <a href="docs/README.ru.md">Русский</a> · <a href="docs/README.it.md">Italiano</a> · <a href="docs/README.id.md">Bahasa Indonesia</a>

</details>

## 项目简介

**DSH 设计参考**是 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 的离线设计图库。选中一张卡片，图库的配色、字体、间距和圆角就会随之变化。用同一组按钮、输入框和列表比较不同风格，再把选好的参数带到网页、应用或演示稿里。

- **找灵感**　按品牌、风格、色值或组件检索 134 项参考，支持 12 种语言。
- **看细节**　展开图表、表单和列表，查看交互状态，或按章节读原始设计文档。
- **带走参数**　复制带来源的 JSON，保留原始设计值。只有明确保存时，选择才会记为项目偏好。

## 快速开始

### 一句话让 Agent 帮你安装

把下面这句话发给能操作本机的 Agent。

~~~text
Install and verify the latest stable release of AiranFS/dsh-design-reference in my active DSH profile using https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md without restarting DSH.
~~~

### 手动安装

准备 Node.js 24 或更高版本，以及已启用工具、技能和 Web 服务的 DSH 配置。

**[npm](https://www.npmjs.com/package/dsh-design-reference)**

~~~sh
dsh plugin --profile desktop add dsh-design-reference
~~~

**GitHub Releases · .tgz**

1. 打开 [最新发行版](https://github.com/AiranFS/dsh-design-reference/releases/latest)，在 **Assets** 下载以 `.tgz` 结尾的安装包，将文件重命名为 `dsh-design-reference.tgz`。
2. 在下载目录执行下方命令。若使用其他配置，把 `desktop` 换成对应的名称。

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

在侧栏打开「设计参考」。如果入口尚未显示，先到插件页确认已启用，再刷新界面。

**第一次试用**　搜索 `Linear`，点开色板，查看主色、字号和间距。想把它用到自己的项目里，点「复制设计参数」即可。

## 效果浏览

从工作区上方打开图库，搜索 `Linear Airbnb Spotify`，依次点选三张卡片即可比较整页风格。

[![在图库搜索深色科技感仪表盘，查看 Linear 的配色和组件参数](docs/gallery.png)](docs/gallery.png)

<p align="center"><a href="docs/linear.png">Linear · 深色</a>　·　<a href="docs/airbnb.png">Airbnb · 浅色</a>　·　<a href="docs/glass.png">磨砂背景</a>　·　<a href="docs/composer.png">消息栏速查</a></p>

| 想看什么 | 在图库里这样做 |
| --- | --- |
| 比较整体风格 | 外观选「跟随参考」，依次点选卡片，或用上下方向键切换。聊天区与侧栏保留原有主题。 |
| 固定浏览环境 | 选择「跟随宿主」、浅色或深色。详情区仍展示所选风格。 |
| 查看操作状态 | 点「展开交互示例」，切换图表、编辑示例表单或筛选列表。 |
| 调整背景 | 默认半透明，可选自动、磨砂或实色。自动模式跟随系统透明度偏好。通过 DSH 侧栏切换页面。 |
| 选择入口 | 在 DSH「设置 → 设计参考」选择侧栏、消息栏或两处。语言、外观、背景和入口位置保存在当前客户端。 |
| 对照表单 | 展开示例后切换参考，保留当前示例页签、表单草稿和筛选状态。离开图库后清空示例数据。 |

在消息栏点「设计参考」可查找品牌、选择章节、读取原文，或打开完整图库。直接输入 `/design Linear` 可在会话中查看首段原文。命令优先使用缓存，缺失时从固定来源获取。添加 `--offline` 只查缓存。用 `/design linear.app --sections` 查看章节，再用 `/design linear.app #colors` 读取颜色章节。长文按 3000 字符分页，按返回的命令继续，例如 `/design linear.app @3000`。

<details>
<summary><strong>如何让智能体参考这些设计？</strong></summary>

> 为当前项目做一个紧凑的仪表盘，沿用已有组件。需要时参考 Linear 的信息层级，直接交付独立页面。

智能体会先判断任务需求。已有规范和方向足够明确时，可以直接创作。项目偏好只影响相关候选的排序，GenUI 可用于比较候选。

| 工具 | 用法 |
| --- | --- |
| `design_reference_search` | 本地检索，默认返回三项和匹配理由。 |
| `design_reference_read` | 用准确的 slug 和章节 ID 读取资料，默认查缓存，`fetch=true` 时按需联网。 |
| `design_reference_preference` | 读取项目偏好。仅在明确要求时保存或清除。 |

</details>

<details>
<summary><strong>语言、缓存、更新与卸载</strong></summary>

图库依次读取 DSH、页面和浏览器的语言设置，缺少匹配时回退到英文。手动选择只保存在当前浏览器。工具说明和技能随宿主进程的语言加载，原文保留来源语言。

本地检索无需网络。读取原文和手动检查索引更新时会访问 GitHub。确认差异后再应用更新，历史索引可回退。数据保存在 `DSH_HOME/dsh-design-reference`。

~~~sh
dsh plugin --profile desktop remove dsh-design-reference
~~~

卸载后本地数据仍会保留。

</details>

## 本地验证与目录结构

从源码试用时，请按 [package.json](package.json) 中的 `packageManager` 字段准备 pnpm。浏览器测试需要本机 Chrome。

~~~sh
git clone https://github.com/AiranFS/dsh-design-reference.git
cd dsh-design-reference
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

打开终端显示的本机地址。预览在独立目录中运行，按 **Ctrl+C** 退出。运行 `npm pack` 可生成安装包，按「快速开始」中的步骤安装即可。

| 目录 | 内容 |
| --- | --- |
| [src/client](src/client/) | 独立页面、图库、风格生成与交互示例 |
| [src/core](src/core/) | 文档解析、检索、缓存、更新与回退 |
| [src/host](src/host/) | DSH 工具、技能注册和同源接口 |
| [src/locales](src/locales/) · [skills](skills/) | 多语言文案和智能体指令 |
| [data](data/) | 派生索引与上游文件清单 |
| [scripts](scripts/) · [tests](tests/) | 构建、预览、打包与回归测试 |

## 上游与修改

资料来自 [VoltAgent/awesome-design-md 固定快照](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc)。本项目提取色板、排版、间距、圆角和 4,827 个章节位置，保留来源链接与 Git 对象指纹，并增加 DSH 集成、多语言检索和交互预览。

安装包只包含提取信息和来源记录。初始索引中 84 项支持磁盘缓存，另 50 项含独立声明或条款待核，原文仅在进程内缓存。各条目的使用条件请查看对应来源。

[MIT 许可](LICENSE) · [第三方声明](THIRD-PARTY.txt) · [贡献指南](CONTRIBUTING.md) · [更新日志](CHANGELOG.md) · [反馈问题](https://github.com/AiranFS/dsh-design-reference/issues)
