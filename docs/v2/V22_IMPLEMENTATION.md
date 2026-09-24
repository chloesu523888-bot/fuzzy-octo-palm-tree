# CHLOE SU SCHOOL V2.2 — 交付与验证记录

2026-09-24。在现有工程上增量实现，保留已批准的 Home、Trainer / First Clearing / Hatch、V1 学习逻辑及 V2 服务器档案。以 FINAL MASTER PROMPT 和用户 V2.2 补充要求为依据；此文是实现记录，不是新产品需求。

## 打开与教师设置

- MacBook： http://localhost:3000/ 。同网络平板使用启动窗口最新打印的 Tablet LAN URL。
- 启动：在工程目录运行 `npm run dev:lan`，或双击 `start-travel.command`。脚本绑定通用网络接口并在网络地址变化时重新打印地址。
- 本轮最后验证的 LAN 地址： http://192.168.71.199:3000/ 。更换 Wi-Fi 后该地址可能变化。
- 教师工作台： http://localhost:3000/admin/ 。运行 `npm run teacher:code` 查看本机教师访问码，与儿童邀请码分开。
- 教师端可以明确指定 CURRENT_WEEK、归档或预告单元，按词族链预览并发布新的中英文词表，以及修改 Trainer 的 SchoolContext / 内容包。初始 Week 1 仅为预览起点，不能推断为学校真实当前周。
- Travel Preview 使用 MacBook 服务器的持久化 PostgreSQL 兼容数据库 `.data/v2-postgres/`。不要把此目录当作缓存删除，不要让两个服务器同时打开该目录。核心状态不依赖平板 localStorage；云端 PostgreSQL 接口继续保留，尚未生产部署。

## 1. Dictation Bank inventory

结构化数据位于 `data/v22/dictation.ts`，不写在 UI 中。

| 内容 | 实际库存 |
| --- | --- |
| English Week 1 | 10 个听写目标 |
| English Week 2 | 9 条词族链、19 个词形、10 个衍生听写目标；保留 occasion → occasional → occasionally |
| English Week 3 | 10 个听写目标 |
| English Retest | 原始 20 条、19 个不同词；daughter 的两条来源均保留 |
| Chinese Week 1–4 | 16 / 15 / 16 / 16 个词 |
| Chinese Retest | 安静、静、轰响 |
| Pinyin Lab | ie、ei、ui、iu、üe / ue 各 4 例，加 5 个混合例，共 25 例 |

每个正在进行的 Quest 保存内容快照。教师改周、归档或发布词表不会改写它或过去的证据。复测合并到期目标与尚未测试的真实复测池，单次会话按词去重并保留来源。

## 2–4. Learning integrity

English：完整词客观核对 → 手写 → 对照自查 → 后续复测。支持拼词、缺失字母、词族变换和完整回忆输入。错误分析记录可能的遗漏、增加、顺序或形态问题；这是练习反馈，不是对儿童能力的诊断。

Chinese：完整词提取输入 + 手写 + 对照自查；识字、部件拼合和缺失部件作为提示支架。按真实词数运行 Full Quest，中点进入一次 Partner Run。Quick 只有 5 项，不计 Full。拼音为独立 Lab。

Maths：Place Value 当前开放 12 项（10 项流畅性 + 2 项 Think Like a Detective）。Addition & Subtraction、Area、Multiplication & Division 各 10 项作为 UPCOMING，教师可按实际进度启用。数值/列表答案客观核对，开放解释保存为待教师判断，兼容七个数学观察维度。

**掌握边界：**只有真实、无提示的客观提取及三次不同到期日的成功复测才可能生成 MASTERED。错误后的重试、支架后的回答、自查、跑酷、故事、Coins、照料均不能制造独立掌握证据。V2 旧的自评接口亦不能再把 Got It 当成客观独立正确。

**中文边界：**输入法录入只能证明录入的词正确，不能自动证明手写字形正确。手写图片保存供对照；没有 OCR 自动判卷。Got It / Almost / Try Again 是自我监控记录，不是客观判分。

## 5–8. Living Partner 与 Partner Run

