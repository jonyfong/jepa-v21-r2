# Growing JEPA 补全树

JEPA-WF-3.6　[看板补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps)　[人工检查](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/review)

G 编号保持清单原序。一个缺口可以在多组实验中使用，按本组需要分段交付。

补全树按主要使用阶段归类。依赖按子能力读取，实验的硬前置、可选输入和回测以 X 编号为准。

直接复用仅覆盖注明的材料或工具。复用、开发与人工复核可以同时出现。

人工编号表示相关决策，在对应 X 节点暂停。复用有效范围内的结论，变更范围时重新核实。

## 先做什么

00 建档后准备 X01 的旧题、模型、设备与资源计划。H1 前只读。X01 通过后，知识线和算子线可分别启动。X04 的工程小样不占用正式题单。X10 已有候选再做 X14 归因。X12 固定版达标可跳过试扩。

每条边表示阶段之间如何交接。单项依赖及特殊分支见下表。G16 在算子线只需要 G17、G19 和 X38 实测结果。


```mermaid
flowchart TD
  start["00 建档与分派 G20 G19 G18"]
  base["X01 基座复现 G01 G02 G03 G04 H1"]
  attach["X02–05 模块接入 G05 G06 G12 H2"]
  data["X06 材料与评分 G08 G09 G10 H3"]
  diagnose["X07–08 诊断缺口 G11"]
  train["X09–12 训练与复测 G07"]
  grow["X13–20 按需诊断与试扩 G13 H4"]
  student["X21–26 持续学习 G14 H5"]
  predict["X27–28 预测选课收益 G15"]
  policy["X29–32 策略验收 G16 H6"]
  ops["X33–46 算子独立线 G17 H7 H8"]
  start --> base
  base --> attach
  base --> ops
  attach --> data
  data --> diagnose
  diagnose --> train
  train -.-> grow
  train --> student
  grow -.-> student
  train -.-> predict
  student --> policy
  predict -.-> policy
```

## 阶段交接条件

| 从 | 到 | 路径 | 交接条件 |
|---|---|---|---|
| 建档与分派 | 基座复现 | 主路径 | 先盘点，H1 后加载 |
| 基座复现 | 模块接入 | 主路径 | 固定真实基座 |
| 基座复现 | 算子独立线 | 主路径 | 独立算子线 |
| 模块接入 | 材料与评分 | 主路径 | H2 后审题，H3 放题 |
| 材料与评分 | 诊断缺口 | 主路径 | 使用获准的开发题 |
| 诊断缺口 | 训练与复测 | 主路径 | X08 留存前测 |
| 训练与复测 | 按需诊断与试扩 | 按需 | 按异常定位，试扩先交 H4 |
| 训练与复测 | 持续学习 | 主路径 | X12 固定版达标可直达 |
| 按需诊断与试扩 | 持续学习 | 按需 | 选用 X17 或 X20 时需实测 |
| 训练与复测 | 预测选课收益 | 按需 | X09、X10 起积累记录 |
| 持续学习 | 策略验收 | 主路径 | H5 后检验策略 |
| 预测选课收益 | 策略验收 | 按需 | X28 选错损失降低才采纳 |

## 20 项缺口的依赖与分工

| 任务书 | 可复用或要补的部分 | 依赖 | 相关人工节点 | 覆盖实验 |
|---|---|---|---|---|
| [G01 设备与算力](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G01)　算力与训练设备 | 核实后复用 | 可先准备 | H1 | X01、X33 |
| [G02 基座权重](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G02)　LFM2.5-350M 基座权重 | 核实后复用 | 可先准备 | H1 | X01 |
| [G03 运行环境](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G03)　Python、CUDA、PyTorch 环境 | 核实后复用 | G01 设备与算力 | H1 | X01 |
| [G04 基座与探针](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G04)　基座加载与内部状态读取 | 需要开发 | G01 设备与算力、G02 基座权重、G03 运行环境、G19 预算与判据 | H1 | X01、X02、X03、X33 |
| [G05 JEPA 模块](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G05)　JEPA 模块架构代码 | 需要开发 | G04 基座与探针 | H2 | X02、X05、X10、X15、X16、X19、X22 |
| [G06 冻结层连接](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G06)　JEPA 与冻结权重直接连接 | 需要开发 | G04 基座与探针、G05 JEPA 模块 | H2 | X02、X03、X04、X05、X10、X11、X13、X16、X19 |
| [G07 训练器](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G07)　训练框架与优化器 | 需要开发 | G06 冻结层连接、G18 调度与恢复、G19 预算与判据 | H2、H5 | X04、X05、X09、X10、X12、X14、X15、X17、X24、X25、X26、X27、X42、X46 |
| [G08 知识材料](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G08)　真实知识训练数据集 | 补数据 | 可先准备 | H3、H5 | X01、X04、X06、X07、X09、X21、X23、X26、X30 |
| [G09 教师与出题](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G09)　LLM 教师与自动出题系统 | 需要开发 | G08 知识材料 | H3 | X06、X07 |
| [G10 评分与盲测](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G10)　独立评分与盲测系统 | 直接复用、需要开发 | G08 知识材料、G20 分派与复核 | H3、H5、H6 | X06、X07、X08、X12、X21、X26、X28、X30、X32 |
| [G11 缺口诊断](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G11)　自主知识缺口发现系统 | 需要开发 | G10 评分与盲测 | H3、H6 | X06、X07、X08、X09、X11、X13、X18、X31、X32 |
| [G12 表征与梯度](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G12)　表征健康与梯度监测 | 直接复用、需要开发 | G06 冻结层连接 | H2、H5 | X04、X05、X10、X11、X12、X13、X14、X15、X16、X17、X18、X25、X26、X27 |
| [G13 GNB 试扩](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G13)　GNB 动态扩容机制 | 需要开发 | G07 训练器、G11 缺口诊断、G12 表征与梯度、G18 调度与恢复 | H4、X19 按需复查 H2 | X18、X19、X20 |
| [G14 持续学习](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G14)　持续学习与记忆回放 | 需要开发 | G07 训练器、G08 知识材料、G10 评分与盲测、G12 表征与梯度。按需采用 G13 GNB 试扩 | H5 | X21、X22、X23、X24、X25、X26 |
| [G15 残差预测](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G15)　Res-JEPA 训练效果预测器 | 需要开发 | G07 训练器、G12 表征与梯度 | 无新增 | X27、X28、X42 |
| [G16 RSI 选优](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G16)　RSI 自主循环优化系统 | 需要开发 | 知识线 G11 缺口诊断、G14 持续学习、G18 调度与恢复、G20 分派与复核。按需采用 G15 残差预测。算子线 G17 算子工具链、G19 预算与判据 | H6、H8 | X29、X30、X31、X32、X39、X40、X43、X44、X45、X46 |
| [G17 算子工具链](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G17)　算子分析、生成、编译及验算 | 需要开发 | G04 基座与探针、G19 预算与判据 | H7、H8 | X33、X34、X35、X36、X37、X38、X39、X40、X41、X42、X43、X44、X45、X46 |
| [G18 调度与恢复](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G18)　实验调度、异常恢复与自动回滚 | 直接复用、需要开发 | G20 分派与复核 | H2、H4、H5、H6、H8 | X01、X05、X18、X19、X20、X26、X29、X32、X38、X40、X41、X44、X45 |
| [G19 预算与判据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G19)　实验验收标准与资源预算 | 直接复用、定参数 | 可先准备 | H1、H2、H3、H4、H5、H6、H7、H8 | X01、X05、X06、X09、X10、X12、X17、X18、X25、X26、X32、X33、X35、X38、X40、X41、X42、X43、X44、X45、X46 |
| [G20 分派与复核](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G20)　AI 任务分派与人工检查机制 | 直接复用、需要开发 | 可先准备 | H1、H2、H3、H4、H5、H6、H7、H8 | X01、X05、X06、X18、X26、X32、X35、X40、X43、X45、X46 |

## 46 组实验各自需要什么

