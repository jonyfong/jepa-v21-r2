'use strict';
const xpPlan={
 "experiments": [
  {
   "id": "X01",
   "flow": "01",
   "batch": "首批验证",
   "title": "基座能否稳定复现",
   "label": "基座复现",
   "trigger": "建档，H1 后加载",
   "action": "固定权重、分词器、精度与短输入。重复前向，依次关闭、开启、卸载只读探针，另测旧题。",
   "metrics": "前缀 logits 最大偏差、输出一致率、峰值显存、耗时",
   "decision": "探针不改结果且不超预算才继续。权重或设备缺失时只交盘点记录。",
   "evidence": "base_probe.json",
   "gate": "H1",
   "gate_label": "H1 加载前",
   "conditional": false,
   "note": "仅用合成数据不能通过真实基座验收。",
   "requires_all": [],
   "requires_any": [],
   "gap_ids": [
    "G20",
    "G19",
    "G18",
    "G01",
    "G02",
    "G03",
    "G04",
    "G08"
   ],
   "preparation": {
    "need": "目标机清单、只读模型快照和 tokenizer、精度、固定前缀、独立旧题小样、限额及三种探针状态。",
    "proof": "H1 后短前向可复现。卸载探针后对齐，保存耗时和峰值。"
   },
   "review_again": null
  },
  {
   "id": "X02",
   "flow": "02",
   "batch": "首批验证",
   "title": "空模块能否无损接入",
   "label": "零值接入",
   "trigger": "X01",
   "action": "冻结基座。对比裸模型、禁用分支、只将输出投影置零、只将门控置零，逐层核对。",
   "metrics": "隐藏状态与输出误差、可训练参数清单、基座权重指纹",
   "decision": "各组误差在预定容限内，基座未变。否则定位第一个偏离层。",
   "evidence": "injection_checks.json",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X01"
   ],
   "requires_any": [],
   "gap_ids": [
    "G04",
    "G05",
    "G06"
   ],
   "preparation": {
    "need": "按真实层名挂载可卸载分支。分开实现关分支、输出投影置零、门控置零和裸模型。",
    "proof": "逐层对齐激活与输出。记录首个偏离层和冻结权重指纹。"
   },
   "review_again": null
  },
  {
   "id": "X03",
   "flow": "02",
   "batch": "首批验证",
   "title": "排除偷看答案和缓存错误",
   "label": "因果缓存",
   "trigger": "X02",
   "action": "保持前缀相同，替换目标后缀。另将整段前向与逐词缓存解码逐位置比对。",
   "metrics": "前缀差异、缓存首次偏离位置、目标可见范围",
   "decision": "前缀不随未来答案变化，缓存误差在容限内。失败时先修掩码与缓存。",
   "evidence": "injection_checks.json",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X02"
   ],
   "requires_any": [],
   "gap_ids": [
    "G04",
    "G06"
   ],
   "preparation": {
    "need": "成对构造同前缀异后缀样本。分别检查卷积状态、注意力缓存、重置、整段与逐词解码。",
    "proof": "换未来答案不得影响前缀。全序列与缓存对齐到每个位置。"
   },
   "review_again": null
  },
  {
   "id": "X04",
   "flow": "02",
   "batch": "首批验证",
   "title": "确认梯度变成实际更新",
   "label": "有效更新",
   "trigger": "X03",
   "action": "在隔离副本用与正式题单分开的工程小样做最短更新。先查输出投影或门控，再查内部梯度、LoRA 有效增量与门控后写回。",
   "metrics": "梯度有限性、LoRA 实际增量变化、写回与主干范数比",
   "decision": "输出开启后内部更新可达，冻结层不变。首步内部零梯度需复查后续步，持续为零则查双零初始化。",
   "evidence": "injection_checks.json",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X03"
   ],
   "requires_any": [],
   "gap_ids": [
    "G06",
    "G07",
    "G08",
    "G12"
   ],
   "preparation": {
    "need": "先准备不含正式开发题的工程小样。导出 LoRA 因子及缩放值、门控后写回、前后参数和梯度。",
    "proof": "先看输出，再看内部更新。若持续为零，排查双零初始化。冻结参数不可变。"
   },
   "review_again": null
  },
  {
   "id": "X05",
   "flow": "02",
   "batch": "首批验证",
   "title": "能否恢复并继续同一步",
   "label": "恢复验证",
   "trigger": "X04",
   "action": "比较不中断执行与新进程恢复。核对分支、路由、优化器、随机状态、数据游标，再卸载分支还原父版。",
   "metrics": "恢复后输出、下一批样本与下一步权重差",
   "decision": "两条路径在容限内一致，父版可复原。提交 H2，未通过退回接入检查。",
   "evidence": "restore_test.json",
   "gate": "H2",
   "gate_label": "H2 恢复后",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X04"
   ],
   "requires_any": [],
   "gap_ids": [
    "G05",
    "G06",
    "G12",
    "G18",
    "G07",
    "G19",
    "G20"
   ],
   "preparation": {
    "need": "把模型分支、路由、优化器、随机状态、数据游标和配置一起保存，写独立进程恢复测试。",
    "proof": "不中断和重开进程后的下一步对齐。卸载分支复原父版后交 H2。"
   },
   "review_again": null
  },
  {
   "id": "X06",
   "flow": "03",
   "batch": "首批验证",
   "title": "验证题单和评分器",
   "label": "题单隔离",
   "trigger": "X05，H2 通过",
   "action": "先用站点题核对评分，再按文档、概念族和第二跳事实切分真实材料。用已知对错样本测试评分，审查重复和答案泄漏。",
   "metrics": "组合重叠数、泄漏数、评分错判数、各组独立事实数",
   "decision": "禁用交叉和泄漏均为零，单步已见事实单列。H3 通过后才向执行者放行开发题。",
   "evidence": "split_manifest.json",
   "gate": "H3",
   "gate_label": "H3 放题前",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X05"
   ],
   "requires_any": [],
   "gap_ids": [
    "G08",
    "G09",
    "G10",
    "G11",
    "G19",
    "G20"
   ],
   "preparation": {
    "need": "确定一章有出处的材料，标注事实、先修、答案、反例和歧义。提供独立切分脚本、评分器及保管者。",
    "proof": "已知对错判定正确。按概念与第二跳事实查污染，H3 前封存。"
   },
   "review_again": null
  },
  {
   "id": "X07",
   "flow": "03",
   "batch": "首批验证",
   "title": "模型能否主动找出真缺口",
   "label": "发现缺口",
   "trigger": "X06，H3 通过",
   "action": "同题量对比随机抽查、历史错题和沿先修追问。独立审题者混入隐藏错标与缺先修样本，并抽查未触发项。",
   "metrics": "每百题确认缺口、误报率、抽查漏报、每个缺口用时",
   "decision": "按复测证据选发现方法。无真值时只报确认数量，区分材料错误、不会、提取失败和未知。",
   "evidence": "diagnoses.jsonl",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X06"
   ],
   "requires_any": [],
   "gap_ids": [
    "G08",
    "G09",
    "G10",
    "G11"
   ],
   "preparation": {
    "need": "统一抽查题数。补随机、错题、沿先修三种抽样，准备隐蔽错标、缺先修及漏报抽检样本。",
    "proof": "按独立复核真值报告命中与漏报。真值不足只报确认数。"
   },
   "review_again": null
  },
  {
   "id": "X08",
   "flow": "07",
   "batch": "首批验证",
   "title": "分清不会、取不出和传不过去",
   "label": "分步调用",
   "trigger": "X07 已整理开发缺口",
   "action": "同题分别测单步 A、单步 B、合问、自答后传递、等词元草稿、给对中间项、故意给错项。换问法并加开卷对照。",
   "metrics": "双单步全对数、条件合问率、自答传递增益、错项敏感度",
   "decision": "单步弱先补事实。给对仍错查第二步。自答恢复先查接口。分母为零记不可判，完成前测后才做 X09。",
   "evidence": "access_pre.json",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "将 access_pre.json 和 intervention_log.csv 交给 04。结果标记 pre_only，前测不依赖训练。",
   "requires_all": [
    "X07"
   ],
   "requires_any": [],
   "gap_ids": [
    "G10",
    "G11"
   ],
   "preparation": {
    "need": "替换站点题为真实两跳材料，接入 350M 作答。单步、自答传递、等词元、给对、给错分开跑。",
    "proof": "保存答对两个单步的分母及条件正确率。保留干预日志，07 记 pre_only。"
   },
   "review_again": null
  },
  {
   "id": "X09",
   "flow": "04",
   "batch": "首批验证",
   "title": "哪类练习最值得短训",
   "label": "课程筛选",
   "trigger": "X08 前测完成",
   "action": "同一父快照重置四次，比较均匀抽样、补先修、改写提取、组合与反例。保留不更新参照。统一训练词元和评测概念。",
   "metrics": "未见关系迁移增益、旧题下降、实际总分钟",
   "decision": "只据开发集选择课程。若均无增益，保留均匀训练作对照并回查 X04、X07、X08。",
   "evidence": "training_arms.json",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X08"
   ],
   "requires_any": [],
   "gap_ids": [
    "G07",
    "G08",
    "G11",
    "G19"
   ],
   "preparation": {
    "need": "准备均匀、补先修、改写、组合反例四套采样。统一训练词元、父快照和重置逻辑，加不更新参照。",
    "proof": "开发集选课。记录样本顺序、失败成本与动作前后状态，供 X27 使用。"
   },
   "review_again": null
  },
  {
   "id": "X10",
   "flow": "04",
   "batch": "首批验证",
   "title": "预测训练是否胜过普通微调",
   "label": "预测收益",
   "trigger": "X09 锁定课程",
   "action": "比较不更新、等参数 LoRA、同结构预测损失权重为零和大于零。固定课程与样本顺序，目标端停止梯度，预测端看不到答案。",
   "metrics": "闭卷迁移净增益、预测损失、旧题下降、训练成本",
   "decision": "同时比较最强普通分支和关损失组。只有预测损失下降时，知识收益仍待验证。",
   "evidence": "student_candidates.json",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X09"
   ],
   "requires_any": [],
   "gap_ids": [
    "G05",
    "G06",
    "G07",
    "G12",
    "G19"
   ],
   "preparation": {
    "need": "明确读写层、预测目标、编码器更新方式、掩码、梯度截断、LoRA 秩和 λ。实现可重置的四组对照。",
    "proof": "同时比较普通 LoRA 和同构 λ 为零。无闭卷增益时不认定知识提升。"
   },
   "review_again": null
  },
  {
   "id": "X11",
   "flow": "07",
   "batch": "首批验证",
   "title": "模型是否真的使用预测写回",
   "label": "写回对照",
   "trigger": "X10 已有候选",
   "action": "冻结同一候选，关闭教师和检索。比较关写回、正常写回、打乱、只改幅度、等范数错配。用相同问题做前后测。",
   "metrics": "写回相对关停与错配的条件得分差、额外词元与延迟",
   "decision": "正常写回稳定胜出才支持内容有效。错配也有效先查幅度、额外计算和旁路。归档完整后测。",
   "evidence": "access_post.json",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "引用 X08 的原始快照并补齐 access_post.json。重测时保留旧结果，不能覆盖前测。",
   "requires_all": [
    "X10"
   ],
   "requires_any": [],
   "gap_ids": [
    "G06",
    "G11",
    "G12"
   ],
   "preparation": {
    "need": "从同一候选关教师、关检索，切换关写回、真写回、乱序、幅度变化、等范数错配。",
    "proof": "按题号配对 X08。记录 precheck_ref，补齐 07 后测。错配同样有效时查旁路。"
   },
   "review_again": null
  },
  {
   "id": "X12",
   "flow": "05",
   "batch": "首批验证",
   "title": "增益能否复现且表征健康",
   "label": "表征健康",
   "trigger": "X10、X11",
   "action": "固定掩码和探针，跟踪隐藏层与投影层。用新开发样本、配对种子复测新旧题，再短学一批新内容检查可塑性。",
   "metrics": "有效秩、逐维方差、相似度、新题净增益、最坏旧题下降",
   "decision": "净增益过线且旧题和成本合格才保留候选。稳定可转 X21，异常按原因选做 X13–X20。",
   "evidence": "stability_report.json",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "本轮只提名，稳定版本的升级在 X26 裁决。",
   "requires_all": [
    "X10",
    "X11"
   ],
   "requires_any": [],
   "gap_ids": [
    "G07",
    "G10",
    "G12",
    "G19"
   ],
   "preparation": {
    "need": "准备固定掩码、独立复测概念、旧题和新学习批次。锁定噪声、有效增益、旧题上限和配对种子。",
    "proof": "逐种子核对表征、可塑性、旧题与成本。只提名继续验证的候选。"
   },
   "review_again": null
  },
  {
   "id": "X13",
   "flow": "07",
   "batch": "按需诊断",
   "title": "换一种表达能否恢复传递",
   "label": "接口转换",
   "trigger": "X08 单步已会，X11 传递弱",
   "action": "在同一冻结快照比较原向量、等幅训练原型、窄读出器和等范数错误原型。只用模型自己的中间预测。",
   "metrics": "原型覆盖率、留出组合正确率、对错原型差、读出成本",
   "decision": "重表达恢复且错配失效，先修接口。缺少已对齐词典或训练原型时跳过映射，不能直接把隐藏坐标当实体概率。",
   "evidence": "intervention_log.csv",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "",
   "requires_all": [
    "X08",
    "X11"
   ],
   "requires_any": [],
   "gap_ids": [
    "G06",
    "G11",
    "G12"
   ],
   "preparation": {
    "need": "准备已对齐词典或仅用训练材料制作的原型、窄读出器和等幅错配原型。",
    "proof": "原型真实对齐且错配失效才支持接口贡献。无法对齐就跳过映射。"
   },
   "review_again": null
  },
  {
   "id": "X14",
   "flow": "04",
   "batch": "按需诊断",
   "title": "是哪一侧没学动",
   "label": "两侧调参",
   "trigger": "X10 已有候选，X04 或 X12 的诊断提示两侧更新失衡",
   "action": "只在开发集比较不改、只调前模块、只调后模块、两侧都调。采用相同相对步幅，保持其余参数不变。",
   "metrics": "两侧有效更新、单步与合问增益、旧题退步",
   "decision": "若一侧修复可恢复能力，复跑 X10–X12。多组同时变好时按等预算确认，不移植小模型倍率。",
   "evidence": "learning_curves.csv",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "X04 探针如未通过先修接入。X14 是锁定课程后对训练参数的独立复查。",
   "requires_all": [
    "X10"
   ],
   "requires_any": [],
   "gap_ids": [
    "G07",
    "G12"
   ],
   "preparation": {
    "need": "保存两侧更新日志与同尺度调参器。X04 故障先在接入阶段排除，X10 有候选后再做四组归因。",
    "proof": "前、后、同时调与不调等预算对比。恢复后重测 X10–X12。"
   },
   "review_again": null
  },
  {
   "id": "X15",
   "flow": "05",
   "batch": "按需诊断",
   "title": "如何预防或修复表征退化",
   "label": "退化修复",
   "trigger": "X12 出现退化风险",
   "action": "原目标、加 SIGReg、再加 SADL 三组同起点比较。健康起点做预防，退化快照做恢复，分开记录。",
   "metrics": "梯度覆盖、有效秩、独立答题率、后续学习速度",
   "decision": "表征和能力同时恢复才保留。无可训练编码器则只监测。调整后再做 X11、X12。",
   "evidence": "probe_stats.csv",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "",
   "requires_all": [
    "X12"
   ],
   "requires_any": [],
   "gap_ids": [
    "G05",
    "G07",
    "G12"
   ],
   "preparation": {
    "need": "准备正常与退化检查点、可训练编码路径，以及原目标、加 SIGReg、再加 SADL 的对照。",
    "proof": "预防和恢复分开统计。只在表征与任务都改善时保留。完全冻结时只监测。"
   },
   "review_again": null
  },
  {
   "id": "X16",
   "flow": "08",
   "batch": "按需诊断",
   "title": "共享模块和转换接口谁起作用",
   "label": "共享对照",
   "trigger": "X12 通过稳定性检查，仍需复用",
   "action": "独立或共享模块分别配原接口与已对齐转换接口。先同宽，再匹配总参数。每次记录调用次数和激活开销。",
   "metrics": "四组迁移分、交互差、实际参数、峰值显存与延迟",
   "decision": "分别报告共享与接口贡献。无合法转换时只做共享比较，接近满分时换更难开发任务。",
   "evidence": "sharing_matrix.csv",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "",
   "requires_all": [
    "X12"
   ],
   "requires_any": [],
   "gap_ids": [
    "G05",
    "G06",
    "G12"
   ],
   "preparation": {
    "need": "为两处接入提供共享及独立路径，核对转换是否对齐。记录参数、调用次数和激活成本。",
    "proof": "分别做同宽和同参数量比较。无合法转换时仅做共享对照。"
   },
   "review_again": null
  },
  {
   "id": "X17",
   "flow": "08",
   "batch": "按需诊断",
   "title": "固定容量是否还有余地",
   "label": "固定调优",
   "trigger": "X16，拟扩容时必做",
   "action": "各固定路线先用统一配置，再同额搜索学习率上下档和原值，保留延长训练对照。用独立开发分区确认最优项。",
   "metrics": "重调前后差距、最佳固定版连续增益、搜索总成本",
   "decision": "最优在边界则对称扩搜或记范围未定。能恢复则转 21。满足预设停滞条件才考虑 18。",
   "evidence": "best_fixed.json",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "",
   "requires_all": [
    "X16"
   ],
   "requires_any": [],
   "gap_ids": [
    "G07",
    "G12",
    "G19"
   ],
   "preparation": {
    "need": "补固定版对称调参、延长训练对照、独立开发分区与预先声明的平台期判据。",
    "proof": "边界最优需扩搜或标未知。固定版恢复时可直达 X21。"
   },
   "review_again": null
  },
  {
   "id": "X18",
   "flow": "09",
   "batch": "按需诊断",
   "title": "扩容判断会不会误报",
   "label": "容量诊断",
   "trigger": "X17 固定版仍停滞",
   "action": "独立评测者盲放缺数据、错标、训练不足、表征坍塌、第二步缺覆盖、接口错配、预测器过窄七类干扰。先封存判断。",
   "metrics": "已排除原因、错判案例、试扩提名、增量预算和恢复点",
   "decision": "核对真实失败、重复可信、基础故障排除、传递已查、复用不足、固定版停滞。缺一项先补查，H4 前不扩。",
   "evidence": "capacity_case.json",
   "gate": "H4",
   "gate_label": "H4 试扩前",
   "conditional": true,
   "note": "",
   "requires_all": [
    "X17"
   ],
   "requires_any": [],
   "gap_ids": [
    "G11",
    "G12",
    "G13",
    "G18",
    "G19",
    "G20"
   ],
   "preparation": {
    "need": "建立七类隐藏故障和独立标签。补固定版停滞、基础故障排除、复用不足等六项判断证据。",
    "proof": "先封存诊断再揭晓。H4 未确认，保持固定容量。"
   },
   "review_again": null
  },
  {
   "id": "X19",
   "flow": "09",
   "batch": "按需诊断",
   "title": "增宽或插块是否值得",
   "label": "增宽插块",
   "trigger": "X18，H4 通过",
   "action": "同预算比较固定续训、复用、单层增宽、插入一块。位置选择对照固定位置和随机位置。新路径先重做 X02–X05 并复查 H2。",
   "metrics": "新关系相对最强固定版增益、旧题退步、参数增量、总成本",
   "decision": "只有可复现净收益且旧题与资源合格才提名。出现接入偏差立即拆除，保留固定版。",
   "evidence": "growth_comparison.csv",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "改变接入位置或冻结范围时重做 X02 至 X05 并复查 H2。H4 不覆盖这项复核。",
   "requires_all": [
    "X18"
   ],
   "requires_any": [],
   "gap_ids": [
    "G05",
    "G06",
    "G13",
    "G18"
   ],
   "preparation": {
    "need": "实现兼容增宽、插块与状态迁移。准备隔离副本、固定位置、随机位置和固定续训对照。",
    "proof": "H4 范围内先重做 X02–X05，复查 H2，再比较净增益与代价。"
   },
   "review_again": "改变位置或冻结范围，重做 X02–X05 并复核 H2。"
  },
  {
   "id": "X20",
   "flow": "09",
   "batch": "按需诊断",
   "title": "扩错能否回退，漏扩能否发现",
   "label": "试扩回滚",
   "trigger": "X19，在 H4 范围内",
   "action": "在已批准的提名与未提名样本上做独立反事实试扩。主动中断副本，再恢复模型、路由、优化器、随机状态和游标。",
   "metrics": "误扩率、漏扩率和分母、恢复后输出与下一步差异",
   "decision": "用实测净收益判定容量需求。无未提名试跑则漏扩未知。恢复失败取消候选，转固定版。",
   "evidence": "rollback_test.json",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "",
   "requires_all": [
    "X19"
   ],
   "requires_any": [],
   "gap_ids": [
    "G13",
    "G18"
   ],
   "preparation": {
    "need": "抽取已提名和未提名案例做受控试扩。在副本上中断，记录路由、优化器、随机状态与游标恢复。",
    "proof": "恢复失败撤销候选。未抽查未提名案例时，漏扩率未知。"
   },
   "review_again": null
  },
  {
   "id": "X21",
   "flow": "10",
   "batch": "持续学习",
   "title": "先修学习是否促进跨章迁移",
   "label": "跨章迁移",
   "trigger": "X12 后取合格固定版，或 X17、X20 候选",
   "action": "各组从相同版本出发。学习相关先修、等量无关材料或跳过先修，再学同一目标章。把已知关系换到第二步。",
   "metrics": "跨章新组合正确率、反转题、达到同目标所需词元和总分钟",
   "decision": "计入先修成本后仍改善才支持正迁移。若只对原题有效，返回 08 检查调用。",
   "evidence": "transfer_report.json",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "从流程 05、08、09 的合格版本中只取一个。采用复用版要有 X17 记录，采用扩容版要有 X20 记录。",
   "requires_all": [
    "X12"
   ],
   "requires_any": [],
   "gap_ids": [
    "G08",
    "G10",
    "G14"
   ],
   "preparation": {
    "need": "锁定 X12 固定候选或合格的重调、试扩版本。准备相关先修、等量无关、跳过先修及同一目标章。",
    "proof": "比较迁移并计入先修成本。位置互换后仍有收益才支持复用。"
   },
   "review_again": null
  },
  {
   "id": "X22",
   "flow": "10",
   "batch": "持续学习",
   "title": "远距离预测是否有用",
   "label": "预测跨度",
   "trigger": "X21，有多跨度候选",
   "action": "在相同训练预算下比较固定短跨度和分层跨度。逐次关闭一个预测块，分别测近距离与跨章关系。",
   "metrics": "各跨度增益、关闭单块后的降幅、额外延迟",
   "decision": "只保留对目标跨度有可重复贡献的块。无多跨度实现可直接做 23。",
   "evidence": "transfer_report.json",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "",
   "requires_all": [
    "X21"
   ],
   "requires_any": [],
   "gap_ids": [
    "G05",
    "G14"
   ],
   "preparation": {
    "need": "有多跨度预测器时配置短距和分层跨度，给每个预测块加单独禁用开关。",
    "proof": "按距离报告贡献。无多跨度实现可从 X21 直接转 X23。"
   },
   "review_again": null
  },
  {
   "id": "X23",
   "flow": "10",
   "batch": "持续学习",
   "title": "学新知识会忘掉哪一章",
   "label": "遗忘回放",
   "trigger": "X21，选用 X22 时锁定版本",
   "action": "按 A、B、C 章依次学习，比较无回放和等总词元回放。每章学完、下一章后和预先约定的延迟点重测。",
   "metrics": "逐章保持矩阵、相对历史最佳的最坏下降、更新事实命中率",
   "decision": "旧事实按稳定与已更正分开计分。最差章节越界先改回放配比，留存完整记录。",
   "evidence": "retention_matrix.csv",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X21"
   ],
   "requires_any": [],
   "gap_ids": [
    "G08",
    "G14"
   ],
   "preparation": {
    "need": "按顺序准备三章、事实修订时间、旧题锚点、回放池和延迟复测时间表。",
    "proof": "无回放和回放总词元一致。逐章记录最坏退步，已纠正事实单列。"
   },
   "review_again": null
  },
  {
   "id": "X24",
   "flow": "11",
   "batch": "持续学习",
   "title": "JEPA 和回放能否互补",
   "label": "协同增益",
   "trigger": "X23 记录齐全",
   "action": "同一父版与课程，跑完 B 纯 LoRA、J 加 JEPA、R 加回放、JR 两者都加。四组总词元一致，回放占用原预算。",
   "metrics": "每簇交互 JR−J−R+B，组合净胜 JR−max(B,J,R)，旧题与成本",
   "decision": "交互为正仍需检查是否超过最强单项。确认前各组不因中途排名被删。",
   "evidence": "ablation_matrix.csv",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "四格必须完成计划的全部曲线，数值错误、超预算或泄漏单独停机。",
   "requires_all": [
    "X23"
   ],
   "requires_any": [],
   "gap_ids": [
    "G07",
    "G14"
   ],
   "preparation": {
    "need": "准备相同初始化下的纯 LoRA、加 JEPA、加回放、两者合用，回放占用原预算。",
    "proof": "四组均有终点。分别报告交互效应和相对最强单项的净收益。"
   },
   "review_again": null
  },
  {
   "id": "X25",
   "flow": "11",
   "batch": "持续学习",
   "title": "删项重调后优势还在吗",
   "label": "重调复验",
   "trigger": "X24",
   "action": "先固定超参删项。再给四组相同数量、相同总成本的调参机会。检查实际展开的配置，换新概念做配对复验。",
   "metrics": "统一配置差、各自调优后净差、配对区间、实际总开销",
   "decision": "若重调消除优势，不归因为结构。证据能排除实质损失时选便宜方案，区间过宽保留待定。",
   "evidence": "ablation_matrix.csv",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X24"
   ],
   "requires_any": [],
   "gap_ids": [
    "G07",
    "G12",
    "G14",
    "G19"
   ],
   "preparation": {
    "need": "给四组预留同次数、同总成本重调。记录实际展开的超参和未见概念。",
    "proof": "如果重调消除优势，不将收益归因于结构。区间过宽则结论待定。"
   },
   "review_again": null
  },
  {
   "id": "X26",
   "flow": "11",
   "batch": "持续学习",
   "title": "是否可以升级学生模型",
   "label": "学生验收",
   "trigger": "X25 冻结候选和比较规则",
   "action": "独立评测者一次揭晓学生验收题。候选、父版、最强固定版同场测未见关系、跨章、反例和旧题。新进程重放恢复。",
   "metrics": "主指标配对差、最坏旧题下降、峰值显存、时间与恢复误差",
   "decision": "全部达标后提交 H5。未获批准保留父版并封存负结果。后续策略试验另留新题。",
   "evidence": "independent_report.md",
   "gate": "H5",
   "gate_label": "H5 升级前",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X25"
   ],
   "requires_any": [],
   "gap_ids": [
    "G07",
    "G10",
    "G12",
    "G14",
    "G18",
    "G08",
    "G19",
    "G20"
   ],
   "preparation": {
    "need": "封存学生候选、父版、最强固定版和一次性盲题。安排独立揭晓与异进程恢复。",
    "proof": "未见关系、旧能力、成本和恢复都达标才提交 H5，保留回退清单。"
   },
   "review_again": null
  },
  {
   "id": "X27",
   "flow": "06",
   "batch": "策略优化",
   "title": "残差预测能否更准",
   "label": "残差预测",
   "trigger": "X09–X10 已积累多个父版本及动作记录",
   "action": "按父版本和概念族留出。直接预测后状态与预测状态差，各开关变化监督。另比不变预测、简单回归。输入限动作前状态及动作描述。",
   "metrics": "留出状态误差、变化方向命中率、推断成本、跨组重叠数",
   "decision": "四组跑完。无独立留出或有未来信息则停用预测器，继续用固定规则。",
   "evidence": "forecasts.jsonl",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "预测的数据只来自决策前状态和动作描述。没有独立留出时沿用固定规则。",
   "requires_all": [
    "X09",
    "X10"
   ],
   "requires_any": [],
   "gap_ids": [
    "G07",
    "G12",
    "G15"
   ],
   "preparation": {
    "need": "跨父版本收集动作前状态、动作、后状态、测得收益和完整成本。按父轨迹与概念留出。",
    "proof": "直接与残差预测分别开关变化监督，补不变预测和回归。无独立留出则用固定规则。"
   },
   "review_again": null
  },
  {
   "id": "X28",
   "flow": "06",
   "batch": "策略优化",
   "title": "预测更准能否选得更好",
   "label": "选课收益",
   "trigger": "X27，有可完整实测的候选池",
   "action": "对同池候选和不更新选项，先封存预测排名再独立跑完。比较直接预测、残差预测和最强固定选课规则。",
   "metrics": "选错损失、首选命中率、净能力收益、含失败成本的总时间",
   "decision": "只有同成本下选错损失稳定减少才交 12。单纯误差下降不换规则，未运行的动作保持未知。",
   "evidence": "ranking_audit.csv",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "",
   "requires_all": [
    "X27"
   ],
   "requires_any": [],
   "gap_ids": [
    "G10",
    "G15"
   ],
   "preparation": {
    "need": "准备能全部跑完的候选池和不更新选项。封存各方法排序，再实测同一批动作。",
    "proof": "只对已完整测量的池算选错损失。预测误差下降本身不够。"
   },
   "review_again": null
  },
  {
   "id": "X29",
   "flow": "12",
   "batch": "策略优化",
   "title": "提前停训会漏掉多少好方案",
   "label": "早停回放",
   "trigger": "X26 后，已有完整探索曲线",
   "action": "同一批完整曲线回放一次全程和两次半程均值筛选。分层抽取拟停止候选继续跑完，保存抽取概率。独立复验终点。",
   "metrics": "漏掉强候选比例、实际损失、节省设备秒、降温阶段",
   "decision": "仅对探索分支启用通过本地校准的规则。短训重排另测，取消记录不补造终点。",
   "evidence": "policy_rounds.csv",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "",
   "requires_all": [
    "X26"
   ],
   "requires_any": [],
   "gap_ids": [
    "G16",
    "G18"
   ],
   "preparation": {
    "need": "收集完整学习曲线。对拟早停组抽样跑到终点并记录抽取概率，保存取消原因。",
    "proof": "估计误杀好方案的代价。未完成的记录不能填终点，仅在探索分支考虑启用。"
   },
   "review_again": null
  },
  {
   "id": "X30",
   "flow": "12",
   "batch": "策略优化",
   "title": "怎样的测试题更能选对方案",
   "label": "测题选优",
   "trigger": "X26 后，有候选与独立新题",
   "action": "站点演练分别用普通 32、普通 96、角色专测 32 题排序。先封存选择，再用独立专测 96 题揭晓。换真实概念族复验。",
   "metrics": "排序翻转、选错损失、达标成本、固定赢家命中率",
   "decision": "若固定方案也全中，不能据此认定策略进步。保留最便宜且可靠的选题方法。",
   "evidence": "sealed_choices.jsonl",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X26"
   ],
   "requires_any": [],
   "gap_ids": [
    "G08",
    "G10",
    "G16"
   ],
   "preparation": {
    "need": "把普通与角色专测选题接入未见概念族，给策略留独立题。封存选项后再取评测汇总。",
    "proof": "固定选择也全中时，不能据此证明策略进步。"
   },
   "review_again": null
  },
  {
   "id": "X31",
   "flow": "12",
   "batch": "策略优化",
   "title": "自主补缺是否胜过固定课程",
   "label": "自主补缺",
   "trigger": "X26、X30，可按需引用 X28、X29",
   "action": "同一学生、同一任务流比较最强固定课程、旧规则、只增加历史但规则冻结、只改一个决策的新策略。均允许不更新。",
   "metrics": "每小时修复且保持的缺口数、净迁移、误补比例、复发率",
   "decision": "新策略必须在未见任务上超过固定和旧策略，且计入诊断、提案和失败成本。否则沿用旧规则。",
   "evidence": "policy_rounds.csv",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X26",
    "X30"
   ],
   "requires_any": [],
   "gap_ids": [
    "G11",
    "G16"
   ],
   "preparation": {
    "need": "建立固定课程、旧规则、只加历史、只改一项规则四组。共享任务流与学生，允许不更新。",
    "proof": "计入诊断、提案、失败和复测。未胜过固定及旧策略则不换。"
   },
   "review_again": null
  },
  {
   "id": "X32",
   "flow": "12",
   "batch": "策略优化",
   "title": "能否跨轮持续变好",
   "label": "多轮验收",
   "trigger": "X31 有合格候选",
   "action": "更换概念族和父快照，循环发现缺口、选择动作、学习、延迟复测。至少记录五个有效轮次，在副本演练一次失败回退。",
   "metrics": "逐轮净收益、旧题最差下降、累积成本、选错损失与回退结果",
   "decision": "达到预定停止条件即停。少于五轮不判持续提升。提交 H6 后才可替换策略或扩大范围。",
   "evidence": "policy_review.md",
   "gate": "H6",
   "gate_label": "H6 换策略前",
   "conditional": false,
   "note": "策略升级至少需要五轮有效记录。证据不足时按原停止规则结束，保留旧策略。",
   "requires_all": [
    "X31"
   ],
   "requires_any": [],
   "gap_ids": [
    "G10",
    "G11",
    "G16",
    "G18",
    "G19",
    "G20"
   ],
   "preparation": {
    "need": "提供跨轮索引、不同父快照及新概念族，保留每轮选择时点、延迟复测与回退演练。",
    "proof": "至少五个有效轮次后再判断趋势。H6 前不得扩大自主范围。"
   },
   "review_again": null
  },
  {
   "id": "X33",
   "flow": "13",
   "batch": "算子优化",
   "title": "真实推理有多慢",
   "label": "推理基准",
   "trigger": "X01 已验收，可独立启动",
   "action": "固定设备、模型、精度、缓存与形状。区分预填充和逐词解码，短长输入分别预热，在无分析器条件下交替重复测量。",
   "metrics": "首词毫秒、每词毫秒、P50/P95、词元每秒、峰值显存",
   "decision": "锁定计时噪声和参考输出。若温度漂移或与训练争抢设备，错开后重测。",
   "evidence": "baseline_times.csv",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "与模型线可以分开推进。共享同一设备时必须错开性能计时与训练。",
   "requires_all": [
    "X01"
   ],
   "requires_any": [],
   "gap_ids": [
    "G01",
    "G04",
    "G17",
    "G19"
   ],
   "preparation": {
    "need": "锁定设备、推理后端、精度、缓存、批量、短长输入和参考输出。分开计预填充与逐词解码。",
    "proof": "关闭分析器后交替计时，记录预热、噪声、时延分位数和设备状态。"
   },
   "review_again": null
  },
  {
   "id": "X34",
   "flow": "13",
   "batch": "算子优化",
   "title": "哪些算子真正拖慢整图",
   "label": "关键路径",
   "trigger": "X33",
   "action": "对照开启与关闭分析器。沿 Gate、Up、激活、Down、归约、回填记录读写、复制、等待和重叠。候选单测再放回整图。",
   "metrics": "关键路径毫秒、访存停顿、重叠时长、可减少时间",
   "decision": "可重复定位到主要瓶颈才进入改写。调用次数和已重叠时长不能直接相加推断收益。",
   "evidence": "bottlenecks.json",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X33"
   ],
   "requires_any": [],
   "gap_ids": [
    "G17"
   ],
   "preparation": {
    "need": "接分析器及依赖图，映射真实算子、访存、复制、等待和重叠。保存有无分析器的对照。",
    "proof": "能反复定位到整图关键路径。局部调用次数无法代替整图收益。"
   },
   "review_again": null
  },
  {
   "id": "X35",
   "flow": "14",
   "batch": "算子优化",
   "title": "自动生成的算子能否正确运行",
   "label": "生成校验",
   "trigger": "X34，H7 后才编译",
   "action": "先复用现成实现。对比模板改写和模型提案，先静态核查读写与同步。获批后隔离编译，测常见、边界、非整除、不同步长和异常输入。 按计划对 1、2、4 分片核对数学一致性。数值错误只留失败凭据，不送测速。",
   "metrics": "编译成功率、输出误差、重复一致性、超时与越界记录",
   "decision": "任一必测形状错误就排除该候选。新依赖或访存范围变化重审。失败编译与试跑计入成本。",
   "evidence": "correctness.csv",
   "gate": "H7",
   "gate_label": "H7 编译前",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X34"
   ],
   "requires_any": [],
   "gap_ids": [
    "G17",
    "G19",
    "G20"
   ],
   "preparation": {
    "need": "锁定参考实现和容限，准备隔离编译、超时停止、非整除形状、步长、异常值与同步测试。",
    "proof": "H7 后编译新实现。任何必测项错误即淘汰，失败成本保留。"
   },
   "review_again": null
  },
  {
   "id": "X36",
   "flow": "14",
   "batch": "算子优化",
   "title": "改写算子本身能省多少时间",
   "label": "内核改写",
   "trigger": "X35 合格候选",
   "action": "固定调度和精度，与原实现交替比较。每次只改一个因素，如矩阵切片、Split-K 归约或算子融合。",
   "metrics": "单核与算子组合耗时、读写量、临时显存、编译时间",
   "decision": "按实测收益筛选，局部收益保留为线索。未过数值检查的实现禁止进入计时排名。",
   "evidence": "timing_pairs.csv",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X35"
   ],
   "requires_any": [],
   "gap_ids": [
    "G17"
   ],
   "preparation": {
    "need": "固定调度，准备可单独切换的切片、归约或融合候选及交替计时程序。",
    "proof": "仅对数值合格者排序。局部加速需到 X38 复测。"
   },
   "review_again": null
  },
  {
   "id": "X37",
   "flow": "14",
   "batch": "算子优化",
   "title": "执行顺序与并行时机各有多少收益",
   "label": "并行时机",
   "trigger": "X35 通过且在 H7 范围内",
   "action": "固定内核。独立改变合法执行顺序、Gate 与 Up 启动时差，再测合用。Down 只在依赖满足后启动。保持 CPU/GPU 分工不变。",
   "metrics": "就绪到完成的关键路径、等待时长、重叠率、结果误差",
   "decision": "先排除竞争和同步错误。分别归因执行顺序、并行时机和组合交互，超出 H7 范围先重审。",
   "evidence": "timing_pairs.csv",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "改变并发方式或依赖时，确认 H7 覆盖新范围后再执行。",
   "requires_all": [
    "X35"
   ],
   "requires_any": [],
   "gap_ids": [
    "G17"
   ],
   "preparation": {
    "need": "固定内核，准备依赖检查、执行顺序、Gate 与 Up 启动时差、同步和竞争测试。",
    "proof": "分别识别顺序、并行与合用效果。越过原批准范围需复核 H7。"
   },
   "review_again": "并发或依赖超出原范围时先复核 H7。"
  },
  {
   "id": "X38",
   "flow": "14",
   "batch": "算子优化",
   "title": "局部提速能否转化为整模提速",
   "label": "整模复测",
   "trigger": "X36 或 X37 通过的候选",
   "action": "关闭分析器，原版、单项和可行组合在相同输入上交替计时。覆盖长上下文、旧形状和缓存，演练切回参考实现。 按需运行单因素分片试验。独立记录同一父版 2→1 和 2→4，事先锁定目标、形状、精度、噪声和父版画像。记录两臂各自的基线、整模时间和质量凭据。",
   "metrics": "整图时延差、P95、吞吐、峰值显存、输出质量、回退一致性",
   "decision": "整图收益超过噪声且尾延迟、质量和资源合格才入围。只有单核更快则不升级。",
   "evidence": "fallback_test.json",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "X36、X37 任一分支有合格实测即可进入。合用时两者均需正确，计时结果要在整图复验。",
   "requires_all": [],
   "requires_any": [
    "X36",
    "X37"
   ],
   "gap_ids": [
    "G17",
    "G18",
    "G19"
   ],
   "preparation": {
    "need": "接入 X36 或 X37 合格候选，建立参考切回开关、长上下文、旧形状、缓存和质量回归。",
    "proof": "组合路径需复验。整模收益过噪声且 P95、数值和资源合格才提名。"
   },
   "review_again": null
  },
  {
   "id": "X39",
   "flow": "15",
   "batch": "算子优化",
   "title": "350M 能否学会挑选优化方案",
   "label": "方案排序",
   "trigger": "X38，有多形状实测记录",
   "action": "按算子族和形状留出，用正确性、时延及失败记录训练排序器。对比标准库、从头搜索、相似复用、旧策略、原始与训练后 350M。 将只读目标、固定规则、状态线性分类纳入同预算对照。先封存候选菜单，独立筛选最强简单方法。",
   "metrics": "首个正确方案成本、同预算最佳整图时延、选错损失、无效提案率",
   "decision": "生成、调优、失败、编译与验证全部计时。能更快找到同等好方案或同时间找到更好方案才保留。",
   "evidence": "selection_log.jsonl",
   "gate": null,
   "gate_label": "",
   "conditional": false,
   "note": "",
   "requires_all": [
    "X38"
   ],
   "requires_any": [],
   "gap_ids": [
    "G16",
    "G17"
   ],
   "preparation": {
    "need": "按设备、形状、布局、内核、正确性、代价和失败落库，训练排序器，按算子族及形状留出。",
    "proof": "与标准库、搜索、旧策略及未训练 350M 等成本比较，纳入失败编译和调优。"
   },
   "review_again": null
  },
  {
   "id": "X40",
   "flow": "15",
   "batch": "算子优化",
   "title": "换形状和换模型还能复用吗",
   "label": "跨模型复用",
   "trigger": "X39，跨模型须有第二个真实模型",
   "action": "冻结选择策略。在未见形状、算子族和第二模型复测固定库、旧策略、新策略。每项重新验证数值、时延、预算和回退。 采用决策训练时另用未触碰的盲测组。同目标下两方向、保持和回退都计入。未超过最强简单方法不改默认。",
   "metrics": "各组节省的搜索时间、整图收益、最差退步、适用形状范围",
   "decision": "只有一个模型时仅报告形状迁移。H8 前不改变默认实现。失败只保留重新实测过的适用范围。",
   "evidence": "transfer_matrix.csv",
   "gate": "H8",
   "gate_label": "H8 默认启用前",
   "conditional": false,
   "note": "单模型仅能说明形状迁移。新增默认实现或扩大正式使用范围需 H8 结论。",
   "requires_all": [
    "X39"
   ],
   "requires_any": [],
   "gap_ids": [
    "G16",
    "G17",
    "G18",
    "G19",
    "G20"
   ],
   "preparation": {
    "need": "保留未见形状和算子族。跨模型需另一完整模型、可比负载、参考实现、目标白名单和回退入口。",
    "proof": "仅有一个模型只报形状迁移。每个目标重新验算与计时，H8 前不改默认。"
   },
   "review_again": null
  },
  {
   "id": "X41",
   "flow": "14",
   "batch": "反推与生成",
   "title": "仿真练习能否减少真机试错",
   "label": "仿真迁移",
   "trigger": "已锁定 X38 配对及失败清单，另有从未用于筛选的形状族",
   "action": "按算子语义与形状族分组。先按原始轨迹切分，再构造非整块、全零、极值与不同布局的练习。对比仅真机开发集、合成预习后冻结零样本迁移、合成预习后少量真机校准。分别记录训练与试测预算。",
   "metrics": "未见形状首试正确率、每个有效实现的真机次数、整模时延、校准成本、最差退步",
   "decision": "零样本与校准结果分报。只有相同目标机预算下真机试次减少、质量无退步且整模不劣才采用。分布差距过大时退回真机基线。",
   "evidence": "timing_pairs.csv",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "先锁定语义，仿真仅验证数学和提出假设。回测新候选前复查 H7。 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。",
   "requires_all": [
    "X38"
   ],
   "requires_any": [],
   "review_again": "超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。",
   "gap_ids": [
    "G17",
    "G18",
    "G19"
   ],
   "preparation": {
    "need": "仿真器或参考函数、可追溯的原始计时与预先封存的形状划分。",
    "proof": "核对来源、轨迹族和种子。合成样本不能成为真机速度标签。"
   }
  },
  {
   "id": "X42",
   "flow": "14",
   "batch": "反推与生成",
   "title": "同一条轨迹能否学会预测、反推和按目标提案",
   "label": "三向监督",
   "trigger": "X38 已记录改动前状态、真实动作、改动后观测与约束",
   "action": "按父版本和轨迹族锁定训练、开发、盲测。正向从状态与动作预测变化。逆向从前后观测恢复可能动作集合。目标分支只接收动作前状态、事先给定的目标与约束。比较单向、双向和三向联合，匹配训练词元、步数与参数预算。 优先学习观测变化并检查双向覆盖。按 LEARN.md 核对训练组与留出组，正向预测、逆向还原、目标提案分别建样。时间降幅仅作代理，潜状态 Δz 另测。",
   "metrics": "变化预测误差、已知动作族 Top-k 命中、等价实现覆盖、合法提案率、同预算选错损失",
   "decision": "动作歧义时请求区分探针或弃权。目标分支在独立任务上优于最强单向和双向基线才保留。标签泄漏或相邻改动混杂则隔离该族。",
   "evidence": "candidate_manifest.json",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "训练仅限算子策略或独立适配器，主干不写回。因果回放先去掉源码差异和实现名，标签在盲选后揭晓。 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。",
   "requires_all": [
    "X38"
   ],
   "requires_any": [],
   "review_again": "超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。",
   "gap_ids": [
    "G07",
    "G15",
    "G17",
    "G19"
   ],
   "preparation": {
    "need": "准备操作差异、目标登记时间、两臂凭据、合法动作表、轨迹组键和切分清单。按 LEARN.md 核实 learn/plan.json。",
    "proof": "同源改写不得跨集。反推可看后态，部署输入禁止后态、最终得分、候选编号和答案。"
   }
  },
  {
   "id": "X43",
   "flow": "15",
   "batch": "反推与生成",
   "title": "反推的改写能否生成更多可用实现",
   "label": "目标提案",
   "trigger": "X39 已建同预算基线，X42 有分组的动作样本",
   "action": "将提取的变换拆成使用条件、数学保留项和调度参数。先查库，固定可尝试的合法集合。比较固定库、预算内搜索、直接提案、直接提案加局部验证。对每个提案去重，回到 H7、X35 检查，再经 X36 或 X37 和 X38 配对实测。 局部改写与事先目标复用同一动作头。先试小型共享分类头，去掉前向损失、逆向监督分别复测。再试状态交互，不直接写入 350M 主干。",
   "metrics": "去重后合法实现数、首个正确候选总成本、同预算整模最佳时延、误差、无效提案率",
   "decision": "分列功能新组合与同功能实现。单纯改名或调块宽不记新数学功能。整体收益过噪声和预登记门槛才进入迁移池，否则保留旧库。",
   "evidence": "selection_log.jsonl",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "选择 Python 原型做数学验证。任何新数学组合须有独立需求与参考，不能替换原模型中的旧功能。 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。",
   "requires_all": [
    "X39",
    "X42"
   ],
   "requires_any": [],
   "review_again": "超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。",
   "gap_ids": [
    "G16",
    "G17",
    "G19",
    "G20"
   ],
   "preparation": {
    "need": "锁定数学参考、可用库、候选数与总时间、编译范围及目标。",
    "proof": "每个候选有基线、父实现、规范化公式、形状约束、变换记录和验证凭据。"
   }
  },
  {
   "id": "X44",
   "flow": "15",
   "batch": "反推与生成",
   "title": "每次改动后重新观察是否值得",
   "label": "逐步复测",
   "trigger": "X43 已封存首轮提案，允许在独立副本连续试验",
   "action": "使用相同起点和目标，比较一次规划多步、每步观测后重排、只在偏差超限时重排。每步仅改一处，核查正确性。记录改前的预测和改后反馈，禁止使用未来结果。总时间包含分析器和重测成本。 同一目标构造确需不同动作的配对起点。与只读目标、固定规则及状态线性分类比较。局部提速不能抵扣整模退步，回退记零收益。",
   "metrics": "达到目标总用时、有效步数、重复失败率、回滚次数、重测开销、最终整模时延",
   "decision": "相同预算下目标达成率提高或等效目标成本下降才采用。连续无收益、错误或超限立即回到最近合格版。",
   "evidence": "selection_log.jsonl",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "与 X31、X32 共用记录方式，算子策略和学生更新分别验收。 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。",
   "requires_all": [
    "X43"
   ],
   "requires_any": [],
   "review_again": "超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。",
   "gap_ids": [
    "G16",
    "G17",
    "G18",
    "G19"
   ],
   "preparation": {
    "need": "准备最强简单基线、决策时间戳、噪声上限、单步动作、检查点、预算和停止条件。",
    "proof": "同一起点比较，执行前封存各步计划。复测时间必须计入。"
   }
  },
  {
   "id": "X45",
   "flow": "15",
   "batch": "反推与生成",
   "title": "算子失效后能否自主定位并修复",
   "label": "失败恢复",
   "trigger": "X44 已有按步记录，且在隔离环境可复现至少一种偏差",
   "action": "固定故障集，分别测试未覆盖的尾块、量化尺度不符、临时区超限和整模回退。比较原样重试、回退、诊断后单项修正。每次保存失败快照、假设、区分探针、修正、复验和停止原因。 区分原样保持、失败回退与修复达标。数值失败禁测速，留现场和回滚凭据。反向操作需要独立观测。",
   "metrics": "初始失败数、预算内恢复数与比例、回退保底次数、重复失败、旧形状退步、修复总成本",
   "decision": "恢复须重过 X35 与 X38，满足原目标及旧形状约束。只切回旧版不计恢复。没有初始失败时恢复率为不可判。超预算停机并归档负例。",
   "evidence": "selection_log.jsonl",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "一次执行中纠错只证明闭环行动。要证明持续学习，另做跨轮留出与回退对照。 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。",
   "requires_all": [
    "X44"
   ],
   "requires_any": [],
   "review_again": "超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。",
   "gap_ids": [
    "G16",
    "G17",
    "G18",
    "G19",
    "G20"
   ],
   "preparation": {
    "need": "可逆故障样例、原版快照、恢复预算和未见故障族。",
    "proof": "失败与修复成对留档，人工注入和自然失败分开计数。数值失败禁止测速。"
   }
  },
  {
   "id": "X46",
   "flow": "15",
   "batch": "反推与生成",
   "title": "共享策略能否跨算子族复用",
   "label": "共享策略",
   "trigger": "X43 有多族实现与可对照的独立策略",
   "action": "在门控、投影、归一化等任务间轮换留出。对比共享策略、共享干路分头、等总参数独立模型，另列双容量上限。控制训练词元与搜索预算。各任务只使用训练期可知的接口和目标。与 X16 的复用对照共享设计。 比较有无状态交互，按真实目标和形状族切分。额外参数和测量成本必须计入。",
   "metrics": "分族首试成功率、宏平均、最差任务退步、参数量、搜索开销与整模收益",
   "decision": "达到预登记跨族增益且最差任务不超退步上限，才送 X40。单一模型不能宣称跨模型迁移。存在负迁移则保留分头或专用实现。",
   "evidence": "transfer_matrix.csv",
   "gate": null,
   "gate_label": "",
   "conditional": true,
   "note": "先共享再评估容量。若涉及冻结主干接入或 GNB 扩容，返回 X02–X05 与 X16–X20，分别复核 H2、H4。 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。",
   "requires_all": [
    "X43"
   ],
   "requires_any": [],
   "review_again": "超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。",
   "gap_ids": [
    "G07",
    "G16",
    "G17",
    "G19",
    "G20"
   ],
   "preparation": {
    "need": "族级切分、参数与预算对齐记录、各任务参考和回退表。",
    "proof": "先留出整个算子族，再做衍生。冻结后才能在未见形状和模型上检查。"
   }
  }
 ],
 "experiment_edges": [
  {
   "source": "X01",
   "target": "X02",
   "kind": "need",
   "condition": "基座可复现，固定参考输出"
  },
  {
   "source": "X01",
   "target": "X33",
   "kind": "need",
   "condition": "设备可用，算子线独立启动"
  },
  {
   "source": "X02",
   "target": "X03",
   "kind": "need",
   "condition": "空模块与基座等价"
  },
  {
   "source": "X03",
   "target": "X04",
   "kind": "need",
   "condition": "通过因果与缓存检查"
  },
  {
   "source": "X04",
   "target": "X05",
   "kind": "need",
   "condition": "确认可训练分支有效更新"
  },
  {
   "source": "X05",
   "target": "X06",
   "kind": "need",
   "condition": "H2 通过后准备独立题单"
  },
  {
   "source": "X06",
   "target": "X07",
   "kind": "need",
   "condition": "H3 放行开发题集"
  },
  {
   "source": "X07",
   "target": "X08",
   "kind": "need",
   "condition": "已有可复现缺口"
  },
  {
   "source": "X08",
   "target": "X09",
   "kind": "need",
   "condition": "已归档分步调用前测"
  },
  {
   "source": "X09",
   "target": "X10",
   "kind": "need",
   "condition": "锁定训练课程与预算"
  },
  {
   "source": "X10",
   "target": "X11",
   "kind": "need",
   "condition": "冻结候选，切换写回方式"
  },
  {
   "source": "X10",
   "target": "X12",
   "kind": "need",
   "condition": "提供同预算训练曲线"
  },
  {
   "source": "X11",
   "target": "X12",
   "kind": "need",
   "condition": "写回后测已归档"
  },
  {
   "source": "X08",
   "target": "X13",
   "kind": "need",
   "condition": "前测表明单步可用"
  },
  {
   "source": "X11",
   "target": "X13",
   "kind": "need",
   "condition": "后测显示传递受阻"
  },
  {
   "source": "X10",
   "target": "X14",
   "kind": "need",
   "condition": "两侧有效更新失衡时复查"
  },
  {
   "source": "X12",
   "target": "X14",
   "kind": "option",
   "condition": "表征诊断提示单侧更新异常"
  },
  {
   "source": "X12",
   "target": "X15",
   "kind": "need",
   "condition": "表征退化时再比较正则"
  },
  {
   "source": "X12",
   "target": "X16",
   "kind": "need",
   "condition": "检查稳定性后仍有复用疑点"
  },
  {
   "source": "X13",
   "target": "X16",
   "kind": "option",
   "condition": "使用验证过的对齐接口"
  },
  {
   "source": "X13",
   "target": "X11",
   "kind": "retry",
   "condition": "更改接口后重做写回干预"
  },
  {
   "source": "X14",
   "target": "X10",
   "kind": "retry",
   "condition": "更改学习率后重跑训练和后测"
  },
  {
   "source": "X15",
   "target": "X11",
   "kind": "retry",
   "condition": "正则改变后复查写回与稳定性"
  },
  {
   "source": "X16",
   "target": "X17",
   "kind": "need",
   "condition": "先让固定版获得同等调参机会"
  },
  {
   "source": "X17",
   "target": "X18",
   "kind": "need",
   "condition": "最强固定版重调后仍停滞"
  },
  {
   "source": "X18",
   "target": "X19",
   "kind": "need",
   "condition": "H4 通过后仅在隔离副本试扩"
  },
  {
   "source": "X19",
   "target": "X20",
   "kind": "need",
   "condition": "用真实反事实试跑验证扩容判断"
  },
  {
   "source": "X12",
   "target": "X21",
   "kind": "need",
   "condition": "固定候选已合格时可直达持续学习"
  },
  {
   "source": "X17",
   "target": "X21",
   "kind": "option",
   "condition": "采用重调后的固定容量版本"
  },
  {
   "source": "X20",
   "target": "X21",
   "kind": "option",
   "condition": "采用已通过回滚检查的试扩版本"
  },
  {
   "source": "X21",
   "target": "X22",
   "kind": "need",
   "condition": "有多跨度候选时比较"
  },
  {
   "source": "X21",
   "target": "X23",
   "kind": "need",
   "condition": "有按章学习记录即可测遗忘"
  },
  {
   "source": "X22",
   "target": "X23",
   "kind": "option",
   "condition": "使用多跨度时先固定候选"
  },
  {
   "source": "X23",
   "target": "X24",
   "kind": "need",
   "condition": "冻结逐章保持矩阵"
  },
  {
   "source": "X24",
   "target": "X25",
   "kind": "need",
   "condition": "核心四组按计划跑完"
  },
  {
   "source": "X25",
   "target": "X26",
   "kind": "need",
   "condition": "锁定候选，交独立评测者"
  },
  {
   "source": "X09",
   "target": "X27",
   "kind": "need",
   "condition": "留下多次课程动作记录"
  },
  {
   "source": "X10",
   "target": "X27",
   "kind": "need",
   "condition": "有多个父版本及可留出的真实试训"
  },
  {
   "source": "X27",
   "target": "X28",
   "kind": "need",
   "condition": "残差预测通过隔离检查"
  },
  {
   "source": "X26",
   "target": "X29",
   "kind": "need",
   "condition": "学生版本已确认且探索曲线充足"
  },
  {
   "source": "X26",
   "target": "X30",
   "kind": "need",
   "condition": "H5 确认基线，再用独立题单盲选"
  },
  {
   "source": "X26",
   "target": "X31",
   "kind": "need",
   "condition": "学生基线已锁定"
  },
  {
   "source": "X30",
   "target": "X31",
   "kind": "need",
   "condition": "已选定可靠的评测方法"
  },
  {
   "source": "X28",
   "target": "X31",
   "kind": "option",
   "condition": "只有同成本选错损失降低才使用"
  },
  {
   "source": "X29",
   "target": "X31",
   "kind": "option",
   "condition": "只在可选探索分支使用早停"
  },
  {
   "source": "X31",
   "target": "X32",
   "kind": "need",
   "condition": "自主补缺胜过固定与旧规则"
  },
  {
   "source": "X32",
   "target": "X07",
   "kind": "retry",
   "condition": "H6 裁决后经 00 新建一轮，重新发现缺口"
  },
  {
   "source": "X33",
   "target": "X34",
   "kind": "need",
   "condition": "已标定无分析器的计时噪声"
  },
  {
   "source": "X34",
   "target": "X35",
   "kind": "need",
   "condition": "关键路径瓶颈可重复定位"
  },
  {
   "source": "X35",
   "target": "X36",
   "kind": "need",
   "condition": "数值通过，隔离测试内核改写"
  },
  {
   "source": "X35",
   "target": "X37",
   "kind": "need",
   "condition": "依赖合法，单独测试顺序与并行时机"
  },
  {
   "source": "X36",
   "target": "X38",
   "kind": "any",
   "condition": "用正确的内核改写候选复测整模"
  },
  {
   "source": "X37",
   "target": "X38",
   "kind": "any",
   "condition": "用正确的并行候选复测整模"
  },
  {
   "source": "X38",
   "target": "X39",
   "kind": "need",
   "condition": "多形状均有真机记录"
  },
  {
   "source": "X39",
   "target": "X40",
   "kind": "need",
   "condition": "锁定策略，留出形状与另一模型"
  },
  {
   "source": "X40",
   "target": "X33",
   "kind": "retry",
   "condition": "H8 限定适用范围，经 00 更新下一轮基准"
  },
  {
   "source": "X38",
   "target": "X41",
   "kind": "need",
   "condition": "真实开发集已建立，评测集封存"
  },
  {
   "source": "X38",
   "target": "X42",
   "kind": "need",
   "condition": "提供可重放的动作前后观测"
  },
  {
   "source": "X41",
   "target": "X42",
   "kind": "option",
   "condition": "采用合成练习时先分清来源"
  },
  {
   "source": "X39",
   "target": "X43",
   "kind": "need",
   "condition": "固定同预算选优和搜索基线"
  },
  {
   "source": "X42",
   "target": "X43",
   "kind": "need",
   "condition": "动作标签及合法改写前提已核实"
  },
  {
   "source": "X43",
   "target": "X44",
   "kind": "need",
   "condition": "已有首步提案及留出任务"
  },
  {
   "source": "X44",
   "target": "X45",
   "kind": "need",
   "condition": "有逐步观测与可回退的失败快照"
  },
  {
   "source": "X43",
   "target": "X46",
   "kind": "need",
   "condition": "多个算子族均有合法候选"
  },
  {
   "source": "X45",
   "target": "X46",
   "kind": "option",
   "condition": "另测恢复能力是否共享时纳入"
  },
  {
   "source": "X43",
   "target": "X35",
   "kind": "retry",
   "condition": "新候选经 H7 范围检查后重走数值与整模复测"
  },
  {
   "source": "X45",
   "target": "X35",
   "kind": "retry",
   "condition": "修复后重新验算，不能直接测速"
  },
  {
   "source": "X43",
   "target": "X40",
   "kind": "option",
   "condition": "用直接提案策略时在盲测前锁定"
  },
  {
   "source": "X44",
   "target": "X40",
   "kind": "option",
   "condition": "采用逐步复测策略时纳入"
  },
  {
   "source": "X45",
   "target": "X40",
   "kind": "option",
   "condition": "采用修复策略时纳入"
  },
  {
   "source": "X46",
   "target": "X40",
   "kind": "option",
   "condition": "采用共享版本时复查范围与最差退步"
  }
 ],
 "criteria": [
  {
   "name": "主指标",
   "text": "建议用未见关系的闭卷正确率，按独立概念簇配对。附单跳、改写、反例和旧题最坏降幅。额外报告两步都能独立答对的样本数与其中合问答对的比例。"
  },
  {
   "name": "统一基线",
   "text": "同一父快照、精度、解码、总训练词元和时间上限。重置优化器与随机状态。课程对比允许训练内容不同，固定评测概念。另计选样、调参、编译、验证与恢复成本。"
  },
  {
   "name": "晋级门槛",
   "text": "先冻结最小有效增益、重复测量噪声上界、旧题降幅上限及资源预算。相对最强合格对照的增益必须超过前两者的较大值，旧题、恢复和预算同时达标。门槛未定时只记现象。"
  },
  {
   "name": "复验单位",
   "text": "建议至少 3 个配对种子，核对实际种子、样本顺序和初始化记录。按概念簇或父版本报告差异和区间。方向冲突先复验，改写题不重复计算为独立概念。"
  },
  {
   "name": "数据隔离",
   "text": "开发集用来选候选，独立确认集用于复验，最终留出题只在锁定方案后揭晓。真实中间答案只作诊断。盲题不参与出题、训练、回放和策略选择。"
  },
  {
   "name": "证据与回滚",
   "text": "每组留存运行编号、配置指纹、命令、原始日志、指标与分母、耗时、峰值显存和回退目标。缺件、工程失败与对照无增益分开记录。未获复核时只暂停受影响分支。"
  }
 ],
 "gaps": [
  {
   "id": "G01",
   "name": "算力与训练设备",
   "short": "设备与算力",
   "reuse": "verify",
   "work": "核实",
   "requires": [],
   "optional": [],
   "reviews": [
    "H1"
   ],
   "owner": "环境执行者",
   "asset": "历史检测只能作为寻找可用设备的线索。",
   "action": "列出目标设备、可用内存与显存、磁盘余量、共享占用和实际允许的负载。先只读盘点。",
   "done": "记录设备标识、可用余量、停止条件与测量时间。H1 前不压测，余量不足时缩短负载或另排时段。",
   "experiment_ids": [
    "X01",
    "X33"
   ],
   "tags": [
    "核实后复用"
   ]
  },
  {
   "id": "G02",
   "name": "LFM2.5-350M 基座权重",
   "short": "基座权重",
   "reuse": "verify",
   "work": "核实",
   "requires": [],
   "optional": [],
   "reviews": [
    "H1"
   ],
   "owner": "基座执行者",
   "asset": "优先定位现有 350M 权重副本，避免重复下载。",
   "action": "与同一版本的配置、分词器及模型文件一并核对。建立只读父快照，确认来源和使用范围。",
   "done": "交回可重定位的版本、文件清单及指纹。任何一项缺失先记录，不能用别的模型替代。",
   "experiment_ids": [
    "X01"
   ],
   "tags": [
    "核实后复用"
   ]
  },
  {
   "id": "G03",
   "name": "Python、CUDA、PyTorch 环境",
   "short": "运行环境",
   "reuse": "verify",
   "work": "核实",
   "requires": [
    "G01"
   ],
   "optional": [],
   "reviews": [
    "H1"
   ],
   "owner": "环境执行者",
   "asset": "先检查已有解释器和运行时。其他机器或旧系统的检测记录只能用来定位。",
   "action": "记录目标系统、驱动、框架、模型库、精度和设备映射。保留依赖快照，在独立目录补确实缺少的依赖。",
   "done": "环境清单能复建。H1 后用获准的短负载核验实际设备、类型及内存峰值。",
   "experiment_ids": [
    "X01"
   ],
   "tags": [
    "核实后复用"
   ]
  },
  {
   "id": "G04",
   "name": "基座加载与内部状态读取",
   "short": "基座与探针",
   "reuse": "none",
   "work": "开发",
   "requires": [
    "G01",
    "G02",
    "G03",
    "G19"
   ],
   "optional": [],
   "reviews": [
    "H1"
   ],
   "owner": "基座执行者",
   "asset": "优先接已有加载接口和模型配置，核对本机实际层名。",
   "action": "先准备只读加载脚本和固定前缀。H1 后列出每层类型与形状，开、关、卸载探针，分别检查卷积状态和注意力缓存。",
   "done": "三种状态下输出差异在容限内。保留参考输出、缓存结构、峰值和耗时，再分派接入或算子基线。",
   "experiment_ids": [
    "X01",
    "X02",
    "X03",
    "X33"
   ],
   "tags": [
    "需要开发"
   ]
  },
  {
   "id": "G05",
   "name": "JEPA 模块架构代码",
   "short": "JEPA 模块",
   "reuse": "none",
   "work": "开发",
   "requires": [
    "G04"
   ],
   "optional": [],
   "reviews": [
    "H2"
   ],
   "owner": "模型接入 AI",
   "asset": "复用已核实的模块接口和已有张量操作。",
   "action": "定义上下文、预测目标、表示维度、预测头、目标更新规则和输出开关。X02 只需可关断的空块，X10 才需要完整预测路径。",
   "done": "形状与权限符合接口。分别验证输出投影或门控单独置零，写回开启后能出现有效梯度。",
   "experiment_ids": [
    "X02",
    "X05",
    "X10",
    "X15",
    "X16",
    "X19",
    "X22"
   ],
   "tags": [
    "需要开发"
   ]
  },
  {
   "id": "G06",
   "name": "JEPA 与冻结权重直接连接",
   "short": "冻结层连接",
   "reuse": "none",
   "work": "开发",
   "requires": [
    "G04",
    "G05"
   ],
   "optional": [],
   "reviews": [
    "H2"
   ],
   "owner": "模型接入 AI",
   "asset": "用 X01 的真实层表选择挂接点，保留原始前向。",
   "action": "在冻结主干内部读出并写回残差。只开放白名单参数，检查因果掩码、缓存连续性与卸载路径。",
   "done": "固定前缀不受后缀影响。基础权重指纹保持不变。卸载后还原输出，新进程能恢复下一步。",
   "experiment_ids": [
    "X02",
    "X03",
    "X04",
    "X05",
    "X10",
    "X11",
    "X13",
    "X16",
    "X19"
   ],
   "tags": [
    "需要开发"
   ]
  },
  {
   "id": "G07",
   "name": "训练框架与优化器",
   "short": "训练器",
   "reuse": "none",
   "work": "开发",
   "requires": [
    "G06",
    "G18",
    "G19"
   ],
   "optional": [],
   "reviews": [
    "H2",
    "H5"
   ],
   "owner": "训练执行者",
   "asset": "先核实既有优化器与适配器实现，检查参数分组。",
   "action": "X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。",
   "done": "同一父版独立起跑，登记实际种子、数据顺序、训练词元及全部成本。关损失对照与最强普通分支齐全。",
   "experiment_ids": [
    "X04",
    "X05",
    "X09",
    "X10",
    "X12",
    "X14",
    "X15",
    "X17",
    "X24",
    "X25",
    "X26",
    "X27",
    "X42",
    "X46"
   ],
   "tags": [
    "需要开发"
   ]
  },
  {
   "id": "G08",
   "name": "真实知识训练数据集",
   "short": "知识材料",
   "reuse": "none",
   "work": "补数据",
   "requires": [],
   "optional": [],
   "reviews": [
    "H3",
    "H5"
   ],
   "owner": "数据负责人",
   "asset": "已公开站点题可演练切分，正式数据须另备。",
   "action": "X01 先准备旧题锚点，X04 另设独立工程小样。正式材料按出处、概念与第二步事实拆开，准备先修、反例、修订记录与留出题。",
   "done": "工程样本与正式评测隔离，禁用交叉为零。标出每个版本的保管者和可见范围。",
   "experiment_ids": [
    "X01",
    "X04",
    "X06",
    "X07",
    "X09",
    "X21",
    "X23",
    "X26",
    "X30"
   ],
   "tags": [
    "补数据"
   ]
  },
  {
   "id": "G09",
   "name": "LLM 教师与自动出题系统",
   "short": "教师与出题",
   "reuse": "none",
   "work": "开发",
   "requires": [
    "G08"
   ],
   "optional": [],
   "reviews": [
    "H3"
   ],
   "owner": "出题执行者与独立审题者",
   "asset": "可先用人工审定的固定题单建立基线。自动出题需独立核对。",
   "action": "固定教师或出题入口、提示版本和可见材料。为每问保留出处、标准答案与反例，独立复答，剔除歧义和捷径。",
   "done": "有来源可追踪的审题记录。若用固定题单，明确未验证自动出题，教师不接触验收答案。",
   "experiment_ids": [
    "X06",
    "X07"
   ],
   "tags": [
    "需要开发"
   ]
  },
  {
   "id": "G10",
   "name": "独立评分与盲测系统",
   "short": "评分与盲测",
   "reuse": "direct",
   "work": "开发",
   "requires": [
    "G08",
    "G20"
   ],
   "optional": [],
   "reviews": [
    "H3",
    "H5",
    "H6"
   ],
   "owner": "独立评测者",
   "asset": "包内 tools/two-hop/station.py test 可直接核对样例评分。公开站点题只供演练。核查题源和盲测分母，参考 EVIDENCE.md。",
   "action": "为真实任务补独立评分器、分区去重、答案隔离与一次性揭晓。先用已知对错和歧义样本测评分，再封存候选。",
   "done": "留原始分母、概念簇、划分清单与揭晓时间。教师和提案者只看允许的汇总。",
   "experiment_ids": [
    "X06",
    "X07",
    "X08",
    "X12",
    "X21",
    "X26",
    "X28",
    "X30",
    "X32"
   ],
   "tags": [
    "直接复用",
    "需要开发"
   ]
  },
  {
   "id": "G11",
   "name": "自主知识缺口发现系统",
   "short": "缺口诊断",
   "reuse": "none",
   "work": "开发",
   "requires": [
    "G10"
   ],
   "optional": [],
   "reviews": [
    "H3",
    "H6"
   ],
   "owner": "诊断执行者",
   "asset": "复用两跳任务的单步、合问、自答与错配对照设计。",
   "action": "锁定已审题单，比较随机、错题与先修追问。抽检未触发项。X08 分辨不会、取不出和传不过去，X11 复测写回。",
   "done": "保留可复核缺口和漏报抽检。无真值只报确认数，分母为零写不可判，材料错误单独归档。",
   "experiment_ids": [
    "X06",
    "X07",
    "X08",
    "X09",
    "X11",
    "X13",
    "X18",
    "X31",
    "X32"
   ],
   "tags": [
    "需要开发"
   ]
  },
  {
   "id": "G12",
   "name": "表征健康与梯度监测",
   "short": "表征与梯度",
   "reuse": "direct",
   "work": "开发",
   "requires": [
    "G06"
   ],
   "optional": [],
   "reviews": [
    "H2",
    "H5"
   ],
   "owner": "诊断执行者",
   "asset": "包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。",
   "action": "接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。",
   "done": "确认更新只落在允许参数。逐种子报告能力、表征和旧题变化，不能以辅助损失下降替代知识收益。",
   "experiment_ids": [
    "X04",
    "X05",
    "X10",
    "X11",
    "X12",
    "X13",
    "X14",
    "X15",
    "X16",
    "X17",
    "X18",
    "X25",
    "X26",
    "X27"
   ],
   "tags": [
    "直接复用",
    "需要开发"
   ]
  },
  {
   "id": "G13",
   "name": "GNB 动态扩容机制",
   "short": "GNB 试扩",
   "reuse": "none",
   "work": "开发",
   "requires": [
    "G07",
    "G11",
    "G12",
    "G18"
   ],
   "optional": [],
   "reviews": [
    "H4",
    "H2"
   ],
   "owner": "结构实验与独立恢复者",
   "asset": "先测共享、转换接口和固定版调参。若已恢复，跳过扩容。",
   "action": "最佳固定容量多次停滞才做 X18。H4 后只在隔离副本增宽或插块。接入变化时重做 X02–X05 并复查 H2。",
   "done": "保留盲放故障诊断、固定版对照、提名与漏扩样本、完整回滚。缺证据就保留固定版。",
   "scope": "X18 起按需",
   "experiment_ids": [
    "X18",
    "X19",
    "X20"
   ],
   "tags": [
    "需要开发"
   ]
  },
  {
   "id": "G14",
   "name": "持续学习与记忆回放",
   "short": "持续学习",
   "reuse": "none",
   "work": "开发",
   "requires": [
    "G07",
    "G08",
    "G10",
    "G12"
   ],
   "optional": [
    "G13"
   ],
   "reviews": [
    "H5"
   ],
   "owner": "持续学习执行者",
   "asset": "X12 固定候选合格即可开始。采用复用或试扩版时另附 X17 或 X20。",
   "action": "准备跨章任务流、时间戳、回放容量和延迟复测点。比较无回放、回放与 JEPA 组合，统一总词元并等额重调。",
   "done": "报告迁移、最差旧章退步与事实修订。X26 由独立评测者验收，H5 前不升级学生。",
   "experiment_ids": [
    "X21",
    "X22",
    "X23",
    "X24",
    "X25",
    "X26"
   ],
   "tags": [
    "需要开发"
   ]
  },
  {
   "id": "G15",
   "name": "Res-JEPA 训练效果预测器",
   "short": "残差预测",
   "reuse": "none",
   "work": "开发",
   "requires": [
    "G07",
    "G12"
   ],
   "optional": [],
   "reviews": [],
   "owner": "预测器执行者",
   "asset": "复用 X09–X10 的动作记录格式。外部经验不能充当本项目的状态与收益标签。 演练的延迟变化预测仅是标量代理，仍需验证 350M 的潜状态差。",
   "action": "从首次短训留存父版、动作前后状态及成本。多父版本齐全后按轨迹留出，比较直接和残差预测，先封存排名再测完整候选池。",
   "done": "同成本选错损失下降才采用。记录不足继续用固定规则，不阻断策略基线。",
   "scope": "X27 起按需",
   "experiment_ids": [
    "X27",
    "X28",
    "X42"
   ],
   "tags": [
    "需要开发"
   ]
  },
  {
   "id": "G16",
   "name": "RSI 自主循环优化系统",
   "short": "RSI 选优",
   "reuse": "none",
   "work": "开发",
   "requires": [
    "G11",
    "G14",
    "G18",
    "G20"
   ],
   "optional": [
    "G15"
   ],
   "reviews": [
    "H6",
    "H8"
   ],
   "owner": "策略执行者与独立评测者",
   "asset": "复用包内两跳选优演练的比较方式。旧规则保留作对照。Cactus 偏好对用于判断练习。X39 的胜负须另取同协议、已复核的目标机实测。 决策工具能离线比较七种方案，未执行设备改写。",
   "action": "训练线在 H5 后，用新任务流比较固定、旧策略、仅加历史和改决策四组。算子线另从 X38 的可行池训练排序器，彼此不互为前置。",
   "done": "训练策略至少五轮有效记录、延迟复测与回退后交 H6。算子策略只认独立实测与 H8，不能沿用 H6。",
   "alternative": {
    "scope": "算子线 X39–X46",
    "requires": [
     "G17",
     "G19"
    ],
    "note": "只需 X38 合格候选和真实成本，不要求学生升级或五轮训练策略记录。"
   },
   "scope": "知识线 X29–X32",
   "experiment_ids": [
    "X29",
    "X30",
    "X31",
    "X32",
    "X39",
    "X40",
    "X43",
    "X44",
    "X45",
    "X46"
   ],
   "tags": [
    "需要开发"
   ]
  },
  {
   "id": "G17",
   "name": "算子分析、生成、编译及验算",
   "short": "算子工具链",
   "reuse": "none",
   "work": "开发",
   "requires": [
    "G04",
    "G19"
   ],
   "optional": [],
   "reviews": [
    "H7",
    "H8"
   ],
   "owner": "算子实现与独立性能评测者",
   "asset": "优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。",
   "action": "X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。",
   "done": "至少一个正确候选才做 X38。端到端增益过噪声，质量与尾延迟合格。跨模型需第二个真实模型，H8 前不改默认。",
   "experiment_ids": [
    "X33",
    "X34",
    "X35",
    "X36",
    "X37",
    "X38",
    "X39",
    "X40",
    "X41",
    "X42",
    "X43",
    "X44",
    "X45",
    "X46"
   ],
   "tags": [
    "需要开发"
   ]
  },
  {
   "id": "G18",
   "name": "实验调度、异常恢复与自动回滚",
   "short": "调度与恢复",
   "reuse": "direct",
   "work": "开发",
   "requires": [
    "G20"
   ],
   "optional": [],
   "reviews": [
    "H2",
    "H4",
    "H5",
    "H6",
    "H8"
   ],
   "owner": "总控与恢复执行者",
   "asset": "包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。",
   "action": "先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。",
   "done": "空任务可追踪。X05 必须在新进程重放下一步。每次试扩、换策略、换实现都独立演练回退。",
   "experiment_ids": [
    "X01",
    "X05",
    "X18",
    "X19",
    "X20",
    "X26",
    "X29",
    "X32",
    "X38",
    "X40",
    "X41",
    "X44",
    "X45"
   ],
   "tags": [
    "直接复用",
    "需要开发"
   ]
  },
  {
   "id": "G19",
   "name": "实验验收标准与资源预算",
   "short": "预算与判据",
   "reuse": "direct",
   "work": "定参数",
   "requires": [],
   "optional": [],
   "reviews": [
    "H1",
    "H2",
    "H3",
    "H4",
    "H5",
    "H6",
    "H7",
    "H8"
   ],
   "owner": "总控与研究负责人",
   "asset": "可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。",
   "action": "明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。",
   "done": "列明指标单位、分母、限额和适用范围。缺阈值时只报告现象，不能将默认种子或轮次写成已完成。",
   "experiment_ids": [
    "X01",
    "X05",
    "X06",
    "X09",
    "X10",
    "X12",
    "X17",
    "X18",
    "X25",
    "X26",
    "X32",
    "X33",
    "X35",
    "X38",
    "X40",
    "X41",
    "X42",
    "X43",
    "X44",
    "X45",
    "X46"
   ],
   "tags": [
    "直接复用",
    "定参数"
   ]
  },
  {
   "id": "G20",
   "name": "AI 任务分派与人工检查机制",
   "short": "分派与复核",
   "reuse": "direct",
   "work": "开发",
   "requires": [],
   "optional": [],
   "reviews": [
    "H1",
    "H2",
    "H3",
    "H4",
    "H5",
    "H6",
    "H7",
    "H8"
   ],
   "owner": "总控与人工复核者",
   "asset": "包内任务书、复核表、分派清单和记录检查器可直接用。",
   "action": "指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。",
   "done": "记录运行号、执行范围、证据、复核身份与时间。批准只覆盖指定范围，AI 不代签，私有记录不上传公开看板。",
   "experiment_ids": [
    "X01",
    "X05",
    "X06",
    "X18",
    "X26",
    "X32",
    "X35",
    "X40",
    "X43",
    "X45",
    "X46"
   ],
   "tags": [
    "直接复用",
    "需要开发"
   ]
  }
 ],
 "gap_stages": [
  {
   "id": "start",
   "title": "建档与分派",
   "span": "00",
   "entry": "00",
   "area": "core",
   "gaps": [
    "G20",
    "G19",
    "G18"
   ],
   "checks": [],
   "grid": [
    1,
    1,
    1,
    1
   ],
   "note": "先登记分工和预算"
  },
  {
   "id": "base",
   "title": "基座复现",
   "span": "X01",
   "entry": "X01",
   "area": "core",
   "gaps": [
    "G01",
    "G02",
    "G03",
    "G04"
   ],
   "checks": [
    "H1"
   ],
   "grid": [
    2,
    1,
    2,
    1
   ],
   "note": "加载前人工复核"
  },
  {
   "id": "attach",
   "title": "模块接入",
   "span": "X02–05",
   "entry": "X02",
   "area": "core",
   "gaps": [
    "G05",
    "G06",
    "G12"
   ],
   "checks": [
    "H2"
   ],
   "grid": [
    3,
    1,
    2,
    2
   ],
   "note": "先做可撤销的短更新"
  },
  {
   "id": "data",
   "title": "材料与评分",
   "span": "X06",
   "entry": "X06",
   "area": "know",
   "gaps": [
    "G08",
    "G09",
    "G10"
   ],
   "checks": [
    "H3"
   ],
   "grid": [
    4,
    1,
    2,
    3
   ],
   "note": "可提前备料，审核后放题"
  },
  {
   "id": "diagnose",
   "title": "诊断缺口",
   "span": "X07–08",
   "entry": "X07",
   "area": "know",
   "gaps": [
    "G11"
   ],
   "checks": [],
   "grid": [
    4,
    2,
    1,
    3
   ],
   "note": "先留调用前测"
  },
  {
   "id": "train",
   "title": "训练与复测",
   "span": "X09–12",
   "entry": "X09",
   "area": "know",
   "gaps": [
    "G07"
   ],
   "checks": [],
   "grid": [
    3,
    2,
    1,
    4
   ],
   "note": "选课、短训、写回复测"
  },
  {
   "id": "grow",
   "title": "按需诊断与试扩",
   "span": "X13–20",
   "entry": "X13",
   "area": "structure",
   "gaps": [
    "G13"
   ],
   "checks": [
    "H4"
   ],
   "grid": [
    2,
    2,
    2,
    4
   ],
   "note": "先查接口与固定容量"
  },
  {
   "id": "student",
   "title": "持续学习",
   "span": "X21–26",
   "entry": "X21",
   "area": "know",
   "gaps": [
    "G14"
   ],
   "checks": [
    "H5"
   ],
   "grid": [
    2,
    3,
    2,
    5
   ],
   "note": "固定版达标可直达"
  },
  {
   "id": "predict",
   "title": "预测选课收益",
   "span": "X27–28",
   "entry": "X27",
   "area": "policy",
   "gaps": [
    "G15"
   ],
   "checks": [],
   "grid": [
    4,
    3,
    1,
    5
   ],
   "note": "多父版本齐全才拟合"
  },
  {
   "id": "policy",
   "title": "策略验收",
   "span": "X29–32",
   "entry": "X29",
   "area": "policy",
   "gaps": [
    "G16"
   ],
   "checks": [
    "H6"
   ],
   "grid": [
    3,
    3,
    2,
    6
   ],
   "note": "独立验收至少五轮"
  },
  {
   "id": "ops",
   "title": "算子独立线",
   "span": "X33–46",
   "entry": "X33",
   "area": "ops",
   "gaps": [
    "G17"
   ],
   "checks": [
    "H7",
    "H8"
   ],
   "grid": [
    1,
    2,
    1,
    2
   ],
   "note": "X01 后分支，计时错峰"
  }
 ],
 "gap_stage_edges": [
  {
   "source": "start",
   "target": "base",
   "when": "先盘点，H1 后加载",
   "optional": false
  },
  {
   "source": "base",
   "target": "attach",
   "when": "固定真实基座",
   "optional": false
  },
  {
   "source": "base",
   "target": "ops",
   "when": "独立算子线",
   "optional": false
  },
  {
   "source": "attach",
   "target": "data",
   "when": "H2 后审题，H3 放题",
   "optional": false
  },
  {
   "source": "data",
   "target": "diagnose",
   "when": "使用获准的开发题",
   "optional": false
  },
  {
   "source": "diagnose",
   "target": "train",
   "when": "X08 留存前测",
   "optional": false
  },
  {
   "source": "train",
   "target": "grow",
   "when": "按异常定位，试扩先交 H4",
   "optional": true
  },
  {
   "source": "train",
   "target": "student",
   "when": "X12 固定版达标可直达",
   "optional": false
  },
  {
   "source": "grow",
   "target": "student",
   "when": "选用 X17 或 X20 时需实测",
   "optional": true
  },
  {
   "source": "train",
   "target": "predict",
   "when": "X09、X10 起积累记录",
   "optional": true
  },
  {
   "source": "student",
   "target": "policy",
   "when": "H5 后检验策略",
   "optional": false
  },
  {
   "source": "predict",
   "target": "policy",
   "when": "X28 选错损失降低才采纳",
   "optional": true
  }
 ],
 "preparation_fields": [
  {
   "key": "goal",
   "phase": "首轮建档",
   "notes": "写明本轮要验证的能力。建议先验证真实接入能否复现、撤销及恢复，再检验闭卷迁移。",
   "default": "未填"
  },
  {
   "key": "parent_version",
   "phase": "首轮建档",
   "notes": "用不可变版本和模型指纹。单有名称不足以定位本轮起点。",
   "default": "未填"
  },
  {
   "key": "data_revision",
   "phase": "首轮建档",
   "notes": "先登记工程小样和旧题版本。正式题单分开冻结，变更需留记录。",
   "default": "未填"
  },
  {
   "key": "code_revision",
   "phase": "首轮建档",
   "notes": "训练与评价入口的实际代码版本，含未提交差异。看板版本不能充当训练代码版本。",
   "default": "未填"
  },
  {
   "key": "environment",
   "phase": "首轮建档",
   "notes": "本次系统、设备、驱动、运行时、依赖、精度、模型路径清单的引用。",
   "default": "未填"
  },
  {
   "key": "executor",
   "phase": "首轮建档",
   "notes": "实际执行人或 AI 实例及授权范围，角色名不能代替已接单记录。",
   "default": "未填"
  },
  {
   "key": "evaluator",
   "phase": "首轮建档",
   "notes": "指定与执行者分离的评测者，隔离题单和评分权限。检查工具只比对填报值。",
   "default": "未填"
  },
  {
   "key": "target_metric",
   "phase": "首轮建档",
   "notes": "接入可选固定前缀最大差值。能力建议未见关系闭卷正确率。算子用预先选定的整模指标。",
   "default": "未填"
  },
  {
   "key": "budget_minutes",
   "phase": "首轮建档",
   "notes": "本轮总分钟上限，须大于零。包含准备、调参、失败、复验与恢复开销。",
   "default": "未填"
  },
  {
   "key": "stop_rule",
   "phase": "首轮建档",
   "notes": "约定超时、资源越限、非法更新、污染、数值异常和恢复失败的停止动作。",
   "default": "未填"
  },
  {
   "key": "peak_device_memory_mib",
   "phase": "模型加载前",
   "notes": "按目标机当前可用显存预留余量，单位 MiB。保留设备上限与真实峰值两列。",
   "default": "未填"
  },
  {
   "key": "training_cap_minutes",
   "phase": "短训前",
   "notes": "每轮允许训练的分钟上限。单独记录每臂词元、步数和实际分钟。现有脚本未主动限时。",
   "default": "未填"
  },
  {
   "key": "atol",
   "phase": "等价测试前",
   "notes": "按精度和输出尺度设置绝对容差。模型与算子需要不同阈值时分开登记。",
   "default": "未填"
  },
  {
   "key": "rtol",
   "phase": "等价测试前",
   "notes": "按精度和稳定基线设置相对容差。接近零的输出同时检查绝对误差。",
   "default": "未填"
  },
  {
   "key": "minimum_gain_pp",
   "phase": "能力比较前",
   "notes": "最小有用增益，单位百分点。看候选成绩前确定。",
   "default": "未填"
  },
  {
   "key": "noise_pp",
   "phase": "能力比较前",
   "notes": "同父版重复测量确定噪声上界，单位百分点。保留原始配对结果。",
   "default": "未填"
  },
  {
   "key": "max_old_drop_pp",
   "phase": "能力比较前",
   "notes": "旧能力最大允许下降，单位百分点，锁定旧题、聚合方式和最差章节。",
   "default": "未填"
  },
  {
   "key": "operator_timing_noise_ms",
   "phase": "算子排名前",
   "notes": "同配置交替实测校准计时噪声，单位毫秒。预填充与解码分别记录。",
   "default": "未填"
  },
  {
   "key": "max_p95_ms",
   "phase": "算子排名前",
   "notes": "目标负载的第 95 百分位延迟上限，单位毫秒。指明逐词还是请求级。",
   "default": "未填"
  },
  {
   "key": "policies",
   "phase": "按需登记",
   "notes": "首轮可空。做策略比较时记录旧规则、可选动作、版本和允许修改的范围。",
   "default": "可空"
  },
  {
   "key": "paired_seeds",
   "phase": "确认实验",
   "notes": "默认建议的配对种子。核对实际初始化和采样顺序。记录有种子不代表完成配对复验。",
   "default": "17、29、43"
  },
  {
   "key": "minimum_strategy_rounds",
   "phase": "策略判断",
   "notes": "声称持续提升时至少需要的有效轮数。现有检查脚本另有固定五轮判断，单改配置不会同步修改检查。",
   "default": "5"
  }
 ],
 "gap_notes": [
  "G 编号保持清单原序。一个缺口可以在多组实验中使用，按本组需要分段交付。",
  "补全树按主要使用阶段归类。依赖按子能力读取，实验的硬前置、可选输入和回测以 X 编号为准。",
  "直接复用仅覆盖注明的材料或工具。复用、开发与人工复核可以同时出现。",
  "人工编号表示相关决策，在对应 X 节点暂停。复用有效范围内的结论，变更范围时重新核实。"
 ]
};
