---
name: edit-growing-jepa-board
description: 编辑和发布已有 LFM2.5-350M + Growing JEPA 研究看板。用户要求“写进看板”“吸收论文”“补树杈”“更新训练和实验逻辑”“同步 AI 索引或交接包”且上下文指向该项目时使用。单纯咨询时只读。
---

# 维护 Growing JEPA 看板

## 先锁定正在使用的版本

目标站点 https://jepa-research-350m.workspace-725597.chatgpt.site/ ，项目 appgprj_6b28de9ef96081919f820e91ead697fc。按当前 Sites 工作流取得最新源码。核对项目、编辑权、访问范围、源版本、未发布变更及工作区差异。区分托管版本号、看板版本与 JEPA-WF 协议版本。保留已有改动和历史链接。仅有公开网页或 ZIP 时可分析并给出补丁，不能声称已在线修改。

先读 dist/llms.txt 与 dist/ai-index.json。用 routes、items 定位涉及的现象 D、阶段 S、流程、实验 X、准备 G、复核 H 和交接 B。读对应 dist/ai/X编号.json 与 handoff/build.py，沿上下游查受影响项。用当前源码核实下表，文件结构可能随版本变化。

## 找到实际输入

| 要改的部分 | 从这些文件开始 |
|---|---|
| 研究树与文献 | dist/research.js、literature.js、branches.js 和 board.js，按已有标识追踪引用 |
| 三循环与算子 | dist/training.js、cycle.js、operators.js，反推与决策训练追查 handoff/inverse_plan.py、learn_bundle.py |
| 流程、依赖与实验 | dist/flows-data.js、handoff/experiments.py。旧实验编译会读取 dist/jepa-experiments.md 和 .xlsx，核对覆盖顺序，保留原始记录 |
| 检测和人工停点 | handoff/detection.json、methods.py、handoff.py，核对任务书、复核时点与检查器一致 |
| 缺口和已有方案 | handoff/gaps.json、needs.json、preflight.txt、reuse_sources.json、compile_preflight.py |
| 诊断、查询和交接 | handoff/training_routes.txt、build_guide.py、guide.py、START_HERE.md.in，界面在 dist/ai.js 和 ai.css |

先改源数据，再生成网页数据、单组 JSON 和交接包。保留已发布编号。D 按文本块顺序生成，新增放末尾。每块首行用竖线分隔类别、标题、空格分隔的实验编号、关键词，后续三行分别写排因、干预、判据，块间空一行。首个 X 仅指诊断入口。扩充数量时搜索旧计数、范围、导出、测试与首页说明，按新清单更新断言并保留覆盖检查。

## 将发现变成可验证的改动

1. 优先检索已有实现与原论文，核对原始链接、版本、设备、适用边界和失败案例。给新发现定位到知识、结构、RSI 或独立算子线，说明会改变哪项训练决策。仅有截图就标待核实。
2. 先查可直接复用的工具、数据和验证法。分别标公开方案和本地验收。没找到完整方案时写最小判别实验。分开记录作者报告、仿真、迁移假设和目标机实测。不得将 M4 Pro 收益迁作 RTX 3060 Laptop 成绩。
3. 写清现象、竞争解释、对照、干预、预算、指标分母、旧能力、停止与回滚、证据路径和下一组。例如损失下降但闭卷无收益，核 X06 与 X08，查 X10 目标对照、X11 错配写回及 X12 再学习。
4. 核对 need 必需、any 至少一项、option 按需、retry 回测。保持 X08 前测与 X11 后测配对，X38 接 X36 或 X37。落实相关人工节点和变更后复查。编辑看板不授予训练、编译、升级或代签权限。私有运行数据和凭据留在本地。

## 验证与交付

在站点根目录按改动执行。涉及数据时重建并测试。发现失败先修源数据。

```bash
set -e
python3 -B handoff/build.py
node handoff/test_guide.cjs
for suite in guide bundle preflight learn inverse; do
  python3 -B "handoff/test_${suite}.py"
done
git diff --check
```

在独立目录解压 dist/jepa-workflows.zip，从包根执行 python -B guide.py X07 --json，换成实际变动编号。对照网页、机器索引、任务书及证据链接。检查新增关键词、上游与下游、人工时点、无匹配路径。预览桌面和手机，测试复制与下载。保留 llms.txt 的 UTF-8 标记。若只改界面，可按影响范围选择测试。

发布前复核远端版本，遇并发变更先合并再测。按用户指定的草稿或发布范围维护原站，保留原受众，记录可回退版本。发布后复查变动深链及线上交接包。交付时列出改动编号、直接入口、已通过的检查及仍待实测项。区分工具自测和模型实验。