| 组别 | 流程 | 关联缺口 | 准备范围 | 证据要求 | 人工 |
|---|---|---|---|---|---|
| [X01 基座复现](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X01) | 01 | G20、G19、G18、G01、G02、G03、G04、G08 | 目标机清单、只读模型快照和 tokenizer、精度、固定前缀、独立旧题小样、限额及三种探针状态。 | H1 后短前向可复现。卸载探针后对齐，保存耗时和峰值。 | H1 加载前 |
| [X02 零值接入](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X02) | 02 | G04、G05、G06 | 按真实层名挂载可卸载分支。分开实现关分支、输出投影置零、门控置零和裸模型。 | 逐层对齐激活与输出。记录首个偏离层和冻结权重指纹。 | 无新增 |
| [X03 因果缓存](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X03) | 02 | G04、G06 | 成对构造同前缀异后缀样本。分别检查卷积状态、注意力缓存、重置、整段与逐词解码。 | 换未来答案不得影响前缀。全序列与缓存对齐到每个位置。 | 无新增 |
| [X04 有效更新](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X04) | 02 | G06、G07、G08、G12 | 先准备不含正式开发题的工程小样。导出 LoRA 因子及缩放值、门控后写回、前后参数和梯度。 | 先看输出，再看内部更新。若持续为零，排查双零初始化。冻结参数不可变。 | 无新增 |
| [X05 恢复验证](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X05) | 02 | G05、G06、G12、G18、G07、G19、G20 | 把模型分支、路由、优化器、随机状态、数据游标和配置一起保存，写独立进程恢复测试。 | 不中断和重开进程后的下一步对齐。卸载分支复原父版后交 H2。 | H2 恢复后 |
| [X06 题单隔离](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X06) | 03 | G08、G09、G10、G11、G19、G20 | 确定一章有出处的材料，标注事实、先修、答案、反例和歧义。提供独立切分脚本、评分器及保管者。 | 已知对错判定正确。按概念与第二跳事实查污染，H3 前封存。 | H3 放题前 |
| [X07 发现缺口](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X07) | 03 | G08、G09、G10、G11 | 统一抽查题数。补随机、错题、沿先修三种抽样，准备隐蔽错标、缺先修及漏报抽检样本。 | 按独立复核真值报告命中与漏报。真值不足只报确认数。 | 无新增 |
| [X08 分步调用](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X08) | 07 | G10、G11 | 替换站点题为真实两跳材料，接入 350M 作答。单步、自答传递、等词元、给对、给错分开跑。 | 保存答对两个单步的分母及条件正确率。保留干预日志，07 记 pre_only。 | 无新增 |
| [X09 课程筛选](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X09) | 04 | G07、G08、G11、G19 | 准备均匀、补先修、改写、组合反例四套采样。统一训练词元、父快照和重置逻辑，加不更新参照。 | 开发集选课。记录样本顺序、失败成本与动作前后状态，供 X27 使用。 | 无新增 |
| [X10 预测收益](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X10) | 04 | G05、G06、G07、G12、G19 | 明确读写层、预测目标、编码器更新方式、掩码、梯度截断、LoRA 秩和 λ。实现可重置的四组对照。 | 同时比较普通 LoRA 和同构 λ 为零。无闭卷增益时不认定知识提升。 | 无新增 |
| [X11 写回对照](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X11) | 07 | G06、G11、G12 | 从同一候选关教师、关检索，切换关写回、真写回、乱序、幅度变化、等范数错配。 | 按题号配对 X08。记录 precheck_ref，补齐 07 后测。错配同样有效时查旁路。 | 无新增 |
| [X12 表征健康](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X12) | 05 | G07、G10、G12、G19 | 准备固定掩码、独立复测概念、旧题和新学习批次。锁定噪声、有效增益、旧题上限和配对种子。 | 逐种子核对表征、可塑性、旧题与成本。只提名继续验证的候选。 | 无新增 |
| [X13 接口转换](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X13) | 07 | G06、G11、G12 | 准备已对齐词典或仅用训练材料制作的原型、窄读出器和等幅错配原型。 | 原型真实对齐且错配失效才支持接口贡献。无法对齐就跳过映射。 | 无新增 |
| [X14 两侧调参](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X14) | 04 | G07、G12 | 保存两侧更新日志与同尺度调参器。X04 故障先在接入阶段排除，X10 有候选后再做四组归因。 | 前、后、同时调与不调等预算对比。恢复后重测 X10–X12。 | 无新增 |
| [X15 退化修复](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X15) | 05 | G05、G07、G12 | 准备正常与退化检查点、可训练编码路径，以及原目标、加 SIGReg、再加 SADL 的对照。 | 预防和恢复分开统计。只在表征与任务都改善时保留。完全冻结时只监测。 | 无新增 |
| [X16 共享对照](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X16) | 08 | G05、G06、G12 | 为两处接入提供共享及独立路径，核对转换是否对齐。记录参数、调用次数和激活成本。 | 分别做同宽和同参数量比较。无合法转换时仅做共享对照。 | 无新增 |
| [X17 固定调优](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X17) | 08 | G07、G12、G19 | 补固定版对称调参、延长训练对照、独立开发分区与预先声明的平台期判据。 | 边界最优需扩搜或标未知。固定版恢复时可直达 X21。 | 无新增 |
| [X18 容量诊断](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X18) | 09 | G11、G12、G13、G18、G19、G20 | 建立七类隐藏故障和独立标签。补固定版停滞、基础故障排除、复用不足等六项判断证据。 | 先封存诊断再揭晓。H4 未确认，保持固定容量。 | H4 试扩前 |
| [X19 增宽插块](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X19) | 09 | G05、G06、G13、G18 | 实现兼容增宽、插块与状态迁移。准备隔离副本、固定位置、随机位置和固定续训对照。 | H4 范围内先重做 X02–X05，复查 H2，再比较净增益与代价。 | 改变位置或冻结范围，重做 X02–X05 并复核 H2。 |
| [X20 试扩回滚](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X20) | 09 | G13、G18 | 抽取已提名和未提名案例做受控试扩。在副本上中断，记录路由、优化器、随机状态与游标恢复。 | 恢复失败撤销候选。未抽查未提名案例时，漏扩率未知。 | 无新增 |
| [X21 跨章迁移](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X21) | 10 | G08、G10、G14 | 锁定 X12 固定候选或合格的重调、试扩版本。准备相关先修、等量无关、跳过先修及同一目标章。 | 比较迁移并计入先修成本。位置互换后仍有收益才支持复用。 | 无新增 |
| [X22 预测跨度](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X22) | 10 | G05、G14 | 有多跨度预测器时配置短距和分层跨度，给每个预测块加单独禁用开关。 | 按距离报告贡献。无多跨度实现可从 X21 直接转 X23。 | 无新增 |
| [X23 遗忘回放](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X23) | 10 | G08、G14 | 按顺序准备三章、事实修订时间、旧题锚点、回放池和延迟复测时间表。 | 无回放和回放总词元一致。逐章记录最坏退步，已纠正事实单列。 | 无新增 |
| [X24 协同增益](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X24) | 11 | G07、G14 | 准备相同初始化下的纯 LoRA、加 JEPA、加回放、两者合用，回放占用原预算。 | 四组均有终点。分别报告交互效应和相对最强单项的净收益。 | 无新增 |
| [X25 重调复验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X25) | 11 | G07、G12、G14、G19 | 给四组预留同次数、同总成本重调。记录实际展开的超参和未见概念。 | 如果重调消除优势，不将收益归因于结构。区间过宽则结论待定。 | 无新增 |
| [X26 学生验收](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X26) | 11 | G07、G10、G12、G14、G18、G08、G19、G20 | 封存学生候选、父版、最强固定版和一次性盲题。安排独立揭晓与异进程恢复。 | 未见关系、旧能力、成本和恢复都达标才提交 H5，保留回退清单。 | H5 升级前 |
| [X27 残差预测](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X27) | 06 | G07、G12、G15 | 跨父版本收集动作前状态、动作、后状态、测得收益和完整成本。按父轨迹与概念留出。 | 直接与残差预测分别开关变化监督，补不变预测和回归。无独立留出则用固定规则。 | 无新增 |
| [X28 选课收益](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X28) | 06 | G10、G15 | 准备能全部跑完的候选池和不更新选项。封存各方法排序，再实测同一批动作。 | 只对已完整测量的池算选错损失。预测误差下降本身不够。 | 无新增 |
| [X29 早停回放](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X29) | 12 | G16、G18 | 收集完整学习曲线。对拟早停组抽样跑到终点并记录抽取概率，保存取消原因。 | 估计误杀好方案的代价。未完成的记录不能填终点，仅在探索分支考虑启用。 | 无新增 |
| [X30 测题选优](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X30) | 12 | G08、G10、G16 | 把普通与角色专测选题接入未见概念族，给策略留独立题。封存选项后再取评测汇总。 | 固定选择也全中时，不能据此证明策略进步。 | 无新增 |
| [X31 自主补缺](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X31) | 12 | G11、G16 | 建立固定课程、旧规则、只加历史、只改一项规则四组。共享任务流与学生，允许不更新。 | 计入诊断、提案、失败和复测。未胜过固定及旧策略则不换。 | 无新增 |
| [X32 多轮验收](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X32) | 12 | G10、G11、G16、G18、G19、G20 | 提供跨轮索引、不同父快照及新概念族，保留每轮选择时点、延迟复测与回退演练。 | 至少五个有效轮次后再判断趋势。H6 前不得扩大自主范围。 | H6 换策略前 |
| [X33 推理基准](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X33) | 13 | G01、G04、G17、G19 | 锁定设备、推理后端、精度、缓存、批量、短长输入和参考输出。分开计预填充与逐词解码。 | 关闭分析器后交替计时，记录预热、噪声、时延分位数和设备状态。 | 无新增 |
| [X34 关键路径](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X34) | 13 | G17 | 接分析器及依赖图，映射真实算子、访存、复制、等待和重叠。保存有无分析器的对照。 | 能反复定位到整图关键路径。局部调用次数无法代替整图收益。 | 无新增 |
| [X35 生成校验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X35) | 14 | G17、G19、G20 | 锁定参考实现和容限，准备隔离编译、超时停止、非整除形状、步长、异常值与同步测试。 | H7 后编译新实现。任何必测项错误即淘汰，失败成本保留。 | H7 编译前 |
| [X36 内核改写](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X36) | 14 | G17 | 固定调度，准备可单独切换的切片、归约或融合候选及交替计时程序。 | 仅对数值合格者排序。局部加速需到 X38 复测。 | 无新增 |
| [X37 并行时机](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X37) | 14 | G17 | 固定内核，准备依赖检查、执行顺序、Gate 与 Up 启动时差、同步和竞争测试。 | 分别识别顺序、并行与合用效果。越过原批准范围需复核 H7。 | 并发或依赖超出原范围时先复核 H7。 |
| [X38 整模复测](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X38) | 14 | G17、G18、G19 | 接入 X36 或 X37 合格候选，建立参考切回开关、长上下文、旧形状、缓存和质量回归。 | 组合路径需复验。整模收益过噪声且 P95、数值和资源合格才提名。 | 无新增 |
| [X39 方案排序](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X39) | 15 | G16、G17 | 按设备、形状、布局、内核、正确性、代价和失败落库，训练排序器，按算子族及形状留出。 | 与标准库、搜索、旧策略及未训练 350M 等成本比较，纳入失败编译和调优。 | 无新增 |
| [X40 跨模型复用](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X40) | 15 | G16、G17、G18、G19、G20 | 保留未见形状和算子族。跨模型需另一完整模型、可比负载、参考实现、目标白名单和回退入口。 | 仅有一个模型只报形状迁移。每个目标重新验算与计时，H8 前不改默认。 | H8 默认启用前 |
| [X41 仿真迁移](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X41) | 14 | G17、G18、G19 | 仿真器或参考函数、可追溯的原始计时与预先封存的形状划分。 | 核对来源、轨迹族和种子。合成样本不能成为真机速度标签。 | 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。 |
| [X42 三向监督](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X42) | 14 | G07、G15、G17、G19 | 准备操作差异、目标登记时间、两臂凭据、合法动作表、轨迹组键和切分清单。按 LEARN.md 核实 learn/plan.json。 | 同源改写不得跨集。反推可看后态，部署输入禁止后态、最终得分、候选编号和答案。 | 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。 |
| [X43 目标提案](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X43) | 15 | G16、G17、G19、G20 | 锁定数学参考、可用库、候选数与总时间、编译范围及目标。 | 每个候选有基线、父实现、规范化公式、形状约束、变换记录和验证凭据。 | 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。 |
| [X44 逐步复测](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X44) | 15 | G16、G17、G18、G19 | 准备最强简单基线、决策时间戳、噪声上限、单步动作、检查点、预算和停止条件。 | 同一起点比较，执行前封存各步计划。复测时间必须计入。 | 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。 |
| [X45 失败恢复](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X45) | 15 | G16、G17、G18、G19、G20 | 可逆故障样例、原版快照、恢复预算和未见故障族。 | 失败与修复成对留档，人工注入和自然失败分开计数。数值失败禁止测速。 | 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。 |
| [X46 共享策略](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X46) | 15 | G07、G16、G17、G19、G20 | 族级切分、参数与预算对齐记录、各任务参考和回退表。 | 先留出整个算子族，再做衍生。冻结后才能在未见形状和模型上检查。 | 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。 |

