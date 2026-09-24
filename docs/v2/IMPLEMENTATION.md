# CHLOE SU SCHOOL V2 — 历史交付 / 2026-09-23

> 当前实现已升级为 V2.2，请先读 [V2.2 交付与验证记录](V22_IMPLEMENTATION.md)。下文保留为 V2 历史记录，其中英文自查流程、未开放模块、ROOT 蛋素材和测试数量等已由 V2.2 更新。

本次在既有 `pika-school` 工程增量实现，遵循同目录 `MASTER_PROMPT.md` 及本次通用学习背景、平板、Travel Preview 补充要求。

## 可以实际体验的流程

邀请码 → 创建或选择 Trainer → 昵称与 6 位 PIN → 保存 Adventure Code → First Clearing → 认识 STAR / ROOT / FLAME → 确认结伴 → 原版 LV1 孵化 → 树屋 Home。

Home → English Full Quest（10 个目标）→ 听词 → 思考与手写 → 原书写和目标词对照 → Got It / Almost / Try Again → Partner 回应 → 完整任务解锁地图收藏 → 刷新或恢复档案后继续。

- 昵称不是账号 ID；ID 和 Adventure Code 由服务器生成。相同昵称可以属于不同 Trainer。
- 邀请码对应一个访问上下文，只有这个上下文中的真实档案出现在选择器。每个档案由自己的 PIN 打开。
- Adventure Code + PIN 用于在另一个浏览器/设备恢复档案；Adventure Code 不是昵称。
- Partner 结伴保存后不可当作皮肤随意更换。首次刷新不会重复结伴。
- 档案、Partner、结伴日期、独立学习背景、Quest、已提交书写、提示使用、自查结果、学习记录、复测日程、地图收藏和声音偏好保存到服务器数据库。
- 尚未点 Done 的笔画属于当前页面草稿；离开页面前请提交。已点 Done 的书写可以重新打开并继续自查。
- 提示或看答案后完成不能记为独立提取；重试沿用支持状态。自查是孩子的判断，系统没有宣称进行 OCR 自动判卷。
- V1 手写板、词库、选择逻辑、复测逻辑继续复用。复测间隔现为可配置参数，默认保持次日 / +2 / +4 / 第三次稳定延迟提取。
- 没有排行榜、虚构好友、聊天、LV3、小游戏集或离线同步扩展。

## Travel Preview：MacBook + 通用平板

在 `pika-school` 目录运行：

```sh
npm run dev:lan
```

若终端尚未安装 Node，可双击工程里的 `start-travel.command`；它会优先使用已安装的 Node，或本机 Codex 随附的 Node。

启动窗口会列出 `MacBook: http://localhost:3000/` 和当前每个网络接口的 `Tablet LAN URL`。本次先在 `http://192.168.71.193:3000/` 验证完整流程；网络切换后的地址为 `http://192.168.2.201:3000/`。启动脚本会在网络变化时重新打印地址，以窗口最新输出为准。

1. 平板与 MacBook 连接同一 Wi-Fi，或连接 MacBook 已启用的共享网络。
2. 保持 MacBook 唤醒、启动窗口运行；平板浏览器打开窗口中给出的 LAN URL。
3. 新 Trainer 使用 Chloe 的邀请码；已有 Trainer 使用 Adventure Code + PIN。邀请码保存在本机 `.env.local` 的 `CHLOE_INVITE_CODE`，不会写入前端资源。
4. 停止时按 Ctrl+C。下次启动仍读取同一份服务器档案。

本模式无需原生 Android App、微信小程序或 Apple API。手写板使用 Pointer Events 和 pointer capture，支持浏览器提供的 touch / pen / mouse 输入，包括通用触控笔及鼠标/触控板。网络浏览器语音不可用时提供有提示的看词练习，不把它记作独立听写。

Travel Preview 的数据库在 `.data/v2-postgres/`，由 MacBook 上的服务器使用；平板不靠自己的 localStorage 保存核心记录。此目录不应当作构建缓存清理，也不要同时用两个服务器进程打开同一个本地数据库目录。它是开发/旅行预览数据库，尚未部署到阿里云。

## 学习背景与内容边界

`SchoolContext` 保存 school、yearGroup、term、curriculum、contentPackId，并容许附加 metadata。默认学校、年级、学期为空，不将 Iris、Wellington、Year 4 或 Michaelmas 写入通用规则。

