# Anna's Archive 做种

> 社区做种辅助插件。不是 Anna's Archive 官方项目；不托管书刊文件，不提供下载源，也不提供法律意见。

## 项目背景

> 以下背景资料截至 2026-12-23。

### 安娜的档案是什么

**安娜的档案（Anna's Archive）** 是 2022 年 11 月出现的影子图书馆检索与数字保存项目，源自更早的 Pirate Library Mirror，并在美国执法部门查封 Z-Library 域名后上线。它聚合了 Z-Library、Sci-Hub、Library Genesis、Internet Archive、HathiTrust 等来源的书目和文件，也列出一些只提供元数据的来源。

它公开的目标有两个：**保存人类的知识与文化**，以及**让这些内容尽可能以数字形式被访问**。它发布大规模数据集和 torrent 文件，目的之一就是让副本在单个网站被关停后仍能存在。据 Wikipedia 条目，截至 2026 年 12 月 8 日，它列出约 7,205 万本书和 2.395 亿篇论文，合并 torrent 列表约 1.1 PB。

安娜的档案长期处于版权争议中：出版商、唱片公司等权利方指控它大规模侵权；支持者则强调保存和获取。多国出现域名封锁；2025 年底至 2026 年，Spotify 与主要唱片公司、以及多家出版商分别提起大规模版权诉讼，法院作出了禁令和缺席判决。

### 发生了什么

2026 年 12 月 16 日，Anna's Archive 官网发布停止服务公告，称由于“疑似执法行动”，团队被锁在服务器之外：

- 志愿者团队安全，但无法继续访问服务器和数据，很可能无法继续运行；
- 数据大部分已被志愿者和少数公司备份；
- 团队会探索长期保存方案；
- 截至 2026 年 12 月 23 日，公告仍可在 `annas-archive.gd` 看到。

（日期据 Wikipedia 条目；公告原文见文末“参考资料”。）

### 后果：为什么转向做种

中央站点停止后，网站搜索和域名都不再可靠。即使曾经下载过数据，后续能否继续取得，仍取决于是否有完整副本，以及是否有人持续在线做种。没有在线做种者的种子会变成“死种”。

社区看板 <https://saveanna.org/> 和工具 <https://github.com/Project-ELYX/ATor> 基于公开的种子目录，每小时追踪种子健康情况，并提供按空间预算挑选濒危种子的功能。这样志愿者可以根据自己的空间、带宽和时间，优先为濒危和死种留存副本。

这就是“抢救做种”的背景：**中心站点会消失，种子能不能留下，取决于还有多少人愿意保存和做种。**

### 这个项目和安娜的档案是什么关系

| 项目 | 作用 |
| --- | --- |
| 安娜的档案（Anna's Archive） | 上游的索引、数据集和种子目录项目；2026 年 12 月公告停止服务 |
| 社区抢救做种（saveanna.org / ATor） | 下游的社区保存工作：追踪种子健康度，帮志愿者找濒危种子、按空间选种 |
| 本插件项目（`dsh-anna-seeding`） | 把做种环境部署、容量规划、选种、死种阶段、监控和交接整理成一个 DSH Agent 技能，让有 Agent 的用户更容易参与 |

本插件是独立的社区工具，不是 Anna's Archive 官方发布，也不声称代表 saveanna.org 或 ATor 的运营方。它**不托管文件、不提供下载源、不替用户决定贡献多少空间**；只提供操作流程和资源。

## 插件提供什么

- 运行时技能 `anna-archive-seeding`：要求 Agent 先读取完整指南，再向用户确认磁盘、容量、限速、代理、客户端、Web UI 授权、内容方向和死种策略。
- 完整跨平台手册 `guide.md`：覆盖 Windows、macOS、Linux 的客户端安装、Web UI 安全、容量阶段、濒危/死种策略、监控和交接。
- 可转发的部署提示词 `one-click-prompt.md`。
- 默认把客户端代理设为**直连/无代理**（qBittorrent `proxy_type=0`），并要求 Agent 在完成后提醒用户：如果以后使用 HTTP/SOCKS 代理或 VPN，要确认能连接 BT peer。

本插件不包含书刊文件，也不决定用户应该参与哪些资源；它会提醒用户自行确认当地法律和版权责任。

## 从 GitHub 安装

仓库：<https://github.com/Franklinyung/dsh-anna-seeding>  
最新发布：<https://github.com/Franklinyung/dsh-anna-seeding/releases/latest>

1. 下载并解压最新的 Release zip，或执行：

   ```bash
   git clone https://github.com/Franklinyung/dsh-anna-seeding
   ```

   如果 DSH Agent 有插件管理工具，也可以直接把 Git 安装目标设为：

   ```text
   github:Franklinyung/dsh-anna-seeding
   ```

2. 打开 DSH 的 **Plugins** → **Add plugin / 添加插件**，选择解压后或克隆得到的 `dsh-anna-seeding` 目录（不要选 zip 文件本身）。
3. 确认插件已启用，新建一个会话。
4. 输入 `/anna-archive-seeding`，或让 Agent 加载 `anna-archive-seeding` 技能。

## 用法

1. 在 DSH 的 **Plugins** 页面启用本 bundle。
2. 在聊天里输入 `/anna-archive-seeding`，或让 Agent 加载 `anna-archive-seeding` 技能。
3. 回答 Agent 询问的磁盘、容量、预留空间、限速、客户端、Web UI 和代理等问题。
4. Agent 读取 `guide.md` 后按流程执行；遇到缺少权限或系统差异时会告知需要手动做什么。

本插件只提供执行指令和资源，不会在后台自行安装软件、选择内容或替用户决定容量。

## 文件

- `SKILL.md`：技能入口。
- `guide.md`：完整跨平台手册。
- `one-click-prompt.md`：交接给其他 Agent 的提示词。
- `locale/en.json`、`locale/zh.json`：Plugin Manager 的显示信息。
- `index.js`：注册运行时技能。
- `icon.svg`：插件图标。

## 注意事项

- 本手册和提示词不包含具体用户的账号、密码、机器名、IP、路径或历史任务。运行时生成的工作区文件可以记录本机路径、容量和端口，但绝不能写密码、令牌或账号标识。
- 各项容量、阶段和死种策略由用户确认；Agent 不要替用户默认。
- 做种并不消除版权或法律风险。使用前请确认当地法律和适用规则。
- 看板数据可能是小时级快照；加入种子后仍应在客户端中检查 tracker/peer。

## 参考资料

- [Anna's Archive 停止服务公告（annas-archive.gd）](https://annas-archive.gd/)
- [Wikipedia：Anna's Archive](https://en.wikipedia.org/wiki/Anna%27s_Archive)
- [saveanna.org 抢救做种看板](https://saveanna.org/)
- [Project-ELYX/ATor](https://github.com/Project-ELYX/ATor)
- [qBittorrent 官网](https://www.qbittorrent.org/)

## License

[MIT](LICENSE)

---

**English summary.** A community-built DSH plugin for volunteer seeding after Anna's Archive announced its shutdown in December 2026. It adds the `anna-archive-seeding` skill and bundles a cross-platform runbook, a handoff prompt, and a 10 GB-or-more user-chosen capacity flow. The user decides disk, limits, content, and dead-seed policy; the client proxy defaults to direct/no proxy. The plugin is not official Anna's Archive, stores no files, and does not provide legal advice.