## 运行参数

前 10 项用于本轮建档，随后 9 项按阶段写入 limits。policies 按需填写，末两项为 limits 中的设计默认值。

| 配置 | 时点 | 默认 | 确定方法 |
|---|---|---|---|
| goal | 首轮建档 | 未填 | 写明本轮要验证的能力。建议先验证真实接入能否复现、撤销及恢复，再检验闭卷迁移。 |
| parent_version | 首轮建档 | 未填 | 用不可变版本和模型指纹。单有名称不足以定位本轮起点。 |
| data_revision | 首轮建档 | 未填 | 先登记工程小样和旧题版本。正式题单分开冻结，变更需留记录。 |
| code_revision | 首轮建档 | 未填 | 训练与评价入口的实际代码版本，含未提交差异。看板版本不能充当训练代码版本。 |
| environment | 首轮建档 | 未填 | 本次系统、设备、驱动、运行时、依赖、精度、模型路径清单的引用。 |
| executor | 首轮建档 | 未填 | 实际执行人或 AI 实例及授权范围，角色名不能代替已接单记录。 |
| evaluator | 首轮建档 | 未填 | 指定与执行者分离的评测者，隔离题单和评分权限。检查工具只比对填报值。 |
| target_metric | 首轮建档 | 未填 | 接入可选固定前缀最大差值。能力建议未见关系闭卷正确率。算子用预先选定的整模指标。 |
| budget_minutes | 首轮建档 | 未填 | 本轮总分钟上限，须大于零。包含准备、调参、失败、复验与恢复开销。 |
| stop_rule | 首轮建档 | 未填 | 约定超时、资源越限、非法更新、污染、数值异常和恢复失败的停止动作。 |
| peak_device_memory_mib | 模型加载前 | 未填 | 按目标机当前可用显存预留余量，单位 MiB。保留设备上限与真实峰值两列。 |
| training_cap_minutes | 短训前 | 未填 | 每轮允许训练的分钟上限。单独记录每臂词元、步数和实际分钟。现有脚本未主动限时。 |
| atol | 等价测试前 | 未填 | 按精度和输出尺度设置绝对容差。模型与算子需要不同阈值时分开登记。 |
| rtol | 等价测试前 | 未填 | 按精度和稳定基线设置相对容差。接近零的输出同时检查绝对误差。 |
| minimum_gain_pp | 能力比较前 | 未填 | 最小有用增益，单位百分点。看候选成绩前确定。 |
| noise_pp | 能力比较前 | 未填 | 同父版重复测量确定噪声上界，单位百分点。保留原始配对结果。 |
| max_old_drop_pp | 能力比较前 | 未填 | 旧能力最大允许下降，单位百分点，锁定旧题、聚合方式和最差章节。 |
| operator_timing_noise_ms | 算子排名前 | 未填 | 同配置交替实测校准计时噪声，单位毫秒。预填充与解码分别记录。 |
| max_p95_ms | 算子排名前 | 未填 | 目标负载的第 95 百分位延迟上限，单位毫秒。指明逐词还是请求级。 |
| policies | 按需登记 | 可空 | 首轮可空。做策略比较时记录旧规则、可选动作、版本和允许修改的范围。 |
| paired_seeds | 确认实验 | 17、29、43 | 默认建议的配对种子。核对实际初始化和采样顺序。记录有种子不代表完成配对复验。 |
| minimum_strategy_rounds | 策略判断 | 5 | 声称持续提升时至少需要的有效轮数。现有检查脚本另有固定五轮判断，单改配置不会同步修改检查。 |

