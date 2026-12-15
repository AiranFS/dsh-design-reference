# DSH Design Reference · 设计参考

[English](docs/README.en.md) · [繁體中文](docs/README.zh-TW.md) · [日本語](docs/README.ja.md) · [한국어](docs/README.ko.md) · [Deutsch](docs/README.de.md) · [Français](docs/README.fr.md) · [Español](docs/README.es.md) · [Português (Brasil)](docs/README.pt-BR.md) · [Русский](docs/README.ru.md) · [Italiano](docs/README.it.md) · [Bahasa Indonesia](docs/README.id.md)

[快速开始](#快速开始)　·　[界面与主题](#界面与主题)　·　[本地验证与目录结构](#本地验证与目录结构)　·　[上游与修改](#上游与修改)

## 项目简介

在 DeepSeek Harness 里找设计参考，**点一张卡片，整个图库就换成它的风格**。你可以在同一套搜索框、按钮和详情页上比较深浅、配色、排版和圆角，选好后复制设计参数和来源，带到自己的网页、应用或演示稿中。

本地索引收录 **134 项参考**，支持 **12 种语言**。浏览和搜索可以离线使用。需要核对设计细节时，再按章节读取原文。

| Linear · 深色 | Airbnb · 浅色 |
| --- | --- |
| [![选中 Linear 时的深色图库](docs/linear.png)](docs/linear.png) | [![选中 Airbnb 时的浅色图库](docs/airbnb.png)](docs/airbnb.png) |

## 快速开始

**想体验上图的整页换肤？** 这是主分支的 0.3.0 功能。若 [Releases](https://github.com/AiranFS/dsh-design-reference/releases/latest) 仍显示 0.2.0，请按下方「从源码体验新版」构建。0.2.0 的入口在侧栏底部，使用弹窗和四语界面。

### 安装发行版

准备 Node.js 24 和启用工具、技能、Web 服务的 DSH Desktop 或 Web 配置。从发行页的 Assets 里下载以 `.tgz` 结尾的安装包，在下载目录运行以下命令。文件名以实际下载版本为准，使用其他配置时把 `desktop` 换成对应名称。

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.2.0.tgz
~~~

### 从源码体验新版

使用 pnpm 11.28.5。在终端执行下列命令，最后一行会把新版装入指定的 DSH 配置。

~~~sh
git clone https://github.com/AiranFS/dsh-design-reference.git
cd dsh-design-reference
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
npm pack
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

只想预览可以在 `pnpm run check` 后运行 `pnpm run preview`，打开终端显示的本机地址即可。

### 第一次使用

1. 在左侧栏**工作区上方**打开「设计参考」。如果入口被收起，可在「更多」中重新固定。
2. 搜索 `Linear Airbnb Spotify`，点卡片或用左右箭头切换参考。默认只显示简洁示意。点「展开交互示例」可以试用图表、表单和动态列表。
3. 点「复制设计参数」取得 JSON，包含色板、排版、间距、圆角、组件和来源。示例中的字号和对比色可能经过适配，复制时保留提取值。
4. 若想长期参考某个风格，在「项目偏好」中填入项目绝对路径并保存。单次浏览只影响当前视图。关闭图库或按 Esc 返回会话。

## 界面与主题

| 想做什么 | 选择 |
| --- | --- |
| 直接感受每个风格 | 外观选「跟随参考」。标题、按钮、背景、卡片和输入框随当前条目变化。 |
| 固定图库外观 | 选「跟随宿主」、浅色或深色。切换参考时，详情示意仍会变化。 |
| 保留壁纸 | 背景选「自动」。检测到 Wallpaper Engine 的壁纸标记时，图库使用半透明背景和模糊效果。 |
| 降低背景干扰 | 选「实色」。自动模式也会遵循系统的减少透明度设置。 |

[查看磨砂背景示意](docs/glass.png) · [查看完整图库](docs/gallery.png)

图库占用独立主页面，样式只作用于插件内部。壁纸由宿主提供。图库不会额外加载视频或修改聊天区和侧栏。已按 dsh-plugin-wallpaper-engine 1.5.4 的页面标记做兼容测试，截图使用模拟背景。其他主题的样式覆盖和实际渲染效果可能不同。

界面语言依次跟随 DSH、页面和浏览器，缺少匹配时回退到英文。手动选择仅保存在当前浏览器。工具与技能按宿主进程语言加载，品牌与原文保留来源语言。

<details>
<summary>智能体怎么使用设计参考？</summary>

已有方向时，智能体可以直接创作。下面是一种用法。

> 为这个项目做一个紧凑的仪表盘，沿用现有组件。需要时参考 Linear 的信息层级，交付独立页面。

| 工具 | 用途 |
| --- | --- |
| `design_reference_search` | 本地搜索，默认返回三个候选和匹配理由。 |
| `design_reference_read` | 用准确的 slug 读取章节，默认查缓存，`fetch=true` 时按需联网。 |
| `design_reference_preference` | 查看项目偏好，仅在用户明确要求时保存或清除。 |

项目偏好只调整匹配项的排序。GenUI 是可选的比较展示方式。

</details>

## 本地验证与目录结构

在安装过开发依赖的仓库根目录执行。浏览器测试需要本机 Chrome。

| 命令 | 验证内容 |
| --- | --- |
| `pnpm run check` | 单元测试、双端构建、索引和安装包检查 |
| `pnpm run test:browser` | 桌面与窄屏、语言切换、整页换肤、壁纸回退和表单交互 |
| `pnpm run preview` | 启动独立预览，数据放在本地 `.preview/` 目录 |
| `npm pack` | 生成可安装的 .tgz 文件 |

| 目录 | 内容 |
| --- | --- |
| [src/client](src/client/) | 主面板、图库、风格生成与交互示例 |
| [src/core](src/core/) | 设计文档解析、检索、缓存、更新和回退 |
| [src/host](src/host/) | 工具、技能注册与同源 HTTP 接口 |
| [src/locales](src/locales/) · [skills](skills/) | 语言包及智能体技能 |
| [data](data/) | 派生索引和上游文件清单 |
| [scripts](scripts/) · [tests](tests/) | 预览、打包验证、索引构建及回归测试 |

## 上游与修改

设计资料来自 [VoltAgent/awesome-design-md 固定快照](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc)。本项目提取设计参数和 4,827 个章节位置，保留来源链接、Git 对象指纹与各条目的声明，并增加 DSH 集成、多语言检索和交互预览。界面示意由提取值生成，原品牌的网页与字体文件没有随包分发。

初始索引中 84 项支持磁盘缓存，另 50 项含独立声明或待核条款，仅作进程内缓存。条目许可请查看各自来源。插件代码采用 [MIT](LICENSE)，另见[第三方声明](THIRD-PARTY.txt)。

原文读取与手动检查更新会访问 GitHub。索引更新须手动应用，历史版本可回退。缓存、索引版本和项目偏好保存在 `DSH_HOME/dsh-design-reference`。卸载可运行 `dsh plugin --profile desktop remove dsh-design-reference`，本地数据会保留。

[更新日志](CHANGELOG.md) · [贡献指南](CONTRIBUTING.md) · [问题反馈](https://github.com/AiranFS/dsh-design-reference/issues)