`v2_content.pack_id` 将已发布内容与 Trainer 的内容包关联。当前提供一个来自 V1 的真实词库种子包。测试已验证第二所学校 / 学期 / 内容包可以运行同一套 Quest 逻辑。

内容定义与 Trainer 证据分开保存。Quest 和每次作答保留当时内容快照，后续内容变更或归档不覆盖历史证据。完整 Admin 发布界面尚未开始。

## 服务器与云端方向

沿用 Next.js App Router，新增同源 `/api/v2/*`；静态导出改为 Next Node 服务器。开发和 Travel Preview 使用磁盘持久化 PGlite（PostgreSQL）。设置 `DATABASE_URL` 后使用 PostgreSQL 连接，适合后续阿里云 RDS 部署；生产模式默认要求此连接，不会悄悄退回本机存储。

配置模板见 `.env.example`。未来部署需配置 `DATABASE_URL`、`CHLOE_INVITE_CODE`、正式 `APP_ORIGIN`，以及 HTTPS。只有受信反向代理确实重写了转发头时才启用 `TRUST_PROXY`。静态角色和场景当前随工程提供，之后可以迁往 OSS，不改变 Partner registry。

认证使用 HttpOnly 会话 Cookie、服务器端 PIN 哈希与冒险码哈希、请求来源检查和持久化的登录尝试限制。没有为此引入 OAuth、Redis、容器集群或复杂后台。

## 验证记录

- 16 项自动测试通过，含原有 15 项学习/状态测试与一组 V2 端到端服务器集成测试。
- V2 集成检查：错误邀请/未登录拦截、同名独立档案、PIN 拦截、跨访问上下文隔离、不可替换结伴、恢复档案、提示跨重开保留、待自查书写保留、重试分类、重复提交去重、Quick / Full 区分、持久地图奖励、不同学校内容包选择、归档内容不删除证据。
- 实际浏览器走通创建 → STAR 孵化 → Home；刷新和服务器重启后恢复档案。
- 实际通过 LAN HTTP 地址恢复同一个 Trainer，继续未完成 Quest，并走完 10 个目标的测试流程。使用明确标记的 QA Explorer 测试档案，不代表任何儿童的学习表现。
- 实际指针绘制、Undo、空白禁交、手写对照、自查、重试、Partner 回应、完成奖励、刷新后地图保留均已验证。
- 静音设置保存并刷新后保留已验证。BGM / SFX 为原创 Web Audio 临时合成，保留可替换音频槽位；不是最终录制音乐。
- 1024×900 和 1280×800 布局已检查。1280×800 下手写区域为 743×205 CSS 像素、无横向页面溢出，使用 `touch-action: none` 避免写字变成滚动。
- 所有 14 张批准的 Partner PNG 与原始文件 SHA256 完全一致。
- 生产构建与类型检查通过。尚未实测 Android / HarmonyOS / iPadOS 实体设备触控笔手感，也未连接真实阿里云 RDS。

## 明确保留的后续阶段

中文、数学、阅读目前在 Home 显示并标注“下一阶段开放”；不会伪装成已接通的任务。English 当前为 Practice Full Quest；Quick 在服务器可区分验证，Challenge UI 尚未展开。LV2 资产和阶段类型已接入 registry，但演化触发尚未实施。Admin、正式云部署和最终音频素材不在本轮完成范围。

ROOT egg 原文件没有透明通道，页面只使用柔和边缘遮罩，不更改原图。STAR 原批准 PNG 中的光球数量与文字 spec 存在差异；本轮严格保留批准 PNG，不擅自修图。素材及环境底图来源见 `ASSETS.md`。

## V1 基线与数据保护

开始修改前保存了 `../baselines/pika-school-v1-before-v2-20260923.tar.gz`（60 个源文件，排除依赖和生成目录）。SHA256：`27994542d26096f53a8641507be95e30ea101a9f530662fc8faee66e0255c7c5`。

需要查看旧版时，将其解压到新的目录，勿覆盖当前 V2；安装依赖后可独立运行。旧浏览器中的 `pika-school-v1` 存档键没有删除或改写。V2 不把旧的本机学习证据悄悄归入新 Trainer，也不自动把旧的六种宠物映射成三种新 Partner。