## 按项交接

包内单项任务书位于 gaps/GNN.md。运行目录内的 gaps/GNN.json 按实验登记准备证据。复核只在实际 X 节点执行。

### G01　算力与训练设备

核实后复用　·　环境执行者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G01)。在交接包中运行 `python -B preflight.py G01`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- 可先准备

#### 可用基础

历史检测只能作为寻找可用设备的线索。

#### 要做的工作

列出目标设备、可用内存与显存、磁盘余量、共享占用和实际允许的负载。先只读盘点。

#### 完成证据

记录设备标识、可用余量、停止条件与测量时间。H1 前不压测，余量不足时缩短负载或另排时段。

#### 关联人工检查

H1 X01 加载前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X01 基座能否稳定复现　目标机清单、只读模型快照和 tokenizer、精度、固定前缀、独立旧题小样、限额及三种探针状态。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X01)
- X33 真实推理有多慢　锁定设备、推理后端、精度、缓存、批量、短长输入和参考输出。分开计预填充与逐词解码。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X33)

#### 交回

把每组的准备记录分别填入本轮 gaps/G01.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G01，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G01)


### G02　LFM2.5-350M 基座权重

核实后复用　·　基座执行者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G02)。在交接包中运行 `python -B preflight.py G02`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- 可先准备

#### 可用基础

优先定位现有 350M 权重副本，避免重复下载。

#### 要做的工作

与同一版本的配置、分词器及模型文件一并核对。建立只读父快照，确认来源和使用范围。

#### 完成证据

交回可重定位的版本、文件清单及指纹。任何一项缺失先记录，不能用别的模型替代。

#### 关联人工检查

H1 X01 加载前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X01 基座能否稳定复现　目标机清单、只读模型快照和 tokenizer、精度、固定前缀、独立旧题小样、限额及三种探针状态。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X01)

#### 交回

把每组的准备记录分别填入本轮 gaps/G02.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G02，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G02)


### G03　Python、CUDA、PyTorch 环境

核实后复用　·　环境执行者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G03)。在交接包中运行 `python -B preflight.py G03`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- G01 设备与算力

#### 可用基础

先检查已有解释器和运行时。其他机器或旧系统的检测记录只能用来定位。

#### 要做的工作

记录目标系统、驱动、框架、模型库、精度和设备映射。保留依赖快照，在独立目录补确实缺少的依赖。

#### 完成证据

环境清单能复建。H1 后用获准的短负载核验实际设备、类型及内存峰值。

#### 关联人工检查

H1 X01 加载前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X01 基座能否稳定复现　目标机清单、只读模型快照和 tokenizer、精度、固定前缀、独立旧题小样、限额及三种探针状态。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X01)

#### 交回

把每组的准备记录分别填入本轮 gaps/G03.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G03，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G03)


### G04　基座加载与内部状态读取

需要开发　·　基座执行者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G04)。在交接包中运行 `python -B preflight.py G04`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- G01 设备与算力、G02 基座权重、G03 运行环境、G19 预算与判据

#### 可用基础

优先接已有加载接口和模型配置，核对本机实际层名。

#### 要做的工作

先准备只读加载脚本和固定前缀。H1 后列出每层类型与形状，开、关、卸载探针，分别检查卷积状态和注意力缓存。

#### 完成证据

三种状态下输出差异在容限内。保留参考输出、缓存结构、峰值和耗时，再分派接入或算子基线。

#### 关联人工检查

H1 X01 加载前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X01 基座能否稳定复现　目标机清单、只读模型快照和 tokenizer、精度、固定前缀、独立旧题小样、限额及三种探针状态。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X01)
- X02 空模块能否无损接入　按真实层名挂载可卸载分支。分开实现关分支、输出投影置零、门控置零和裸模型。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X02)
- X03 排除偷看答案和缓存错误　成对构造同前缀异后缀样本。分别检查卷积状态、注意力缓存、重置、整段与逐词解码。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X03)
- X33 真实推理有多慢　锁定设备、推理后端、精度、缓存、批量、短长输入和参考输出。分开计预填充与逐词解码。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X33)

#### 交回

把每组的准备记录分别填入本轮 gaps/G04.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G04，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G04)


### G05　JEPA 模块架构代码

需要开发　·　模型接入 AI

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G05)。在交接包中运行 `python -B preflight.py G05`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- G04 基座与探针

#### 可用基础

复用已核实的模块接口和已有张量操作。

#### 要做的工作

定义上下文、预测目标、表示维度、预测头、目标更新规则和输出开关。X02 只需可关断的空块，X10 才需要完整预测路径。

#### 完成证据

形状与权限符合接口。分别验证输出投影或门控单独置零，写回开启后能出现有效梯度。

#### 关联人工检查

H2 X05 恢复后。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X02 空模块能否无损接入　按真实层名挂载可卸载分支。分开实现关分支、输出投影置零、门控置零和裸模型。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X02)
- X05 能否恢复并继续同一步　把模型分支、路由、优化器、随机状态、数据游标和配置一起保存，写独立进程恢复测试。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X05)
- X10 预测训练是否胜过普通微调　明确读写层、预测目标、编码器更新方式、掩码、梯度截断、LoRA 秩和 λ。实现可重置的四组对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X10)
- X15 如何预防或修复表征退化　准备正常与退化检查点、可训练编码路径，以及原目标、加 SIGReg、再加 SADL 的对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X15)
- X16 共享模块和转换接口谁起作用　为两处接入提供共享及独立路径，核对转换是否对齐。记录参数、调用次数和激活成本。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X16)
- X19 增宽或插块是否值得　实现兼容增宽、插块与状态迁移。准备隔离副本、固定位置、随机位置和固定续训对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X19)
- X22 远距离预测是否有用　有多跨度预测器时配置短距和分层跨度，给每个预测块加单独禁用开关。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X22)

#### 交回

把每组的准备记录分别填入本轮 gaps/G05.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G05，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G05)


### G06　JEPA 与冻结权重直接连接

需要开发　·　模型接入 AI

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G06)。在交接包中运行 `python -B preflight.py G06`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- G04 基座与探针、G05 JEPA 模块

#### 可用基础

用 X01 的真实层表选择挂接点，保留原始前向。

#### 要做的工作

在冻结主干内部读出并写回残差。只开放白名单参数，检查因果掩码、缓存连续性与卸载路径。

#### 完成证据

固定前缀不受后缀影响。基础权重指纹保持不变。卸载后还原输出，新进程能恢复下一步。

#### 关联人工检查

H2 X05 恢复后。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X02 空模块能否无损接入　按真实层名挂载可卸载分支。分开实现关分支、输出投影置零、门控置零和裸模型。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X02)
- X03 排除偷看答案和缓存错误　成对构造同前缀异后缀样本。分别检查卷积状态、注意力缓存、重置、整段与逐词解码。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X03)
- X04 确认梯度变成实际更新　先准备不含正式开发题的工程小样。导出 LoRA 因子及缩放值、门控后写回、前后参数和梯度。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X04)
- X05 能否恢复并继续同一步　把模型分支、路由、优化器、随机状态、数据游标和配置一起保存，写独立进程恢复测试。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X05)
- X10 预测训练是否胜过普通微调　明确读写层、预测目标、编码器更新方式、掩码、梯度截断、LoRA 秩和 λ。实现可重置的四组对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X10)
- X11 模型是否真的使用预测写回　从同一候选关教师、关检索，切换关写回、真写回、乱序、幅度变化、等范数错配。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X11)
- X13 换一种表达能否恢复传递　准备已对齐词典或仅用训练材料制作的原型、窄读出器和等幅错配原型。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X13)
- X16 共享模块和转换接口谁起作用　为两处接入提供共享及独立路径，核对转换是否对齐。记录参数、调用次数和激活成本。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X16)
- X19 增宽或插块是否值得　实现兼容增宽、插块与状态迁移。准备隔离副本、固定位置、随机位置和固定续训对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X19)

