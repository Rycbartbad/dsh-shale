# dsh-shale

为 DeepSeek Harness（DSH）添加独立的 **Shale** 智能体预设（preset id：`shale`）的插件包。它使用随包提供的完整系统提示词，并保留 DSH 的标准工具集。

> **AI agents:** read [`AGENTS.md`](AGENTS.md) before installing or inspecting this repository. Do not read internal source files.

## 特性

- 独立的 Shale 预设：新建会话时在模式选择器中选择 `Shale`
- 随包提供完整系统提示词，不附加默认系统提示词与运行时上下文
- 修改提示词后自动热重载，无需重启或重装插件
- 保留标准 DSH 工具集：终端、文件、搜索、计划、子代理等
- 无第三方依赖，安装体积小
- 支持本地目录、`.tgz` 压缩包、GitHub 仓库与 npm 安装

## 环境要求

- DeepSeek Harness（支持插件 bundle 的版本）
- Node.js >= 22
- 仅运行插件不需要构建步骤

## 安装

以下方式任选其一。

### 1. DSH 插件页 / 本地目录

把本目录放到任意位置，在 DSH 桌面端打开 **插件（Plugins）→ 添加插件（Add plugin）**，选择本目录。

也可以在带 `plugin_manager` 工具的会话中执行 `install_bundle`，把 `target` 设为本目录的绝对路径，例如：

```text
<path-to-dsh-shale>
```

### 2. GitHub 仓库

仓库发布后，在插件管理器中安装：

```text
github:Rycbartbad/dsh-shale
```

或直接填写仓库地址：

```text
https://github.com/Rycbartbad/dsh-shale
```

### 3. GitHub Release / `.tgz`

从 Releases 页面下载 `dsh-shale-1.0.0.tgz`，在插件管理器里选择该 `.tgz` 文件，或把 `install_bundle` 的 `target` 设为该文件的绝对路径。

### 4. npm

发布到 npm 后：

```text
dsh-shale
```

或指定版本：

```text
dsh-shale@1.0.0
```

## 使用

1. 安装插件后，**新建会话**
2. 在模式选择器中选择 **Shale**
3. 已打开的旧会话会保留启动时的配置，建议新开会话验证

## 自定义提示词

- 提示词文件位于 `prompt/system-prompt.md`
- 直接用文本编辑器修改并保存即可
- 运行中的 DSH 每 500 毫秒检查一次该文件，修改会在下一次模型步骤或下一轮对话生效
- 停用或移除本插件，即可从模式选择器移除该预设

## 目录结构

```text
dsh-shale/
├─ package.json              # DSH 插件清单与打包白名单
├─ cordis.patch.yml          # 插入 preset-shale 与标准工具行
├─ persona-file.mjs          # 读取提示词并注册为完整系统提示词，带热重载
├─ prompt/
│  └─ system-prompt.md       # Shale 模式使用的系统提示词
├─ assets/
│  └─ icon.svg               # 插件图标
├─ locale/
│  ├─ en.json
│  └─ zh.json                # 插件管理器显示的标题与说明
├─ scripts/
│  └─ check.mjs              # 仓库与打包前校验脚本
├─ AGENTS.md                 # 给 AI Agent 的阅读与安装规范
├─ README.md
├─ CHANGELOG.md
├─ LICENSE
├─ .github/workflows/
│  ├─ ci.yml
│  └─ release.yml
├─ .gitignore
└─ .gitattributes
```

| 文件 | 作用 |
| --- | --- |
| `package.json` | DSH bundle 清单、导出资源与打包白名单 |
| `cordis.patch.yml` | 插入 `preset-shale`（`@deepseek-ai/dsh-agent-preset`）及标准工具行 |
| `persona-file.mjs` | 读取 `prompt/system-prompt.md` 并注册为完整系统提示词 |
| `prompt/system-prompt.md` | Shale 模式当前使用的系统提示词，可自由替换 |
| `locale/*.json` | 插件管理器中显示的标题与说明 |
| `assets/icon.svg` | 插件图标 |
| `AGENTS.md` | 面向 AI Agent 的使用规范 |

## 常见问题

### 安装后没有看到 Shale？

确认插件已启用，然后新开会话。旧会话不会自动切换预设。

### 修改提示词没有生效？

确认修改的是 `prompt/system-prompt.md`，并等待下一次模型步骤或下一轮对话。

### 如何卸载？

在 DSH 插件页停用或移除 `dsh-shale` 即可。

## 开发与校验

运行无依赖校验脚本：

```powershell
node scripts/check.mjs
```

检查打包内容：

```powershell
npm pack --dry-run
```

生成压缩包：

```powershell
npm pack --pack-destination dist
```

本包没有第三方依赖，也不需要构建。

## 发布

推送版本 tag 后，GitHub Actions 会自动运行校验、打包并创建 Release：

```powershell
git tag v1.0.0
git push origin v1.0.0
```

如需发布到 npm：

```powershell
npm login
npm publish
```

## License

[MITNC-1.1](LICENSE) © 2026 Rycbartbad