- STAR / ROOT / FLAME 使用最新原版透明 PNG，未重绘或重新着色。9 张生产 PNG 与来源 SHA256 一致；另包含 3 份角色说明，见 `ASSET_MANIFEST_V22.json`。ROOT 旧蛋边缘遮罩已移除。
- 三种独立策划对白池覆盖 21 个事件，包含近期学习词、纠错、提示、故事及照料；持久化近期使用记录避免重复。不是逐句实时 AI 生成。
- Web Audio 原创短鸣叫：STAR 清亮晶体感、ROOT 柔和低声木叶感、FLAME 轻微火星噪声和上扬短鸣。按事件变化，受 SFX / 静音和冷却控制；不是最终录制音频。
- Pointer Events 支持轻点、停留和抚摸，伴随不同整体姿态、光效、表情式动作；保持原图。重复照料也重新触发动画。暂无分层骨骼或局部鳍叶动画资源。
- ONE Partner Run：雪道三路线索、6 轮、前台活动时间至少 45 秒；目标约 45–75 秒，慢答不惩罚、不强制结束。离开页面不计成长时间。点按、滑动和键盘选择，错误短暂减速并重试，无生命或 Game Over。
- 英文第 5 项后、中文实际词数的前半段后进入，完成后准确回到后一半。所有跑酷记录标记不具备 mastery 资格。

## 9. Discovery Lab

学校上下文源自 supplied 2026–2027 Year 4 Michaelmas Overview 的 Maths、Humanities、Science 页面；它是可配置种子背景，不是全平台身份限制。

- Ancient China / Shang：时间线、来源可靠性、证据或意见、因果以及小型博物馆标签。原始资料卡附 British Museum / Asian Art Museum 藏品来源；虚构故事卡明确标记虚构。
- Electrical Circuits：搭建简化回路、预测、观察、解释；闭合铜线、打开开关和替换为塑料三个受控比较。回路是否工作由组件和连接条件判定。
- 开放标签 / 科学解释保存为待教师判断，不用字数冒充内容正确。
- Digestion 保持 UPCOMING。Pinyin 的 25 个例子独立练习，不增加周默写完成数或词汇掌握。

## 10–14. Adventure 与照料

- Trail Coins：Full、符合条件的自我纠错、稳定复测、Partner Run、Discovery、故事里程碑产生；不逐题奖励，重复请求去重，不能购买答案或跳过必做学习。
- 3 种点心：微光莓、云朵脆饼、月弧果片。初始各一份，可用少量 Coins 补充；喂食有声音、动作及性格台词，无饥饿衰减。
- Bond Memories：首次结伴、Full、自我纠错、复测成功、Partner Run、Discovery、故事、喂食、挂饰及 Travel Preview 学习等真实事件。无好感百分比或缺席扣分。
- 3 章连续故事：The Map That Woke → The Whispering Path → The Sleeping Garden。由有意义的完整训练逐章开启，包含一次小选择和伙伴专属对白；花园仅故事伏笔。
- 3 件小旅行挂饰，附在伙伴身侧不修改角色造型；可收回。Bath 仅可选泡泡互动，无卫生值和惩罚。

## 15–17. 验证、限制与明确延期

- `npm test`：24 项通过，包含原 V1/V2 回归及 V2.2 真实服务器处理器集成检查。覆盖提示持久化、自评不可升级、延迟复测、Quest 快照、15 词中文 Full、数学推理、Run 门槛、奖励去重、故事顺序、Pinyin 分离、账号/内容包隔离。
- `npm run build` 成功，类型检查通过。
- 实际浏览器 QA 使用明确标记的 QA Explorer：错误拼写拒绝、自我纠错、手写/Undo/空白禁交/对照、刷新恢复、中文 16 词、雪道错误重试并回到英文第 6 项、喂食、抚摸、金币消费以及教师端真实库存均已验证。
- 已检查 1440×900 桌面、1280×800 与 1024×768 横屏。1024×768 中文手写板 691×205 CSS 像素，无横向溢出，工具栏完整可见。桌面首页保留已批准布局。
- Localhost、最新 LAN 地址及教师页面均 HTTP 200。**没有实体 Android / HarmonyOS / iPadOS 平板或触控笔实测**；浏览器语音可用性、声音观感、触笔手感仍需实际设备验证。
- 未发现阻断已测流程的问题。未提交的笔画仍是页面草稿；点 Done 后才持久保存。没有 OCR、开放答案自动评分、完整教师证据审阅页或正式录制音效。
- 明确延期：Friends、排行榜、消息、公开儿童档案、LV3、大商店、抽卡、更多小游戏、完整农场、深分支 RPG、离线同步、Vercel / 阿里云正式部署和 Reading 新系统。

## 基线

原 V1 基线保留；本轮开始前另保存 `../baselines/pika-school-v2-before-v22-20260924.tar.gz`（相对于工程目录）。两者都不覆盖当前工作目录。`sources/` 未改动，既有 Trainer 和学习历史没有被 QA 结果覆盖。