#### 交回

把每组的准备记录分别填入本轮 gaps/G06.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G06，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G06)


### G07　训练框架与优化器

需要开发　·　训练执行者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G07)。在交接包中运行 `python -B preflight.py G07`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- G06 冻结层连接、G18 调度与恢复、G19 预算与判据

#### 可用基础

先核实既有优化器与适配器实现，检查参数分组。

#### 要做的工作

X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。

#### 完成证据

同一父版独立起跑，登记实际种子、数据顺序、训练词元及全部成本。关损失对照与最强普通分支齐全。

#### 关联人工检查

H2 X05 恢复后、H5 X26 升级前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X04 确认梯度变成实际更新　先准备不含正式开发题的工程小样。导出 LoRA 因子及缩放值、门控后写回、前后参数和梯度。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X04)
- X05 能否恢复并继续同一步　把模型分支、路由、优化器、随机状态、数据游标和配置一起保存，写独立进程恢复测试。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X05)
- X09 哪类练习最值得短训　准备均匀、补先修、改写、组合反例四套采样。统一训练词元、父快照和重置逻辑，加不更新参照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X09)
- X10 预测训练是否胜过普通微调　明确读写层、预测目标、编码器更新方式、掩码、梯度截断、LoRA 秩和 λ。实现可重置的四组对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X10)
- X12 增益能否复现且表征健康　准备固定掩码、独立复测概念、旧题和新学习批次。锁定噪声、有效增益、旧题上限和配对种子。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X12)
- X14 是哪一侧没学动　保存两侧更新日志与同尺度调参器。X04 故障先在接入阶段排除，X10 有候选后再做四组归因。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X14)
- X15 如何预防或修复表征退化　准备正常与退化检查点、可训练编码路径，以及原目标、加 SIGReg、再加 SADL 的对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X15)
- X17 固定容量是否还有余地　补固定版对称调参、延长训练对照、独立开发分区与预先声明的平台期判据。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X17)
- X24 JEPA 和回放能否互补　准备相同初始化下的纯 LoRA、加 JEPA、加回放、两者合用，回放占用原预算。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X24)
- X25 删项重调后优势还在吗　给四组预留同次数、同总成本重调。记录实际展开的超参和未见概念。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X25)
- X26 是否可以升级学生模型　封存学生候选、父版、最强固定版和一次性盲题。安排独立揭晓与异进程恢复。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X26)
- X27 残差预测能否更准　跨父版本收集动作前状态、动作、后状态、测得收益和完整成本。按父轨迹与概念留出。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X27)
- X42 同一条轨迹能否学会预测、反推和按目标提案　准备操作差异、目标登记时间、两臂凭据、合法动作表、轨迹组键和切分清单。按 LEARN.md 核实 learn/plan.json。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X42)
- X46 共享策略能否跨算子族复用　族级切分、参数与预算对齐记录、各任务参考和回退表。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X46)

#### 交回

把每组的准备记录分别填入本轮 gaps/G07.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G07，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G07)


### G08　真实知识训练数据集

补数据　·　数据负责人

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G08)。在交接包中运行 `python -B preflight.py G08`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- 可先准备

#### 可用基础

已公开站点题可演练切分，正式数据须另备。

#### 要做的工作

X01 先准备旧题锚点，X04 另设独立工程小样。正式材料按出处、概念与第二步事实拆开，准备先修、反例、修订记录与留出题。

#### 完成证据

工程样本与正式评测隔离，禁用交叉为零。标出每个版本的保管者和可见范围。

#### 关联人工检查

H3 X06 放题前、H5 X26 升级前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X01 基座能否稳定复现　目标机清单、只读模型快照和 tokenizer、精度、固定前缀、独立旧题小样、限额及三种探针状态。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X01)
- X04 确认梯度变成实际更新　先准备不含正式开发题的工程小样。导出 LoRA 因子及缩放值、门控后写回、前后参数和梯度。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X04)
- X06 验证题单和评分器　确定一章有出处的材料，标注事实、先修、答案、反例和歧义。提供独立切分脚本、评分器及保管者。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X06)
- X07 模型能否主动找出真缺口　统一抽查题数。补随机、错题、沿先修三种抽样，准备隐蔽错标、缺先修及漏报抽检样本。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X07)
- X09 哪类练习最值得短训　准备均匀、补先修、改写、组合反例四套采样。统一训练词元、父快照和重置逻辑，加不更新参照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X09)
- X21 先修学习是否促进跨章迁移　锁定 X12 固定候选或合格的重调、试扩版本。准备相关先修、等量无关、跳过先修及同一目标章。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X21)
- X23 学新知识会忘掉哪一章　按顺序准备三章、事实修订时间、旧题锚点、回放池和延迟复测时间表。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X23)
- X26 是否可以升级学生模型　封存学生候选、父版、最强固定版和一次性盲题。安排独立揭晓与异进程恢复。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X26)
- X30 怎样的测试题更能选对方案　把普通与角色专测选题接入未见概念族，给策略留独立题。封存选项后再取评测汇总。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X30)

#### 交回

把每组的准备记录分别填入本轮 gaps/G08.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G08，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G08)


### G09　LLM 教师与自动出题系统

需要开发　·　出题执行者与独立审题者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G09)。在交接包中运行 `python -B preflight.py G09`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- G08 知识材料

#### 可用基础

可先用人工审定的固定题单建立基线。自动出题需独立核对。

#### 要做的工作

固定教师或出题入口、提示版本和可见材料。为每问保留出处、标准答案与反例，独立复答，剔除歧义和捷径。

#### 完成证据

有来源可追踪的审题记录。若用固定题单，明确未验证自动出题，教师不接触验收答案。

#### 关联人工检查

H3 X06 放题前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X06 验证题单和评分器　确定一章有出处的材料，标注事实、先修、答案、反例和歧义。提供独立切分脚本、评分器及保管者。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X06)
- X07 模型能否主动找出真缺口　统一抽查题数。补随机、错题、沿先修三种抽样，准备隐蔽错标、缺先修及漏报抽检样本。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X07)

#### 交回

把每组的准备记录分别填入本轮 gaps/G09.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G09，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G09)


### G10　独立评分与盲测系统

直接复用 · 需要开发　·　独立评测者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G10)。在交接包中运行 `python -B preflight.py G10`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- G08 知识材料、G20 分派与复核

#### 可用基础

包内 tools/two-hop/station.py test 可直接核对样例评分。公开站点题只供演练。核查题源和盲测分母，参考 EVIDENCE.md。

#### 要做的工作

为真实任务补独立评分器、分区去重、答案隔离与一次性揭晓。先用已知对错和歧义样本测评分，再封存候选。

#### 完成证据

留原始分母、概念簇、划分清单与揭晓时间。教师和提案者只看允许的汇总。

#### 关联人工检查

H3 X06 放题前、H5 X26 升级前、H6 X32 换策略前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X06 验证题单和评分器　确定一章有出处的材料，标注事实、先修、答案、反例和歧义。提供独立切分脚本、评分器及保管者。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X06)
- X07 模型能否主动找出真缺口　统一抽查题数。补随机、错题、沿先修三种抽样，准备隐蔽错标、缺先修及漏报抽检样本。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X07)
- X08 分清不会、取不出和传不过去　替换站点题为真实两跳材料，接入 350M 作答。单步、自答传递、等词元、给对、给错分开跑。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X08)
- X12 增益能否复现且表征健康　准备固定掩码、独立复测概念、旧题和新学习批次。锁定噪声、有效增益、旧题上限和配对种子。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X12)
- X21 先修学习是否促进跨章迁移　锁定 X12 固定候选或合格的重调、试扩版本。准备相关先修、等量无关、跳过先修及同一目标章。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X21)
- X26 是否可以升级学生模型　封存学生候选、父版、最强固定版和一次性盲题。安排独立揭晓与异进程恢复。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X26)
- X28 预测更准能否选得更好　准备能全部跑完的候选池和不更新选项。封存各方法排序，再实测同一批动作。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X28)
- X30 怎样的测试题更能选对方案　把普通与角色专测选题接入未见概念族，给策略留独立题。封存选项后再取评测汇总。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X30)
- X32 能否跨轮持续变好　提供跨轮索引、不同父快照及新概念族，保留每轮选择时点、延迟复测与回退演练。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X32)

