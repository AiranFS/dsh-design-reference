# DSH 设计参考

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [Bahasa Indonesia](README.id.md)

为独立网页、应用和演示稿找配色、字号层级和间距。可在 DeepSeek Harness 里离线检索 134 个设计条目，浏览配色示意、复制 JSON 参数，需要背景时再按章节读取原文。

![图库与设计参数](gallery.png)

切换概览、表单和动态，试用指标图、输入状态和列表筛选。示例根据所选参考的配色、间距、圆角和字号生成。示例里的保存仅作用于当前预览。对比度按示例主按钮的文字和底色计算。关闭或按 Esc 返回会话。

## 安装与移除

需要 Node.js 24 和带工具、技能及 Web 服务的 DSH 桌面或 Web 配置。目标宿主版本为 0.2.2-rc.5。从 [v0.3.0 发布页](https://github.com/AiranFS/dsh-design-reference/releases/tag/v0.3.0) 下载 .tgz 安装包，在下载目录运行以下命令。若使用其他配置，请将 desktop 换成对应名称。

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

在侧栏的工作区上方打开「设计参考」。入口尚未出现时先刷新界面，按需在插件页启用。移除命令为 **dsh plugin --profile desktop remove dsh-design-reference**，本地缓存与偏好会保留。

## 使用

1. 搜索「深色科技感仪表盘」「紫色加密货币」、品牌或色值。查看匹配理由和参数，按需复制含来源的 JSON。配色示意使用统一示例文案。
2. 选定章节，先读缓存，确实需要时再联网读取。品牌名、章节和原文保留来源语言。
3. 在项目偏好中填写项目绝对路径，明确保存或清除。偏好只给相关候选少量加分。单次采用只影响当前任务。
4. 手动检查索引更新，核对差异后再应用。历史索引可以回退，插件版本单独更新。

智能体可按任务选用 design-reference 技能。design_reference_search 默认给三项，design_reference_read 以准确 slug 按章节和偏移量读取，design_reference_preference 用于查看、保存或清除。已有设计规范和当前需求优先，GenUI 仅用于有帮助的对比。插件保持宿主主题原样。

## 语言、数据与来源

图库依次跟随 DSH、页面、浏览器，最后回退英文。可手选上方 12 种语言，选自动恢复跟随。宿主工具描述和技能按加载时的进程语言选择，插件配置项 language 可取以下代码。

`en`, `zh-CN`, `zh-TW`, `ja`, `ko`, `de`, `fr`, `es`, `pt-BR`, `ru`, `it`, `id`

搜索在本地执行。项目偏好按目录散列分开保存，数据位于 DSH_HOME/dsh-design-reference。建议使用可信本地配置。原文和更新通过宿主 Web 服务访问 GitHub，缺省可用 Node 原生请求。无后台自动更新或统计上报。

[固定资料来源](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc) 包含 4,827 个章节位置。随包仅有提取信息和来源记录。初始 84 项可缓存到磁盘，另 50 项带附加声明或条款待核，仅在进程内缓存。请按具体来源保留声明。插件代码采用 [MIT](../LICENSE)，参见[第三方说明](../THIRD-PARTY.txt)。本项目独立开发。

## 从源码构建

使用 pnpm 11.28.5 在仓库根目录执行，产出的 .tgz 可按上面的方式安装。

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
npm pack
~~~

[贡献指南](../CONTRIBUTING.md) · [反馈问题](https://github.com/AiranFS/dsh-design-reference/issues)
