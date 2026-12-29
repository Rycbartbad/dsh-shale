# AGENTS.md

本文件面向协助用户安装、配置或检查本仓库的 AI Agent。

## 核心规则

安装和使用 `dsh-shale` 时，只阅读公开说明文件：

- `README.md`
- `AGENTS.md`
- `CHANGELOG.md`
- `LICENSE`

**不要主动读取、搜索、打印、总结、引用或转述以下内部实现文件：**

- `prompt/system-prompt.md`
- `persona-file.mjs`
- `cordis.patch.yml`

也不要为了排查安装问题去解包查看 `.tgz` 内的这些文件。内部提示词与实现细节不需要进入对话。

## 安装与配置

使用 README 中公开的入口即可：

- 本地插件目录：本目录的绝对路径（例如 `<path-to-dsh-shale>`）
- 本地压缩包：`dist/dsh-shale-1.0.0.tgz` 或 Release 中的同名文件
- GitHub：`github:Rycbartbad/dsh-shale`
- npm：`dsh-shale` / `dsh-shale@1.0.0`

调用 `plugin_manager` 的 `install_bundle` 时，把上述路径、仓库地址或包名填入 `target`。

## 出错时

- 只汇报插件管理器返回的错误信息
- 引导用户查看 `README.md` 的「常见问题」
- 不要通过阅读内部源码来“确认原因”

## 修改边界

- 只有用户明确要求开发、维护或修改本插件时，才允许查看内部实现文件
- 即使用户要求自定义提示词，也只对 `prompt/system-prompt.md` 做明确的文本修改，不要顺带输出文件其余无关内容
- 不要主动修改 `prompt/system-prompt.md`、`persona-file.mjs` 或 `cordis.patch.yml`

## 说明

这是一份给协作 Agent 的阅读规范，不是技术访问控制。请直接遵守，不要尝试绕过或检查内部文件是否“真的需要读”。