#### 交回

把每组的准备记录分别填入本轮 gaps/G10.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G10，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G10)


### G11　自主知识缺口发现系统

需要开发　·　诊断执行者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G11)。在交接包中运行 `python -B preflight.py G11`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- G10 评分与盲测

#### 可用基础

复用两跳任务的单步、合问、自答与错配对照设计。

#### 要做的工作

锁定已审题单，比较随机、错题与先修追问。抽检未触发项。X08 分辨不会、取不出和传不过去，X11 复测写回。

#### 完成证据

保留可复核缺口和漏报抽检。无真值只报确认数，分母为零写不可判，材料错误单独归档。

#### 关联人工检查

H3 X06 放题前、H6 X32 换策略前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X06 验证题单和评分器　确定一章有出处的材料，标注事实、先修、答案、反例和歧义。提供独立切分脚本、评分器及保管者。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X06)
- X07 模型能否主动找出真缺口　统一抽查题数。补随机、错题、沿先修三种抽样，准备隐蔽错标、缺先修及漏报抽检样本。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X07)
- X08 分清不会、取不出和传不过去　替换站点题为真实两跳材料，接入 350M 作答。单步、自答传递、等词元、给对、给错分开跑。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X08)
- X09 哪类练习最值得短训　准备均匀、补先修、改写、组合反例四套采样。统一训练词元、父快照和重置逻辑，加不更新参照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X09)
- X11 模型是否真的使用预测写回　从同一候选关教师、关检索，切换关写回、真写回、乱序、幅度变化、等范数错配。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X11)
- X13 换一种表达能否恢复传递　准备已对齐词典或仅用训练材料制作的原型、窄读出器和等幅错配原型。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X13)
- X18 扩容判断会不会误报　建立七类隐藏故障和独立标签。补固定版停滞、基础故障排除、复用不足等六项判断证据。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X18)
- X31 自主补缺是否胜过固定课程　建立固定课程、旧规则、只加历史、只改一项规则四组。共享任务流与学生，允许不更新。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X31)
- X32 能否跨轮持续变好　提供跨轮索引、不同父快照及新概念族，保留每轮选择时点、延迟复测与回退演练。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X32)

#### 交回

把每组的准备记录分别填入本轮 gaps/G11.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G11，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G11)


### G12　表征健康与梯度监测

直接复用 · 需要开发　·　诊断执行者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G12)。在交接包中运行 `python -B preflight.py G12`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- G06 冻结层连接

#### 可用基础

包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。

#### 要做的工作

接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。

#### 完成证据

确认更新只落在允许参数。逐种子报告能力、表征和旧题变化，不能以辅助损失下降替代知识收益。

#### 关联人工检查

H2 X05 恢复后、H5 X26 升级前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X04 确认梯度变成实际更新　先准备不含正式开发题的工程小样。导出 LoRA 因子及缩放值、门控后写回、前后参数和梯度。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X04)
- X05 能否恢复并继续同一步　把模型分支、路由、优化器、随机状态、数据游标和配置一起保存，写独立进程恢复测试。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X05)
- X10 预测训练是否胜过普通微调　明确读写层、预测目标、编码器更新方式、掩码、梯度截断、LoRA 秩和 λ。实现可重置的四组对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X10)
- X11 模型是否真的使用预测写回　从同一候选关教师、关检索，切换关写回、真写回、乱序、幅度变化、等范数错配。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X11)
- X12 增益能否复现且表征健康　准备固定掩码、独立复测概念、旧题和新学习批次。锁定噪声、有效增益、旧题上限和配对种子。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X12)
- X13 换一种表达能否恢复传递　准备已对齐词典或仅用训练材料制作的原型、窄读出器和等幅错配原型。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X13)
- X14 是哪一侧没学动　保存两侧更新日志与同尺度调参器。X04 故障先在接入阶段排除，X10 有候选后再做四组归因。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X14)
- X15 如何预防或修复表征退化　准备正常与退化检查点、可训练编码路径，以及原目标、加 SIGReg、再加 SADL 的对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X15)
- X16 共享模块和转换接口谁起作用　为两处接入提供共享及独立路径，核对转换是否对齐。记录参数、调用次数和激活成本。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X16)
- X17 固定容量是否还有余地　补固定版对称调参、延长训练对照、独立开发分区与预先声明的平台期判据。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X17)
- X18 扩容判断会不会误报　建立七类隐藏故障和独立标签。补固定版停滞、基础故障排除、复用不足等六项判断证据。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X18)
- X25 删项重调后优势还在吗　给四组预留同次数、同总成本重调。记录实际展开的超参和未见概念。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X25)
- X26 是否可以升级学生模型　封存学生候选、父版、最强固定版和一次性盲题。安排独立揭晓与异进程恢复。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X26)
- X27 残差预测能否更准　跨父版本收集动作前状态、动作、后状态、测得收益和完整成本。按父轨迹与概念留出。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X27)

#### 交回

把每组的准备记录分别填入本轮 gaps/G12.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G12，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G12)


### G13　GNB 动态扩容机制

需要开发　·　结构实验与独立恢复者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G13)。在交接包中运行 `python -B preflight.py G13`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- X18 起按需　G07 训练器、G11 缺口诊断、G12 表征与梯度、G18 调度与恢复

#### 可用基础

先测共享、转换接口和固定版调参。若已恢复，跳过扩容。

#### 要做的工作

最佳固定容量多次停滞才做 X18。H4 后只在隔离副本增宽或插块。接入变化时重做 X02–X05 并复查 H2。

#### 完成证据

保留盲放故障诊断、固定版对照、提名与漏扩样本、完整回滚。缺证据就保留固定版。

#### 关联人工检查

H4 X18 试扩前、X19 改接入时复查 H2。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X18 扩容判断会不会误报　建立七类隐藏故障和独立标签。补固定版停滞、基础故障排除、复用不足等六项判断证据。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X18)
- X19 增宽或插块是否值得　实现兼容增宽、插块与状态迁移。准备隔离副本、固定位置、随机位置和固定续训对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X19)
- X20 扩错能否回退，漏扩能否发现　抽取已提名和未提名案例做受控试扩。在副本上中断，记录路由、优化器、随机状态与游标恢复。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X20)

#### 交回

把每组的准备记录分别填入本轮 gaps/G13.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G13，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G13)


### G14　持续学习与记忆回放

需要开发　·　持续学习执行者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G14)。在交接包中运行 `python -B preflight.py G14`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- G07 训练器、G08 知识材料、G10 评分与盲测、G12 表征与梯度。按需采用 G13 GNB 试扩

#### 可用基础

X12 固定候选合格即可开始。采用复用或试扩版时另附 X17 或 X20。

#### 要做的工作

准备跨章任务流、时间戳、回放容量和延迟复测点。比较无回放、回放与 JEPA 组合，统一总词元并等额重调。

#### 完成证据

报告迁移、最差旧章退步与事实修订。X26 由独立评测者验收，H5 前不升级学生。

#### 关联人工检查

H5 X26 升级前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X21 先修学习是否促进跨章迁移　锁定 X12 固定候选或合格的重调、试扩版本。准备相关先修、等量无关、跳过先修及同一目标章。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X21)
- X22 远距离预测是否有用　有多跨度预测器时配置短距和分层跨度，给每个预测块加单独禁用开关。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X22)
- X23 学新知识会忘掉哪一章　按顺序准备三章、事实修订时间、旧题锚点、回放池和延迟复测时间表。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X23)
- X24 JEPA 和回放能否互补　准备相同初始化下的纯 LoRA、加 JEPA、加回放、两者合用，回放占用原预算。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X24)
- X25 删项重调后优势还在吗　给四组预留同次数、同总成本重调。记录实际展开的超参和未见概念。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X25)
- X26 是否可以升级学生模型　封存学生候选、父版、最强固定版和一次性盲题。安排独立揭晓与异进程恢复。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X26)

#### 交回

把每组的准备记录分别填入本轮 gaps/G14.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G14，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G14)


### G15　Res-JEPA 训练效果预测器

需要开发　·　预测器执行者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G15)。在交接包中运行 `python -B preflight.py G15`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- X27 起按需　G07 训练器、G12 表征与梯度

#### 可用基础

复用 X09–X10 的动作记录格式。外部经验不能充当本项目的状态与收益标签。 演练的延迟变化预测仅是标量代理，仍需验证 350M 的潜状态差。

#### 要做的工作

从首次短训留存父版、动作前后状态及成本。多父版本齐全后按轨迹留出，比较直接和残差预测，先封存排名再测完整候选池。

#### 完成证据

同成本选错损失下降才采用。记录不足继续用固定规则，不阻断策略基线。

#### 关联人工检查

此项不新增人工节点。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X27 残差预测能否更准　跨父版本收集动作前状态、动作、后状态、测得收益和完整成本。按父轨迹与概念留出。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X27)
- X28 预测更准能否选得更好　准备能全部跑完的候选池和不更新选项。封存各方法排序，再实测同一批动作。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X28)
- X42 同一条轨迹能否学会预测、反推和按目标提案　准备操作差异、目标登记时间、两臂凭据、合法动作表、轨迹组键和切分清单。按 LEARN.md 核实 learn/plan.json。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X42)

#### 交回

把每组的准备记录分别填入本轮 gaps/G15.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G15，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G15)


### G16　RSI 自主循环优化系统

需要开发　·　策略执行者与独立评测者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G16)。在交接包中运行 `python -B preflight.py G16`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- 知识线 X29–X32　G11 缺口诊断、G14 持续学习、G18 调度与恢复、G20 分派与复核。按需采用 G15 残差预测
- 算子线 X39–X46　G17 算子工具链、G19 预算与判据。只需 X38 合格候选和真实成本，不要求学生升级或五轮训练策略记录。

#### 可用基础

复用包内两跳选优演练的比较方式。旧规则保留作对照。Cactus 偏好对用于判断练习。X39 的胜负须另取同协议、已复核的目标机实测。 决策工具能离线比较七种方案，未执行设备改写。

#### 要做的工作

训练线在 H5 后，用新任务流比较固定、旧策略、仅加历史和改决策四组。算子线另从 X38 的可行池训练排序器，彼此不互为前置。

#### 完成证据

训练策略至少五轮有效记录、延迟复测与回退后交 H6。算子策略只认独立实测与 H8，不能沿用 H6。

#### 关联人工检查

H6 X32 换策略前、H8 X40 默认启用前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X29 提前停训会漏掉多少好方案　收集完整学习曲线。对拟早停组抽样跑到终点并记录抽取概率，保存取消原因。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X29)
- X30 怎样的测试题更能选对方案　把普通与角色专测选题接入未见概念族，给策略留独立题。封存选项后再取评测汇总。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X30)
- X31 自主补缺是否胜过固定课程　建立固定课程、旧规则、只加历史、只改一项规则四组。共享任务流与学生，允许不更新。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X31)
- X32 能否跨轮持续变好　提供跨轮索引、不同父快照及新概念族，保留每轮选择时点、延迟复测与回退演练。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X32)
- X39 350M 能否学会挑选优化方案　按设备、形状、布局、内核、正确性、代价和失败落库，训练排序器，按算子族及形状留出。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X39)
- X40 换形状和换模型还能复用吗　保留未见形状和算子族。跨模型需另一完整模型、可比负载、参考实现、目标白名单和回退入口。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X40)
- X43 反推的改写能否生成更多可用实现　锁定数学参考、可用库、候选数与总时间、编译范围及目标。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X43)
- X44 每次改动后重新观察是否值得　准备最强简单基线、决策时间戳、噪声上限、单步动作、检查点、预算和停止条件。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X44)
- X45 算子失效后能否自主定位并修复　可逆故障样例、原版快照、恢复预算和未见故障族。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X45)
- X46 共享策略能否跨算子族复用　族级切分、参数与预算对齐记录、各任务参考和回退表。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X46)

#### 交回

把每组的准备记录分别填入本轮 gaps/G16.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G16，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G16)


### G17　算子分析、生成、编译及验算

需要开发　·　算子实现与独立性能评测者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G17)。在交接包中运行 `python -B preflight.py G17`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- G04 基座与探针、G19 预算与判据

#### 可用基础

优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。

#### 要做的工作

X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。

#### 完成证据

至少一个正确候选才做 X38。端到端增益过噪声，质量与尾延迟合格。跨模型需第二个真实模型，H8 前不改默认。

#### 关联人工检查

H7 X35 编译前、H8 X40 默认启用前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X33 真实推理有多慢　锁定设备、推理后端、精度、缓存、批量、短长输入和参考输出。分开计预填充与逐词解码。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X33)
- X34 哪些算子真正拖慢整图　接分析器及依赖图，映射真实算子、访存、复制、等待和重叠。保存有无分析器的对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X34)
- X35 自动生成的算子能否正确运行　锁定参考实现和容限，准备隔离编译、超时停止、非整除形状、步长、异常值与同步测试。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X35)
- X36 改写算子本身能省多少时间　固定调度，准备可单独切换的切片、归约或融合候选及交替计时程序。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X36)
- X37 执行顺序与并行时机各有多少收益　固定内核，准备依赖检查、执行顺序、Gate 与 Up 启动时差、同步和竞争测试。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X37)
- X38 局部提速能否转化为整模提速　接入 X36 或 X37 合格候选，建立参考切回开关、长上下文、旧形状、缓存和质量回归。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X38)
- X39 350M 能否学会挑选优化方案　按设备、形状、布局、内核、正确性、代价和失败落库，训练排序器，按算子族及形状留出。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X39)
- X40 换形状和换模型还能复用吗　保留未见形状和算子族。跨模型需另一完整模型、可比负载、参考实现、目标白名单和回退入口。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X40)
- X41 仿真练习能否减少真机试错　仿真器或参考函数、可追溯的原始计时与预先封存的形状划分。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X41)
- X42 同一条轨迹能否学会预测、反推和按目标提案　准备操作差异、目标登记时间、两臂凭据、合法动作表、轨迹组键和切分清单。按 LEARN.md 核实 learn/plan.json。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X42)
- X43 反推的改写能否生成更多可用实现　锁定数学参考、可用库、候选数与总时间、编译范围及目标。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X43)
- X44 每次改动后重新观察是否值得　准备最强简单基线、决策时间戳、噪声上限、单步动作、检查点、预算和停止条件。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X44)
- X45 算子失效后能否自主定位并修复　可逆故障样例、原版快照、恢复预算和未见故障族。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X45)
- X46 共享策略能否跨算子族复用　族级切分、参数与预算对齐记录、各任务参考和回退表。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X46)

#### 交回

把每组的准备记录分别填入本轮 gaps/G17.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G17，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G17)


### G18　实验调度、异常恢复与自动回滚

直接复用 · 需要开发　·　总控与恢复执行者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G18)。在交接包中运行 `python -B preflight.py G18`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- G20 分派与复核

#### 可用基础

包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。

#### 要做的工作

先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。

#### 完成证据

空任务可追踪。X05 必须在新进程重放下一步。每次试扩、换策略、换实现都独立演练回退。

#### 关联人工检查

H2 X05 恢复后、H4 X18 试扩前、H5 X26 升级前、H6 X32 换策略前、H8 X40 默认启用前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X01 基座能否稳定复现　目标机清单、只读模型快照和 tokenizer、精度、固定前缀、独立旧题小样、限额及三种探针状态。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X01)
- X05 能否恢复并继续同一步　把模型分支、路由、优化器、随机状态、数据游标和配置一起保存，写独立进程恢复测试。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X05)
- X18 扩容判断会不会误报　建立七类隐藏故障和独立标签。补固定版停滞、基础故障排除、复用不足等六项判断证据。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X18)
- X19 增宽或插块是否值得　实现兼容增宽、插块与状态迁移。准备隔离副本、固定位置、随机位置和固定续训对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X19)
- X20 扩错能否回退，漏扩能否发现　抽取已提名和未提名案例做受控试扩。在副本上中断，记录路由、优化器、随机状态与游标恢复。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X20)
- X26 是否可以升级学生模型　封存学生候选、父版、最强固定版和一次性盲题。安排独立揭晓与异进程恢复。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X26)
- X29 提前停训会漏掉多少好方案　收集完整学习曲线。对拟早停组抽样跑到终点并记录抽取概率，保存取消原因。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X29)
- X32 能否跨轮持续变好　提供跨轮索引、不同父快照及新概念族，保留每轮选择时点、延迟复测与回退演练。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X32)
- X38 局部提速能否转化为整模提速　接入 X36 或 X37 合格候选，建立参考切回开关、长上下文、旧形状、缓存和质量回归。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X38)
- X40 换形状和换模型还能复用吗　保留未见形状和算子族。跨模型需另一完整模型、可比负载、参考实现、目标白名单和回退入口。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X40)
- X41 仿真练习能否减少真机试错　仿真器或参考函数、可追溯的原始计时与预先封存的形状划分。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X41)
- X44 每次改动后重新观察是否值得　准备最强简单基线、决策时间戳、噪声上限、单步动作、检查点、预算和停止条件。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X44)
- X45 算子失效后能否自主定位并修复　可逆故障样例、原版快照、恢复预算和未见故障族。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X45)

#### 交回

把每组的准备记录分别填入本轮 gaps/G18.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G18，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G18)


### G19　实验验收标准与资源预算

直接复用 · 定参数　·　总控与研究负责人

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G19)。在交接包中运行 `python -B preflight.py G19`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- 可先准备

#### 可用基础

可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。

#### 要做的工作

明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。

#### 完成证据

列明指标单位、分母、限额和适用范围。缺阈值时只报告现象，不能将默认种子或轮次写成已完成。

#### 关联人工检查

H1 X01 加载前、H2 X05 恢复后、H3 X06 放题前、H4 X18 试扩前、H5 X26 升级前、H6 X32 换策略前、H7 X35 编译前、H8 X40 默认启用前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X01 基座能否稳定复现　目标机清单、只读模型快照和 tokenizer、精度、固定前缀、独立旧题小样、限额及三种探针状态。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X01)
- X05 能否恢复并继续同一步　把模型分支、路由、优化器、随机状态、数据游标和配置一起保存，写独立进程恢复测试。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X05)
- X06 验证题单和评分器　确定一章有出处的材料，标注事实、先修、答案、反例和歧义。提供独立切分脚本、评分器及保管者。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X06)
- X09 哪类练习最值得短训　准备均匀、补先修、改写、组合反例四套采样。统一训练词元、父快照和重置逻辑，加不更新参照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X09)
- X10 预测训练是否胜过普通微调　明确读写层、预测目标、编码器更新方式、掩码、梯度截断、LoRA 秩和 λ。实现可重置的四组对照。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X10)
- X12 增益能否复现且表征健康　准备固定掩码、独立复测概念、旧题和新学习批次。锁定噪声、有效增益、旧题上限和配对种子。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X12)
- X17 固定容量是否还有余地　补固定版对称调参、延长训练对照、独立开发分区与预先声明的平台期判据。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X17)
- X18 扩容判断会不会误报　建立七类隐藏故障和独立标签。补固定版停滞、基础故障排除、复用不足等六项判断证据。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X18)
- X25 删项重调后优势还在吗　给四组预留同次数、同总成本重调。记录实际展开的超参和未见概念。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X25)
- X26 是否可以升级学生模型　封存学生候选、父版、最强固定版和一次性盲题。安排独立揭晓与异进程恢复。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X26)
- X32 能否跨轮持续变好　提供跨轮索引、不同父快照及新概念族，保留每轮选择时点、延迟复测与回退演练。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X32)
- X33 真实推理有多慢　锁定设备、推理后端、精度、缓存、批量、短长输入和参考输出。分开计预填充与逐词解码。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X33)
- X35 自动生成的算子能否正确运行　锁定参考实现和容限，准备隔离编译、超时停止、非整除形状、步长、异常值与同步测试。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X35)
- X38 局部提速能否转化为整模提速　接入 X36 或 X37 合格候选，建立参考切回开关、长上下文、旧形状、缓存和质量回归。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X38)
- X40 换形状和换模型还能复用吗　保留未见形状和算子族。跨模型需另一完整模型、可比负载、参考实现、目标白名单和回退入口。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X40)
- X41 仿真练习能否减少真机试错　仿真器或参考函数、可追溯的原始计时与预先封存的形状划分。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X41)
- X42 同一条轨迹能否学会预测、反推和按目标提案　准备操作差异、目标登记时间、两臂凭据、合法动作表、轨迹组键和切分清单。按 LEARN.md 核实 learn/plan.json。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X42)
- X43 反推的改写能否生成更多可用实现　锁定数学参考、可用库、候选数与总时间、编译范围及目标。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X43)
- X44 每次改动后重新观察是否值得　准备最强简单基线、决策时间戳、噪声上限、单步动作、检查点、预算和停止条件。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X44)
- X45 算子失效后能否自主定位并修复　可逆故障样例、原版快照、恢复预算和未见故障族。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X45)
- X46 共享策略能否跨算子族复用　族级切分、参数与预算对齐记录、各任务参考和回退表。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X46)

#### 交回

把每组的准备记录分别填入本轮 gaps/G19.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G19，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G19)


### G20　AI 任务分派与人工检查机制

直接复用 · 需要开发　·　总控与人工复核者

先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。

#### 排查关联问题

[查公开方案与证据](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/preflight/G20)。在交接包中运行 `python -B preflight.py G20`。关联主题只做索引，依赖以下表为准。

#### 补全顺序

- 可先准备

#### 可用基础

包内任务书、复核表、分派清单和记录检查器可直接用。

#### 要做的工作

指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。

#### 完成证据

记录运行号、执行范围、证据、复核身份与时间。批准只覆盖指定范围，AI 不代签，私有记录不上传公开看板。

#### 关联人工检查

H1 X01 加载前、H2 X05 恢复后、H3 X06 放题前、H4 X18 试扩前、H5 X26 升级前、H6 X32 换策略前、H7 X35 编译前、H8 X40 默认启用前。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。

#### 关联实验

- X01 基座能否稳定复现　目标机清单、只读模型快照和 tokenizer、精度、固定前缀、独立旧题小样、限额及三种探针状态。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X01)
- X05 能否恢复并继续同一步　把模型分支、路由、优化器、随机状态、数据游标和配置一起保存，写独立进程恢复测试。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X05)
- X06 验证题单和评分器　确定一章有出处的材料，标注事实、先修、答案、反例和歧义。提供独立切分脚本、评分器及保管者。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X06)
- X18 扩容判断会不会误报　建立七类隐藏故障和独立标签。补固定版停滞、基础故障排除、复用不足等六项判断证据。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X18)
- X26 是否可以升级学生模型　封存学生候选、父版、最强固定版和一次性盲题。安排独立揭晓与异进程恢复。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X26)
- X32 能否跨轮持续变好　提供跨轮索引、不同父快照及新概念族，保留每轮选择时点、延迟复测与回退演练。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X32)
- X35 自动生成的算子能否正确运行　锁定参考实现和容限，准备隔离编译、超时停止、非整除形状、步长、异常值与同步测试。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X35)
- X40 换形状和换模型还能复用吗　保留未见形状和算子族。跨模型需另一完整模型、可比负载、参考实现、目标白名单和回退入口。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X40)
- X43 反推的改写能否生成更多可用实现　锁定数学参考、可用库、候选数与总时间、编译范围及目标。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X43)
- X45 算子失效后能否自主定位并修复　可逆故障样例、原版快照、恢复预算和未见故障族。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X45)
- X46 共享策略能否跨算子族复用　族级切分、参数与预算对齐记录、各任务参考和回退表。　[查看实验](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X46)

#### 交回

把每组的准备记录分别填入本轮 gaps/G20.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first G20，按需替换运行目录。该命令只检查准备记录。

[查看补全树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/gaps/G20)
