# 46 组实验与补全项

解压后读 AI_INDEX.md，按现象或编号用 python -B guide.py 查询。先查本轮已有记录和条件，再读 START_HERE.md、PRECHECK.md、DETECTION.md、GAP_MAP.md、EXPERIMENT_MAP.md 和 workflows.json。先执行 python -B preflight.py X01，从 preflight.json 查本组、阶段前和交接问题。已解决只代表方法可用，本地仍须实测。按 detection.json 中的 X 编号核对准备、方法、指标与判据，按原任务书的依赖执行。先看本组 X 任务下的 G 编号，核实可复用项、待开发内容和人工节点。共用实现按范围引用，逐组登记证据。X01 的旧题和 X04 的工程小样与正式题单隔离。按流程 00 建立独立记录，先做 01 的只读盘点，H1 通过后才可加载真实基座。首批做 X01–X12，X08 前测交给 X09、X10，X11 回到流程 07 复测，X12 检查稳定性。X13–X20 按缺口选择。X21–X26 验收持续学习，X27–X32 按记录积累情况验证预测和选优策略。算子线 X33–X40 自 X01 验收后可独立启动，计时与训练错峰。按授权和预算分派，不强制跑齐 46 组。任一 H 节点均提交证据并暂停所涉分支，AI 不代签。每组保留原始记录、对照结果、指标分母、耗时、回滚目标和下一去向。只在有效人工结论范围内升级。算子线按 CACTUS.md 选取已有样本，读 EVIDENCE.md 后在 X38 复核配对日志。目标机待测，编辑偏好与 M4 Pro 报告都不代表目标机速度。要反推和生成新算子，读 INVERSE.md，用 --track inverse。X38 后可做 X41、X42，X39 与 X42 汇合到 X43，再分到 X44–X45 和 X46。实际采用的分支在 X40 的 used_inputs 登记，交 H8。

## 按实验核对缺口

| 实验 | 关联缺口 | 准备材料 |
|---|---|---|
| X01 | G20、G19、G18、G01、G02、G03、G04、G08 | 目标机清单、只读模型快照和 tokenizer、精度、固定前缀、独立旧题小样、限额及三种探针状态。 |
| X02 | G04、G05、G06 | 按真实层名挂载可卸载分支。分开实现关分支、输出投影置零、门控置零和裸模型。 |
| X03 | G04、G06 | 成对构造同前缀异后缀样本。分别检查卷积状态、注意力缓存、重置、整段与逐词解码。 |
| X04 | G06、G07、G08、G12 | 先准备不含正式开发题的工程小样。导出 LoRA 因子及缩放值、门控后写回、前后参数和梯度。 |
| X05 | G05、G06、G12、G18、G07、G19、G20 | 把模型分支、路由、优化器、随机状态、数据游标和配置一起保存，写独立进程恢复测试。 |
| X06 | G08、G09、G10、G11、G19、G20 | 确定一章有出处的材料，标注事实、先修、答案、反例和歧义。提供独立切分脚本、评分器及保管者。 |
| X07 | G08、G09、G10、G11 | 统一抽查题数。补随机、错题、沿先修三种抽样，准备隐蔽错标、缺先修及漏报抽检样本。 |
| X08 | G10、G11 | 替换站点题为真实两跳材料，接入 350M 作答。单步、自答传递、等词元、给对、给错分开跑。 |
| X09 | G07、G08、G11、G19 | 准备均匀、补先修、改写、组合反例四套采样。统一训练词元、父快照和重置逻辑，加不更新参照。 |
| X10 | G05、G06、G07、G12、G19 | 明确读写层、预测目标、编码器更新方式、掩码、梯度截断、LoRA 秩和 λ。实现可重置的四组对照。 |
| X11 | G06、G11、G12 | 从同一候选关教师、关检索，切换关写回、真写回、乱序、幅度变化、等范数错配。 |
| X12 | G07、G10、G12、G19 | 准备固定掩码、独立复测概念、旧题和新学习批次。锁定噪声、有效增益、旧题上限和配对种子。 |
| X13 | G06、G11、G12 | 准备已对齐词典或仅用训练材料制作的原型、窄读出器和等幅错配原型。 |
| X14 | G07、G12 | 保存两侧更新日志与同尺度调参器。X04 故障先在接入阶段排除，X10 有候选后再做四组归因。 |
| X15 | G05、G07、G12 | 准备正常与退化检查点、可训练编码路径，以及原目标、加 SIGReg、再加 SADL 的对照。 |
| X16 | G05、G06、G12 | 为两处接入提供共享及独立路径，核对转换是否对齐。记录参数、调用次数和激活成本。 |
| X17 | G07、G12、G19 | 补固定版对称调参、延长训练对照、独立开发分区与预先声明的平台期判据。 |
| X18 | G11、G12、G13、G18、G19、G20 | 建立七类隐藏故障和独立标签。补固定版停滞、基础故障排除、复用不足等六项判断证据。 |
| X19 | G05、G06、G13、G18 | 实现兼容增宽、插块与状态迁移。准备隔离副本、固定位置、随机位置和固定续训对照。 |
| X20 | G13、G18 | 抽取已提名和未提名案例做受控试扩。在副本上中断，记录路由、优化器、随机状态与游标恢复。 |
| X21 | G08、G10、G14 | 锁定 X12 固定候选或合格的重调、试扩版本。准备相关先修、等量无关、跳过先修及同一目标章。 |
| X22 | G05、G14 | 有多跨度预测器时配置短距和分层跨度，给每个预测块加单独禁用开关。 |
| X23 | G08、G14 | 按顺序准备三章、事实修订时间、旧题锚点、回放池和延迟复测时间表。 |
| X24 | G07、G14 | 准备相同初始化下的纯 LoRA、加 JEPA、加回放、两者合用，回放占用原预算。 |
| X25 | G07、G12、G14、G19 | 给四组预留同次数、同总成本重调。记录实际展开的超参和未见概念。 |
| X26 | G07、G10、G12、G14、G18、G08、G19、G20 | 封存学生候选、父版、最强固定版和一次性盲题。安排独立揭晓与异进程恢复。 |
| X27 | G07、G12、G15 | 跨父版本收集动作前状态、动作、后状态、测得收益和完整成本。按父轨迹与概念留出。 |
| X28 | G10、G15 | 准备能全部跑完的候选池和不更新选项。封存各方法排序，再实测同一批动作。 |
| X29 | G16、G18 | 收集完整学习曲线。对拟早停组抽样跑到终点并记录抽取概率，保存取消原因。 |
| X30 | G08、G10、G16 | 把普通与角色专测选题接入未见概念族，给策略留独立题。封存选项后再取评测汇总。 |
| X31 | G11、G16 | 建立固定课程、旧规则、只加历史、只改一项规则四组。共享任务流与学生，允许不更新。 |
| X32 | G10、G11、G16、G18、G19、G20 | 提供跨轮索引、不同父快照及新概念族，保留每轮选择时点、延迟复测与回退演练。 |
| X33 | G01、G04、G17、G19 | 锁定设备、推理后端、精度、缓存、批量、短长输入和参考输出。分开计预填充与逐词解码。 |
| X34 | G17 | 接分析器及依赖图，映射真实算子、访存、复制、等待和重叠。保存有无分析器的对照。 |
| X35 | G17、G19、G20 | 锁定参考实现和容限，准备隔离编译、超时停止、非整除形状、步长、异常值与同步测试。 |
| X36 | G17 | 固定调度，准备可单独切换的切片、归约或融合候选及交替计时程序。 |
| X37 | G17 | 固定内核，准备依赖检查、执行顺序、Gate 与 Up 启动时差、同步和竞争测试。 |
| X38 | G17、G18、G19 | 接入 X36 或 X37 合格候选，建立参考切回开关、长上下文、旧形状、缓存和质量回归。 |
| X39 | G16、G17 | 按设备、形状、布局、内核、正确性、代价和失败落库，训练排序器，按算子族及形状留出。 |
| X40 | G16、G17、G18、G19、G20 | 保留未见形状和算子族。跨模型需另一完整模型、可比负载、参考实现、目标白名单和回退入口。 |
| X41 | G17、G18、G19 | 仿真器或参考函数、可追溯的原始计时与预先封存的形状划分。 |
| X42 | G07、G15、G17、G19 | 准备操作差异、目标登记时间、两臂凭据、合法动作表、轨迹组键和切分清单。按 LEARN.md 核实 learn/plan.json。 |
| X43 | G16、G17、G19、G20 | 锁定数学参考、可用库、候选数与总时间、编译范围及目标。 |
| X44 | G16、G17、G18、G19 | 准备最强简单基线、决策时间戳、噪声上限、单步动作、检查点、预算和停止条件。 |
| X45 | G16、G17、G18、G19、G20 | 可逆故障样例、原版快照、恢复预算和未见故障族。 |
| X46 | G07、G16、G17、G19、G20 | 族级切分、参数与预算对齐记录、各任务参考和回退表。 |

# X01　基座能否稳定复现

所属流程 01 环境与基座验证　·　首批验证　·　环境与基座 AI

先读 START_HERE.md、AI_INDEX.md、ai/X01.json、flows/01.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

建档，H1 后加载

先完成 00 建档和 01 只读盘点。

## H1 人工检查　加载前

首次加载真实基座或设备、预算变化时，在模型负载前检查。在流程 01 的第 3 步之前暂停，提交以下证据。AI 不得代签。

- 核对模型与数据来源、权重版本及使用范围
- 确认运行目录、设备、最大显存、训练分钟和停止条件
- 确认只读原件与可恢复工作区

复核记录为 reviews/H1.json。未通过时，留在只读盘点阶段，修订资源计划后复查。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X01)　·　`python -B preflight.py X01`。先查全程 S00 与阶段 S01。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X01.1　已解决 · 同名权重每次生成不同

锁模型与分词器修订、精度、随机源和输入 token，先做贪心重放。

检查　在两个独立进程比逐位置 logits 和首个分歧。

[Hugging Face Hub · revision](https://huggingface.co/docs/huggingface_hub/en/guides/download)　[LiquidAI · 350M Base](https://huggingface.co/LiquidAI/LFM2.5-350M-Base)　[PyTorch · 可复现性](https://docs.pytorch.org/docs/2.16/notes/randomness.html)　[LiquidAI · 350M GGUF](https://huggingface.co/LiquidAI/LFM2.5-350M-GGUF)

### X01.2　已解决 · 读状态的探针本身增加占用并改变结果

使用可移除前向钩子，按层记录摘要，分离无探针、只读、卸载三次。

检查　卸载后检查输出、钩子数量和峰值，性能基线禁用探针。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[PyTorch · max_memory_allocated](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.memory.max_memory_allocated.html)

### X01.3　已解决 · 驱动报告的 CUDA 版本被当成框架实际运行时

对照驱动、框架编译版本、设备能力和实际可用算子。

检查　H1 后用同精度小张量触发一次目标路径并同步，失败先修环境。

[NVIDIA · nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)　[NVIDIA · Compute Capabilities](https://docs.nvidia.com/cuda/cuda-programming-guide/05-appendices/compute-capabilities.html)

### B01-02　已解决 · 接入时换了基座快照，等价对照失效

X01 → X02　硬前置，基座可复现，固定参考输出。

交模型修订、token 轨迹和未加探针的逐层基线。

检查　加载后复放一条，指纹或容限不合回 X01。

[Hugging Face Hub · revision](https://huggingface.co/docs/huggingface_hub/en/guides/download)　[PyTorch · 可复现性](https://docs.pytorch.org/docs/2.16/notes/randomness.html)

### B01-33　已解决 · 训练进程占用同卡，基准不干净

X01 → X33　跨阶段 · 硬前置，设备可用，算子线独立启动。

交设备标识、精度、负载范围和独占计时窗口。

检查　复测 A/A，无法稳定则延期，不必等知识线结束。

[NVIDIA · nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)

## 本组落地缺口

本组准备　目标机清单、只读模型快照和 tokenizer、精度、固定前缀、独立旧题小样、限额及三种探针状态。

核实依据　H1 后短前向可复现。卸载探针后对齐，保存耗时和峰值。

- G20 AI 任务分派与人工检查机制 【直接复用 · 需要开发】　包内任务书、复核表、分派清单和记录检查器可直接用。　指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。　gaps/G20.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　记录本轮命令、日志、超时停止与安全退出。恢复训练状态留给 X05。　gaps/G18.md
- G01 算力与训练设备 【核实后复用】　历史检测只能作为寻找可用设备的线索。　列出目标设备、可用内存与显存、磁盘余量、共享占用和实际允许的负载。先只读盘点。　gaps/G01.md
- G02 LFM2.5-350M 基座权重 【核实后复用】　优先定位现有 350M 权重副本，避免重复下载。　与同一版本的配置、分词器及模型文件一并核对。建立只读父快照，确认来源和使用范围。　gaps/G02.md
- G03 Python、CUDA、PyTorch 环境 【核实后复用】　先检查已有解释器和运行时。其他机器或旧系统的检测记录只能用来定位。　记录目标系统、驱动、框架、模型库、精度和设备映射。保留依赖快照，在独立目录补确实缺少的依赖。　gaps/G03.md
- G04 基座加载与内部状态读取 【需要开发】　优先接已有加载接口和模型配置，核对本机实际层名。　先准备只读加载脚本和固定前缀。H1 后列出每层类型与形状，开、关、卸载探针，分别检查卷积状态和注意力缓存。　gaps/G04.md
- G08 真实知识训练数据集 【补数据】　已公开站点题可演练切分，正式数据须另备。　本组只备隔离的旧题锚点，记录版本与保管者。　gaps/G08.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X01。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

固定权重、分词器、精度与短输入。重复前向，依次关闭、开启、卸载只读探针，另测旧题。

## 检测方法

- 准备与对照　固定模型修订、分词器、精度、解码方式和一组短前缀及旧题。H1 前只读盘点，获批后用干净进程建立无探针基线。
- 检测步骤　重复加载并重放同一 token 序列，记录各位置输出、卷积状态和注意力缓存。按无探针、只读探针、卸载后三种状态复跑，保持输入不变。
- 计量方法　比较有限值、逐位置 logits 最大绝对差、贪心 token 一致率、首个偏离位置、峰值 MiB 和耗时。另记探针本身的时间开销。
- 判定与处置　复跑及卸载后的偏差都在锁定容限内，未超资源上限，参考输出可重放。缺权重、未获复核或设备不符就止于盘点，差异先查精度和状态清空。
- H1　真实加载前。复查使用范围、权重和分词器版本、设备和预计峰值。抽查只读原件能否定位，明确时间和停止上限。 未通过则按以下方式处理。继续只读盘点。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X01)　·　离线查看用 `python -B handoff.py method X01`。

## 记录指标

前缀 logits 最大偏差、输出一致率、峰值显存、耗时

## 验收与去向

探针不改结果且不超预算才继续。权重或设备缺失时只交盘点记录。

仅用合成数据不能通过真实基座验收。

## 证据交付

在运行目录填写 experiments/X01.json，将原始证据写入 artifacts/01/base_probe.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/01.json。

检查本组记录可执行 python handoff.py check runs/first X01。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X02 空模块能否无损接入　后续　基座可复现，固定参考输出
- X33 真实推理有多慢　后续　设备可用，算子线独立启动

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X01)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/01)


---

# X02　空模块能否无损接入

所属流程 02 模块接入、等价性与恢复　·　首批验证　·　模型接入 AI

先读 START_HERE.md、AI_INDEX.md、ai/X02.json、flows/02.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X01

- X01 基座能否稳定复现　前置　基座可复现，固定参考输出

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X02)　·　`python -B preflight.py X02`。先查全程 S00 与阶段 S01。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X02.1　已解决 · 新增模块随机输出导致基线漂移

沿用零输出投影和非零内部初始化，保留旁路开关。

检查　同输入对比裸模型、关闭分支和单点置零版。

[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)　[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[Gate-Zero Growth](https://arxiv.org/abs/2607.14571)

### X02.2　已解决 · 最终 token 相同却掩盖中间层漂移

逐层比较写前、写后向量和 logits，先查非有限值再按绝对加相对容差比对。

检查　注入一处小扰动，定位第一处分歧，不能只报平均误差。

[PyTorch · assert_close](https://docs.pytorch.org/docs/2.16/testing.html)　[PyTorch · isfinite](https://docs.pytorch.org/docs/2.16/generated/torch.isfinite.html)

### X02.3　没解决 · 哪些卷积与注意力位置值得同时接入 GNB

可用钩子定位候选，但缺少该模型的最佳层位证据。

检查　同预算比较单点、跨类型双点和关闭分支，未测前不锁最佳位置。

[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### B01-02　已解决 · 接入时换了基座快照，等价对照失效

X01 → X02　硬前置，基座可复现，固定参考输出。

交模型修订、token 轨迹和未加探针的逐层基线。

检查　加载后复放一条，指纹或容限不合回 X01。

[Hugging Face Hub · revision](https://huggingface.co/docs/huggingface_hub/en/guides/download)　[PyTorch · 可复现性](https://docs.pytorch.org/docs/2.16/notes/randomness.html)

### B02-03　已解决 · 零分支遮住新模块的未来信息泄漏

X02 → X03　硬前置，空模块与基座等价。

交空接版本和只用于检查的受控非零分支。

检查　两种状态都要替换未来输入，开启后出错退回接线。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)

## 本组落地缺口

本组准备　按真实层名挂载可卸载分支。分开实现关分支、输出投影置零、门控置零和裸模型。

核实依据　逐层对齐激活与输出。记录首个偏离层和冻结权重指纹。

- G04 基座加载与内部状态读取 【需要开发】　优先接已有加载接口和模型配置，核对本机实际层名。　先准备只读加载脚本和固定前缀。H1 后列出每层类型与形状，开、关、卸载探针，分别检查卷积状态和注意力缓存。　gaps/G04.md
- G05 JEPA 模块架构代码 【需要开发】　复用已核实的模块接口和已有张量操作。　定义上下文、预测目标、表示维度、预测头、目标更新规则和输出开关。X02 只需可关断的空块，X10 才需要完整预测路径。　gaps/G05.md
- G06 JEPA 与冻结权重直接连接 【需要开发】　用 X01 的真实层表选择挂接点，保留原始前向。　在冻结主干内部读出并写回残差。只开放白名单参数，检查因果掩码、缓存连续性与卸载路径。　gaps/G06.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X02。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

冻结基座。对比裸模型、禁用分支、只将输出投影置零、只将门控置零，逐层核对。

## 检测方法

- 准备与对照　保存裸模型输出和每层输入输出，在副本冻结主干，列出允许训练的参数。固定同一输入、缓存和随机状态。
- 检测步骤　分别运行裸模型、关闭分支、只把输出投影置零、只把门控置零。每次重置副本，逐层捕获残差写回前后和最终 logits。
- 计量方法　按有效位置计算逐元素容差超限数、最大差、首个偏离层、非有限值数。比对主干参数指纹与可训练参数白名单。
- 判定与处置　各路径零超限且冻结权重不变才通过。沿首个偏离点检查归一化、残差相加、原地修改或随机层，修复后从裸版重跑。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X02)　·　离线查看用 `python -B handoff.py method X02`。

## 记录指标

隐藏状态与输出误差、可训练参数清单、基座权重指纹

## 验收与去向

各组误差在预定容限内，基座未变。否则定位第一个偏离层。

## 证据交付

在运行目录填写 experiments/X02.json，将原始证据写入 artifacts/02/injection_checks.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/02.json。

检查本组记录可执行 python handoff.py check runs/first X02。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X03 排除偷看答案和缓存错误　后续　空模块与基座等价

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X02)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/02)


---

# X03　排除偷看答案和缓存错误

所属流程 02 模块接入、等价性与恢复　·　首批验证　·　模型接入 AI

先读 START_HERE.md、AI_INDEX.md、ai/X03.json、flows/02.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X02

- X02 空模块能否无损接入　前置　空模块与基座等价

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X03)　·　`python -B preflight.py X03`。先查全程 S00 与阶段 S01。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X03.1　已解决 · 分支从后缀、标签或掩码读到了答案

保持前缀不变，替换未来词元和标签，分别检查因果掩码及训练对齐。

检查　相同前缀处的可见输出须在容限内，首个异常位置回查输入。

[CheckList](https://github.com/marcotcr/checklist)　[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)

### X03.2　已解决 · 只检查 KV，短卷积状态或跨请求残留漏检

同时记录卷积状态与 KV 位置，比较整段、分块和单词元三条路径。

检查　改变分块边界与上一请求，清空后应与干净进程一致。补查「变长批中卷积状态受填充或批次换位污染」时，对支持的填充方式比较单跑、混批、交换顺序和移除已完成请求。按请求还原后有效位置 logits 与单跑一致，越界则禁用该批处理路径。

[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)　[PyTorch · assert_close](https://docs.pytorch.org/docs/2.16/testing.html)

### X03.3　没解决 · 新增跨层状态可否沿用现有缓存生命周期

基座缓存仅覆盖自身实现，新状态的重置、分支和裁剪语义需接线。

检查　把新状态显式加入保存与清空接口，补空前缀、不同批长和重入测试。

[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)

### B02-03　已解决 · 零分支遮住新模块的未来信息泄漏

X02 → X03　硬前置，空模块与基座等价。

交空接版本和只用于检查的受控非零分支。

检查　两种状态都要替换未来输入，开启后出错退回接线。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)

### B03-04　已解决 · 推理解码缓存被带进训练图

X03 → X04　硬前置，通过因果与缓存检查。

交训练和推理各自的缓存与掩码配置。

检查　清空旧状态比较独立批次，检查目标侧无梯度。

[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)　[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)

## 本组落地缺口

本组准备　成对构造同前缀异后缀样本。分别检查卷积状态、注意力缓存、重置、整段与逐词解码。

核实依据　换未来答案不得影响前缀。全序列与缓存对齐到每个位置。

- G04 基座加载与内部状态读取 【需要开发】　优先接已有加载接口和模型配置，核对本机实际层名。　先准备只读加载脚本和固定前缀。H1 后列出每层类型与形状，开、关、卸载探针，分别检查卷积状态和注意力缓存。　gaps/G04.md
- G06 JEPA 与冻结权重直接连接 【需要开发】　用 X01 的真实层表选择挂接点，保留原始前向。　在冻结主干内部读出并写回残差。只开放白名单参数，检查因果掩码、缓存连续性与卸载路径。　gaps/G06.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X03。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

保持前缀相同，替换目标后缀。另将整段前向与逐词缓存解码逐位置比对。

## 检测方法

- 准备与对照　准备相同前缀搭配不同后缀的样本，覆盖短长前缀、填充和分块边界。禁用采样波动，明确比较位置只含共同前缀。
- 检测步骤　替换后缀或标签，逐位置对齐前缀 logits。再用同一真实 token 序列比较整段前向、分块预填充和逐词解码。先跑另一请求再清缓存重放。
- 计量方法　记共同前缀最大差、整段和增量首次偏移、不同请求间残留。分别检查注意力 KV 缓存、卷积历史、位置与掩码。
- 判定与处置　共同前缀不受未来内容影响，重置后与冷启动一致，缓存差在容限内才过。失败先隔离注意力和卷积路径，冻结训练直到查明。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X03)　·　离线查看用 `python -B handoff.py method X03`。

## 记录指标

前缀差异、缓存首次偏离位置、目标可见范围

## 验收与去向

前缀不随未来答案变化，缓存误差在容限内。失败时先修掩码与缓存。

## 证据交付

在运行目录填写 experiments/X03.json，将原始证据写入 artifacts/02/injection_checks.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/02.json。

检查本组记录可执行 python handoff.py check runs/first X03。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X04 确认梯度变成实际更新　后续　通过因果与缓存检查

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X03)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/02)


---

# X04　确认梯度变成实际更新

所属流程 02 模块接入、等价性与恢复　·　首批验证　·　模型接入 AI

先读 START_HERE.md、AI_INDEX.md、ai/X04.json、flows/02.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X03

- X03 排除偷看答案和缓存错误　前置　通过因果与缓存检查

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X04)　·　`python -B preflight.py X04`。先查全程 S00 与阶段 S01。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X04.1　已解决 · 冻结基座时误断了通往新块的梯度

按叶参数冻结，保留穿过冻结层的反传，检查门控和输出投影是否同时为零。

检查　核对首步输出端梯度及开通后内部梯度，基座参数不得移动。

[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)　[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)

### X04.2　已解决 · 有梯度却没有实际更新

先在双精度平滑小例做梯度检查，再看反缩放梯度、优化器成员、跳步和参数差。

检查　禁更新副本作对照，记录有效步数与写回变化。

[PyTorch · AMP](https://docs.pytorch.org/docs/2.16/notes/amp_examples.html)　[PyTorch · gradcheck](https://docs.pytorch.org/docs/2.16/generated/torch.autograd.gradcheck.gradcheck.html)　[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)

### X04.3　已解决 · 仅看低秩因子范数误判学习幅度

按实际缩放比较 BA 乘积变化，借用包内 checkpoint_tools.py。

检查　对 A 乘常数、B 除同一常数，有效变化应接近零。

[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)　[NumPy · SVD](https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html)

### X04.4　已解决 · 变长微批的梯度累积按批等权，短答案权重过大

固定有效标签与样本，关闭随机层，比较合批和不等长微批累积一次更新。

检查　按全批有效标签数归一的目标下，裁剪前梯度和更新差须在预设容限内。

[Accelerate · Gradient accumulation](https://huggingface.co/docs/accelerate/en/usage_guides/gradient_accumulation)　[PyTorch · CrossEntropyLoss](https://docs.pytorch.org/docs/2.16/generated/torch.nn.CrossEntropyLoss.html)

### X04.5　已解决 · 激活检查点重算时有状态模块被写入两次

相同随机状态下开关检查点重算，比较一次反传后的路由计数、缓存和梯度。

检查　持久状态仅按逻辑前向推进，梯度超容限先关闭该路径。

[PyTorch · Checkpoint](https://docs.pytorch.org/docs/2.16/utils/checkpoint.html)　[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)

### B03-04　已解决 · 推理解码缓存被带进训练图

X03 → X04　硬前置，通过因果与缓存检查。

交训练和推理各自的缓存与掩码配置。

检查　清空旧状态比较独立批次，检查目标侧无梯度。

[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)　[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)

### B04-05　已解决 · 检查点没有包括刚放开的参数组

X04 → X05　硬前置，确认可训练分支有效更新。

交可训练参数名单、优化器槽和有效步号。

检查　恢复后逐项对应同名参数并核对下一步。

[PyTorch · 优化器状态字典](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.state_dict.html)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

## 本组落地缺口

本组准备　先准备不含正式开发题的工程小样。导出 LoRA 因子及缩放值、门控后写回、前后参数和梯度。

核实依据　先看输出，再看内部更新。若持续为零，排查双零初始化。冻结参数不可变。

- G06 JEPA 与冻结权重直接连接 【需要开发】　用 X01 的真实层表选择挂接点，保留原始前向。　在冻结主干内部读出并写回残差。只开放白名单参数，检查因果掩码、缓存连续性与卸载路径。　gaps/G06.md
- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G08 真实知识训练数据集 【补数据】　已公开站点题可演练切分，正式数据须另备。　本组只用独立工程小样，不动用 X06 正式题单。　gaps/G08.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X04。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

在隔离副本用与正式题单分开的工程小样做最短更新。先查输出投影或门控，再查内部梯度、LoRA 有效增量与门控后写回。

## 检测方法

- 准备与对照　用与评测隔离的小样，保留不执行优化器更新的副本。登记门控、输出投影和标准加性 LoRA 的初始值，冻结主干。
- 检测步骤　对同一批次连续做数步前向、反传和更新。分别在首步、输出路径打开后及后续步抓取梯度、写回向量和权重。对照副本只做同样前向。
- 计量方法　记录非有限梯度数、各层梯度范数、有效增量 ‖s₁B₁A₁−s₀B₀A₀‖、有效位置写回与主干范数比、冻结权重差。
- 判定与处置　输出路径打开后内部参数确有更新，写回能影响正确位置，主干无变化。首步为零继续查后续步，持续为零检查双零初始化、梯度截断和优化器参数组。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X04)　·　离线查看用 `python -B handoff.py method X04`。

## 记录指标

梯度有限性、LoRA 实际增量变化、写回与主干范数比

## 验收与去向

输出开启后内部更新可达，冻结层不变。首步内部零梯度需复查后续步，持续为零则查双零初始化。

## 证据交付

在运行目录填写 experiments/X04.json，将原始证据写入 artifacts/02/injection_checks.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/02.json。

检查本组记录可执行 python handoff.py check runs/first X04。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X05 能否恢复并继续同一步　后续　确认可训练分支有效更新

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X04)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/02)


---

# X05　能否恢复并继续同一步

所属流程 02 模块接入、等价性与恢复　·　首批验证　·　模型接入 AI

先读 START_HERE.md、AI_INDEX.md、ai/X05.json、flows/02.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X04

- X04 确认梯度变成实际更新　前置　确认可训练分支有效更新

## H2 人工检查　恢复后

首次接入或改变接入位置、冻结范围后，启动正式训练前。在流程 02 的第 6 步之前暂停，提交以下证据。AI 不得代签。

- 检查原权重指纹、全序列与缓存等价报告
- 检查梯度路径、因果掩码和未授权更新
- 确认独立恢复的输出和下一步误差可接受

复核记录为 reviews/H2.json。未通过时，退回 02 隔离副本，修复接入与恢复。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X05)　·　`python -B preflight.py X05`。先查全程 S00 与阶段 S01。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X05.1　已解决 · 恢复模型却跳过或重复读了一批数据

连同优化器、调度器、随机源、缩放器保存批次游标，自定义路由单独注册。

检查　退出进程后恢复，核对下一批 ID、损失和下一次更新。补查「写入中断后最新快照混合了两个步号」时，在副本上中断分片写入再恢复，检查清单、步号、下一批和更新。拒绝半成品并恢复最近完整版本，下一步与连续运行一致。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[TorchData · StatefulDataLoader](https://meta-pytorch.org/data/main/stateful_dataloader_tutorial.html)　[PyTorch · 可复现性](https://docs.pytorch.org/docs/2.16/notes/randomness.html)　[PyTorch · 保存与加载](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html)

### X05.2　已解决 · 卸载模块后残留钩子或优化器错绑

用干净原模型回载并逐项对照状态键、参数顺序、形状及钩子句柄。

检查　拆除后重放旧题，对比 X01，异常先恢复父版。

[PyTorch · 保存与加载](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html)　[PyTorch · 优化器状态字典](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.state_dict.html)　[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)

### X05.3　没解决 · 新增路由在不同内核或不同设备上能否逐位续训

常规检查点无法保证跨后端逐位重放，需明确支持矩阵。

检查　先限定同后端。换设备重建误差基线，超过容限禁止合并证据。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)

### B04-05　已解决 · 检查点没有包括刚放开的参数组

X04 → X05　硬前置，确认可训练分支有效更新。

交可训练参数名单、优化器槽和有效步号。

检查　恢复后逐项对应同名参数并核对下一步。

[PyTorch · 优化器状态字典](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.state_dict.html)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### B05-06　已解决 · 工程小样被复用为正式盲题

X05 → X06　跨阶段 · 硬前置，H2 通过后准备独立题单。

交 H2 结论、父版及工程样本排除表。

检查　题族相交则整族剔除，加载或恢复仍失败时不进入正式训练。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

## 本组落地缺口

本组准备　把模型分支、路由、优化器、随机状态、数据游标和配置一起保存，写独立进程恢复测试。

核实依据　不中断和重开进程后的下一步对齐。卸载分支复原父版后交 H2。

- G05 JEPA 模块架构代码 【需要开发】　复用已核实的模块接口和已有张量操作。　定义上下文、预测目标、表示维度、预测头、目标更新规则和输出开关。X02 只需可关断的空块，X10 才需要完整预测路径。　gaps/G05.md
- G06 JEPA 与冻结权重直接连接 【需要开发】　用 X01 的真实层表选择挂接点，保留原始前向。　在冻结主干内部读出并写回残差。只开放白名单参数，检查因果掩码、缓存连续性与卸载路径。　gaps/G06.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。　gaps/G18.md
- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md
- G20 AI 任务分派与人工检查机制 【直接复用 · 需要开发】　包内任务书、复核表、分派清单和记录检查器可直接用。　指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。　gaps/G20.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X05。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

比较不中断执行与新进程恢复。核对分支、路由、优化器、随机状态、数据游标，再卸载分支还原父版。

## 检测方法

- 准备与对照　准备从同一父快照出发的连续训练和中断恢复两组。约定相同停止步 t 和下一批数据，预留只读父版。
- 检测步骤　在 t 步保存模块、路由、优化器、调度器、随机状态、精度缩放和数据游标。结束进程，再启动加载并走一步。另测拆除分支。
- 计量方法　比对下一批样本 ID、t 步输出、t+1 步后的参数和损失、拆除后的父版输出。逐项列出丢失的状态键。
- 判定与处置　样本与状态对应，数值在容限内且能恢复父版。失败先恢复缺失状态，退回 X02–X04 复查。H2 完成前不进入正式训练。
- H2　恢复后、正式训练前。用父版指纹和独立进程重放一例，追踪首个发生偏离的模型层、掩码、缓存、梯度、下一批及下一步。更改接入后重查。 未通过则按以下方式处理。撤下新模块，回 X02。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X05)　·　离线查看用 `python -B handoff.py method X05`。

## 记录指标

恢复后输出、下一批样本与下一步权重差

## 验收与去向

两条路径在容限内一致，父版可复原。提交 H2，未通过退回接入检查。

## 证据交付

在运行目录填写 experiments/X05.json，将原始证据写入 artifacts/02/restore_test.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/02.json。

检查本组记录可执行 python handoff.py check runs/first X05。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X06 验证题单和评分器　后续　H2 通过后准备独立题单

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X05)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/02)


---

# X06　验证题单和评分器

所属流程 03 知识缺口诊断与题单隔离　·　首批验证　·　诊断 AI 与独立审题者

先读 START_HERE.md、AI_INDEX.md、ai/X06.json、flows/03.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X05，H2 通过

- X05 能否恢复并继续同一步　前置　H2 通过后准备独立题单

## H3 人工检查　放题前

每次新建或重切题单，在放行发现集和保管盲题前。在流程 03 的第 4 步之前暂停，提交以下证据。AI 不得代签。

- 独立抽查事实来源、答案、歧义与反例
- 核对训练关系、开发 32 题与最终 96 题的隔离清单
- 确认评分器、误差容限和盲测保管者已锁定
- 放题前核对题源、生成方法、切分清单和盲测保管。合成练习与真实留出必须可区分。

复核记录为 reviews/H3.json。未通过时，退回出题与分组。受污染的盲题永久退出本次确认。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X06)　·　`python -B preflight.py X06`。先查全程 S00 与阶段 S02。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X06.1　已解决 · 同源改写和共享第二跳泄漏到盲题

先去重，再把共享事实、来源及改写连接成族，按族分区。

检查　按事实、父文档和变体分别求交集，非空则整族退回。

[Google Research · deduplicate-text-datasets](https://github.com/google-research/deduplicate-text-datasets)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### X06.2　已解决 · 评委偏好长答案或固定位置

制作已知对错、等义和歧义样例，交换答案顺序并盲校评分器。

检查　记录误收、误拒及人工分歧，H3 后才冻结题单。

[MT-Bench · LLM 评委](https://arxiv.org/abs/2306.05685)　[CheckList](https://github.com/marcotcr/checklist)　[EleutherAI · lm-eval](https://github.com/EleutherAI/lm-evaluation-harness)

### X06.3　没解决 · 未公开的预训练语料会不会已出现测试事实

公开去重只能覆盖可见语料，无法证明预训练从未接触。

检查　添加随机新实体和新关系、训练前闭卷探测，单列疑似已知题。

[Google Research · deduplicate-text-datasets](https://github.com/google-research/deduplicate-text-datasets)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)

### X06.4　没解决 · 样本拼接后，后一题能读到前题答案

固定后题和位置，仅替换等长前题，分别检查注意力和短卷积跨段状态。

检查　独立样本模式下后题预测应在容限内一致，否则分开输入。

[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)

### B05-06　已解决 · 工程小样被复用为正式盲题

X05 → X06　跨阶段 · 硬前置，H2 通过后准备独立题单。

交 H2 结论、父版及工程样本排除表。

检查　题族相交则整族剔除，加载或恢复仍失败时不进入正式训练。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B06-07　已解决 · 自主出题读到了封存题或标准答案

X06 → X07　硬前置，H3 放行开发题集。

交 H3 批准的开发子集与评分接口，独立保管最终题。

检查　复查权限和实际提示，泄漏则重分题库。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

## 本组落地缺口

本组准备　确定一章有出处的材料，标注事实、先修、答案、反例和歧义。提供独立切分脚本、评分器及保管者。

核实依据　已知对错判定正确。按概念与第二跳事实查污染，H3 前封存。

- G08 真实知识训练数据集 【补数据】　已公开站点题可演练切分，正式数据须另备。　X01 先准备旧题锚点，X04 另设独立工程小样。正式材料按出处、概念与第二步事实拆开，准备先修、反例、修订记录与留出题。　gaps/G08.md
- G09 LLM 教师与自动出题系统 【需要开发】　可先用人工审定的固定题单建立基线。自动出题需独立核对。　固定教师或出题入口、提示版本和可见材料。为每问保留出处、标准答案与反例，独立复答，剔除歧义和捷径。　gaps/G09.md
- G10 独立评分与盲测系统 【直接复用 · 需要开发】　包内 tools/two-hop/station.py test 可直接核对样例评分。公开站点题只供演练。核查题源和盲测分母，参考 EVIDENCE.md。　为真实任务补独立评分器、分区去重、答案隔离与一次性揭晓。先用已知对错和歧义样本测评分，再封存候选。　gaps/G10.md
- G11 自主知识缺口发现系统 【需要开发】　复用两跳任务的单步、合问、自答与错配对照设计。　锁定已审题单，比较随机、错题与先修追问。抽检未触发项。X08 分辨不会、取不出和传不过去，X11 复测写回。　gaps/G11.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md
- G20 AI 任务分派与人工检查机制 【直接复用 · 需要开发】　包内任务书、复核表、分派清单和记录检查器可直接用。　指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。　gaps/G20.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X06。按需替换路径，准备记录不能代替 H 复核。

## 复核原始数据

放题前核对题源、生成方法、切分清单和盲测保管。合成练习与真实留出必须可区分。 详见 EVIDENCE.md。

## 实验与对照

先用站点题核对评分，再按文档、概念族和第二跳事实切分真实材料。用已知对错样本测试评分，审查重复和答案泄漏。

## 检测方法

- 准备与对照　从一章有来源的材料建立事实、先修、关系、反例和歧义表。由独立评测者保管答案和最终题，标记允许复用的单步事实。
- 检测步骤　按文档、概念族、共享的第二跳事实建组，组内变体同分区。查完全重复、近似改写和答案混入。用确定正确、确定错误和歧义样例盲校评分器。
- 计量方法　统计禁用交叉数、泄漏数、各区独立事实簇数、人工与评分器分歧表。已见单步和未见组合分开报。
- 判定与处置　禁用交叉与答案泄漏为零，评分分歧有可复核处理规则。污染组整体隔离，重新切分并复核 H3，受污染盲题退出本轮。
- H3　题单放行前。独立复查事实、歧义、近似改写和同源分区。用已知错误抽查评分器，核实最终题的保管者与访问权限。 未通过则按以下方式处理。污染题退出确认，重建分组。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X06)　·　离线查看用 `python -B handoff.py method X06`。

## 记录指标

组合重叠数、泄漏数、评分错判数、各组独立事实数

## 验收与去向

禁用交叉和泄漏均为零，单步已见事实单列。H3 通过后才向执行者放行开发题。

## 证据交付

在运行目录填写 experiments/X06.json，将原始证据写入 artifacts/03/split_manifest.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/03.json。

检查本组记录可执行 python handoff.py check runs/first X06。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X07 模型能否主动找出真缺口　后续　H3 放行开发题集

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X06)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/03)


---

# X07　模型能否主动找出真缺口

所属流程 03 知识缺口诊断与题单隔离　·　首批验证　·　诊断 AI 与独立审题者

先读 START_HERE.md、AI_INDEX.md、ai/X07.json、flows/03.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X06，H3 通过

- X06 验证题单和评分器　前置　H3 放行开发题集
- X32 能否跨轮持续变好　回测　H6 裁决后经 00 新建一轮，重新发现缺口

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X07)　·　`python -B preflight.py X07`。先查全程 S00 与阶段 S02。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X07.1　已解决 · 模型口头说不知道却经常答对

用独立开发题校准自报概率，对同义输出分组估计不确定性。

检查　以真实对错画分箱曲线，换主题重新检验。

[Language Models Know What They Know](https://arxiv.org/abs/2207.05221)　[scikit-learn · 概率校准](https://scikit-learn.org/stable/modules/calibration.html)　[Semantic Uncertainty](https://arxiv.org/abs/2302.09664)

### X07.2　已解决 · 只回看报错题，漏掉自信的错答

沿先修链提问，同时随机抽样未报警题，复用多人或多模型交叉标注。

检查　记录抽样概率和报警混淆矩阵，按覆盖范围报告漏报。

[TutorialBank](https://aclanthology.org/P18-1057/)　[Don’t Hallucinate, Abstain](https://arxiv.org/abs/2402.00367)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

### X07.3　没解决 · 能否无需外部真值准确定位缺口原因

多模型可能犯同一种错，独立证据和干预仍不可缺。

检查　换问法、给证据、给正确中间量独立复测，仍有多解就标未定。

[Don’t Hallucinate, Abstain](https://arxiv.org/abs/2402.00367)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)　[Hopping Too Late](https://aclanthology.org/2024.emnlp-main.781/)　[SEA](https://arxiv.org/abs/2503.23361)

### X07.4　已解决 · 随机抽题在大范围知识中难以命中错误密集区

由种子错例沿语义邻域和知识图扩展，保留随机探索与任务去重。

检查　同样调用预算比较独立确认的新错因数和全域漏报抽查。

[SEA](https://arxiv.org/abs/2503.23361)　[SENATOR](https://arxiv.org/abs/2505.07184)　[Automated Capability Discovery](https://arxiv.org/abs/2502.07577)

### B06-07　已解决 · 自主出题读到了封存题或标准答案

X06 → X07　硬前置，H3 放行开发题集。

交 H3 批准的开发子集与评分接口，独立保管最终题。

检查　复查权限和实际提示，泄漏则重分题库。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### B32-07　已解决 · 把上一轮答案和未批准策略一并回流

X32 → X07　跨阶段 · 复测或回流，H6 裁决后经 00 新建一轮，重新发现缺口。

经流程 00 新建轮次，只交 H6 结论、获批策略和允许回用的训练材料。

检查　核对父版、下一轮权限和新留出集，旧盲题不得回灌。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[DVC](https://doc.dvc.org/start)　[RKI](https://arxiv.org/abs/2610.36811)

### B07-08　没解决 · 一条报警直接成为知识缺失标签

X07 → X08　硬前置，已有可复现缺口。

交证据、置信度、未报警对照和疑似原因，暂不写入训练真值。

检查　换问法重现后做两跳分解，未重现退回观察池。

[Don’t Hallucinate, Abstain](https://arxiv.org/abs/2402.00367)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)　[RKI](https://arxiv.org/abs/2610.36811)

## 本组落地缺口

本组准备　统一抽查题数。补随机、错题、沿先修三种抽样，准备隐蔽错标、缺先修及漏报抽检样本。

核实依据　按独立复核真值报告命中与漏报。真值不足只报确认数。

- G08 真实知识训练数据集 【补数据】　已公开站点题可演练切分，正式数据须另备。　X01 先准备旧题锚点，X04 另设独立工程小样。正式材料按出处、概念与第二步事实拆开，准备先修、反例、修订记录与留出题。　gaps/G08.md
- G09 LLM 教师与自动出题系统 【需要开发】　可先用人工审定的固定题单建立基线。自动出题需独立核对。　固定教师或出题入口、提示版本和可见材料。为每问保留出处、标准答案与反例，独立复答，剔除歧义和捷径。　gaps/G09.md
- G10 独立评分与盲测系统 【直接复用 · 需要开发】　包内 tools/two-hop/station.py test 可直接核对样例评分。公开站点题只供演练。核查题源和盲测分母，参考 EVIDENCE.md。　为真实任务补独立评分器、分区去重、答案隔离与一次性揭晓。先用已知对错和歧义样本测评分，再封存候选。　gaps/G10.md
- G11 自主知识缺口发现系统 【需要开发】　复用两跳任务的单步、合问、自答与错配对照设计。　锁定已审题单，比较随机、错题与先修追问。抽检未触发项。X08 分辨不会、取不出和传不过去，X11 复测写回。　gaps/G11.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X07。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

同题量对比随机抽查、历史错题和沿先修追问。独立审题者混入隐藏错标与缺先修样本，并抽查未触发项。

## 检测方法

- 准备与对照　独立评测者混入缺先修、错标、歧义、提取困难和组合失败等已知案例，隐藏类别。固定三组相同抽查题数和总时间上限。
- 检测步骤　比较随机抽题、追历史错题、沿先修逐层追问。模型先报缺口、证据和置信度。由另一人换问法、给证据复测，同时抽查未报警题。
- 计量方法　以去重概念计每百题确认缺口、每小时确认数、误报占报警比例及未报警抽检漏报比例。已知故障集另报召回率和混淆矩阵。
- 判定与处置　在同预算下找到更多经确认的真实缺口，误报与漏报不过线才优先用该方法。无真值只报确认数量，材料问题先退 X06，无法归因保留未知。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X07)　·　离线查看用 `python -B handoff.py method X07`。

## 记录指标

每百题确认缺口、误报率、抽查漏报、每个缺口用时

## 验收与去向

按复测证据选发现方法。无真值时只报确认数量，区分材料错误、不会、提取失败和未知。

## 证据交付

在运行目录填写 experiments/X07.json，将原始证据写入 artifacts/03/diagnoses.jsonl，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/03.json。

检查本组记录可执行 python handoff.py check runs/first X07。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X08 分清不会、取不出和传不过去　后续　已有可复现缺口

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X07)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/03)


---

# X08　分清不会、取不出和传不过去

所属流程 07 知识调用、传递与预测写回　·　首批验证　·　调用诊断 AI

先读 START_HERE.md、AI_INDEX.md、ai/X08.json、flows/07.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X07 已整理开发缺口

- X07 模型能否主动找出真缺口　前置　已有可复现缺口

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X08)　·　`python -B preflight.py X08`。先查全程 S00 与阶段 S02。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X08.1　已解决 · 合问失败却不知哪一步先错

将 A 到 B、B 到 C 和 A 到 C 绑定为同族，先分别闭卷测试。

检查　只在两步单独均正确的子集计算组合缺口，另报全体分母。

[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)　[HotpotQA](https://hotpotqa.github.io/)　[CheckList](https://github.com/marcotcr/checklist)

### X08.2　已解决 · 给出 B 后变好也可能只是多了提示词

加入自生成 B、正确 B、错误 B 和等长无信息草稿，重置独立会话。

检查　比较条件差与错 B 诱导率，检查 B 未泄漏最终答案。

[Hopping Too Late](https://aclanthology.org/2024.emnlp-main.781/)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[CheckList](https://github.com/marcotcr/checklist)

### X08.3　没解决 · 两步都会就能保证在新关系上自动组合吗

已有受控两跳研究，语言、关系与训练暴露改变时缺少保证。

检查　分别留出新实体和新关系，X11 重用同口径，不把给答案成绩算闭卷提升。

[Hopping Too Late](https://aclanthology.org/2024.emnlp-main.781/)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)

### B07-08　没解决 · 一条报警直接成为知识缺失标签

X07 → X08　硬前置，已有可复现缺口。

交证据、置信度、未报警对照和疑似原因，暂不写入训练真值。

检查　换问法重现后做两跳分解，未重现退回观察池。

[Don’t Hallucinate, Abstain](https://arxiv.org/abs/2402.00367)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)　[RKI](https://arxiv.org/abs/2610.36811)

### B08-09　已解决 · 补课材料抄入前测的正确中间量

X08 → X09　硬前置，已归档分步调用前测。

只交训练族和诊断类型，留出 B 与评测变体独立封存。

检查　按共享事实比对训练与测试，冲突退回出题。

[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[CheckList](https://github.com/marcotcr/checklist)

### B08-13　已解决 · 单步本身不会却送去修表示传递

X08 → X13　跨阶段 · 硬前置，前测表明单步可用。

交两步独立均过的题族、错误链路和分母。

检查　先重查每个单步，缺事实的返回 X07。

[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

## 本组落地缺口

本组准备　替换站点题为真实两跳材料，接入 350M 作答。单步、自答传递、等词元、给对、给错分开跑。

核实依据　保存答对两个单步的分母及条件正确率。保留干预日志，07 记 pre_only。

- G10 独立评分与盲测系统 【直接复用 · 需要开发】　包内 tools/two-hop/station.py test 可直接核对样例评分。公开站点题只供演练。核查题源和盲测分母，参考 EVIDENCE.md。　为真实任务补独立评分器、分区去重、答案隔离与一次性揭晓。先用已知对错和歧义样本测评分，再封存候选。　gaps/G10.md
- G11 自主知识缺口发现系统 【需要开发】　复用两跳任务的单步、合问、自答与错配对照设计。　锁定已审题单，比较随机、错题与先修追问。抽检未触发项。X08 分辨不会、取不出和传不过去，X11 复测写回。　gaps/G11.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X08。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

同题分别测单步 A、单步 B、合问、自答后传递、等词元草稿、给对中间项、故意给错项。换问法并加开卷对照。

## 检测方法

- 准备与对照　给真实关系 A→B、B→C 各准备单问与合问。新会话分开测试两道单问，先冻结两道都答对的题簇清单。
- 检测步骤　在同一清单比较直接合问、传入模型自己的 B、等词元草稿、给正确 B、给错误 B 和开卷。重排问法，隔离会话，不把给出的 B 写入训练。
- 计量方法　报双单步正确数、该集合合问正确率、自答传递相对等长草稿的增益、给对与给错之差。另报全部题得分。分母为零记不可判。
- 判定与处置　单步弱就补事实，自答传递显著改善就查传递接口，给对仍错就查第二跳和任务表述。完成前测后保留快照，流程 07 暂记 pre_only，供 X11 复核。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X08)　·　离线查看用 `python -B handoff.py method X08`。

## 记录指标

双单步全对数、条件合问率、自答传递增益、错项敏感度

## 验收与去向

单步弱先补事实。给对仍错查第二步。自答恢复先查接口。分母为零记不可判，完成前测后才做 X09。

将 access_pre.json 和 intervention_log.csv 交给 04。结果标记 pre_only，前测不依赖训练。

## 证据交付

在运行目录填写 experiments/X08.json，将原始证据写入 artifacts/07/access_pre.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/07.json。

检查本组记录可执行 python handoff.py check runs/first X08。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X09 哪类练习最值得短训　后续　已归档分步调用前测
- X13 换一种表达能否恢复传递　按需　前测表明单步可用

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X08)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/07)


---

# X09　哪类练习最值得短训

所属流程 04 JEPA 预测训练与等预算短训　·　首批验证　·　学生训练 AI

先读 START_HERE.md、AI_INDEX.md、ai/X09.json、flows/04.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X08 前测完成

- X08 分清不会、取不出和传不过去　前置　已归档分步调用前测

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X09)　·　`python -B preflight.py X09`。先查全程 S00 与阶段 S02。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X09.1　已解决 · 补课损失主要来自题干和填充

复用监督训练与忽略标签，按实际 tokenizer 检查目标边界。

检查　解码一条参与损失的 token，核对标签偏移和有效数，空目标停批。

[Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)　[PyTorch · CrossEntropyLoss](https://docs.pytorch.org/docs/2.16/generated/torch.nn.CrossEntropyLoss.html)

### X09.2　已解决 · 主动选课因更多生成和筛选时间虚高

同父版比较随机、错题、先修和试训选课，计入出题、选样和失败开销。

检查　比较等词元及等时间曲线，并报最差旧题。

[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)　[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X09.3　没解决 · 哪种补课策略在低预算下对新章最好

学习进度和试训奖励可复用，没有对该任务流稳定的固定优先级。

检查　先在开发区对称试训，冻结赢家后用新章节与简单规则配对。

[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)

### X09.4　已解决 · 不同错因总是接受同一种补课

用状态驱动的候选表，分别尝试补事实、补提取练习、补组合与保持。

检查　同一弱项经训练后重新诊断，按独立后测比较各动作。

[RKI](https://arxiv.org/abs/2610.36811)　[MIT · SEAL](https://arxiv.org/abs/2506.10943)

### B08-09　已解决 · 补课材料抄入前测的正确中间量

X08 → X09　硬前置，已归档分步调用前测。

只交训练族和诊断类型，留出 B 与评测变体独立封存。

检查　按共享事实比对训练与测试，冲突退回出题。

[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[CheckList](https://github.com/marcotcr/checklist)

### B09-10　已解决 · 切换损失时同时换了课程

X09 → X10　硬前置，锁定训练课程与预算。

交父快照、课程顺序、有效词元和用时限额。

检查　比输入批次清单及训练参数数，不匹配分开报告。

[Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B09-27　已解决 · 日志只留最佳课程，状态动作组合缺乏覆盖

X09 → X27　跨阶段 · 硬前置，留下多次课程动作记录。

交可选课程、选择时可见特征、拒绝项和所有实跑回报。

检查　逐条核对时间顺序，未试动作只作未知。

[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

## 本组落地缺口

本组准备　准备均匀、补先修、改写、组合反例四套采样。统一训练词元、父快照和重置逻辑，加不更新参照。

核实依据　开发集选课。记录样本顺序、失败成本与动作前后状态，供 X27 使用。

- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G08 真实知识训练数据集 【补数据】　已公开站点题可演练切分，正式数据须另备。　X01 先准备旧题锚点，X04 另设独立工程小样。正式材料按出处、概念与第二步事实拆开，准备先修、反例、修订记录与留出题。　gaps/G08.md
- G11 自主知识缺口发现系统 【需要开发】　复用两跳任务的单步、合问、自答与错配对照设计。　锁定已审题单，比较随机、错题与先修追问。抽检未触发项。X08 分辨不会、取不出和传不过去，X11 复测写回。　gaps/G11.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X09。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

同一父快照重置四次，比较均匀抽样、补先修、改写提取、组合与反例。保留不更新参照。统一训练词元和评测概念。

## 检测方法

- 准备与对照　从同一父版复制四个训练组及一个不更新参照。仅用开发材料构造均匀抽样、补先修、改写提取、组合反例四套课程。
- 检测步骤　每组重置优化器、随机状态，用相同可训练参数、词元和时间上限。按相同进度测未见关系、改写题与固定旧题，记录出题选样耗时。
- 计量方法　计算相对不更新和均匀训练的配对正确率差、旧题最差下降及总分钟。按缺口类型检查哪类补课有效。
- 判定与处置　开发集收益超过波动且旧题、成本合格才选择该课程。无优势保留均匀组，复查 X04 更新、X07 分类及 X08 前测。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X09)　·　离线查看用 `python -B handoff.py method X09`。

## 记录指标

未见关系迁移增益、旧题下降、实际总分钟

## 验收与去向

只据开发集选择课程。若均无增益，保留均匀训练作对照并回查 X04、X07、X08。

## 证据交付

在运行目录填写 experiments/X09.json，将原始证据写入 artifacts/04/training_arms.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/04.json。

检查本组记录可执行 python handoff.py check runs/first X09。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X10 预测训练是否胜过普通微调　后续　锁定训练课程与预算
- X27 残差预测能否更准　按需　留下多次课程动作记录

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X09)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/04)


---

# X10　预测训练是否胜过普通微调

所属流程 04 JEPA 预测训练与等预算短训　·　首批验证　·　学生训练 AI

先读 START_HERE.md、AI_INDEX.md、ai/X10.json、flows/04.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X09 锁定课程

- X09 哪类练习最值得短训　前置　锁定训练课程与预算
- X14 是哪一侧没学动　回测　更改学习率后重跑训练和后测

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X10)　·　`python -B preflight.py X10`。先查全程 S00 与阶段 S02。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X10.1　已解决 · 目标编码器反向收梯度或读取未来答案

目标端停止梯度并隔离输入，若采用 EMA 单独记录更新顺序。

检查　检查目标参数无梯度，替换不可见目标时预测器的前向输出不变。补查「混合精度跳步时 EMA 教师仍推进」时，若按成功更新计步，制造一次跳步并记录学生、教师、动量调度和恢复后首步。跳步时教师及调度不推进，恢复后与同一成功步序列对齐。

[Meta · I-JEPA](https://github.com/facebookresearch/ijepa)　[PyTorch · detach](https://docs.pytorch.org/docs/2.16/generated/torch.Tensor.detach.html)　[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)　[PyTorch · AMP](https://docs.pytorch.org/docs/2.16/notes/amp_examples.html)

### X10.2　已解决 · 新增训练目标和增加训练量混在一起

保留同数据普通监督，分别加表征预测和语义轨迹目标，匹配训练参数与预算。

检查　只切一项损失，关闭教师与检索后统一评测。

[LLM-JEPA](https://arxiv.org/abs/2509.14252)　[Semantic Tube Prediction](https://proceedings.mlr.press/v306/huang26s.html)　[Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)

### X10.3　没解决 · JEPA 对本项目关系迁移有多少独立净增益

已知论文提供任务内结果，缺少本组合等预算外推依据。

检查　核实 X09 配置，按概念簇比较闭卷新关系和旧题，区间跨门槛补测。

[LLM-JEPA](https://arxiv.org/abs/2509.14252)　[The JEPA Paradox in Language](https://arxiv.org/abs/2607.23531)　[ER-JEPA](https://arxiv.org/abs/2609.36952)

### X10.4　没解决 · 预测器靠目标位置、长度或模板降低损失

同模板同长度同位置内错配不同关系族的语义目标，增加只读元数据的基线。等预算比较原配对、错配和 λ=0 组的闭卷未见关系成绩。

检查　若置换后收益相当或元数据已能解释收益，暂缓语义迁移归因。

[Meta · I-JEPA](https://github.com/facebookresearch/ijepa)　[CheckList](https://github.com/marcotcr/checklist)

### B09-10　已解决 · 切换损失时同时换了课程

X09 → X10　硬前置，锁定训练课程与预算。

交父快照、课程顺序、有效词元和用时限额。

检查　比输入批次清单及训练参数数，不匹配分开报告。

[Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B14-10　已解决 · 修学习率后未同步重跑监督对照

X14 → X10　跨阶段 · 复测或回流，更改学习率后重跑训练和后测。

交新分组参数、步长和旧赢家搜索成本。

检查　同父版本补跑普通监督与预测训练。

[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B10-11　已解决 · 干预时权重仍在更新

X10 → X11　硬前置，冻结候选，切换写回方式。

交冻结候选、写回层位、幅度和开关表。

检查　停训练后同输入复跑原候选，再做错配。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### B10-12　已解决 · 训练曲线与表征来自不同步号

X10 → X12　硬前置，提供同预算训练曲线。

连同快照交固定探针批、掩码、步号和 H、Z 采样口径。

检查　按运行号和步号关联，无法重建的点标缺测。

[NumPy · SVD](https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B10-14　已解决 · 只看损失曲线无法复盘哪侧失衡

X10 → X14　跨阶段 · 硬前置，两侧有效更新失衡时复查。

交同一训练步的参数组、缩放、梯度与有效更新。

检查　检查冻结侧位移，再开四组对照。

[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)　[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)

### B10-27　已解决 · 同一父轨迹的相邻步骤被拆入训练和验证

X10 → X27　跨阶段 · 硬前置，有多个父版本及可留出的真实试训。

交父子关系、试训轨迹和预测时间截点。

检查　按父轨迹整族隔离，再核对时间先后。

[scikit-learn · TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

## 本组落地缺口

本组准备　明确读写层、预测目标、编码器更新方式、掩码、梯度截断、LoRA 秩和 λ。实现可重置的四组对照。

核实依据　同时比较普通 LoRA 和同构 λ 为零。无闭卷增益时不认定知识提升。

- G05 JEPA 模块架构代码 【需要开发】　复用已核实的模块接口和已有张量操作。　定义上下文、预测目标、表示维度、预测头、目标更新规则和输出开关。X02 只需可关断的空块，X10 才需要完整预测路径。　gaps/G05.md
- G06 JEPA 与冻结权重直接连接 【需要开发】　用 X01 的真实层表选择挂接点，保留原始前向。　在冻结主干内部读出并写回残差。只开放白名单参数，检查因果掩码、缓存连续性与卸载路径。　gaps/G06.md
- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X10。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

比较不更新、等参数 LoRA、同结构预测损失权重为零和大于零。固定课程与样本顺序，目标端停止梯度，预测端看不到答案。

## 检测方法

- 准备与对照　锁定 X09 课程和样本顺序。设置不更新、等参数普通 LoRA、相同 JEPA 结构但预测损失系数 λ=0、λ>0 四组。
- 检测步骤　相同父版与预算训练，核对目标端停止梯度、预测端看不到目标答案。评测关闭教师、检索和额外提示，独立测未见关系与旧题。
- 计量方法　分别计算 λ>0 相对 λ=0 和最强普通训练的闭卷配对增益，记录预测损失、训练时长、显存和最坏旧题下降。
- 判定与处置　两项能力对照均过线且约束满足，才支持预测目标有贡献。仅损失下降保留为训练现象。查 X14 两侧更新后再复测。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X10)　·　离线查看用 `python -B handoff.py method X10`。

## 记录指标

闭卷迁移净增益、预测损失、旧题下降、训练成本

## 验收与去向

同时比较最强普通分支和关损失组。只有预测损失下降时，知识收益仍待验证。

## 证据交付

在运行目录填写 experiments/X10.json，将原始证据写入 artifacts/04/student_candidates.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/04.json。

检查本组记录可执行 python handoff.py check runs/first X10。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X11 模型是否真的使用预测写回　后续　冻结候选，切换写回方式
- X12 增益能否复现且表征健康　后续　提供同预算训练曲线
- X14 是哪一侧没学动　按需　两侧有效更新失衡时复查
- X27 残差预测能否更准　按需　有多个父版本及可留出的真实试训

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X10)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/04)


---

# X11　模型是否真的使用预测写回

所属流程 07 知识调用、传递与预测写回　·　首批验证　·　调用诊断 AI

先读 START_HERE.md、AI_INDEX.md、ai/X11.json、flows/07.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X10 已有候选

- X10 预测训练是否胜过普通微调　前置　冻结候选，切换写回方式
- X13 换一种表达能否恢复传递　回测　更改接口后重做写回干预
- X15 如何预防或修复表征退化　回测　正则改变后复查写回与稳定性

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X11)　·　`python -B preflight.py X11`。先查全程 S00 与阶段 S02。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X11.1　已解决 · 看到相关性就认为模型用到了写回

在同层同位置切换关闭、真实、错配和等范数向量，锁定后续计算。

检查　相同输入保存每个干预前后差及首个分歧。

[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[Activation Patching 最佳实践](https://arxiv.org/abs/2309.16042)

### X11.2　已解决 · 打乱后的向量仍含正确关系或长度提示

从异关系族抽负对照并匹配位置、范数和长度，登记配对表。

检查　过滤同义答案碰撞，若对照也提升先查共同提示。

[CheckList](https://github.com/marcotcr/checklist)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### X11.3　没解决 · 怎样证明跨层写回传的是可复用知识而非单个答案

干预可证明特定案例依赖，无法自动排除所有捷径。

检查　换实体、交换关系、保留语义改变措辞，独立复测后仅声明对应范围。

[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[Hopping Too Late](https://aclanthology.org/2024.emnlp-main.781/)　[Subspace Activation Patching](https://arxiv.org/abs/2311.17030)

### B10-11　已解决 · 干预时权重仍在更新

X10 → X11　硬前置，冻结候选，切换写回方式。

交冻结候选、写回层位、幅度和开关表。

检查　停训练后同输入复跑原候选，再做错配。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### B13-11　已解决 · 更换接口却继续引用旧写回因果结论

X13 → X11　跨阶段 · 复测或回流，更改接口后重做写回干预。

交变更前后映射和原干预表，另建复测号。

检查　同位置重做真实、关闭和错配，原结论只保留在旧版。

[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[CheckList](https://github.com/marcotcr/checklist)

### B15-11　已解决 · 正则抬高有效秩就结束检查

X15 → X11　跨阶段 · 复测或回流，正则改变后复查写回与稳定性。

交新候选、正则强度和 H、Z 曲线。

检查　重走写回干预与 X12 短学，缺任务增益不宣布修复。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### B11-12　已解决 · 把暂时干预后的网络当健康候选

X11 → X12　硬前置，写回后测已归档。

交干预记录和原始未干预版本，卸载全部临时钩子。

检查　原候选复放一致后再做短学与旧题复测。

[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

### B11-13　没解决 · 写回有效能否证明两个模块的表示不匹配

X11 → X13　跨阶段 · 硬前置，后测显示传递受阻。

交 X08 两个单步均正确的题族和 X11 等幅错配记录。在训练锚点上拟合对齐，另用打乱锚点、原向量、读出再编码作对照。

检查　固定接收端，在新关系上同时比较合问正确率和答案对数概率。若打乱锚点也改善或方向随指标改变，退回 X11 排除幅度和提示效应。

[Subspace Activation Patching](https://arxiv.org/abs/2311.17030)　[Activation Patching 最佳实践](https://arxiv.org/abs/2309.16042)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[SciPy · 正交 Procrustes](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.orthogonal_procrustes.html)

## 本组落地缺口

本组准备　从同一候选关教师、关检索，切换关写回、真写回、乱序、幅度变化、等范数错配。

核实依据　按题号配对 X08。记录 precheck_ref，补齐 07 后测。错配同样有效时查旁路。

- G06 JEPA 与冻结权重直接连接 【需要开发】　用 X01 的真实层表选择挂接点，保留原始前向。　在冻结主干内部读出并写回残差。只开放白名单参数，检查因果掩码、缓存连续性与卸载路径。　gaps/G06.md
- G11 自主知识缺口发现系统 【需要开发】　复用两跳任务的单步、合问、自答与错配对照设计。　锁定已审题单，比较随机、错题与先修追问。抽检未触发项。X08 分辨不会、取不出和传不过去，X11 复测写回。　gaps/G11.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X11。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

冻结同一候选，关闭教师和检索。比较关写回、正常写回、打乱、只改幅度、等范数错配。用相同问题做前后测。

## 检测方法

- 准备与对照　冻结 X10 的同一候选和 X08 前测题簇，关闭检索和教师。记录模型自己的预测写回量，保留相同读写层和解码预算。
- 检测步骤　逐题切换关闭写回、真实写回、跨样本打乱、等范数错误向量、只改幅度。保持额外计算接近，错配来自不同关系且与正解无关。
- 计量方法　比较真实写回相对关闭、错配和打乱的条件合问率差，另报全题差、延迟和写回范数。原前测分母与当前分母分别保留。
- 判定与处置　正常内容稳定胜过关闭与匹配对照才支持内容被利用。错配也涨就查强度、额外计算和旁路。写入后测并关联前测快照，流程 07 才算完成。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X11)　·　离线查看用 `python -B handoff.py method X11`。

## 记录指标

写回相对关停与错配的条件得分差、额外词元与延迟

## 验收与去向

正常写回稳定胜出才支持内容有效。错配也有效先查幅度、额外计算和旁路。归档完整后测。

引用 X08 的原始快照并补齐 access_post.json。重测时保留旧结果，不能覆盖前测。

## 证据交付

在运行目录填写 experiments/X11.json，将原始证据写入 artifacts/07/access_post.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/07.json。

检查本组记录可执行 python handoff.py check runs/first X11。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X12 增益能否复现且表征健康　后续　写回后测已归档
- X13 换一种表达能否恢复传递　按需　后测显示传递受阻

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X11)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/07)


---

# X12　增益能否复现且表征健康

所属流程 05 表征稳定性与可塑性实验　·　首批验证　·　表征诊断 AI

先读 START_HERE.md、AI_INDEX.md、ai/X12.json、flows/05.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X10、X11

- X10 预测训练是否胜过普通微调　前置　提供同预算训练曲线
- X11 模型是否真的使用预测写回　前置　写回后测已归档

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X12)　·　`python -B preflight.py X12`。先查全程 S00 与阶段 S02。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X12.1　已解决 · 投影 Z 看起来分散，编码 H 已退化

固定有效位置并中心化，分别看 H 和 Z 的奇异值谱、有效秩与尺度。

检查　同样本数比较，零谱单列，秩上限为样本数减一与维数的较小值。补查「全局有效秩正常，单个关系族内部已经塌缩」时，按关系和位置等量分层，比较族内中心化谱、同族区分率和新题表现。族内谱与能力同步恶化时查该族，样本不足时单列。

[NumPy · SVD](https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html)　[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)

### X12.2　已解决 · 旧题成绩正常但学不进下一批

对候选和对照追加等量新任务，记录达到同一成绩所需步数和旧题变化。

检查　固定额外预算，未达标单列，不从均值剔除。

[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### X12.3　没解决 · 能否用单一秩阈值预测语言模型后续可学性

几何指标能报警，未找到跨层、跨章节的充分判据。

检查　对照未来学习曲线校准告警，单看秩变化不触发扩容。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[LeJEPA · SIGReg](https://arxiv.org/abs/2511.08544)　[The JEPA Paradox in Language](https://arxiv.org/abs/2607.23531)

### B10-12　已解决 · 训练曲线与表征来自不同步号

X10 → X12　硬前置，提供同预算训练曲线。

连同快照交固定探针批、掩码、步号和 H、Z 采样口径。

检查　按运行号和步号关联，无法重建的点标缺测。

[NumPy · SVD](https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B11-12　已解决 · 把暂时干预后的网络当健康候选

X11 → X12　硬前置，写回后测已归档。

交干预记录和原始未干预版本，卸载全部临时钩子。

检查　原候选复放一致后再做短学与旧题复测。

[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

### B12-14　没解决 · 看到秩下降就能判定是哪一侧的学习率错了吗

X12 → X14　跨阶段 · 按需采用，表征诊断提示单侧更新异常。

交相同样本和掩码下的 H、Z 谱、两侧梯度与实际权重位移。先复算有效样本数和表征相似度，再跑都不变、只调前、只调后、同时调四组。

检查　同父版同预算复测两步和合问。若只恢复秩、任务仍差，退回 X12 查样本覆盖和正则，不能据此改学习率或扩容。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[Kornblith 等 · CKA](https://proceedings.mlr.press/v97/kornblith19a.html)　[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)

### B12-15　已解决 · 只交最后一个退化快照，无法区分预防和修复

X12 → X15　跨阶段 · 硬前置，表征退化时再比较正则。

同时保存异常前健康版和首次异常版。

检查　同一批探针确认退化再分两路开跑。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### B12-16　已解决 · 共享试验换了输入位置或可用参数量

X12 → X16　跨阶段 · 硬前置，检查稳定性后仍有复用疑点。

交合格固定版、候选位置、调用次数和任务分层。

检查　参数与调用成本双口径不全则补基线。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[PCGrad](https://arxiv.org/abs/2001.06782)

### B12-21　已解决 · 合格固定版被强制经过扩容

X12 → X21　跨阶段 · 硬前置，固定候选已合格时可直达持续学习。

交通过 X12 的固定版本和未启用分支记录。

检查　核对原版可恢复，直接建新章起点，不把跳过写成通过。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

## 本组落地缺口

本组准备　准备固定掩码、独立复测概念、旧题和新学习批次。锁定噪声、有效增益、旧题上限和配对种子。

核实依据　逐种子核对表征、可塑性、旧题与成本。只提名继续验证的候选。

- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G10 独立评分与盲测系统 【直接复用 · 需要开发】　包内 tools/two-hop/station.py test 可直接核对样例评分。公开站点题只供演练。核查题源和盲测分母，参考 EVIDENCE.md。　为真实任务补独立评分器、分区去重、答案隔离与一次性揭晓。先用已知对错和歧义样本测评分，再封存候选。　gaps/G10.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X12。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

固定掩码和探针，跟踪隐藏层与投影层。用新开发样本、配对种子复测新旧题，再短学一批新内容检查可塑性。

## 检测方法

- 准备与对照　固定探针输入、样本量、位置掩码和对照快照。在编码器输出及投影输出分别采样，留一批尚未学习的新概念。
- 检测步骤　沿训练进度记录表征，中心化后做奇异值分解。用新开发题复测，再让相同候选和对照短学相同新批次并复测新旧题。
- 计量方法　按归一化奇异值 p 计算有效秩 exp(−Σp·ln p)，忽略零项。总和为零单记退化。并报逐维方差、相似度、新批次增益及最坏旧题下降。
- 判定与处置　固定版获得稳定净收益且仍能学习、旧题合格，可直达 X21。投影健康但编码器退化查 X15，写回异常查 X13，不能只靠有效秩批准升级。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X12)　·　离线查看用 `python -B handoff.py method X12`。

## 记录指标

有效秩、逐维方差、相似度、新题净增益、最坏旧题下降

## 验收与去向

净增益过线且旧题和成本合格才保留候选。稳定可转 X21，异常按原因选做 X13–X20。

本轮只提名，稳定版本的升级在 X26 裁决。

## 证据交付

在运行目录填写 experiments/X12.json，将原始证据写入 artifacts/05/stability_report.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/05.json。

检查本组记录可执行 python handoff.py check runs/first X12。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X14 是哪一侧没学动　可选　表征诊断提示单侧更新异常
- X15 如何预防或修复表征退化　按需　表征退化时再比较正则
- X16 共享模块和转换接口谁起作用　按需　检查稳定性后仍有复用疑点
- X21 先修学习是否促进跨章迁移　后续　固定候选已合格时可直达持续学习

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X12)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/05)


---

# X13　换一种表达能否恢复传递

所属流程 07 知识调用、传递与预测写回　·　按需诊断　·　调用诊断 AI

先读 START_HERE.md、AI_INDEX.md、ai/X13.json、flows/07.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X08 单步已会，X11 传递弱

- X08 分清不会、取不出和传不过去　前置　前测表明单步可用
- X11 模型是否真的使用预测写回　前置　后测显示传递受阻

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X13)　·　`python -B preflight.py X13`。先查全程 S00 与阶段 S03。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### B13-11　已解决 · 更换接口却继续引用旧写回因果结论

X13 → X11　跨阶段 · 复测或回流，更改接口后重做写回干预。

交变更前后映射和原干预表，另建复测号。

检查　同位置重做真实、关闭和错配，原结论只保留在旧版。

[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[CheckList](https://github.com/marcotcr/checklist)

### X13.1　已解决 · 前后模块坐标系不同，对齐时又用到了测题

只在训练锚点拟合等维正交映射，固定后在独立锚点验证。

检查　检查维数、中心化与残差，打乱锚点应削弱对齐效果。

[SciPy · 正交 Procrustes](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.orthogonal_procrustes.html)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### X13.2　已解决 · 直接传向量与重新编码缺少参照

在训练区建原型，比较原向量、正确原型、错误原型及读出再编码。

检查　固定接收层和后续词元，记录重建误差及合问成绩。

[Prototypical Networks](https://arxiv.org/abs/1703.05175)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### X13.3　没解决 · 一个转换器能否通用到不同层位和新关系

线性对齐仅覆盖已拟合空间，不能保证语义等价。

检查　留出层对与关系族，若收益只在锚点出现就回 X11。

[Hopping Too Late](https://aclanthology.org/2024.emnlp-main.781/)　[SciPy · 正交 Procrustes](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.orthogonal_procrustes.html)

### B08-13　已解决 · 单步本身不会却送去修表示传递

X08 → X13　跨阶段 · 硬前置，前测表明单步可用。

交两步独立均过的题族、错误链路和分母。

检查　先重查每个单步，缺事实的返回 X07。

[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

### B11-13　没解决 · 写回有效能否证明两个模块的表示不匹配

X11 → X13　跨阶段 · 硬前置，后测显示传递受阻。

交 X08 两个单步均正确的题族和 X11 等幅错配记录。在训练锚点上拟合对齐，另用打乱锚点、原向量、读出再编码作对照。

检查　固定接收端，在新关系上同时比较合问正确率和答案对数概率。若打乱锚点也改善或方向随指标改变，退回 X11 排除幅度和提示效应。

[Subspace Activation Patching](https://arxiv.org/abs/2311.17030)　[Activation Patching 最佳实践](https://arxiv.org/abs/2309.16042)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[SciPy · 正交 Procrustes](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.orthogonal_procrustes.html)

### B13-16　已解决 · 对齐器拟合过后续共享评测题

X13 → X16　按需采用，使用验证过的对齐接口。

交训练锚点清单、冻结映射和维数协议。

检查　重放未见锚点，交集非空则重拟合。

[SciPy · 正交 Procrustes](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.orthogonal_procrustes.html)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

## 本组落地缺口

本组准备　准备已对齐词典或仅用训练材料制作的原型、窄读出器和等幅错配原型。

核实依据　原型真实对齐且错配失效才支持接口贡献。无法对齐就跳过映射。

- G06 JEPA 与冻结权重直接连接 【需要开发】　用 X01 的真实层表选择挂接点，保留原始前向。　在冻结主干内部读出并写回残差。只开放白名单参数，检查因果掩码、缓存连续性与卸载路径。　gaps/G06.md
- G11 自主知识缺口发现系统 【需要开发】　复用两跳任务的单步、合问、自答与错配对照设计。　锁定已审题单，比较随机、错题与先修追问。抽检未触发项。X08 分辨不会、取不出和传不过去，X11 复测写回。　gaps/G11.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X13。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

在同一冻结快照比较原向量、等幅训练原型、窄读出器和等范数错误原型。只用模型自己的中间预测。

## 检测方法

- 准备与对照　仅在 X08 单步合格而 X11 写回利用差时测试。冻结学生，用训练区建立对齐原型和窄读出器，禁止从盲题生成原型。
- 检测步骤　让模型产出自己的中间预测，分别传原向量、对应原型、等幅错误原型及读出后再编码结果。固定后半段和解码长度。
- 计量方法　报告原型覆盖率、覆盖内和全体的合问正确率、正确与错误原型差、额外成本。缺失映射单列。
- 判定与处置　只有正确转换带来可重复恢复才优先修接口。无可靠映射就跳过该映射对照。修完重跑 X10–X12。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X13)　·　离线查看用 `python -B handoff.py method X13`。

## 记录指标

原型覆盖率、留出组合正确率、对错原型差、读出成本

## 验收与去向

重表达恢复且错配失效，先修接口。缺少已对齐词典或训练原型时跳过映射，不能直接把隐藏坐标当实体概率。

## 证据交付

在运行目录填写 experiments/X13.json，将原始证据写入 artifacts/07/intervention_log.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/07.json。

检查本组记录可执行 python handoff.py check runs/first X13。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X16 共享模块和转换接口谁起作用　可选　使用验证过的对齐接口
- X11 模型是否真的使用预测写回　回测　更改接口后重做写回干预

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X13)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/07)


---

# X14　是哪一侧没学动

所属流程 04 JEPA 预测训练与等预算短训　·　按需诊断　·　学生训练 AI

先读 START_HERE.md、AI_INDEX.md、ai/X14.json、flows/04.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X10 已有候选，X04 或 X12 的诊断提示两侧更新失衡

- X10 预测训练是否胜过普通微调　前置　两侧有效更新失衡时复查
- X12 增益能否复现且表征健康　可选　表征诊断提示单侧更新异常

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X14)　·　`python -B preflight.py X14`。先查全程 S00 与阶段 S03。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### B14-10　已解决 · 修学习率后未同步重跑监督对照

X14 → X10　跨阶段 · 复测或回流，更改学习率后重跑训练和后测。

交新分组参数、步长和旧赢家搜索成本。

检查　同父版本补跑普通监督与预测训练。

[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X14.1　已解决 · 前后两块学习率不同却放进一个参数组

显式按模块名分组，分别冻结或调速，检查重复参数 ID。

检查　导出每组参数数、步长和实际更新范数。

[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)　[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)

### X14.2　已解决 · 一侧有效更新太小被另一侧掩盖

使用都关、前、后、都开四组，低秩层比较有效矩阵差。

检查　检验冻结侧更新为零，单步和合问分开看。

[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)

### X14.3　没解决 · 梯度失衡能否唯一定位知识传递方向

梯度冲突、尺度差和数据覆盖均能产生失衡。

检查　交换更新侧并做写回干预，因果方向不一致时保留多种解释。

[PCGrad](https://arxiv.org/abs/2001.06782)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### B10-14　已解决 · 只看损失曲线无法复盘哪侧失衡

X10 → X14　跨阶段 · 硬前置，两侧有效更新失衡时复查。

交同一训练步的参数组、缩放、梯度与有效更新。

检查　检查冻结侧位移，再开四组对照。

[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)　[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)

### B12-14　没解决 · 看到秩下降就能判定是哪一侧的学习率错了吗

X12 → X14　跨阶段 · 按需采用，表征诊断提示单侧更新异常。

交相同样本和掩码下的 H、Z 谱、两侧梯度与实际权重位移。先复算有效样本数和表征相似度，再跑都不变、只调前、只调后、同时调四组。

检查　同父版同预算复测两步和合问。若只恢复秩、任务仍差，退回 X12 查样本覆盖和正则，不能据此改学习率或扩容。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[Kornblith 等 · CKA](https://proceedings.mlr.press/v97/kornblith19a.html)　[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)

## 本组落地缺口

本组准备　保存两侧更新日志与同尺度调参器。X04 故障先在接入阶段排除，X10 有候选后再做四组归因。

核实依据　前、后、同时调与不调等预算对比。恢复后重测 X10–X12。

- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X14。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

只在开发集比较不改、只调前模块、只调后模块、两侧都调。采用相同相对步幅，保持其余参数不变。

## 检测方法

- 准备与对照　使用同一 X10 候选，先确认 X04 工程链路正常。划清前后两组参数，固定训练批次、相对步幅和开发区。
- 检测步骤　比较都不改、只调前、只调后、同时调。逐层读出有效更新范数，查未指定侧是否冻结，记录两步各自答题和合问结果。
- 计量方法　分别计算前侧与后侧单独带来的增益、合调相对最佳单调的增量，并报旧题和调参总成本。
- 判定与处置　若单侧修复可复现，采用代价较低的有效路径并重测 X10–X12。两侧都无更新就退 X04，禁止据此判定容量不足。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X14)　·　离线查看用 `python -B handoff.py method X14`。

## 记录指标

两侧有效更新、单步与合问增益、旧题退步

## 验收与去向

若一侧修复可恢复能力，复跑 X10–X12。多组同时变好时按等预算确认，不移植小模型倍率。

X04 探针如未通过先修接入。X14 是锁定课程后对训练参数的独立复查。

## 证据交付

在运行目录填写 experiments/X14.json，将原始证据写入 artifacts/04/learning_curves.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/04.json。

检查本组记录可执行 python handoff.py check runs/first X14。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X10 预测训练是否胜过普通微调　回测　更改学习率后重跑训练和后测

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X14)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/04)


---

# X15　如何预防或修复表征退化

所属流程 05 表征稳定性与可塑性实验　·　按需诊断　·　表征诊断 AI

先读 START_HERE.md、AI_INDEX.md、ai/X15.json、flows/05.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X12 出现退化风险

- X12 增益能否复现且表征健康　前置　表征退化时再比较正则

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X15)　·　`python -B preflight.py X15`。先查全程 S00 与阶段 S03。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### B15-11　已解决 · 正则抬高有效秩就结束检查

X15 → X11　跨阶段 · 复测或回流，正则改变后复查写回与稳定性。

交新候选、正则强度和 H、Z 曲线。

检查　重走写回干预与 X12 短学，缺任务增益不宣布修复。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### X15.1　已解决 · 只约束投影分布仍观察到编码器趋同

原目标、加 SIGReg、再加 SADL 三臂比较，在能训练的编码分支检查约束。

检查　同时记录 H、Z、损失和梯度，冻结主干不得误更新。

[LeJEPA · SIGReg](https://arxiv.org/abs/2511.08544)　[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)

### X15.2　已解决 · 防退化与已退化后的恢复被合并报告

分别从健康快照和退化快照开试验，恢复前保留父版。

检查　分开报告首次退化时间、恢复后任务分和再学习成本。

[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### X15.3　没解决 · 已有退化能否在不丢旧知识下修复

控制与视觉结果不足以证明语言恢复，正则还可能压制合理多解。

检查　用新关系、旧章、替代说法三组检验，失败切回健康父版。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[The JEPA Paradox in Language](https://arxiv.org/abs/2607.23531)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

### B12-15　已解决 · 只交最后一个退化快照，无法区分预防和修复

X12 → X15　跨阶段 · 硬前置，表征退化时再比较正则。

同时保存异常前健康版和首次异常版。

检查　同一批探针确认退化再分两路开跑。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

## 本组落地缺口

本组准备　准备正常与退化检查点、可训练编码路径，以及原目标、加 SIGReg、再加 SADL 的对照。

核实依据　预防和恢复分开统计。只在表征与任务都改善时保留。完全冻结时只监测。

- G05 JEPA 模块架构代码 【需要开发】　复用已核实的模块接口和已有张量操作。　定义上下文、预测目标、表示维度、预测头、目标更新规则和输出开关。X02 只需可关断的空块，X10 才需要完整预测路径。　gaps/G05.md
- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X15。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

原目标、加 SIGReg、再加 SADL 三组同起点比较。健康起点做预防，退化快照做恢复，分开记录。

## 检测方法

- 准备与对照　仅对存在可训练编码器的路径做正则实验。健康起点和已退化快照分别建组，固定探针和训练预算。
- 检测步骤　每个起点比较原目标、原目标加 SIGReg、再加 SADL。核对损失确实连到编码器，保存训练曲线。用额外独立任务测恢复。
- 计量方法　记录有效秩、方差、梯度覆盖层数、恢复到参考水平的步数、独立答题与再学习速度。预防和恢复分开统计。
- 判定与处置　表征与独立能力同时改善且开销合格才保留。只把秩抬高就撤销该项，复查梯度、目标和写回。无可训练路径只监测。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X15)　·　离线查看用 `python -B handoff.py method X15`。

## 记录指标

梯度覆盖、有效秩、独立答题率、后续学习速度

## 验收与去向

表征和能力同时恢复才保留。无可训练编码器则只监测。调整后再做 X11、X12。

## 证据交付

在运行目录填写 experiments/X15.json，将原始证据写入 artifacts/05/probe_stats.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/05.json。

检查本组记录可执行 python handoff.py check runs/first X15。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X11 模型是否真的使用预测写回　回测　正则改变后复查写回与稳定性

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X15)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/05)


---

# X16　共享模块和转换接口谁起作用

所属流程 08 参数共享与模块复用　·　按需诊断　·　结构复用 AI

先读 START_HERE.md、AI_INDEX.md、ai/X16.json、flows/08.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X12 通过稳定性检查，仍需复用

- X12 增益能否复现且表征健康　前置　检查稳定性后仍有复用疑点
- X13 换一种表达能否恢复传递　可选　使用验证过的对齐接口

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X16)　·　`python -B preflight.py X16`。先查全程 S00 与阶段 S03。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X16.1　已解决 · 名为共享的块实际复制了参数

多个位置引用同一模块，按参数身份去重，钩子记录调用次数。

检查　检查优化器只有一份状态，单处更新能从另一处读到。补查「共享块重载后值相等但共享关系丢失」时，新进程恢复后从一个入口更新，检查其余入口和优化器状态数。共享入口同步且状态份数与设计一致。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[PyTorch · ModuleList](https://docs.pytorch.org/docs/2.16/generated/torch.nn.ModuleList.html)

### X16.2　已解决 · 共享梯度互相抵消但总损失下降

同快照分别求各任务梯度、夹角和合并梯度，再试冲突消解。

检查　按任务报告最差损失变化，投影方法另设对照。

[PCGrad](https://arxiv.org/abs/2001.06782)　[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)

### X16.3　没解决 · 共享带来的节省是否抵得过跨任务干扰

INTACT 提供共享思路，无法确定语言层的最优共享范围。

检查　先匹配宽度再匹配总参数，交叉测试是否对齐接口，计入调用成本。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[PCGrad](https://arxiv.org/abs/2001.06782)

### X16.4　已解决 · 每个新任务一律新增一整块

复用三选一结构空间，逐层评估直接复用、局部适配和新增。

检查　先在开发副本登记质量与新增开销，未优于复用不提名新块。

[Learn to Grow](https://arxiv.org/abs/1904.00310)　[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)

### B12-16　已解决 · 共享试验换了输入位置或可用参数量

X12 → X16　跨阶段 · 硬前置，检查稳定性后仍有复用疑点。

交合格固定版、候选位置、调用次数和任务分层。

检查　参数与调用成本双口径不全则补基线。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[PCGrad](https://arxiv.org/abs/2001.06782)

### B13-16　已解决 · 对齐器拟合过后续共享评测题

X13 → X16　按需采用，使用验证过的对齐接口。

交训练锚点清单、冻结映射和维数协议。

检查　重放未见锚点，交集非空则重拟合。

[SciPy · 正交 Procrustes](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.orthogonal_procrustes.html)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### B16-17　已解决 · 共享版调参更多，固定版成了弱对照

X16 → X17　硬前置，先让固定版获得同等调参机会。

交共享与独立同预算清单，列已消耗搜索成本。

检查　比较各组有效搜索点及最强固定版，差额先补齐。

[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　[PCGrad](https://arxiv.org/abs/2001.06782)

## 本组落地缺口

本组准备　为两处接入提供共享及独立路径，核对转换是否对齐。记录参数、调用次数和激活成本。

核实依据　分别做同宽和同参数量比较。无合法转换时仅做共享对照。

- G05 JEPA 模块架构代码 【需要开发】　复用已核实的模块接口和已有张量操作。　定义上下文、预测目标、表示维度、预测头、目标更新规则和输出开关。X02 只需可关断的空块，X10 才需要完整预测路径。　gaps/G05.md
- G06 JEPA 与冻结权重直接连接 【需要开发】　用 X01 的真实层表选择挂接点，保留原始前向。　在冻结主干内部读出并写回残差。只开放白名单参数，检查因果掩码、缓存连续性与卸载路径。　gaps/G06.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X16。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

独立或共享模块分别配原接口与已对齐转换接口。先同宽，再匹配总参数。每次记录调用次数和激活开销。

## 检测方法

- 准备与对照　固定两处调用位置。构建独立模块或共享模块两种方案，各自再分原接口与已对齐接口。缺少合法转换时仅比较共享。
- 检测步骤　先按相同宽度，再按相近总参数重复。保持任务流和调用位置相同，记录实际激活次数、梯度与开销。
- 计量方法　对每种接口分别算共享方案减独立方案的迁移分差，再比较这两个差值。同步报告总参数、峰值显存、延迟与最差任务。
- 判定与处置　共享有净贡献或同等能力下节省真实成本才复用。负迁移则保留独立路径。接近满分改用更难开发题，保留原始记录。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X16)　·　离线查看用 `python -B handoff.py method X16`。

## 记录指标

四组迁移分、交互差、实际参数、峰值显存与延迟

## 验收与去向

分别报告共享与接口贡献。无合法转换时只做共享比较，接近满分时换更难开发任务。

## 证据交付

在运行目录填写 experiments/X16.json，将原始证据写入 artifacts/08/sharing_matrix.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/08.json。

检查本组记录可执行 python handoff.py check runs/first X16。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X17 固定容量是否还有余地　按需　先让固定版获得同等调参机会

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X16)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/08)


---

# X17　固定容量是否还有余地

所属流程 08 参数共享与模块复用　·　按需诊断　·　结构复用 AI

先读 START_HERE.md、AI_INDEX.md、ai/X17.json、flows/08.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X16，拟扩容时必做

- X16 共享模块和转换接口谁起作用　前置　先让固定版获得同等调参机会

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X17)　·　`python -B preflight.py X17`。先查全程 S00 与阶段 S03。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X17.1　已解决 · 单次平缓曲线被判定为容量到顶

列出原学习率、上档、下档和续训配置，对每条路线等额搜索。

检查　只用开发数据挑赢家，换独立分区检查后段斜率。

[PyTorch · ReduceLROnPlateau](https://docs.pytorch.org/docs/2.16/generated/torch.optim.lr_scheduler.ReduceLROnPlateau.html)　[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)

### X17.2　已解决 · 挑选最好一次种子造成假平台或假突破

预登记比较窗口，保存失败曲线，用相同起点配对分析。

检查　按概念簇重采样，种子方向分裂或边界重叠先补测。

[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X17.3　没解决 · 能否由有限步平台推出结构必须改变

学习率、任务顺序和容量都可能限制结果，平台仅是候选信号。

检查　继续固定版并修复接口，记录排障后仍失败的样本才送 X18。

[PyTorch · ReduceLROnPlateau](https://docs.pytorch.org/docs/2.16/generated/torch.optim.lr_scheduler.ReduceLROnPlateau.html)　[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)

### B16-17　已解决 · 共享版调参更多，固定版成了弱对照

X16 → X17　硬前置，先让固定版获得同等调参机会。

交共享与独立同预算清单，列已消耗搜索成本。

检查　比较各组有效搜索点及最强固定版，差额先补齐。

[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　[PCGrad](https://arxiv.org/abs/2001.06782)

### B17-18　没解决 · 平台期标签被直接当作容量故障真值

X17 → X18　硬前置，最强固定版重调后仍停滞。

交重调曲线、失败任务、覆盖证据和未排除原因。

检查　X18 独立注入隐藏故障，排除数据、接口等原因后才提名。

[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

### B17-21　已解决 · 选用重调版但后续加载旧检查点

X17 → X21　跨阶段 · 按需采用，采用重调后的固定容量版本。

交搜索赢家 ID、快照、配置和重测结果。

检查　实载指纹与赢家一致，记入前期成本。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)

## 本组落地缺口

本组准备　补固定版对称调参、延长训练对照、独立开发分区与预先声明的平台期判据。

核实依据　边界最优需扩搜或标未知。固定版恢复时可直达 X21。

- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X17。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

各固定路线先用统一配置，再同额搜索学习率上下档和原值，保留延长训练对照。用独立开发分区确认最优项。

## 检测方法

- 准备与对照　选 X16 后最强合格固定路线。预先锁定等额搜索次数、训练延长量、连续观察窗口数 K 及有意义的最小进步。
- 检测步骤　统一配置先跑，再给每条路线对称调学习率上下档和原值，增加固定版续训组。用独立开发分区复核最优点和后续斜率。
- 计量方法　逐窗口记录历史最佳提升、配对区间、最优超参数是否在边界、旧题和所有搜索成本。训练损失另报。
- 判定与处置　连续 K 窗无实质改善且不确定性足够小、搜索边界已查，才提名停滞。区间宽记不确定，仍有改善则沿用固定版进入 X21。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X17)　·　离线查看用 `python -B handoff.py method X17`。

## 记录指标

重调前后差距、最佳固定版连续增益、搜索总成本

## 验收与去向

最优在边界则对称扩搜或记范围未定。能恢复则转 21。满足预设停滞条件才考虑 18。

## 证据交付

在运行目录填写 experiments/X17.json，将原始证据写入 artifacts/08/best_fixed.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/08.json。

检查本组记录可执行 python handoff.py check runs/first X17。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X18 扩容判断会不会误报　按需　最强固定版重调后仍停滞
- X21 先修学习是否促进跨章迁移　可选　采用重调后的固定容量版本

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X17)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/08)


---

# X18　扩容判断会不会误报

所属流程 09 GNB 自主扩容、验收与回滚　·　按需诊断　·　结构实验 AI 与独立恢复者

先读 START_HERE.md、AI_INDEX.md、ai/X18.json、flows/09.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X17 固定版仍停滞

- X17 固定容量是否还有余地　前置　最强固定版重调后仍停滞

## H4 人工检查　试扩前

首次试扩或改变增量范围前。在流程 09 的第 2 步之前暂停，提交以下证据。AI 不得代签。

- 核对六项诊断证据及最强固定对照的真实停滞
- 确认只改隔离副本、增量上限、试跑预算和回滚路径
- 核对候选层选择与隐藏故障标签隔离

复核记录为 reviews/H4.json。未通过时，取消试扩。回 08 复查，固定版仍可进入 10。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X18)　·　`python -B preflight.py X18`。先查全程 S00 与阶段 S03。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X18.1　已解决 · 诊断器没见过假性容量不足

构造单因子故障样例，分别改数据覆盖、标签、更新量、传递或秩，隐藏真因。

检查　独立修复单个故障后复测，列出被误判为扩容的比例。

[CheckList](https://github.com/marcotcr/checklist)　[Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)

### X18.2　已解决 · 提名试扩后才补理由，漏检没提名的案例

预先封存原因、位置和六项证据，对提名与未提名样本都抽查。

检查　H4 核对真实失败、复现、排障、传递、共享、固定平台六项及副本预算。

[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

### X18.3　没解决 · 多个故障叠加时可否稳定区分真容量不足

单故障排除法不足以识别交互，最终标签需固定与试扩反事实。

检查　对叠加故障设盲组，在 X20 回填误扩、漏扩及未定案例。

[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)　[LACE](https://arxiv.org/abs/2603.28611)

### X18.4　已解决 · 要试的层位太多，逐层完整训练代价高

用持续损失偏移产生候选时点，利用小样反向信息排序层位。

检查　用少量随机层作对照，记录提名命中率，排序不替代 H4。

[LACE](https://arxiv.org/abs/2603.28611)　[Growing Tiny Networks](https://arxiv.org/abs/2405.19816)

### B17-18　没解决 · 平台期标签被直接当作容量故障真值

X17 → X18　硬前置，最强固定版重调后仍停滞。

交重调曲线、失败任务、覆盖证据和未排除原因。

检查　X18 独立注入隐藏故障，排除数据、接口等原因后才提名。

[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

### B18-19　已解决 · 未获批就改动唯一稳定模型

X18 → X19　硬前置，H4 通过后仅在隔离副本试扩。

交 H4 允许层、参数上限、隔离副本、终止条件和父版位置。

检查　核对范围，接入改变再走 X02–X05 及 H2。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Net2Net](https://arxiv.org/abs/1511.05641)

## 本组落地缺口

本组准备　建立七类隐藏故障和独立标签。补固定版停滞、基础故障排除、复用不足等六项判断证据。

核实依据　先封存诊断再揭晓。H4 未确认，保持固定容量。

- G11 自主知识缺口发现系统 【需要开发】　复用两跳任务的单步、合问、自答与错配对照设计。　锁定已审题单，比较随机、错题与先修追问。抽检未触发项。X08 分辨不会、取不出和传不过去，X11 复测写回。　gaps/G11.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md
- G13 GNB 动态扩容机制 【需要开发】　先测共享、转换接口和固定版调参。若已恢复，跳过扩容。　最佳固定容量多次停滞才做 X18。H4 后只在隔离副本增宽或插块。接入变化时重做 X02–X05 并复查 H2。　gaps/G13.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。　gaps/G18.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md
- G20 AI 任务分派与人工检查机制 【直接复用 · 需要开发】　包内任务书、复核表、分派清单和记录检查器可直接用。　指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。　gaps/G20.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X18。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

独立评测者盲放缺数据、错标、训练不足、表征坍塌、第二步缺覆盖、接口错配、预测器过窄七类干扰。先封存判断。

## 检测方法

- 准备与对照　独立人员在副本设置缺数据、错标、训练不足、表征退化、第二步覆盖不足、接口错配、预测器过窄七种干扰，并保留正常对照。
- 检测步骤　决策器先封存原因、是否试扩和推荐位置。再逐项揭晓并修复故障，重测原失败。核对真实失败、可复现、基础排障、传递验证、复用不足、固定停滞六项证据。
- 计量方法　列故障混淆表、错误提名数及其分母、证据缺项、增量上限和回滚点。真正容量不足留给 X19–X20 验证。
- 判定与处置　六项齐全且误提名不过限才提交 H4。先修可逆的非容量问题。单凭训练停滞或一次预测不能获准扩容。
- H4　试扩前。逐项看 X18 六项证据、固定版最优点、试扩层和预算。确认副本、回滚点、提名与隐藏故障标签隔离。 未通过则按以下方式处理。取消试扩，复核 X16–X17。
- 核实 metrics 字段　fixed_plateau_verified。只填实测结果。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X18)　·　离线查看用 `python -B handoff.py method X18`。

## 记录指标

已排除原因、错判案例、试扩提名、增量预算和恢复点

## 验收与去向

核对真实失败、重复可信、基础故障排除、传递已查、复用不足、固定版停滞。缺一项先补查，H4 前不扩。

## 证据交付

在运行目录填写 experiments/X18.json，将原始证据写入 artifacts/09/capacity_case.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/09.json。

检查本组记录可执行 python handoff.py check runs/first X18。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X19 增宽或插块是否值得　按需　H4 通过后仅在隔离副本试扩

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X18)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/09)


---

# X19　增宽或插块是否值得

所属流程 09 GNB 自主扩容、验收与回滚　·　按需诊断　·　结构实验 AI 与独立恢复者

先读 START_HERE.md、AI_INDEX.md、ai/X19.json、flows/09.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X18，H4 通过

- X18 扩容判断会不会误报　前置　H4 通过后仅在隔离副本试扩

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X19)　·　`python -B preflight.py X19`。先查全程 S00 与阶段 S03。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X19.1　已解决 · 新单元接入后初始函数突变

满足条件的前馈层按 Net2Wider 分摊出权，新残差块采用零输出。

检查　归一化、共享或量化改变时不假定等价，先重做 X02–X05 和 H2。

[Net2Net](https://arxiv.org/abs/1511.05641)　[PyTorch · ModuleList](https://docs.pytorch.org/docs/2.16/generated/torch.nn.ModuleList.html)

### X19.2　已解决 · 新增参数不在优化器或旧动量错位

用 ModuleList 注册新增模块并加入参数组，变形参数按名核对旧状态。

检查　检查新单元确实更新，形状不同的动量禁止按序盲载。

[PyTorch · add_param_group](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.add_param_group.html)　[PyTorch · 优化器状态字典](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.state_dict.html)

### X19.3　没解决 · 是否有可直接使用的混合层在线增宽和动量迁移

标准保函数变换未覆盖此处卷积缓存、归一化、量化与共享路由。

检查　先只扩大附加分支，依次验证函数等价、恢复、学习及边际收益。

[Net2Net](https://arxiv.org/abs/1511.05641)　[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[Successive Capacity Growth](https://arxiv.org/abs/2608.27367)

### X19.4　已解决 · 新单元完全对称，初始函数没变但学不起来

比较随机内部加零输出、单独零门控和 GradMax 初始化，在副本短训后决定保留或撤销。

检查　核验初始等价、各单元首个非零梯度和短训增益。

[GradMax](https://arxiv.org/abs/2201.05125)　[Gate-Zero Growth](https://arxiv.org/abs/2607.14571)　[Successive Capacity Growth](https://arxiv.org/abs/2608.27367)

### X19.5　已解决 · 扩容后新增参数组漏接学习率调度

记录新增组和旧组在预热、衰减边界与恢复后的实际学习率。

检查　逐步对照预登记曲线，偏离则先修调度再比较扩容。

[PyTorch · StepLR](https://docs.pytorch.org/docs/2.16/generated/torch.optim.lr_scheduler.StepLR.html)　[PyTorch · add_param_group](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.add_param_group.html)

### X19.6　没解决 · 新增单元只服务少数高频题，低频题从未激活

有稀疏路由时按题族记录命中率、丢弃率和梯度，配对均衡路由。

检查　若均衡后恢复，先查分配机制再决定是否继续扩容。

[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)

### B18-19　已解决 · 未获批就改动唯一稳定模型

X18 → X19　硬前置，H4 通过后仅在隔离副本试扩。

交 H4 允许层、参数上限、隔离副本、终止条件和父版位置。

检查　核对范围，接入改变再走 X02–X05 及 H2。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Net2Net](https://arxiv.org/abs/1511.05641)

### B19-20　已解决 · 只保留成功扩容，无法估计误扩或漏扩

X19 → X20　硬前置，用真实反事实试跑验证扩容判断。

交全部提名、抽取的拒绝案例、配对试跑及撤销脚本。

检查　核对采样分母并实际切回，未覆盖部分标未知。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

## 本组落地缺口

本组准备　实现兼容增宽、插块与状态迁移。准备隔离副本、固定位置、随机位置和固定续训对照。

核实依据　H4 范围内先重做 X02–X05，复查 H2，再比较净增益与代价。

复核范围　改变位置或冻结范围，重做 X02–X05 并复核 H2。

- G05 JEPA 模块架构代码 【需要开发】　复用已核实的模块接口和已有张量操作。　定义上下文、预测目标、表示维度、预测头、目标更新规则和输出开关。X02 只需可关断的空块，X10 才需要完整预测路径。　gaps/G05.md
- G06 JEPA 与冻结权重直接连接 【需要开发】　用 X01 的真实层表选择挂接点，保留原始前向。　在冻结主干内部读出并写回残差。只开放白名单参数，检查因果掩码、缓存连续性与卸载路径。　gaps/G06.md
- G13 GNB 动态扩容机制 【需要开发】　先测共享、转换接口和固定版调参。若已恢复，跳过扩容。　最佳固定容量多次停滞才做 X18。H4 后只在隔离副本增宽或插块。接入变化时重做 X02–X05 并复查 H2。　gaps/G13.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。　gaps/G18.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X19。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

同预算比较固定续训、复用、单层增宽、插入一块。位置选择对照固定位置和随机位置。新路径先重做 X02–X05 并复查 H2。

## 检测方法

- 准备与对照　H4 后在隔离副本准备最强固定续训、复用、增宽、插块。并设指定位置和随机位置对照，明确新增参数与耗时上限。
- 检测步骤　新接入先重做 X02–X05 并复核 H2。相同任务、相同总预算配对训练，记录改动层的有效写回和新旧题表现。
- 计量方法　计算相对最强固定方案的净迁移收益、最坏旧题下降、额外可训练参数、分钟、峰值显存和单次推理延迟。
- 判定与处置　扩容净增益过线且旧能力、资源合格才提名。位置贡献须另胜随机位置。接入不等价立即卸载，保留固定版。
- 重新复核　H2 · 接入变更后重查
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X19)　·　离线查看用 `python -B handoff.py method X19`。

## 记录指标

新关系相对最强固定版增益、旧题退步、参数增量、总成本

## 验收与去向

只有可复现净收益且旧题与资源合格才提名。出现接入偏差立即拆除，保留固定版。

改变接入位置或冻结范围时重做 X02 至 X05 并复查 H2。H4 不覆盖这项复核。

## 证据交付

在运行目录填写 experiments/X19.json，将原始证据写入 artifacts/09/growth_comparison.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/09.json。

检查本组记录可执行 python handoff.py check runs/first X19。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X20 扩错能否回退，漏扩能否发现　按需　用真实反事实试跑验证扩容判断

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X19)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/09)


---

# X20　扩错能否回退，漏扩能否发现

所属流程 09 GNB 自主扩容、验收与回滚　·　按需诊断　·　结构实验 AI 与独立恢复者

先读 START_HERE.md、AI_INDEX.md、ai/X20.json、flows/09.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X19，在 H4 范围内

- X19 增宽或插块是否值得　前置　用真实反事实试跑验证扩容判断

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X20)　·　`python -B preflight.py X20`。先查全程 S00 与阶段 S03。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X20.1　已解决 · 撤销只改结构文件，权重或游标仍是新版本

同时回退结构清单、训练快照和数据游标，重启干净进程。

检查　模拟安全中断，核对父版指纹、下一批和下一次更新。补查「单次可撤销，反复扩撤后显存和钩子累积」时，相同父版反复扩撤，预热后跟踪活跃显存、钩子、参数引用及输出。活跃资源持续增长或输出漂移就停止循环，区分分配器缓存。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[DVC](https://doc.dvc.org/start)　[PyTorch · 保存与加载](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html)　[PyTorch · max_memory_allocated](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.memory.max_memory_allocated.html)

### X20.2　已解决 · 只验证已扩样本而无法估计漏扩

分层抽取被拒和获批案例，用相同父版跑固定与扩展两臂。

检查　报告分层抽样率、误扩、漏扩和不确定区间，未实跑者不得判真值。

[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)　[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)

### X20.3　没解决 · 未执行另一条路线时能否精确获知是否误扩

单路径日志缺少反事实，抽样只能给覆盖范围内的估计。

检查　为高不确定样本补配对实跑，剩余部分记录缺失。

[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[Successive Capacity Growth](https://arxiv.org/abs/2608.27367)

### B19-20　已解决 · 只保留成功扩容，无法估计误扩或漏扩

X19 → X20　硬前置，用真实反事实试跑验证扩容判断。

交全部提名、抽取的拒绝案例、配对试跑及撤销脚本。

检查　核对采样分母并实际切回，未覆盖部分标未知。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

### B20-21　已解决 · 试扩版缺少新参数状态，进入下一章失效

X20 → X21　跨阶段 · 按需采用，采用已通过回滚检查的试扩版本。

交已通过撤销和恢复的结构清单、优化器和父版。

检查　恢复后验证新增参数参加更新，只采用一个学生起点。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[PyTorch · add_param_group](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.add_param_group.html)

## 本组落地缺口

本组准备　抽取已提名和未提名案例做受控试扩。在副本上中断，记录路由、优化器、随机状态与游标恢复。

核实依据　恢复失败撤销候选。未抽查未提名案例时，漏扩率未知。

- G13 GNB 动态扩容机制 【需要开发】　先测共享、转换接口和固定版调参。若已恢复，跳过扩容。　最佳固定容量多次停滞才做 X18。H4 后只在隔离副本增宽或插块。接入变化时重做 X02–X05 并复查 H2。　gaps/G13.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。　gaps/G18.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X20。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

在已批准的提名与未提名样本上做独立反事实试扩。主动中断副本，再恢复模型、路由、优化器、随机状态和游标。

## 检测方法

- 准备与对照　在 H4 覆盖范围内，按提名与未提名分层抽取案例，登记抽样率。保留原路由、随机状态、数据游标与优化器。
- 检测步骤　对抽取案例分别实跑固定与扩容，按 X19 的净收益判真实需要。中途注入可恢复中断，重新启动并比对下一步。另测撤销增量。
- 计量方法　报无收益提名数除以已核实提名数，以及未获提名的有效扩容数除以全部核实有效扩容数。抽样不等时用逆概率加权，附原始计数和恢复误差。
- 判定与处置　两种误判在预算内且完整恢复才保留。未抽未提名组则漏扩未知。恢复失败取消候选，回 X05 并使用旧版。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X20)　·　离线查看用 `python -B handoff.py method X20`。

## 记录指标

误扩率、漏扩率和分母、恢复后输出与下一步差异

## 验收与去向

用实测净收益判定容量需求。无未提名试跑则漏扩未知。恢复失败取消候选，转固定版。

## 证据交付

在运行目录填写 experiments/X20.json，将原始证据写入 artifacts/09/rollback_test.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/09.json。

检查本组记录可执行 python handoff.py check runs/first X20。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X21 先修学习是否促进跨章迁移　可选　采用已通过回滚检查的试扩版本

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X20)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/09)


---

# X21　先修学习是否促进跨章迁移

所属流程 10 持续学习、跨章迁移与遗忘　·　持续学习　·　持续学习 AI

先读 START_HERE.md、AI_INDEX.md、ai/X21.json、flows/10.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X12 后取合格固定版，或 X17、X20 候选

- X12 增益能否复现且表征健康　前置　固定候选已合格时可直达持续学习
- X17 固定容量是否还有余地　可选　采用重调后的固定容量版本
- X20 扩错能否回退，漏扩能否发现　可选　采用已通过回滚检查的试扩版本

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X21)　·　`python -B preflight.py X21`。先查全程 S00 与阶段 S04。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X21.1　已解决 · 旧章帮助新章还是只因多看了词元

比较正确先修、等量无关知识和未先修，用相同预算采样学习曲线。

检查　计算同进度成绩与首次达标成本，未达标记录下界。

[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)　[TutorialBank](https://aclanthology.org/P18-1057/)

### X21.2　已解决 · 章节之间重复实体让背诵冒充迁移

把共享推理规则与共享题面分开，保留换实体、换顺序测试。

检查　核对允许共享的先修事实白名单和未见组合交集。

[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)

### X21.3　没解决 · 能否预知哪些先修顺序一定产生正迁移

先修图能定可能路径，公开任务表现无法决定本章最优次序。

检查　随机交换两个可替代次序，若优势只在原题面出现则不推广。

[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### X21.4　没解决 · 章节难度与出现顺序混淆

先修图允许时交换同级章节顺序，固定各章词元和复测间隔。

检查　收益随顺序翻转就限定到对应课程顺序。

[Avalanche](https://github.com/ContinualAI/avalanche)

### B12-21　已解决 · 合格固定版被强制经过扩容

X12 → X21　跨阶段 · 硬前置，固定候选已合格时可直达持续学习。

交通过 X12 的固定版本和未启用分支记录。

检查　核对原版可恢复，直接建新章起点，不把跳过写成通过。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### B17-21　已解决 · 选用重调版但后续加载旧检查点

X17 → X21　跨阶段 · 按需采用，采用重调后的固定容量版本。

交搜索赢家 ID、快照、配置和重测结果。

检查　实载指纹与赢家一致，记入前期成本。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)

### B20-21　已解决 · 试扩版缺少新参数状态，进入下一章失效

X20 → X21　跨阶段 · 按需采用，采用已通过回滚检查的试扩版本。

交已通过撤销和恢复的结构清单、优化器和父版。

检查　恢复后验证新增参数参加更新，只采用一个学生起点。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[PyTorch · add_param_group](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.add_param_group.html)

### B21-22　已解决 · 跨章样本没有跨度标签或共享了答案

X21 → X22　硬前置，有多跨度候选时比较。

交章节顺序、先修关系和证据距离。

检查　重新计算距离，剔除截断后无证据的任务。

[TutorialBank](https://aclanthology.org/P18-1057/)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B21-23　已解决 · 第一章没有留下可比基准成绩

X21 → X23　硬前置，有按章学习记录即可测遗忘。

交各章初学时分数和该时点事实版本。

检查　没有旧版基线的格子记缺测，不能按零估算遗忘。

[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)　[TemporalWiki](https://arxiv.org/abs/2204.14211)

## 本组落地缺口

本组准备　锁定 X12 固定候选或合格的重调、试扩版本。准备相关先修、等量无关、跳过先修及同一目标章。

核实依据　比较迁移并计入先修成本。位置互换后仍有收益才支持复用。

- G08 真实知识训练数据集 【补数据】　已公开站点题可演练切分，正式数据须另备。　X01 先准备旧题锚点，X04 另设独立工程小样。正式材料按出处、概念与第二步事实拆开，准备先修、反例、修订记录与留出题。　gaps/G08.md
- G10 独立评分与盲测系统 【直接复用 · 需要开发】　包内 tools/two-hop/station.py test 可直接核对样例评分。公开站点题只供演练。核查题源和盲测分母，参考 EVIDENCE.md。　为真实任务补独立评分器、分区去重、答案隔离与一次性揭晓。先用已知对错和歧义样本测评分，再封存候选。　gaps/G10.md
- G14 持续学习与记忆回放 【需要开发】　X12 固定候选合格即可开始。采用复用或试扩版时另附 X17 或 X20。　准备跨章任务流、时间戳、回放容量和延迟复测点。比较无回放、回放与 JEPA 组合，统一总词元并等额重调。　gaps/G14.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X21。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

各组从相同版本出发。学习相关先修、等量无关材料或跳过先修，再学同一目标章。把已知关系换到第二步。

## 检测方法

- 准备与对照　从同一已验候选开始，让三组分别学相关先修、等量无关材料、跳过先修。随后学同一目标章，保留未见组合与关系反转题。
- 检测步骤　把先前学过的关系换到第二步或新语境。沿相同总学习成本取点，测闭卷答题和达到预登记成绩所需成本。
- 计量方法　报告相同总预算下的未见组合和反转题差、含先修的达标词元和分钟。未达标记录上限和未达标率。
- 判定与处置　计入先修后仍优于强对照且延迟复测保持，支持正迁移。仅原题提升就回 X08 检查提取和组合。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X21)　·　离线查看用 `python -B handoff.py method X21`。

## 记录指标

跨章新组合正确率、反转题、达到同目标所需词元和总分钟

## 验收与去向

计入先修成本后仍改善才支持正迁移。若只对原题有效，返回 08 检查调用。

从流程 05、08、09 的合格版本中只取一个。采用复用版要有 X17 记录，采用扩容版要有 X20 记录。

## 证据交付

在运行目录填写 experiments/X21.json，将原始证据写入 artifacts/10/transfer_report.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/10.json。

检查本组记录可执行 python handoff.py check runs/first X21。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X22 远距离预测是否有用　按需　有多跨度候选时比较
- X23 学新知识会忘掉哪一章　后续　有按章学习记录即可测遗忘

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X21)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/10)


---

# X22　远距离预测是否有用

所属流程 10 持续学习、跨章迁移与遗忘　·　持续学习　·　持续学习 AI

先读 START_HERE.md、AI_INDEX.md、ai/X22.json、flows/10.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X21，有多跨度候选

- X21 先修学习是否促进跨章迁移　前置　有多跨度候选时比较

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X22)　·　`python -B preflight.py X22`。先查全程 S00 与阶段 S04。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X22.1　已解决 · 长跨度任务在截断后丢掉了必要条件

登记目标跨度、可见范围与截断位置，分别构造近、远和跨章掩码。

检查　逐题确认目标不可见且所有前置证据仍可访问。

[Meta · I-JEPA](https://github.com/facebookresearch/ijepa)　[CheckList](https://github.com/marcotcr/checklist)

### X22.2　已解决 · 多尺度一起启动无法分解贡献

逐块关闭或置换输出，在邻近跨度上做负对照。

检查　核对调用计数、有效词元和每个跨度的边际变化。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### X22.3　没解决 · 如何自动选择预测跨度和分层深度

已有语言目标可做对照，缺少本任务分布的最佳路由。

检查　与单一短距及固定长距对比，额外上下文和延迟计入成本。

[Semantic Tube Prediction](https://proceedings.mlr.press/v306/huang26s.html)　[LLM-JEPA](https://arxiv.org/abs/2509.14252)

### B21-22　已解决 · 跨章样本没有跨度标签或共享了答案

X21 → X22　硬前置，有多跨度候选时比较。

交章节顺序、先修关系和证据距离。

检查　重新计算距离，剔除截断后无证据的任务。

[TutorialBank](https://aclanthology.org/P18-1057/)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B22-23　已解决 · 延迟测时少开启一个跨度模块

X22 → X23　按需采用，使用多跨度时先固定候选。

交路由配置、跨度定义、调用统计和候选指纹。

检查　相同请求比调用轨迹再记保持率。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

## 本组落地缺口

本组准备　有多跨度预测器时配置短距和分层跨度，给每个预测块加单独禁用开关。

核实依据　按距离报告贡献。无多跨度实现可从 X21 直接转 X23。

- G05 JEPA 模块架构代码 【需要开发】　复用已核实的模块接口和已有张量操作。　定义上下文、预测目标、表示维度、预测头、目标更新规则和输出开关。X02 只需可关断的空块，X10 才需要完整预测路径。　gaps/G05.md
- G14 持续学习与记忆回放 【需要开发】　X12 固定候选合格即可开始。采用复用或试扩版时另附 X17 或 X20。　准备跨章任务流、时间戳、回放容量和延迟复测点。比较无回放、回放与 JEPA 组合，统一总词元并等额重调。　gaps/G14.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X22。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

在相同训练预算下比较固定短跨度和分层跨度。逐次关闭一个预测块，分别测近距离与跨章关系。

## 检测方法

- 准备与对照　仅有多跨度预测器时执行。短跨度和分层跨度匹配参数及词元，题目按依赖距离分箱，固定每箱的独立概念。
- 检测步骤　比较短距与分层方案，再在同一分层候选中逐次停用一个块，复测该块覆盖跨度与邻近跨度的题，记录调用次数。
- 计量方法　每箱报告完整组减禁用组的正确率差、样本数、各块推理增时和显存变化。另查短距退步。
- 判定与处置　仅保留对目标跨度可重复有效且成本合格的块。无多跨度方案可转 X23，不能把未执行记成等效。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X22)　·　离线查看用 `python -B handoff.py method X22`。

## 记录指标

各跨度增益、关闭单块后的降幅、额外延迟

## 验收与去向

只保留对目标跨度有可重复贡献的块。无多跨度实现可直接做 23。

## 证据交付

在运行目录填写 experiments/X22.json，将原始证据写入 artifacts/10/transfer_report.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/10.json。

检查本组记录可执行 python handoff.py check runs/first X22。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X23 学新知识会忘掉哪一章　可选　使用多跨度时先固定候选

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X22)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/10)


---

# X23　学新知识会忘掉哪一章

所属流程 10 持续学习、跨章迁移与遗忘　·　持续学习　·　持续学习 AI

先读 START_HERE.md、AI_INDEX.md、ai/X23.json、flows/10.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X21，选用 X22 时锁定版本

- X21 先修学习是否促进跨章迁移　前置　有按章学习记录即可测遗忘
- X22 远距离预测是否有用　可选　使用多跨度时先固定候选

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X23)　·　`python -B preflight.py X23`。先查全程 S00 与阶段 S04。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X23.1　已解决 · 只看总分，某一章完全遗忘却未被发现

保存每章在每个时间点的成绩矩阵，分别算相对历史最好与学习时分数的变化。

检查　列最差章、延迟保持和有效题数，缺测格保留为空。

[Avalanche](https://github.com/ContinualAI/avalanche)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### X23.2　已解决 · 模型接受新事实后被旧答案错误扣分

按事实 ID 标注生效区间和问句时间，区分当时有效和现在有效。

检查　同题分别询问过去与当前，冲突标签回交人工。

[TemporalWiki](https://arxiv.org/abs/2204.14211)　[CheckList](https://github.com/marcotcr/checklist)

### X23.3　没解决 · 有限回放池如何自动兼顾稀有事实和最新纠错

现有采样方法可作基线，未确定对本数据流的通用配额。

检查　对比均匀、分层与错题优先，按陈旧错误复发和稀有题保持选。补查「回放池把新近纠正的事实反复改回旧值」时，比较保留旧样本、按时间标注、清除失效版本三组，在回放前后复测。当前事实复错单列，历史可答性同步记录，按两项约束选取。

[ER-JEPA](https://arxiv.org/abs/2609.36952)　[Avalanche](https://github.com/ContinualAI/avalanche)

### X23.4　已解决 · 直接事实改对，依赖它的多跳答案仍旧

更正 A→B 为 A→C，设 B→D、C→E。分开询问过去和当前的两跳终点，另测无关邻居。

检查　分别报告直接更正、派生更新、历史保留和误改率，任何必测项超限则退回。

[MQuAKE](https://aclanthology.org/2023.emnlp-main.971/)　[TemporalWiki](https://arxiv.org/abs/2204.14211)

### B21-23　已解决 · 第一章没有留下可比基准成绩

X21 → X23　硬前置，有按章学习记录即可测遗忘。

交各章初学时分数和该时点事实版本。

检查　没有旧版基线的格子记缺测，不能按零估算遗忘。

[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)　[TemporalWiki](https://arxiv.org/abs/2204.14211)

### B22-23　已解决 · 延迟测时少开启一个跨度模块

X22 → X23　按需采用，使用多跨度时先固定候选。

交路由配置、跨度定义、调用统计和候选指纹。

检查　相同请求比调用轨迹再记保持率。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B23-24　已解决 · 回放算法改变时四格训练量不等

X23 → X24　硬前置，冻结逐章保持矩阵。

交回放池版本、抽样规则、替换的词元和时点矩阵。

检查　检查每组已用总量及训练区来源，缺格不估交互。

[Avalanche](https://github.com/ContinualAI/avalanche)　[ER-JEPA](https://arxiv.org/abs/2609.36952)

## 本组落地缺口

本组准备　按顺序准备三章、事实修订时间、旧题锚点、回放池和延迟复测时间表。

核实依据　无回放和回放总词元一致。逐章记录最坏退步，已纠正事实单列。

- G08 真实知识训练数据集 【补数据】　已公开站点题可演练切分，正式数据须另备。　X01 先准备旧题锚点，X04 另设独立工程小样。正式材料按出处、概念与第二步事实拆开，准备先修、反例、修订记录与留出题。　gaps/G08.md
- G14 持续学习与记忆回放 【需要开发】　X12 固定候选合格即可开始。采用复用或试扩版时另附 X17 或 X20。　准备跨章任务流、时间戳、回放容量和延迟复测点。比较无回放、回放与 JEPA 组合，统一总词元并等额重调。　gaps/G14.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X23。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

按 A、B、C 章依次学习，比较无回放和等总词元回放。每章学完、下一章后和预先约定的延迟点重测。

## 检测方法

- 准备与对照　按固定次序准备 A、B、C 三章、稳定旧事实、已更正事实和独立复测题。预先写明延迟窗口和回放占比，盲题不入回放池。
- 检测步骤　同一父版比较无回放与等总词元回放。每章结束、学完下一章与延迟时点都重测所有已经学过的章，组成章节 × 时点矩阵。
- 计量方法　稳定事实遗忘量为历史最佳分减当前分，列最坏章节。另算更新事实新答案命中率、旧答案残留率及新章收益。
- 判定与处置　最坏遗忘不过限且能接受事实更正，才支持持续保持。超限先改回放和采样，新旧冲突条目退回 X06 核实时间。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X23)　·　离线查看用 `python -B handoff.py method X23`。

## 记录指标

逐章保持矩阵、相对历史最佳的最坏下降、更新事实命中率

## 验收与去向

旧事实按稳定与已更正分开计分。最差章节越界先改回放配比，留存完整记录。

## 证据交付

在运行目录填写 experiments/X23.json，将原始证据写入 artifacts/10/retention_matrix.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/10.json。

检查本组记录可执行 python handoff.py check runs/first X23。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X24 JEPA 和回放能否互补　后续　冻结逐章保持矩阵

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X23)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/10)


---

# X24　JEPA 和回放能否互补

所属流程 11 多机制协同与学生版本验收　·　持续学习　·　独立评测 AI

先读 START_HERE.md、AI_INDEX.md、ai/X24.json、flows/11.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X23 记录齐全

- X23 学新知识会忘掉哪一章　前置　冻结逐章保持矩阵

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X24)　·　`python -B preflight.py X24`。先查全程 S00 与阶段 S04。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X24.1　已解决 · 联合训练受益来自回放还是预测目标

固定父版跑预测开关乘回放开关四格，回放替换同量新词元。

检查　四格都有匹配种子和完整消耗，缺格只报可比对照。

[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　[ER-JEPA](https://arxiv.org/abs/2609.36952)

### X24.2　已解决 · 两个主效应叠加被当作协同

逐簇计算联合减仅预测减仅回放加两者关闭，配对估计区间。

检查　用无交互的构造数据验算差上差为零。

[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### X24.3　没解决 · 二者协同能否在更新事实和长延迟后持续

短期结果未覆盖此任务的事实变动和长期保留。

检查　同一四格增加延迟时点，交互项与最差旧题同时报告。

[ER-JEPA](https://arxiv.org/abs/2609.36952)　[LLM-JEPA](https://arxiv.org/abs/2509.14252)

### B23-24　已解决 · 回放算法改变时四格训练量不等

X23 → X24　硬前置，冻结逐章保持矩阵。

交回放池版本、抽样规则、替换的词元和时点矩阵。

检查　检查每组已用总量及训练区来源，缺格不估交互。

[Avalanche](https://github.com/ContinualAI/avalanche)　[ER-JEPA](https://arxiv.org/abs/2609.36952)

### B24-25　已解决 · 按四格结果只给优势路线重调

X24 → X25　硬前置，核心四组按计划跑完。

交四臂全部曲线、失败及剩余预算。

检查　预登记每臂同等搜索机会再重跑。

[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

## 本组落地缺口

本组准备　准备相同初始化下的纯 LoRA、加 JEPA、加回放、两者合用，回放占用原预算。

核实依据　四组均有终点。分别报告交互效应和相对最强单项的净收益。

- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G14 持续学习与记忆回放 【需要开发】　X12 固定候选合格即可开始。采用复用或试扩版时另附 X17 或 X20。　准备跨章任务流、时间戳、回放容量和延迟复测点。比较无回放、回放与 JEPA 组合，统一总词元并等额重调。　gaps/G14.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X24。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

同一父版与课程，跑完 B 纯 LoRA、J 加 JEPA、R 加回放、JR 两者都加。四组总词元一致，回放占用原预算。

## 检测方法

- 准备与对照　从同一快照建立 B 纯 LoRA、J 仅加 JEPA、R 仅加回放、JR 两者都加。统一任务顺序、总词元与评测分组。
- 检测步骤　每个种子四组跑全，回放占原预算。逐概念簇测新任务、延迟保持及旧题，保留实际用时和失败。
- 计量方法　算交互效应 JR−J−R+B 和组合相对最强单项的净胜 JR−max(B,J,R)。报告配对区间及最坏退步。
- 判定与处置　组合净胜超过门槛才值得优先选，声称正交互还须交互为正且稳定。若只赢弱组，选最强合格单项。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X24)　·　离线查看用 `python -B handoff.py method X24`。

## 记录指标

每簇交互 JR−J−R+B，组合净胜 JR−max(B,J,R)，旧题与成本

## 验收与去向

交互为正仍需检查是否超过最强单项。确认前各组不因中途排名被删。

四格必须完成计划的全部曲线，数值错误、超预算或泄漏单独停机。

## 证据交付

在运行目录填写 experiments/X24.json，将原始证据写入 artifacts/11/ablation_matrix.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/11.json。

检查本组记录可执行 python handoff.py check runs/first X24。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X25 删项重调后优势还在吗　后续　核心四组按计划跑完

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X24)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/11)


---

# X25　删项重调后优势还在吗

所属流程 11 多机制协同与学生版本验收　·　持续学习　·　独立评测 AI

先读 START_HERE.md、AI_INDEX.md、ai/X25.json、flows/11.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X24

- X24 JEPA 和回放能否互补　前置　核心四组按计划跑完

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X25)　·　`python -B preflight.py X25`。先查全程 S00 与阶段 S04。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X25.1　已解决 · 一条路线获得更多调参或重试机会

预登记搜索域、试验数、墙钟和词元上限，对失败同样记账。

检查　按实际展开配置核对重复、被剪和超时，锁定每组赢家。

[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　[Optuna · Study](https://optuna.readthedocs.io/en/stable/tutorial/10_key_features/001_first.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X25.2　已解决 · 反复用确认题挑超参导致乐观估计

训练、开发选型、独立确认与最终盲测分离，归一化只在训练区拟合。

检查　评测前冻结候选列表，检查概念组交集与访问历史。

[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### B24-25　已解决 · 按四格结果只给优势路线重调

X24 → X25　硬前置，核心四组按计划跑完。

交四臂全部曲线、失败及剩余预算。

检查　预登记每臂同等搜索机会再重跑。

[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B25-26　已解决 · 调参胜者在最终集继续筛选

X25 → X26　硬前置，锁定候选，交独立评测者。

交冻结模型、评分器版本、候选名单和独立保管记录。

检查　盲测揭晓后任何改动都另建运行，不允许同题重选。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)

## 本组落地缺口

本组准备　给四组预留同次数、同总成本重调。记录实际展开的超参和未见概念。

核实依据　如果重调消除优势，不将收益归因于结构。区间过宽则结论待定。

- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md
- G14 持续学习与记忆回放 【需要开发】　X12 固定候选合格即可开始。采用复用或试扩版时另附 X17 或 X20。　准备跨章任务流、时间戳、回放容量和延迟复测点。比较无回放、回放与 JEPA 组合，统一总词元并等额重调。　gaps/G14.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X25。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

先固定超参删项。再给四组相同数量、相同总成本的调参机会。检查实际展开的配置，换新概念做配对复验。

## 检测方法

- 准备与对照　保留 X24 四组和预先封存的独立概念簇。约定每组可试配置数、累计时间和提前停止规则。
- 检测步骤　先固定超参做删项对照，再同额独立调优。核对实际展开的配置和搜索轨迹，冻结各组赢家后在新概念上成对复测。
- 计量方法　对比调优前后的组合净胜和区间，列训练、搜索、失败开销及最差任务。若想主张等效，预设可接受差值范围。
- 判定与处置　重调后优势仍在才支持结构贡献。差异区间落在预设等效带内可选低成本方案，区间过宽则待定。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X25)　·　离线查看用 `python -B handoff.py method X25`。

## 记录指标

统一配置差、各自调优后净差、配对区间、实际总开销

## 验收与去向

若重调消除优势，不归因为结构。证据能排除实质损失时选便宜方案，区间过宽保留待定。

## 证据交付

在运行目录填写 experiments/X25.json，将原始证据写入 artifacts/11/ablation_matrix.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/11.json。

检查本组记录可执行 python handoff.py check runs/first X25。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X26 是否可以升级学生模型　后续　锁定候选，交独立评测者

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X25)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/11)


---

# X26　是否可以升级学生模型

所属流程 11 多机制协同与学生版本验收　·　持续学习　·　独立评测 AI

先读 START_HERE.md、AI_INDEX.md、ai/X26.json、flows/11.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X25 冻结候选和比较规则

- X25 删项重调后优势还在吗　前置　锁定候选，交独立评测者

## H5 人工检查　升级前

决定学生或依赖结构能否升级时。在流程 11 的第 5 步之前暂停，提交以下证据。AI 不得代签。

- 核对最强单项与合用组的同预算配对结果
- 抽查未见任务、历史最差退步、事实更新与评测独立性
- 确认模型、结构、路由和回退版本兼容且恢复演练通过
- 学生升级前从独立评测逐题记录重算能力、分母与退步，不能把制作过的训练题作为独立验收。

复核记录为 reviews/H5.json。未通过时，保留原稳定版本，不把候选加入下一轮起点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X26)　·　`python -B preflight.py X26`。先查全程 S00 与阶段 S04。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X26.1　已解决 · 盲测期间替换权重或改变解码条件

提交候选指纹、权限、解码配置和父版，独立评测后 H5 决定。

检查　抽一条日志匹配候选，揭盲后重调必须换确认题。

[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X26.2　已解决 · 均值增长但最差旧章退步，且无法切回

预先锁非退化界限，检查逐章配对差并演练恢复。

检查　关键旧题、预算、恢复任一不合就保留原学生。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### X26.3　没解决 · 一次盲测能否保证长期稳定替换

单次确认只覆盖封存任务，未来漂移与罕见故障仍未知。

检查　以有限范围批准，保存延迟复测计划和撤回点。

[TemporalWiki](https://arxiv.org/abs/2204.14211)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

### X26.4　没解决 · 切换学生版本后旧缓存仍参与推理

若跨请求复用前缀，旧版预填充后切新再切回，与各自冷启动对照。

检查　跨版本缓存应失效或按版本隔离，输出符合对应版本。

[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)

### B25-26　已解决 · 调参胜者在最终集继续筛选

X25 → X26　硬前置，锁定候选，交独立评测者。

交冻结模型、评分器版本、候选名单和独立保管记录。

检查　盲测揭晓后任何改动都另建运行，不允许同题重选。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)

### B26-29　已解决 · 用学生最终盲测记录训练剪枝器

X26 → X29　跨阶段 · 硬前置，学生版本已确认且探索曲线充足。

交 H5 认可的学生版本和另建的开发探索曲线。

检查　剪枝只在探索副本使用，盲测组不参与拟合。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Optuna · Hyperband](https://optuna.readthedocs.io/en/stable/reference/generated/optuna.pruners.HyperbandPruner.html)

### B26-30　已解决 · 同一盲题既确认学生又挑小测

X26 → X30　跨阶段 · 硬前置，H5 确认基线，再用独立题单盲选。

交已锁学生和新的独立开发题族。

检查　核对评测者可见范围，题族不重叠才开始。

[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B26-31　已解决 · 学生不断变化，策略对比没有共同起点

X26 → X31　跨阶段 · 硬前置，学生基线已锁定。

交 H5 版本和可恢复的同一父快照。

检查　两个策略先在同一控制输入上重放学生再执行。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

## 本组落地缺口

本组准备　封存学生候选、父版、最强固定版和一次性盲题。安排独立揭晓与异进程恢复。

核实依据　未见关系、旧能力、成本和恢复都达标才提交 H5，保留回退清单。

- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G10 独立评分与盲测系统 【直接复用 · 需要开发】　包内 tools/two-hop/station.py test 可直接核对样例评分。公开站点题只供演练。核查题源和盲测分母，参考 EVIDENCE.md。　为真实任务补独立评分器、分区去重、答案隔离与一次性揭晓。先用已知对错和歧义样本测评分，再封存候选。　gaps/G10.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md
- G14 持续学习与记忆回放 【需要开发】　X12 固定候选合格即可开始。采用复用或试扩版时另附 X17 或 X20。　准备跨章任务流、时间戳、回放容量和延迟复测点。比较无回放、回放与 JEPA 组合，统一总词元并等额重调。　gaps/G14.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。　gaps/G18.md
- G08 真实知识训练数据集 【补数据】　已公开站点题可演练切分，正式数据须另备。　X01 先准备旧题锚点，X04 另设独立工程小样。正式材料按出处、概念与第二步事实拆开，准备先修、反例、修订记录与留出题。　gaps/G08.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md
- G20 AI 任务分派与人工检查机制 【直接复用 · 需要开发】　包内任务书、复核表、分派清单和记录检查器可直接用。　指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。　gaps/G20.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X26。按需替换路径，准备记录不能代替 H 复核。

## 复核原始数据

学生升级前从独立评测逐题记录重算能力、分母与退步，不能把制作过的训练题作为独立验收。 详见 EVIDENCE.md。

## 实验与对照

独立评测者一次揭晓学生验收题。候选、父版、最强固定版同场测未见关系、跨章、反例和旧题。新进程重放恢复。

## 检测方法

- 准备与对照　独立评测者封存未见关系、跨章题、反例和稳定旧题。执行者先交候选、父版、最强固定版、版本指纹与恢复说明。
- 检测步骤　统一精度、解码和工具权限，一次揭晓。按独立概念计算成绩，抽查逐题记录。另在新进程重放候选和恢复父版。
- 计量方法　汇总主指标配对差和区间、旧题最坏下降、更新事实准确率、资源与恢复误差。无效或缺失题逐条说明。
- 判定与处置　全部条件符合后提交 H5。失利保留父版，已揭晓题不再作下一轮盲题。学生通过不自动替换 RSI 策略。
- H5　替换学生前。只用原始逐题记录重算未见任务净增益、最差章退步和更新事实表现。抽查回滚、最强固定版与独立揭晓时间。 未通过则按以下方式处理。保留原稳定学生。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X26)　·　离线查看用 `python -B handoff.py method X26`。

## 记录指标

主指标配对差、最坏旧题下降、峰值显存、时间与恢复误差

## 验收与去向

全部达标后提交 H5。未获批准保留父版并封存负结果。后续策略试验另留新题。

## 证据交付

在运行目录填写 experiments/X26.json，将原始证据写入 artifacts/11/independent_report.md，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/11.json。

检查本组记录可执行 python handoff.py check runs/first X26。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X29 提前停训会漏掉多少好方案　按需　学生版本已确认且探索曲线充足
- X30 怎样的测试题更能选对方案　后续　H5 确认基线，再用独立题单盲选
- X31 自主补缺是否胜过固定课程　后续　学生基线已锁定

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X26)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/11)


---

# X27　残差预测能否更准

所属流程 06 Res-JEPA 残差预测与训练动作选择　·　策略优化　·　学习效果预测 AI

先读 START_HERE.md、AI_INDEX.md、ai/X27.json、flows/06.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X09–X10 已积累多个父版本及动作记录

- X09 哪类练习最值得短训　前置　留下多次课程动作记录
- X10 预测训练是否胜过普通微调　前置　有多个父版本及可留出的真实试训

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X27)　·　`python -B preflight.py X27`。先查全程 S00 与阶段 S05。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X27.1　已解决 · 把动作结果或未来训练曲线当作预测输入

按时间和父轨迹分区，定义行动前特征白名单，执行前归档预测。

检查　删除后态、得分和文件名线索再推理，提案应不变。补查「不同父版实际共享上游轨迹，同源片段跨分区」时，追溯训练轨迹派生关系，按共同分叉前缀分组重测，公共基座另记。移除重复片段后优势消失则撤回跨轨迹泛化判断。

[scikit-learn · TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### X27.2　已解决 · 只和复杂模型比，忽略不变预测已很强

同时做零变化、线性回归、完整后态与残差目标，固定输入和容量。

检查　报告绝对误差、方向与选错损失，零变化单独分层。

[Res-JEPA](https://arxiv.org/abs/2612.30832)　[scikit-learn · Ridge](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html)

### X27.3　没解决 · 物理残差预测能否迁移到训练动作收益

语言训练时编码器可能随时间改变，潜差不能直接视为进步。

检查　锁定参考编码器与评测坐标，在新父版上比较任务净变化。

[Res-JEPA](https://arxiv.org/abs/2612.30832)　[The JEPA Paradox in Language](https://arxiv.org/abs/2607.23531)

### B09-27　已解决 · 日志只留最佳课程，状态动作组合缺乏覆盖

X09 → X27　跨阶段 · 硬前置，留下多次课程动作记录。

交可选课程、选择时可见特征、拒绝项和所有实跑回报。

检查　逐条核对时间顺序，未试动作只作未知。

[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B10-27　已解决 · 同一父轨迹的相邻步骤被拆入训练和验证

X10 → X27　跨阶段 · 硬前置，有多个父版本及可留出的真实试训。

交父子关系、试训轨迹和预测时间截点。

检查　按父轨迹整族隔离，再核对时间先后。

[scikit-learn · TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B27-28　没解决 · 残差误差变小却不改善动作排序

X27 → X28　硬前置，残差预测通过隔离检查。

交冻结预测、排序和独立真实动作池。

检查　比较首选损失及保持决策，未优于规则不进入策略。

[Res-JEPA](https://arxiv.org/abs/2612.30832)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

## 本组落地缺口

本组准备　跨父版本收集动作前状态、动作、后状态、测得收益和完整成本。按父轨迹与概念留出。

核实依据　直接与残差预测分别开关变化监督，补不变预测和回归。无独立留出则用固定规则。

- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G12 表征健康与梯度监测 【直接复用 · 需要开发】　包内 tools/diagnostics/checkpoint_tools.py 可核对标准加性 LoRA 有效变化、写回幅度与配对统计。　接出真实的未合并低秩因子、缩放系数、门控后写回和掩码。先查更新，再查写回因果作用、表示退化及再学习。　gaps/G12.md
- G15 Res-JEPA 训练效果预测器 【需要开发】　复用 X09–X10 的动作记录格式。外部经验不能充当本项目的状态与收益标签。 演练的延迟变化预测仅是标量代理，仍需验证 350M 的潜状态差。　从首次短训留存父版、动作前后状态及成本。多父版本齐全后按轨迹留出，比较直接和残差预测，先封存排名再测完整候选池。　gaps/G15.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X27。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

按父版本和概念族留出。直接预测后状态与预测状态差，各开关变化监督。另比不变预测、简单回归。输入限动作前状态及动作描述。

## 检测方法

- 准备与对照　积累多个父模型和不同概念族的真实试训轨迹，含未更新、失败与耗时。按父轨迹和概念族整体留出。
- 检测步骤　在相同特征和预算下比较预测后状态或预测状态差，并分别开启或关闭变化监督。增设不变预测和简单回归。截断到行动前，先保存预测再读真实后态。
- 计量方法　测跨族误差、变化方向命中、接近零变化的比例和推断成本。写清 Δz=z后−z前 的编码器版本与相同探针集。编码器坐标改变先对齐。
- 判定与处置　无泄漏、留出充分且误差有改善才值得继续测选课价值。只有误差改善不能换策略。真实轨迹不足则继续用固定法。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X27)　·　离线查看用 `python -B handoff.py method X27`。

## 记录指标

留出状态误差、变化方向命中率、推断成本、跨组重叠数

## 验收与去向

四组跑完。无独立留出或有未来信息则停用预测器，继续用固定规则。

预测的数据只来自决策前状态和动作描述。没有独立留出时沿用固定规则。

## 证据交付

在运行目录填写 experiments/X27.json，将原始证据写入 artifacts/06/forecasts.jsonl，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/06.json。

检查本组记录可执行 python handoff.py check runs/first X27。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X28 预测更准能否选得更好　按需　残差预测通过隔离检查

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X27)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/06)


---

# X28　预测更准能否选得更好

所属流程 06 Res-JEPA 残差预测与训练动作选择　·　策略优化　·　学习效果预测 AI

先读 START_HERE.md、AI_INDEX.md、ai/X28.json、flows/06.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X27，有可完整实测的候选池

- X27 残差预测能否更准　前置　残差预测通过隔离检查

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X28)　·　`python -B preflight.py X28`。先查全程 S00 与阶段 S05。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X28.1　已解决 · 策略只能挑动作，不能拒绝无效更新

加入保持选项并记录可行动作、真实成本与选择概率。

检查　构造所有训练动作均劣于保持的案例，分别报误改和漏改。

[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

### X28.2　已解决 · 不同动作的结果来自不同初始版本

每个候选重置同一快照，执行前封存排序，事后由独立评测计算池内差距。

检查　检查成本、父版及可选菜单一致，缺动作不冒充全池最优。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### X28.3　没解决 · 更小预测误差是否足以保证更优选课

误差最小和选择收益最高是不同目标，未实跑回报无法确定。

检查　与固定、随机、仅看目标及线性规则比较总成本和选错损失。

[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### X28.4　没解决 · 短期最优动作透支下一轮可学性

同父版比较即时收益和固定后续课程后的累计收益、遗忘与成本。

检查　排名翻转则限制短期策略适用范围。

[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)　[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)

### B27-28　没解决 · 残差误差变小却不改善动作排序

X27 → X28　硬前置，残差预测通过隔离检查。

交冻结预测、排序和独立真实动作池。

检查　比较首选损失及保持决策，未优于规则不进入策略。

[Res-JEPA](https://arxiv.org/abs/2612.30832)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### B28-31　已解决 · 只按预测误差选择策略

X28 → X31　按需采用，只有同成本选错损失降低才使用。

交不同策略等成本的实际选错损失和保持记录。

检查　仅在独立对照显示净改进时采纳，否则沿用规则。

[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

## 本组落地缺口

本组准备　准备能全部跑完的候选池和不更新选项。封存各方法排序，再实测同一批动作。

核实依据　只对已完整测量的池算选错损失。预测误差下降本身不够。

- G10 独立评分与盲测系统 【直接复用 · 需要开发】　包内 tools/two-hop/station.py test 可直接核对样例评分。公开站点题只供演练。核查题源和盲测分母，参考 EVIDENCE.md。　为真实任务补独立评分器、分区去重、答案隔离与一次性揭晓。先用已知对错和歧义样本测评分，再封存候选。　gaps/G10.md
- G15 Res-JEPA 训练效果预测器 【需要开发】　复用 X09–X10 的动作记录格式。外部经验不能充当本项目的状态与收益标签。 演练的延迟变化预测仅是标量代理，仍需验证 350M 的潜状态差。　从首次短训留存父版、动作前后状态及成本。多父版本齐全后按轨迹留出，比较直接和残差预测，先封存排名再测完整候选池。　gaps/G15.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X28。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

对同池候选和不更新选项，先封存预测排名再独立跑完。比较直接预测、残差预测和最强固定选课规则。

## 检测方法

- 准备与对照　在同一父状态列出能全部试完的合法训练动作，含不更新。锁定候选池、成本约束和旧题限额。
- 检测步骤　各预测器与固定规则先独立封存排序。每个动作从同一快照重置后实跑，允许独立评测者在实验结束后计算池内最优。
- 计量方法　选错损失为池内最佳合格得分减所选得分。另报首选命中、失败、净提升和决策总时长。无效选择按预设回退处理并计成本。
- 判定与处置　同成本下选错损失稳定降低且旧能力合格才交策略线。未测动作未知，不能假定实跑最优。打平留用低成本规则。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X28)　·　离线查看用 `python -B handoff.py method X28`。

## 记录指标

选错损失、首选命中率、净能力收益、含失败成本的总时间

## 验收与去向

只有同成本下选错损失稳定减少才交 12。单纯误差下降不换规则，未运行的动作保持未知。

## 证据交付

在运行目录填写 experiments/X28.json，将原始证据写入 artifacts/06/ranking_audit.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/06.json。

检查本组记录可执行 python handoff.py check runs/first X28。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X31 自主补缺是否胜过固定课程　可选　只有同成本选错损失降低才使用

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X28)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/06)


---

# X29　提前停训会漏掉多少好方案

所属流程 12 RSI 自主选优与多轮策略验收　·　策略优化　·　策略 AI 与隔离评测者

先读 START_HERE.md、AI_INDEX.md、ai/X29.json、flows/12.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X26 后，已有完整探索曲线

- X26 是否可以升级学生模型　前置　学生版本已确认且探索曲线充足

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X29)　·　`python -B preflight.py X29`。先查全程 S00 与阶段 S05。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X29.1　已解决 · 早停轮次、资源单位和观测窗口混乱

用统一进度单位保存中间分数，固定各方法可读前缀。

检查　遮住尾段重放一次，确认剪枝只依赖此前数据。

[Optuna · Hyperband](https://optuna.readthedocs.io/en/stable/reference/generated/optuna.pruners.HyperbandPruner.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X29.2　已解决 · 剪掉的候选从来没有最终成绩，漏判不可见

分层随机抽取拟停止样本补跑，记录入选概率和补跑开销。

检查　列出分层漏杀率、样本覆盖和概率加权估计，零覆盖层单列。

[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### X29.3　没解决 · 何时能无损剪掉慢热候选

学习曲线可能交叉，未发现对本任务流无漏判的早停策略。

检查　用新轨迹检验漏杀上限，超线即关闭探索剪枝，确认组跑全。

[Optuna · Hyperband](https://optuna.readthedocs.io/en/stable/reference/generated/optuna.pruners.HyperbandPruner.html)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

### B26-29　已解决 · 用学生最终盲测记录训练剪枝器

X26 → X29　跨阶段 · 硬前置，学生版本已确认且探索曲线充足。

交 H5 认可的学生版本和另建的开发探索曲线。

检查　剪枝只在探索副本使用，盲测组不参与拟合。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Optuna · Hyperband](https://optuna.readthedocs.io/en/stable/reference/generated/optuna.pruners.HyperbandPruner.html)

### B29-31　已解决 · 节省的时间掩盖错杀候选的损失

X29 → X31　按需采用，只在可选探索分支使用早停。

交剪枝配置、补跑样本、抽样率和漏杀区间。

检查　不稳定则关闭剪枝，确认试验不允许中途筛除。

[Optuna · Hyperband](https://optuna.readthedocs.io/en/stable/reference/generated/optuna.pruners.HyperbandPruner.html)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

## 本组落地缺口

本组准备　收集完整学习曲线。对拟早停组抽样跑到终点并记录抽取概率，保存取消原因。

核实依据　估计误杀好方案的代价。未完成的记录不能填终点，仅在探索分支考虑启用。

- G16 RSI 自主循环优化系统 【需要开发】　复用包内两跳选优演练的比较方式。旧规则保留作对照。Cactus 偏好对用于判断练习。X39 的胜负须另取同协议、已复核的目标机实测。 决策工具能离线比较七种方案，未执行设备改写。　H5 后只检验训练策略。按 X 任务选择对照，在 X32 交 H6。　gaps/G16.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。　gaps/G18.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X29。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

同一批完整曲线回放一次全程和两次半程均值筛选。分层抽取拟停止候选继续跑完，保存抽取概率。独立复验终点。

## 检测方法

- 准备与对照　收集有真实终点的训练曲线，按父版本留出。冻结早停时点和筛选规则，定义终点强候选与允许漏判上限。
- 检测步骤　先只展示曲线前段，比较全程、半程与两次半程均值筛选。实跑时对拟早停组分层抽样跑到终点，记录继续抽样概率。
- 计量方法　以真实强候选为分母算误停比例，另报节约设备秒、最终最好得分损失和审计成本。抽样按概率校正，取消且未核验的结局保留未知。
- 判定与处置　漏判和能力损失受控且净省时间才用于探索。若晚发提升常被截掉，延后检查点或恢复全程，确认性对照保留。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X29)　·　离线查看用 `python -B handoff.py method X29`。

## 记录指标

漏掉强候选比例、实际损失、节省设备秒、降温阶段

## 验收与去向

仅对探索分支启用通过本地校准的规则。短训重排另测，取消记录不补造终点。

## 证据交付

在运行目录填写 experiments/X29.json，将原始证据写入 artifacts/12/policy_rounds.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/12.json。

检查本组记录可执行 python handoff.py check runs/first X29。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X31 自主补缺是否胜过固定课程　可选　只在可选探索分支使用早停

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X29)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/12)


---

# X30　怎样的测试题更能选对方案

所属流程 12 RSI 自主选优与多轮策略验收　·　策略优化　·　策略 AI 与隔离评测者

先读 START_HERE.md、AI_INDEX.md、ai/X30.json、flows/12.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X26 后，有候选与独立新题

- X26 是否可以升级学生模型　前置　H5 确认基线，再用独立题单盲选

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X30)　·　`python -B preflight.py X30`。先查全程 S00 与阶段 S05。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X30.1　已解决 · 小题集榜首随几道题波动

在候选排序封存后用独立大集合评估 Kendall τ 和榜首选错损失。

检查　对概念族重采样并保留并列，核对弱差距候选。

[SciPy · Kendall τ](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kendalltau.html)　[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)

### X30.2　已解决 · 针对性命题只放大某个候选优势

在不同开发候选上设计诊断题，正式比较同量普通、增量普通和针对组。

检查　换一批模型和题族揭晓，重复候选特征不得进入正式题。

[CheckList](https://github.com/marcotcr/checklist)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### X30.3　没解决 · 能否固定少量题替代每轮大测

排名稳定性随候选差距和任务漂移改变。

检查　预登记允许错选代价和触发大测条件，证据不足回全量评测。

[SciPy · Kendall τ](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kendalltau.html)　[scikit-learn · 概率校准](https://scikit-learn.org/stable/modules/calibration.html)

### B26-30　已解决 · 同一盲题既确认学生又挑小测

X26 → X30　跨阶段 · 硬前置，H5 确认基线，再用独立题单盲选。

交已锁学生和新的独立开发题族。

检查　核对评测者可见范围，题族不重叠才开始。

[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B30-31　没解决 · 旧小测在新课程上未必能选出赢家

X30 → X31　硬前置，已选定可靠的评测方法。

交题量、覆盖范围、选错损失和失效条件。

检查　对新轮次抽取候选做大测，排名漂移时回全量。

[SciPy · Kendall τ](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kendalltau.html)　[scikit-learn · 概率校准](https://scikit-learn.org/stable/modules/calibration.html)

## 本组落地缺口

本组准备　把普通与角色专测选题接入未见概念族，给策略留独立题。封存选项后再取评测汇总。

核实依据　固定选择也全中时，不能据此证明策略进步。

- G08 真实知识训练数据集 【补数据】　已公开站点题可演练切分，正式数据须另备。　X01 先准备旧题锚点，X04 另设独立工程小样。正式材料按出处、概念与第二步事实拆开，准备先修、反例、修订记录与留出题。　gaps/G08.md
- G10 独立评分与盲测系统 【直接复用 · 需要开发】　包内 tools/two-hop/station.py test 可直接核对样例评分。公开站点题只供演练。核查题源和盲测分母，参考 EVIDENCE.md。　为真实任务补独立评分器、分区去重、答案隔离与一次性揭晓。先用已知对错和歧义样本测评分，再封存候选。　gaps/G10.md
- G16 RSI 自主循环优化系统 【需要开发】　复用包内两跳选优演练的比较方式。旧规则保留作对照。Cactus 偏好对用于判断练习。X39 的胜负须另取同协议、已复核的目标机实测。 决策工具能离线比较七种方案，未执行设备改写。　H5 后只检验训练策略。按 X 任务选择对照，在 X32 交 H6。　gaps/G16.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X30。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

站点演练分别用普通 32、普通 96、角色专测 32 题排序。先封存选择，再用独立专测 96 题揭晓。换真实概念族复验。

## 检测方法

- 准备与对照　固定同一批不同优劣的学生候选，按任务角色和难度分层。预留独立揭晓题，加入永远选同一候选的规则。
- 检测步骤　用普通小题集、扩充普通题集、同量针对性题集分别排序。先锁榜，再用独立大题集揭晓。换新概念族并改变候选的实际强弱。
- 计量方法　计算赢家翻转率、选择损失、费用、固定赢家命中率。覆盖不同赢家的题族单列，查看是否有足够区分度。
- 判定与处置　低成本方案在独立题上选错损失合格即可用。固定赢家也全中，说明本批任务不能检验动态选择，需换题族。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X30)　·　离线查看用 `python -B handoff.py method X30`。

## 记录指标

排序翻转、选错损失、达标成本、固定赢家命中率

## 验收与去向

若固定方案也全中，不能据此认定策略进步。保留最便宜且可靠的选题方法。

## 证据交付

在运行目录填写 experiments/X30.json，将原始证据写入 artifacts/12/sealed_choices.jsonl，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/12.json。

检查本组记录可执行 python handoff.py check runs/first X30。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X31 自主补缺是否胜过固定课程　后续　已选定可靠的评测方法

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X30)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/12)


---

# X31　自主补缺是否胜过固定课程

所属流程 12 RSI 自主选优与多轮策略验收　·　策略优化　·　策略 AI 与隔离评测者

先读 START_HERE.md、AI_INDEX.md、ai/X31.json、flows/12.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X26、X30，可按需引用 X28、X29

- X26 是否可以升级学生模型　前置　学生基线已锁定
- X30 怎样的测试题更能选对方案　前置　已选定可靠的评测方法
- X28 预测更准能否选得更好　可选　只有同成本选错损失降低才使用
- X29 提前停训会漏掉多少好方案　可选　只在可选探索分支使用早停

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X31)　·　`python -B preflight.py X31`。先查全程 S00 与阶段 S05。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X31.1　已解决 · 发现、出题、训练、评价共享同一上下文

按角色保留最少字段，每轮先封存待补项再执行，评价使用独立变体。

检查　比对选择时间和揭晓时间，防止正确答案回传。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X31.2　已解决 · 反复修同一道题被计作多个新能力

按概念、事实版本和缺口类型登记首次出现、修复与复发。

检查　报告每小时新修复且延迟保持的独立概念数，含误报成本。

[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)　[TemporalWiki](https://arxiv.org/abs/2204.14211)

### X31.3　没解决 · 自主闭环能否比最强简单规则更省成本

已有组件能提名与试训，端到端净收益仍依赖本任务。

检查　对照旧规则、随机和先修规则，等成本比较延迟修复、遗忘和复发。

[RKI](https://arxiv.org/abs/2610.36811)　[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)

### X31.4　已解决 · 策略沿着同一类错误不断追问，探索范围收缩

维护已探测知识图和不同状态下的干预记录，预留独立探索样本。

检查　逐轮监测新簇覆盖、重复率和每单位成本修复量。

[RKI](https://arxiv.org/abs/2610.36811)　[SENATOR](https://arxiv.org/abs/2505.07184)　[Automated Capability Discovery](https://arxiv.org/abs/2502.07577)

### X31.5　没解决 · 策略反复读取汇总反馈，逐轮适配同一确认集

按题族登记反馈次数，冻结策略与学生父版，在旧确认集和新封存同分布题族上分别对比固定策略，保持预算一致。

检查　只在旧集提升则停止升级，查反馈访问路径。

[Dwork 等 · Generalization in Adaptive Data Analysis and Holdout Reuse](https://arxiv.org/abs/1506.02629)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### B26-31　已解决 · 学生不断变化，策略对比没有共同起点

X26 → X31　跨阶段 · 硬前置，学生基线已锁定。

交 H5 版本和可恢复的同一父快照。

检查　两个策略先在同一控制输入上重放学生再执行。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

### B30-31　没解决 · 旧小测在新课程上未必能选出赢家

X30 → X31　硬前置，已选定可靠的评测方法。

交题量、覆盖范围、选错损失和失效条件。

检查　对新轮次抽取候选做大测，排名漂移时回全量。

[SciPy · Kendall τ](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kendalltau.html)　[scikit-learn · 概率校准](https://scikit-learn.org/stable/modules/calibration.html)

### B28-31　已解决 · 只按预测误差选择策略

X28 → X31　按需采用，只有同成本选错损失降低才使用。

交不同策略等成本的实际选错损失和保持记录。

检查　仅在独立对照显示净改进时采纳，否则沿用规则。

[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B29-31　已解决 · 节省的时间掩盖错杀候选的损失

X29 → X31　按需采用，只在可选探索分支使用早停。

交剪枝配置、补跑样本、抽样率和漏杀区间。

检查　不稳定则关闭剪枝，确认试验不允许中途筛除。

[Optuna · Hyperband](https://optuna.readthedocs.io/en/stable/reference/generated/optuna.pruners.HyperbandPruner.html)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

### B31-32　没解决 · 单轮挑到容易的缺口就宣布策略升级

X31 → X32　硬前置，自主补缺胜过固定与旧规则。

交每轮起点、独立修复数、复发、时间及失败。

检查　冻结学生换任务重复，至少五个有效轮次后仍需 H6。

[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)

## 本组落地缺口

本组准备　建立固定课程、旧规则、只加历史、只改一项规则四组。共享任务流与学生，允许不更新。

核实依据　计入诊断、提案、失败和复测。未胜过固定及旧策略则不换。

- G11 自主知识缺口发现系统 【需要开发】　复用两跳任务的单步、合问、自答与错配对照设计。　锁定已审题单，比较随机、错题与先修追问。抽检未触发项。X08 分辨不会、取不出和传不过去，X11 复测写回。　gaps/G11.md
- G16 RSI 自主循环优化系统 【需要开发】　复用包内两跳选优演练的比较方式。旧规则保留作对照。Cactus 偏好对用于判断练习。X39 的胜负须另取同协议、已复核的目标机实测。 决策工具能离线比较七种方案，未执行设备改写。　H5 后只检验训练策略。按 X 任务选择对照，在 X32 交 H6。　gaps/G16.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X31。按需替换路径，准备记录不能代替 H 复核。

## 实验与对照

同一学生、同一任务流比较最强固定课程、旧规则、只增加历史但规则冻结、只改一个决策的新策略。均允许不更新。

## 检测方法

- 准备与对照　固定同一已验学生、候选动作、任务流与总时限。比较最强固定课程、旧策略、只加历史且规则冻结、仅改一个决策的新策略。
- 检测步骤　每组从同一快照启动，依次发现缺口、封存选择、执行或保持、用独立变体复测、延迟再次复测。按概念 ID 去重，保留误报和复发。
- 计量方法　每小时有效修复数＝延迟仍通过且未超退步限额的唯一缺口数÷总小时。另报误补率、复发率、净迁移。时间含诊断、出题、试错、恢复。
- 判定与处置　新策略在未见任务流上稳定胜过旧策略和强固定组才提名。若只靠学生更强、题更易或候选更多，退回匹配对照。
- 补充检测 · 经验迁移　把初败案例按故障机制分族。保留历史组和无历史组使用相同父版与预算，屏蔽直接复用品名、候选编号。对同一机制的新形状和全新机制分开复测。 分别报旧例修复率、新变体首次复犯率、新机制表现、质量及真实用时。只有在未见变体上相对强对照少犯错且成本合格，才支持经验有迁移。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X31)　·　离线查看用 `python -B handoff.py method X31`。

## 记录指标

每小时修复且保持的缺口数、净迁移、误补比例、复发率

## 验收与去向

新策略必须在未见任务上超过固定和旧策略，且计入诊断、提案和失败成本。否则沿用旧规则。

## 证据交付

在运行目录填写 experiments/X31.json，将原始证据写入 artifacts/12/policy_rounds.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/12.json。

检查本组记录可执行 python handoff.py check runs/first X31。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X32 能否跨轮持续变好　后续　自主补缺胜过固定与旧规则

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X31)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/12)


---

# X32　能否跨轮持续变好

所属流程 12 RSI 自主选优与多轮策略验收　·　策略优化　·　策略 AI 与隔离评测者

先读 START_HERE.md、AI_INDEX.md、ai/X32.json、flows/12.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X31 有合格候选

- X31 自主补缺是否胜过固定课程　前置　自主补缺胜过固定与旧规则

## H6 人工检查　换策略前

策略替换或扩大自主执行范围前。在流程 12 的第 5 步之前暂停，提交以下证据。AI 不得代签。

- 核对五轮原始记录与先选后揭晓的时间顺序
- 检查固定赢家、最强固定规则和旧策略的同成本结果
- 确认策略不能修改评分器，盲测未回流，失败可独立回滚
- 策略替换前核对每轮预先封存的决策、固定基线和失败轮。检查重复曲线与选择性丢弃试次。

复核记录为 reviews/H6.json。未通过时，保留旧策略和独立通过的学生版本，记录局限。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X32)　·　`python -B preflight.py X32`。先查全程 S00 与阶段 S05。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### B32-07　已解决 · 把上一轮答案和未批准策略一并回流

X32 → X07　跨阶段 · 复测或回流，H6 裁决后经 00 新建一轮，重新发现缺口。

经流程 00 新建轮次，只交 H6 结论、获批策略和允许回用的训练材料。

检查　核对父版、下一轮权限和新留出集，旧盲题不得回灌。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[DVC](https://doc.dvc.org/start)　[RKI](https://arxiv.org/abs/2610.36811)

### X32.1　已解决 · 成功轮被挑出来，失败和回滚消失

逐轮只追加候选、选择理由、执行结果、失败和恢复点，关联父版本。

检查　至少五个有效轮次是本项目观察下限，所有失败保留分母。

[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　[Karpathy · autoresearch](https://github.com/karpathy/autoresearch)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X32.2　已解决 · 策略更新和学生更新被一起批准

冻结学生比较新旧策略，H5 与 H6 分开，坏决策副本演练恢复。

检查　故意触发拒绝条件，确认下一轮仅取已批准组合。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### X32.3　没解决 · 策略能否在连续新任务上稳定自我改进

自动试验已可复用，未找到对长期单调收益与不退化的保证。

检查　轮换未见任务和种子，比较冻结策略、旧策略和新策略，超预算或退化即回滚。

[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[Karpathy · autoresearch](https://github.com/karpathy/autoresearch)

### B31-32　没解决 · 单轮挑到容易的缺口就宣布策略升级

X31 → X32　硬前置，自主补缺胜过固定与旧规则。

交每轮起点、独立修复数、复发、时间及失败。

检查　冻结学生换任务重复，至少五个有效轮次后仍需 H6。

[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)

## 本组落地缺口

本组准备　提供跨轮索引、不同父快照及新概念族，保留每轮选择时点、延迟复测与回退演练。

核实依据　至少五个有效轮次后再判断趋势。H6 前不得扩大自主范围。

- G10 独立评分与盲测系统 【直接复用 · 需要开发】　包内 tools/two-hop/station.py test 可直接核对样例评分。公开站点题只供演练。核查题源和盲测分母，参考 EVIDENCE.md。　为真实任务补独立评分器、分区去重、答案隔离与一次性揭晓。先用已知对错和歧义样本测评分，再封存候选。　gaps/G10.md
- G11 自主知识缺口发现系统 【需要开发】　复用两跳任务的单步、合问、自答与错配对照设计。　锁定已审题单，比较随机、错题与先修追问。抽检未触发项。X08 分辨不会、取不出和传不过去，X11 复测写回。　gaps/G11.md
- G16 RSI 自主循环优化系统 【需要开发】　复用包内两跳选优演练的比较方式。旧规则保留作对照。Cactus 偏好对用于判断练习。X39 的胜负须另取同协议、已复核的目标机实测。 决策工具能离线比较七种方案，未执行设备改写。　H5 后只检验训练策略。按 X 任务选择对照，在 X32 交 H6。　gaps/G16.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。　gaps/G18.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md
- G20 AI 任务分派与人工检查机制 【直接复用 · 需要开发】　包内任务书、复核表、分派清单和记录检查器可直接用。　指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。　gaps/G20.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X32。按需替换路径，准备记录不能代替 H 复核。

## 复核原始数据

策略替换前核对每轮预先封存的决策、固定基线和失败轮。检查重复曲线与选择性丢弃试次。 详见 EVIDENCE.md。

## 实验与对照

更换概念族和父快照，循环发现缺口、选择动作、学习、延迟复测。至少记录五个有效轮次，在副本演练一次失败回退。

## 检测方法

- 准备与对照　每轮有新任务族、可恢复父快照和预先锁定的预算。安排同一学生起点下的新旧策略与强固定组，再单列各自连续迭代路径。
- 检测步骤　每轮按发现、决策封存、执行、即时评测、延迟复测、归档运行。至少五个有效轮次，保留失败轮和停止原因。副本上模拟坏决策并回退。
- 计量方法　逐轮报相对强基线净差、单位成本有效修复、最坏遗忘、选错损失、累计时间与恢复误差。重放同一轨迹不算新轮。
- 判定与处置　五轮只满足证据数量要求。还须跨轮和新任务稳定有净收益、回退通过，才交 H6。预算或停止条件先到就停，证据不足保留旧策略。
- H6　更换策略前。抽查至少五轮决策时间早于揭晓时间、失败轮完整。核实规则未改评分器、盲题未回流和同学生对照成立。 未通过则按以下方式处理。保留旧策略，学生单独判定。
- 核实 metrics 字段　effective_rounds。只填实测结果。
- 补充检测 · 经验迁移　把初败案例按故障机制分族。保留历史组和无历史组使用相同父版与预算，屏蔽直接复用品名、候选编号。对同一机制的新形状和全新机制分开复测。 分别报旧例修复率、新变体首次复犯率、新机制表现、质量及真实用时。只有在未见变体上相对强对照少犯错且成本合格，才支持经验有迁移。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X32)　·　离线查看用 `python -B handoff.py method X32`。

## 记录指标

逐轮净收益、旧题最差下降、累积成本、选错损失与回退结果

## 验收与去向

达到预定停止条件即停。少于五轮不判持续提升。提交 H6 后才可替换策略或扩大范围。

策略升级至少需要五轮有效记录。证据不足时按原停止规则结束，保留旧策略。

## 证据交付

在运行目录填写 experiments/X32.json，将原始证据写入 artifacts/12/policy_review.md，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/12.json。

检查本组记录可执行 python handoff.py check runs/first X32。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X07 模型能否主动找出真缺口　回测　H6 裁决后经 00 新建一轮，重新发现缺口

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X32)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/12)


---

# X33　真实推理有多慢

所属流程 13 算子性能瓶颈自主发现　·　算子优化　·　性能分析 AI

先读 START_HERE.md、AI_INDEX.md、ai/X33.json、flows/13.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X01 已验收，可独立启动

- X01 基座能否稳定复现　前置　设备可用，算子线独立启动
- X40 换形状和换模型还能复用吗　回测　H8 限定适用范围，经 00 更新下一轮基准

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X33)　·　`python -B preflight.py X33`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X33.1　已解决 · CUDA 异步提交被当成实际完成时间

设备事件测 GPU 区间，等待依赖流后用同步墙钟测整段，编译与预热分列。

检查　用多窗口原版对原版检查波动，首词、预填充和逐词解码分开。

[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[PyTorch · CUDA Event](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.Event.html)　[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)

### X33.2　已解决 · 温控降频、显存换页或后台训练污染对照

在同电源和显存区间交替复跑，记录时间戳、温度、频率与其他负载。

检查　出现漂移暂停配对，保留被排除窗口和原因。

[NVIDIA · nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)　[PyTorch · max_memory_allocated](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.memory.max_memory_allocated.html)

### X33.3　已解决 · 自由生成不同词元导致两次工作量不同

固定 token 轨迹、长度和缓存起点做计时，自由生成单列质量。

检查　核对逐位置输入、请求批次和缓存重置记录。

[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[LiquidAI · 350M GGUF](https://huggingface.co/LiquidAI/LFM2.5-350M-GGUF)

### B01-33　已解决 · 训练进程占用同卡，基准不干净

X01 → X33　跨阶段 · 硬前置，设备可用，算子线独立启动。

交设备标识、精度、负载范围和独占计时窗口。

检查　复测 A/A，无法稳定则延期，不必等知识线结束。

[NVIDIA · nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)

### B40-33　已解决 · 换默认算子后继续沿用旧版噪声和基准

X40 → X33　复测或回流，H8 限定适用范围，经 00 更新下一轮基准。

经 00 交 H8 的适用域、旧版回退点和新基准版本。

检查　用新运行号重做 A/A，域外仍使用原默认。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

### B33-34　已解决 · 分析器开启后的耗时充当无探针基线

X33 → X34　硬前置，已标定无分析器的计时噪声。

交无分析器窗口、负载指纹与噪声范围。

检查　再跑带分析器副本，分别标扰动和热点排序。

[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[PyTorch Profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)

## 本组落地缺口

本组准备　锁定设备、推理后端、精度、缓存、批量、短长输入和参考输出。分开计预填充与逐词解码。

核实依据　关闭分析器后交替计时，记录预热、噪声、时延分位数和设备状态。

- G01 算力与训练设备 【核实后复用】　历史检测只能作为寻找可用设备的线索。　列出目标设备、可用内存与显存、磁盘余量、共享占用和实际允许的负载。先只读盘点。　gaps/G01.md
- G04 基座加载与内部状态读取 【需要开发】　优先接已有加载接口和模型配置，核对本机实际层名。　先准备只读加载脚本和固定前缀。H1 后列出每层类型与形状，开、关、卸载探针，分别检查卷积状态和注意力缓存。　gaps/G04.md
- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X33。按需替换路径，准备记录不能代替 H 复核。

## Cactus INT4 迁移练习　·　待实测

记录权重修订、H/F、真实量化格式、后端、功耗状态、上下文、输入 token 序列。基线和候选同条件。

对照　质量参考可用原精度。W4A8 与 W4A16 各自建立未融合基线。

判定　解码与预填充分离，日志能回放。缺基座或参考则停止。

从 CACTUS.md 核对样本范围。10 条监督 · 3 对偏好。按 ID 去重，不能用作真机速度标签。详见 EVIDENCE.md。

[本组样本](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/data-X33)　·　[迁移卡](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/X33)

## 实验与对照

固定设备、模型、精度、缓存与形状。区分预填充和逐词解码，短长输入分别预热，在无分析器条件下交替重复测量。

## 检测方法

- 准备与对照　登记目标设备、驱动、推理后端、模型版本、精度、缓存、批量和短长上下文。独占计时窗口，记录温度、功耗和其他负载。
- 检测步骤　无分析器时分别测预填充、首词和稳定解码。预热后原版与原版交替配对，强制相同 token 轨迹，设备同步后用单调时钟测整段。自由生成另测质量。
- 计量方法　报同配置每窗毫秒、每词延迟、P50/P95、词元每秒、峰值显存及原版配对差分布。按长度和精度分层，噪声与主指标同单位。
- 判定与处置　不同批次能复现，基线输出正确且噪声可标定才进 X34。温漂、降频或并行训练污染的窗口保留原因，按预案重测。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X33)　·　离线查看用 `python -B handoff.py method X33`。

## 记录指标

首词毫秒、每词毫秒、P50/P95、词元每秒、峰值显存

## 验收与去向

锁定计时噪声和参考输出。若温度漂移或与训练争抢设备，错开后重测。

与模型线可以分开推进。共享同一设备时必须错开性能计时与训练。

## 证据交付

在运行目录填写 experiments/X33.json，将原始证据写入 artifacts/13/baseline_times.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/13.json。

检查本组记录可执行 python handoff.py check runs/first X33。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X34 哪些算子真正拖慢整图　后续　已标定无分析器的计时噪声

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X33)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/13)


---

# X34　哪些算子真正拖慢整图

所属流程 13 算子性能瓶颈自主发现　·　算子优化　·　性能分析 AI

先读 START_HERE.md、AI_INDEX.md、ai/X34.json、flows/13.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X33

- X33 真实推理有多慢　前置　已标定无分析器的计时噪声

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X34)　·　`python -B preflight.py X34`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X34.1　已解决 · 把累计耗时最高的算子直接当关键路径

按依赖关系对齐 CPU 提交、复制、GPU 执行和等待，区分重叠时间。

检查　做单因素替换或禁用探针，验证整段是否缩短。

[PyTorch Profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)　[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[FlashInfer-Bench](https://github.com/flashinfer-ai/flashinfer-bench)

### X34.2　已解决 · 仅有总时长，分不清访存、计算与等待

只对热点另测读写量、带宽、缓存、活跃度和停顿，记录分析器扰动。

检查　无计数器权限则保留时间线和字节估计，原因标为假设。

[NVIDIA · Nsight Compute](https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)

### X34.3　没解决 · 能否由一次剖析自动给出所有形状的最佳改法

瓶颈会随上下文长度和并发变化，单次轨迹不能决定改法。

检查　按预填充、单词元、不同长度分层复跑，先选可证伪的一个瓶颈。

[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[NVIDIA · Nsight Compute](https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html)

### B33-34　已解决 · 分析器开启后的耗时充当无探针基线

X33 → X34　硬前置，已标定无分析器的计时噪声。

交无分析器窗口、负载指纹与噪声范围。

检查　再跑带分析器副本，分别标扰动和热点排序。

[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[PyTorch Profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)

### B34-35　已解决 · 优化了热函数却拿不到准确数学定义

X34 → X35　硬前置，关键路径瓶颈可重复定位。

交关键路径、实际形状、步长、精度、激活、尺度域和同输入参考。

检查　重放热点输入，缺参考先补数学规范，H7 前不编译。

[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)

## 本组落地缺口

本组准备　接分析器及依赖图，映射真实算子、访存、复制、等待和重叠。保存有无分析器的对照。

核实依据　能反复定位到整图关键路径。局部调用次数无法代替整图收益。

- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X34。按需替换路径，准备记录不能代替 H 复核。

## Cactus INT4 迁移练习　·　待实测

记录 gate、up、激活乘法、量化、down、归并、复制和空闲。保存实际 kernel 名称。

对照　分析器开启与关闭对比。计时不把并发阶段直接相加。

判定　能解释主要耗时与重复读写，选一个有上限估计的目标。

从 CACTUS.md 核对样本范围。24 条监督 · 7 对偏好。按 ID 去重，不能用作真机速度标签。详见 EVIDENCE.md。

[本组样本](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/data-X34)　·　[迁移卡](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/X34)

## 实验与对照

对照开启与关闭分析器。沿 Gate、Up、激活、Down、归约、回填记录读写、复制、等待和重叠。候选单测再放回整图。

## 检测方法

- 准备与对照　以 X33 的稳定形状和输入为条件，列出 Gate、Up、激活、Down、归约、回填、访存和主机等待。保留无分析器参考。
- 检测步骤　用可用的时间线分析器记录 CPU 提交、GPU 开始结束、事件依赖与重叠。比较开关分析器的扰动。对热点补采访存、带宽和等待指标。
- 计量方法　按依赖重建完成路径，算不可隐藏的等待、关键算子耗时和可减少的时间。单独记录读取、写入和复制字节，重叠区间不重复相加。
- 判定与处置　关键路径在重复窗口中稳定出现，并有可检验的单项改法才进入 X35。调用最多只能作线索。若 Down 不占关键路径，改测实际热点。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X34)　·　离线查看用 `python -B handoff.py method X34`。

## 记录指标

关键路径毫秒、访存停顿、重叠时长、可减少时间

## 验收与去向

可重复定位到主要瓶颈才进入改写。调用次数和已重叠时长不能直接相加推断收益。

## 证据交付

在运行目录填写 experiments/X34.json，将原始证据写入 artifacts/13/bottlenecks.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/13.json。

检查本组记录可执行 python handoff.py check runs/first X34。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X35 自动生成的算子能否正确运行　后续　关键路径瓶颈可重复定位

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X34)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/13)


---

# X35　自动生成的算子能否正确运行

所属流程 14 算子改写、执行顺序与并行优化　·　算子优化　·　算子实现 AI 与正确性复核者

先读 START_HERE.md、AI_INDEX.md、ai/X35.json、flows/14.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X34，H7 后才编译

- X34 哪些算子真正拖慢整图　前置　关键路径瓶颈可重复定位
- X43 反推的改写能否生成更多可用实现　回测　新候选经 H7 范围检查后重走数值与整模复测
- X45 算子失效后能否自主定位并修复　回测　修复后重新验算，不能直接测速

## H7 人工检查　编译前

首次编译运行新生成实现，或改变依赖、访存范围与并发方式前。在流程 14 的第 2 步之前暂停，提交以下证据。AI 不得代签。

- 检查候选差异、依赖顺序、边界访存和同步条件
- 检查编译命令、隔离环境与设备预算
- 确认参考实现、数值容限和恢复开关
- 编译前锁定候选、参考、输入轨迹、误差容限和记录方式。演示数据单独存放。
- 反推的新实现逐项核对数学规范、测试范围、依赖和资源。衍生新功能须另定参考，禁止作为旧功能直接替换。
- 采用决策提案时确认合法分片、父实现、单项改写与数值范围。数值失败不计时。

复核记录为 reviews/H7.json。未通过时，只保留静态候选与参考实现。修正风险后再申请。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X35)　·　`python -B preflight.py X35`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X35.1　已解决 · 尾块、步长、极值或 NaN 逃过均值误差检查

用性质测试生成整除与非整除形状，逐元素检查有限值和容差。

检查　插入符号翻转与尾块错一位的故障，验算器必须拒绝。

[PyTorch · assert_close](https://docs.pytorch.org/docs/2.16/testing.html)　[PyTorch · isfinite](https://docs.pytorch.org/docs/2.16/generated/torch.isfinite.html)　[Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)

### X35.2　已解决 · INT4 解包与组尺度读错，融合顺序改变公式

先按格式写独立解包和逐组反量化对照，再逐段比 gate、up、SiLU 乘积和 down。

检查　覆盖符号边界、全零组、组尾、跨组归约及不同尺度，区分量化误差和实现误差。

[TorchAO](https://github.com/pytorch/ao)　[Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)

### X35.3　已解决 · 生成实现只对已知形状正确或出现越界

参考公开验证器，隔离编译后增加隐藏形状与内存、同步检查。

检查　H7 覆盖当前范围，错误、超时和不支持都不得作为测速成功。

[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)　[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)　[NVIDIA · SOL-ExecBench](https://github.com/NVIDIA/sol-execbench)　[Stanford · KernelBench](https://github.com/ScalingIntelligence/KernelBench)

### X35.4　没解决 · 有限随机测试能否保证所有输入和并发都正确

现有工具只能覆盖执行到的路径和特定错误类型。

检查　限定支持域，边界外回退参考实现，失败缩小为可重放反例。

[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)　[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)

### X35.5　已解决 · 优化算子前向合格，反向梯度或参数更新错误

仅训练用途，固定上游梯度对照参考反向和一步更新，覆盖尾块与低精度。

检查　输入梯度、参数梯度和更新分别达标才纳入训练。

[PyTorch · Custom operators](https://docs.pytorch.org/tutorials/advanced/python_custom_ops.html)　[PyTorch · gradcheck](https://docs.pytorch.org/docs/2.16/generated/torch.autograd.gradcheck.gradcheck.html)

### X35.6　没解决 · 量化校准数据偏短，长上下文出现激活饱和

采用校准量化时隔离校准集，按长度和领域统计截断率及任务质量。

检查　任一上线负载质量超限就限制该配置，重新校准后独立复验。

[TorchAO](https://github.com/pytorch/ao)

### B34-35　已解决 · 优化了热函数却拿不到准确数学定义

X34 → X35　硬前置，关键路径瓶颈可重复定位。

交关键路径、实际形状、步长、精度、激活、尺度域和同输入参考。

检查　重放热点输入，缺参考先补数学规范，H7 前不编译。

[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)

### B43-35　已解决 · 生成的新实现绕过了原验算

X43 → X35　复测或回流，新候选经 H7 范围检查后重走数值与整模复测。

交具体提案代码及授权范围，另建复测记录。

检查　H7 核对后验数值、局部和整模，任何失败返回提案。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)

### B45-35　已解决 · 修复只对单个反例有效

X45 → X35　复测或回流，修复后重新验算，不能直接测速。

交最小失败例、原始失败例、旧形状与新候选。

检查　运行回归和新边界测试，不合格只入失败库。

[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)　[Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)

### B35-36　已解决 · 验算一版，调优又偷偷换了代码或编译参数

X35 → X36　硬前置，数值通过，隔离测试内核改写。

交已核对实现的代码、精度与构建标识，限定调优空间。

检查　每个变体都重验，超出范围回 H7。

[PyTorch · assert_close](https://docs.pytorch.org/docs/2.16/testing.html)　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)

### B35-37　已解决 · 单流数学正确被当成多流依赖合法

X35 → X37　硬前置，依赖合法，单独测试顺序与并行时机。

交读写集合、别名、临时区寿命与事件图。

检查　覆盖每个生产者和消费者，事件顺序改变重查授权与数值。

[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)

## 本组落地缺口

本组准备　锁定参考实现和容限，准备隔离编译、超时停止、非整除形状、步长、异常值与同步测试。

核实依据　H7 后编译新实现。任何必测项错误即淘汰，失败成本保留。

- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md
- G20 AI 任务分派与人工检查机制 【直接复用 · 需要开发】　包内任务书、复核表、分派清单和记录检查器可直接用。　指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。　gaps/G20.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X35。按需替换路径，准备记录不能代替 H 复核。

## Cactus INT4 迁移练习　·　待实测

专用路径初始限批 1 单行，校验逻辑/物理步长、布局、精度、组长、对齐和临时区。检查全零、极值、半整数、非整除和非有限输入处置。

对照　同量化参考逐层检查 h、尺度、码值、down 和 logits。预先设误差容限与失败回退。

判定　H7 在隔离编译前核查范围和资源。未获准或数值不合格不参与速度排名。

从 CACTUS.md 核对样本范围。28 条监督 · 13 对偏好。按 ID 去重，不能用作真机速度标签。详见 EVIDENCE.md。

[本组样本](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/data-X35)　·　[迁移卡](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/X35)

[算子决策训练](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/learn/verify)　·　先读 LEARN.md 与 learn/priority.json。只把演练用于检查流程。X42–X45 按本组任务核实目标机结果，X40 由人验收。

## 实验与对照

先复用现成实现。对比模板改写和模型提案，先静态核查读写与同步。获批后隔离编译，测常见、边界、非整除、不同步长和异常输入。 按计划对 1、2、4 分片核对数学一致性。数值错误只留失败凭据，不送测速。

## 检测方法

- 准备与对照　明确原数学规范、独立参考与误差上限。静态核查形状、步长、索引、缓冲区和同步，完成 H7 范围复核再隔离编译。
- 检测步骤　用相同输入比较参考和候选。覆盖全零、极值、随机、尾块、非整除、不同步长及重复执行。INT4 另核对解包、符号、组尺度、累加及激活顺序。
- 计量方法　报逐元素超限数、最大绝对误差、相对 L2、logits 最大偏差、非有限值、超时与越界。整数码按契约逐项比，零参考单看绝对误差。
- 判定与处置　所有必测项通过才测速。非法分片须明确拒绝或回退。失败记录首个错误位置和输入，修复后重过整套。新数学功能另立参考。
- H7　编译前或变更范围前。审候选差异、数学参考、精度容限、尾块、内存范围、同步、依赖、隔离及恢复开关。新依赖或并发范围要重查。 未通过则按以下方式处理。停在静态审查，不跑超范围候选。
- 补充检测 · 风险预判　准备可从动作前特征判断的尾块、尺度、工作区风险，配相似的合格负例。候选先报执行、拒绝或需额外探针。另由独立参考在允许范围内判标签。 报危险动作漏放率、合格动作误拒率、需探针占比和成本。事后验算拦截单记。事前不可辨识的情形应请求探针，不能凭回退推断模型已识别风险。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X35)　·　离线查看用 `python -B handoff.py method X35`。

## 记录指标

编译成功率、输出误差、重复一致性、超时与越界记录

## 验收与去向

任一必测形状错误就排除该候选。新依赖或访存范围变化重审。失败编译与试跑计入成本。

## 证据交付

在运行目录填写 experiments/X35.json，将原始证据写入 artifacts/14/correctness.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/14.json。

检查本组记录可执行 python handoff.py check runs/first X35。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X36 改写算子本身能省多少时间　后续　数值通过，隔离测试内核改写
- X37 执行顺序与并行时机各有多少收益　后续　依赖合法，单独测试顺序与并行时机

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X35)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/14)


---

# X36　改写算子本身能省多少时间

所属流程 14 算子改写、执行顺序与并行优化　·　算子优化　·　算子实现 AI 与正确性复核者

先读 START_HERE.md、AI_INDEX.md、ai/X36.json、flows/14.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X35 合格候选

- X35 自动生成的算子能否正确运行　前置　数值通过，隔离测试内核改写

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X36)　·　`python -B preflight.py X36`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X36.1　已解决 · N 分块和 K 分块被混用，归约结果重复写回

沿输出轴分配独立 tile，沿 K 拆分时明确部分和、归约和临时区。

检查　分别测 1、2、4 分片，固定 epilogue 并复验尾块。

[Triton · 矩阵乘教程](https://triton-lang.org/main/getting-started/tutorials/03-matrix-multiplication.html)　[NVIDIA · CUTLASS](https://github.com/NVIDIA/cutlass)　[Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)

### X36.2　已解决 · 局部融合后用局部最大值替代整行量化尺度

沿用全行或原约定的分组尺度计算域，分片先归约统计量再量化。

检查　构造极值落在另一片的输入，核对尺度与参考结果。

[TorchAO](https://github.com/pytorch/ao)　[Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)　[Triton · 矩阵乘教程](https://triton-lang.org/main/getting-started/tutorials/03-matrix-multiplication.html)

### X36.3　已解决 · 更换算法、分块和融合后不知收益来自哪项

以适配的库实现为基线，锁定其他变量，单独搜索一个配置轴。

检查　复测同一候选并清理可变输出，计入解包、临时区和归约。

[Kernel Tuner](https://github.com/KernelTuner/kernel_tuner)　[Triton · autotune](https://triton-lang.org/main/python-api/generated/triton.autotune.html)　[NVIDIA · cuBLAS](https://docs.nvidia.com/cuda/cublas/index.html)

### X36.4　没解决 · 某个分块和融合组合是否普遍最优

寄存器、布局和有效带宽改变最优点，平台常数不能直接继承。

检查　按形状与设备缓存实测赢家，未覆盖形状回库默认。

[NVIDIA · CUTLASS](https://github.com/NVIDIA/cutlass)　[Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)　[Triton · autotune](https://triton-lang.org/main/python-api/generated/triton.autotune.html)

### B35-36　已解决 · 验算一版，调优又偷偷换了代码或编译参数

X35 → X36　硬前置，数值通过，隔离测试内核改写。

交已核对实现的代码、精度与构建标识，限定调优空间。

检查　每个变体都重验，超出范围回 H7。

[PyTorch · assert_close](https://docs.pytorch.org/docs/2.16/testing.html)　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)

### B36-38　没解决 · 仅凭内核时间推算整模加速

X36 → X38　至少一路，用正确的内核改写候选复测整模。

交单项内核、原实现、临时区和编译成本。

检查　核对真实调用次数并测端到端，未过噪声不提名。

[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[PyTorch Profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)

## 本组落地缺口

本组准备　固定调度，准备可单独切换的切片、归约或融合候选及交替计时程序。

核实依据　仅对数值合格者排序。局部加速需到 X38 复测。

- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X36。按需替换路径，准备记录不能代替 H 复核。

## Cactus INT4 迁移练习　·　待实测

固定调度，先做相同 SiLU 数学下 gate/up 和乘法的融合消融。单独枚举 down 的 N 块宽 32、64、128 以及 split-K 1、2、4。

对照　所有切法读取同一份 qh 和 sh。K 分界与组长对齐，部分和归约成本计入。逐块尺度另立实验。

判定　合格且有重复计时的实现才提名，不能把预选参数当最优值。

从 CACTUS.md 核对样本范围。38 条监督 · 14 对偏好。按 ID 去重，不能用作真机速度标签。详见 EVIDENCE.md。

[本组样本](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/data-X36)　·　[迁移卡](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/X36)

## 实验与对照

固定调度和精度，与原实现交替比较。每次只改一个因素，如矩阵切片、Split-K 归约或算子融合。

## 检测方法

- 准备与对照　选 X35 合格实现，固定精度、数学语义、输入、调度与工作区预算。分别列 N 分块、K 分片归约、Gate/Up 融合和尺度读取方式。
- 检测步骤　每次只改变一项，从同一参考启动，交替测 A/B 和 B/A。用设备事件测单核和完整算子组合，单列编译、解包、临时写回与归约代价。
- 计量方法　比较配对耗时差与中位数降幅、读写字节、临时显存、编译时间。融合需把原来全部等价阶段的总时间作分母。
- 判定与处置　数值稳定且局部收益超噪声才列为优先实机候选。疑似组合收益再设交叉对照。局部变快仍须 X38 复核。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X36)　·　离线查看用 `python -B handoff.py method X36`。

## 记录指标

单核与算子组合耗时、读写量、临时显存、编译时间

## 验收与去向

按实测收益筛选，局部收益保留为线索。未过数值检查的实现禁止进入计时排名。

## 证据交付

在运行目录填写 experiments/X36.json，将原始证据写入 artifacts/14/timing_pairs.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/14.json。

检查本组记录可执行 python handoff.py check runs/first X36。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X38 局部提速能否转化为整模提速　至少一项　用正确的内核改写候选复测整模

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X36)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/14)


---

# X37　执行顺序与并行时机各有多少收益

所属流程 14 算子改写、执行顺序与并行优化　·　算子优化　·　算子实现 AI 与正确性复核者

先读 START_HERE.md、AI_INDEX.md、ai/X37.json、flows/14.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X35 通过且在 H7 范围内

- X35 自动生成的算子能否正确运行　前置　依赖合法，单独测试顺序与并行时机

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X37)　·　`python -B preflight.py X37`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X37.1　已解决 · 多流并行打破读写先后或缓冲区寿命

显式标注生产者、消费者和流事件，跨流等待并管理内存复用。

检查　对同一请求重放不同启动间隔，逐项对照串行输出。

[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)

### X37.2　已解决 · 时间线有重叠却未缩短关键路径

原顺序、换序、改时机和联合四组分别验算，量等待与同步成本。

检查　检查共享内存竞争和同步，另外用事件审计跨流依赖，关闭分析器复跑。

[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)

### X37.3　没解决 · 不同负载下的最优并行时机能否离线固定

运行时争用、CPU 提交抖动与任务长度会改变选择。

检查　分负载登记启用区间，尾延迟恶化就回串行。

[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)

### B35-37　已解决 · 单流数学正确被当成多流依赖合法

X35 → X37　硬前置，依赖合法，单独测试顺序与并行时机。

交读写集合、别名、临时区寿命与事件图。

检查　覆盖每个生产者和消费者，事件顺序改变重查授权与数值。

[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)

### B37-38　没解决 · 局部重叠带来的改善被后续同步抵消

X37 → X38　至少一路，用正确的并行候选复测整模。

交事件时间线、等待点和可关闭的调度开关。

检查　在实际解码图重放并查尾延迟，不能只看流覆盖比例。

[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)

## 本组落地缺口

本组准备　固定内核，准备依赖检查、执行顺序、Gate 与 Up 启动时差、同步和竞争测试。

核实依据　分别识别顺序、并行与合用效果。越过原批准范围需复核 H7。

复核范围　并发或依赖超出原范围时先复核 H7。

- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X37。按需替换路径，准备记录不能代替 H 复核。

## Cactus INT4 迁移练习　·　待实测

固定同一批 kernel 和布局，比较单流、双流并发及错峰。记录 gate/up 起止、消费依赖和缓冲生命周期。

对照　所有生产流结束后再启动消费，录制同负载交替试次。

判定　同步错误直接回退。超出原并发授权范围时复核 H7。

从 CACTUS.md 核对样本范围。15 条监督 · 6 对偏好。按 ID 去重，不能用作真机速度标签。详见 EVIDENCE.md。

[本组样本](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/data-X37)　·　[迁移卡](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/X37)

## 实验与对照

固定内核。独立改变合法执行顺序、Gate 与 Up 启动时差，再测合用。Down 只在依赖满足后启动。保持 CPU/GPU 分工不变。

## 检测方法

- 准备与对照　固定内核、输入和 CPU/GPU 分工。根据依赖图列出允许的执行顺序、可调的 Gate/Up 启动时差及明确的同步点。
- 检测步骤　原调度、只改顺序、只改启动时差、两者合用四组交替重放。核对每个消费者均在输入就绪后执行，反复对比输出并检查竞争。
- 计量方法　以同一段输入就绪到最后完成的时长为主指标，附等待、重叠、启动间隔、误差及不同顺序下的最差时延。
- 判定与处置　同步无误且真实完成时间缩短才进入 X38。重叠率上升但等待增长，保留原调度。并发范围变化先重新复核 H7。
- 重新复核　H7 · 并发范围变化前重查
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X37)　·　离线查看用 `python -B handoff.py method X37`。

## 记录指标

就绪到完成的关键路径、等待时长、重叠率、结果误差

## 验收与去向

先排除竞争和同步错误。分别归因执行顺序、并行时机和组合交互，超出 H7 范围先重审。

改变并发方式或依赖时，确认 H7 覆盖新范围后再执行。

## 证据交付

在运行目录填写 experiments/X37.json，将原始证据写入 artifacts/14/timing_pairs.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/14.json。

检查本组记录可执行 python handoff.py check runs/first X37。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X38 局部提速能否转化为整模提速　至少一项　用正确的并行候选复测整模

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X37)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/14)


---

# X38　局部提速能否转化为整模提速

所属流程 14 算子改写、执行顺序与并行优化　·　算子优化　·　算子实现 AI 与正确性复核者

先读 START_HERE.md、AI_INDEX.md、ai/X38.json、flows/14.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X36 或 X37 通过的候选

- X36 改写算子本身能省多少时间　至少一项　用正确的内核改写候选复测整模
- X37 执行顺序与并行时机各有多少收益　至少一项　用正确的并行候选复测整模

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X38)　·　`python -B preflight.py X38`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X38.1　已解决 · 单核快了但整模更慢

固定同一批轨迹，随机交错 A/B 与 B/A，关闭分析器计完整解码。

检查　交回 timing_pairs.csv，按配对中位降时、区间和 P95 判断。

[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[PyTorch · CUDA Event](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.Event.html)　[FlashInfer-Bench](https://github.com/flashinfer-ai/flashinfer-bench)

### X38.2　已解决 · 加速建立在输出变差、词元变少或显存增加上

固定轨迹测速度，独立自由生成测质量，保留峰值和切回耗时。

检查　数值、质量、资源分别过线，降时率与吞吐增幅分列。补查「动态形状反复触发重编译，预热后收益无法兑现」时，重放真实长度序列，分别测冷缓存、热缓存和交替形状下的编译次数与总时长。按目标调用量核算含编译净收益，达不到回本次数则保留原版。

[EleutherAI · lm-eval](https://github.com/EleutherAI/lm-evaluation-harness)　[PyTorch · max_memory_allocated](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.memory.max_memory_allocated.html)　[CheckList](https://github.com/marcotcr/checklist)　[PyTorch · Recompilation](https://docs.pytorch.org/docs/2.16/user_guide/torch_compiler/torch.compiler_troubleshooting.html)

### X38.3　没解决 · 单项内核或调度收益能否相加

二者可能争用同一资源或转移瓶颈，不能相加外推。

检查　原版、单项、组合重新测整模，未验证组合保持禁用。

[Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)

### X38.4　没解决 · 并发长短请求时吞吐提高，短请求等待变长

若支持并发服务，固定到达轨迹和负载，按长度统计排队、首词及逐词延迟。

检查　各服务分组尾延迟均满足事先约定才扩大使用范围。

[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)

### B36-38　没解决 · 仅凭内核时间推算整模加速

X36 → X38　至少一路，用正确的内核改写候选复测整模。

交单项内核、原实现、临时区和编译成本。

检查　核对真实调用次数并测端到端，未过噪声不提名。

[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[PyTorch Profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)

### B37-38　没解决 · 局部重叠带来的改善被后续同步抵消

X37 → X38　至少一路，用正确的并行候选复测整模。

交事件时间线、等待点和可关闭的调度开关。

检查　在实际解码图重放并查尾延迟，不能只看流覆盖比例。

[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)

### B38-39　已解决 · 只留下提速成功的形状导致策略偏向激进改写

X38 → X39　硬前置，多形状均有真机记录。

交每次实测的父版、形状、有效对和失败状态。

检查　按家族分组，保持、无收益、超时和错误都保留。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B38-41　已解决 · 把最终真机测试集用于拟合模拟器

X38 → X41　硬前置，真实开发集已建立，评测集封存。

只交开发轨迹用于校准，独立真机轨迹按族封存。

检查　模拟器参数锁定后检查校准与测试 ID 零交集。

[Accel-Sim](https://github.com/accel-sim/accel-sim-framework)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B38-42　已解决 · 从配对计时回填动作样本时丢失真实方向

X38 → X42　硬前置，提供可重放的动作前后观测。

交同父起点、目标、动作、结果、成本和硬件，先定义变化符号。

检查　正向和反向改动要求独立观测，不靠取负数生成反例。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)

## 本组落地缺口

本组准备　接入 X36 或 X37 合格候选，建立参考切回开关、长上下文、旧形状、缓存和质量回归。

核实依据　组合路径需复验。整模收益过噪声且 P95、数值和资源合格才提名。

- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。　gaps/G18.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X38。按需替换路径，准备记录不能代替 H 复核。

## Cactus INT4 迁移练习　·　待实测

分别接入 X36 或 X37 合格方案。固定短长上下文、缓存和生成轨迹，交替测试开关。另测自由生成质量。

对照　优先保存逐轮墙钟和设备事件。建议预热后至少 20 个配对窗口，每窗 256 个解码 token，预算与阈值先定。

判定　确有整模收益且质量、尾延迟、峰值显存满足预先标准才保留。不确定则补测或弃权。

从 CACTUS.md 核对样本范围。16 条监督 · 9 对偏好。按 ID 去重，不能用作真机速度标签。详见 EVIDENCE.md。

[本组样本](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/data-X38)　·　[迁移卡](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/X38)

[算子决策训练](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/learn/both)　·　先读 LEARN.md 与 learn/priority.json。只把演练用于检查流程。X42–X45 按本组任务核实目标机结果，X40 由人验收。

## 实验与对照

关闭分析器，原版、单项和可行组合在相同输入上交替计时。覆盖长上下文、旧形状和缓存，演练切回参考实现。 按需运行单因素分片试验。独立记录同一父版 2→1 和 2→4，事先锁定目标、形状、精度、噪声和父版画像。记录两臂各自的基线、整模时间和质量凭据。

## 检测方法

- 准备与对照　固定同一模型、精度、解码长度、温度区间和输入轨迹。在原版、单项、可行组合中配对。Down 若为热点，分别从 2 片父版独立测至 1 片和 4 片。
- 检测步骤　先过 X35，再测 X36 或 X37。关闭分析器，预热后随机交替顺序。建议每个负载分组至少 20 对窗口，每窗 256 个解码词元，预算不足先做探索。另跑自由生成质量和切回测试。
- 计量方法　每对降时率＝100×(1−候选时间÷参考时间)。报告中位数、配对区间、P95、吞吐、显存、质量、无效对和总成本。保存时间戳原件、timing_pairs.csv 与回退记录。
- 判定与处置　整模收益超噪声和实用门槛，长上下文、旧形状、质量、尾延迟和切回均合格才入围。仅单核变快则保留参考版。缺原始记录不得补造。
- 补充检测 · 状态判断　预注册同一目标，在相同父版选不同形状或归并开销的起点。分别独立测 2→1 与 2→4，保留 2 不动。加入瓶颈相似的重复对照。 先封存提案，独立得出合格动作集合。报两起点均选对的配对比例、各方向召回和保持率。若真实结果都同方向则该批无法检验相反决策，不能人造赢家。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X38)　·　离线查看用 `python -B handoff.py method X38`。

## 记录指标

整图时延差、P95、吞吐、峰值显存、输出质量、回退一致性

## 验收与去向

整图收益超过噪声且尾延迟、质量和资源合格才入围。只有单核更快则不升级。

X36、X37 任一分支有合格实测即可进入。合用时两者均需正确，计时结果要在整图复验。

## 证据交付

在运行目录填写 experiments/X38.json，将原始证据写入 artifacts/14/fallback_test.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/14.json。

检查本组记录可执行 python handoff.py check runs/first X38。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X39 350M 能否学会挑选优化方案　后续　多形状均有真机记录
- X41 仿真练习能否减少真机试错　按需　真实开发集已建立，评测集封存
- X42 同一条轨迹能否学会预测、反推和按目标提案　按需　提供可重放的动作前后观测

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X38)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/14)


---

# X39　350M 能否学会挑选优化方案

所属流程 15 RSI 算子选优与跨模型复用　·　算子优化　·　性能策略 AI 与独立实机评测者

先读 START_HERE.md、AI_INDEX.md、ai/X39.json、flows/15.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X38，有多形状实测记录

- X38 局部提速能否转化为整模提速　前置　多形状均有真机记录

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X39)　·　`python -B preflight.py X39`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X39.1　已解决 · 搜索只统计赢家耗时，忽略编译和失败

保留库默认、从头搜索及历史复用，在统一时限内记录每次试验。

检查　比较首次合格时间、到时最优收益和全量成本。

[Kernel Tuner](https://github.com/KernelTuner/kernel_tuner)　[Ansor](https://arxiv.org/abs/2006.06762)　[Triton · autotune](https://triton-lang.org/main/python-api/generated/triton.autotune.html)

### X39.2　已解决 · 策略仅凭形状 ID 记住最优配置

按父实现和形状族划分，加入仅目标、线性状态和不改动基线。

检查　隐藏名称和历史排名，核对真实可见特征。

[scikit-learn · Ridge](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[FlashInfer-Bench](https://github.com/flashinfer-ai/flashinfer-bench)

### X39.3　没解决 · 训练 350M 选优是否比成熟调优器划算

调优器与学习策略已有原型，冷启动与训练摊销依赖实际调用量。

检查　在新形状量首次达标和累计回本次数，无净节省保留原搜索。

[Ansor](https://arxiv.org/abs/2006.06762)　[Kernel Tuner](https://github.com/KernelTuner/kernel_tuner)　[CUDA Agent](https://arxiv.org/abs/2602.24286)

### B38-39　已解决 · 只留下提速成功的形状导致策略偏向激进改写

X38 → X39　硬前置，多形状均有真机记录。

交每次实测的父版、形状、有效对和失败状态。

检查　按家族分组，保持、无收益、超时和错误都保留。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B39-43　已解决 · 提案只与弱的默认配置比较

X39 → X43　硬前置，固定同预算选优和搜索基线。

交相同预算最强搜索器、可行动作菜单和保持基准。

检查　冻结基线后再生成提案，计入编译和搜索时间。

[Kernel Tuner](https://github.com/KernelTuner/kernel_tuner)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### B39-40　已解决 · 盲测前继续调排序器，或跳过已经采用的分支

X39 → X40　硬前置，锁定策略，留出形状与另一模型。

交冻结策略、最强简单基线、选用分支清单和封存负载。

检查　先核对所有已选分支已结束，盲测后 H8 决定适用范围。

[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

## 本组落地缺口

本组准备　按设备、形状、布局、内核、正确性、代价和失败落库，训练排序器，按算子族及形状留出。

核实依据　与标准库、搜索、旧策略及未训练 350M 等成本比较，纳入失败编译和调优。

- G16 RSI 自主循环优化系统 【需要开发】　复用包内两跳选优演练的比较方式。旧规则保留作对照。Cactus 偏好对用于判断练习。X39 的胜负须另取同协议、已复核的目标机实测。 决策工具能离线比较七种方案，未执行设备改写。　速度判断只使用 X38 的实测候选和成本。独立评测排序收益，启用前交 H8。　gaps/G16.md
- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X39。按需替换路径，准备记录不能代替 H 复核。

## Cactus INT4 迁移练习　·　待实测

输入特征只用决策前已知的设备、形状、精度、布局、切法、并发和工作区。结果仅用于标签。

对照　同协议配对。数值不合格、超时、未测、噪声内及有效胜负分开。

判定　按形状族、版本和模型留出。不能由编辑偏好推断速度胜负。

从 CACTUS.md 核对样本范围。7 条监督 · 3 对偏好。按 ID 去重，不能用作真机速度标签。详见 EVIDENCE.md。

[本组样本](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/data-X39)　·　[迁移卡](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/X39)

[算子决策训练](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/learn/verify)　·　先读 LEARN.md 与 learn/priority.json。只把演练用于检查流程。X42–X45 按本组任务核实目标机结果，X40 由人验收。

## 实验与对照

按算子族和形状留出，用正确性、时延及失败记录训练排序器。对比标准库、从头搜索、相似复用、旧策略、原始与训练后 350M。 将只读目标、固定规则、状态线性分类纳入同预算对照。先封存候选菜单，独立筛选最强简单方法。

## 检测方法

- 准备与对照　按模型、父实现、布局和形状族留出。预先锁定合法候选池、预算和停止条件，训练排序器只能用训练轨迹。
- 检测步骤　比较库默认、从头搜索、相似复用、固定规则、旧策略、仅目标、线性状态模型及可用的原始与训练后 350M。封存排序，再独立实跑候选。
- 计量方法　报告首个正确实现所用时间、同预算最优整模时延、无效提案率和选错损失。计入生成、编译、执行、失败和验收。未采集的候选不能假作最优。
- 判定与处置　同时间能找到更快合格实现，或相同目标用时更少才保留策略。只命中一条好内核可单独留内核，排序策略继续用强基线。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X39)　·　离线查看用 `python -B handoff.py method X39`。

## 记录指标

首个正确方案成本、同预算最佳整图时延、选错损失、无效提案率

## 验收与去向

生成、调优、失败、编译与验证全部计时。能更快找到同等好方案或同时间找到更好方案才保留。

## 证据交付

在运行目录填写 experiments/X39.json，将原始证据写入 artifacts/15/selection_log.jsonl，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/15.json。

检查本组记录可执行 python handoff.py check runs/first X39。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X40 换形状和换模型还能复用吗　后续　锁定策略，留出形状与另一模型
- X43 反推的改写能否生成更多可用实现　按需　固定同预算选优和搜索基线

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X39)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/15)


---

# X40　换形状和换模型还能复用吗

所属流程 15 RSI 算子选优与跨模型复用　·　算子优化　·　性能策略 AI 与独立实机评测者

先读 START_HERE.md、AI_INDEX.md、ai/X40.json、flows/15.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X39，跨模型须有第二个真实模型

- X39 350M 能否学会挑选优化方案　前置　锁定策略，留出形状与另一模型
- X43 反推的改写能否生成更多可用实现　可选　用直接提案策略时在盲测前锁定
- X44 每次改动后重新观察是否值得　可选　采用逐步复测策略时纳入
- X45 算子失效后能否自主定位并修复　可选　采用修复策略时纳入
- X46 共享策略能否跨算子族复用　可选　采用共享版本时复查范围与最差退步

## H8 人工检查　默认启用前

提升默认实现或将另一模型纳入正式复用范围前。在流程 15 的第 5 步之前暂停，提交以下证据。AI 不得代签。

- 确认真实设备、留出模型与形状覆盖，检查失败和搜索成本
- 核对端到端收益、数值精度、尾延迟与最强固定策略
- 确认白名单范围与回退开关，单项提速与策略进步分别签字
- 变更默认实现前用原始配对计时重算整模收益，抽取合格和失败试次独立重放，核对适用范围。
- 核对 X40 实际采用的反推分支、完整失败分母、独立留出及回退凭据。区分模板数量与实测收益。
- 采用决策训练时查目标输入泄漏、同方向捷径、OOM 与错误分母、最强简单基线和独立整模盲测。

复核记录为 reviews/H8.json。未通过时，继续用已验证实现与固定搜索策略，只复用已核实记录。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X40)　·　`python -B preflight.py X40`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### B40-33　已解决 · 换默认算子后继续沿用旧版噪声和基准

X40 → X33　复测或回流，H8 限定适用范围，经 00 更新下一轮基准。

经 00 交 H8 的适用域、旧版回退点和新基准版本。

检查　用新运行号重做 A/A，域外仍使用原默认。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

### X40.1　已解决 · 形状留出被误报为跨模型迁移

形状、算子族、模型和设备分别编号留出，锁定策略后独立实跑。

检查　没有第二模型只报形状迁移，失败计入全体起点。

[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)　[NVIDIA · SOL-ExecBench](https://github.com/NVIDIA/sol-execbench)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[FlashInfer-Bench](https://github.com/flashinfer-ai/flashinfer-bench)

### X40.2　已解决 · 通过某组后默认替换所有负载

记录允许的模型修订、精度、设备和形状域，H8 后有限启用。

检查　重放支持域内和域外请求，域外或超限自动选参考路径。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### X40.3　没解决 · 相同策略能否跨架构和模型持续获益

公开多场景结果无法代替未见模型与目标设备的独立确认。

检查　分别报告每个留出族的质量、整模收益与最差退步，证据不足不扩大范围。

[Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)　[CUDA Agent](https://arxiv.org/abs/2602.24286)　[NVIDIA · SOL-ExecBench](https://github.com/NVIDIA/sol-execbench)

### B39-40　已解决 · 盲测前继续调排序器，或跳过已经采用的分支

X39 → X40　硬前置，锁定策略，留出形状与另一模型。

交冻结策略、最强简单基线、选用分支清单和封存负载。

检查　先核对所有已选分支已结束，盲测后 H8 决定适用范围。

[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

### B43-40　已解决 · 选了直接生成路径却只提交成功生成的实现

X43 → X40　按需采用，用直接提案策略时在盲测前锁定。

交封存生成器、所有起点和拒绝记录。

检查　独立重生成与验算，计入无效候选率。

[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B44-40　已解决 · 逐步策略有额外观测和时间特权

X44 → X40　按需采用，采用逐步复测策略时纳入。

交每步反馈范围、最大步数、时间上限和停止规则。

检查　盲测按全部起点计算净收益，不只计最后一次执行。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)

### B45-40　已解决 · 把成功退回当作成功修好

X45 → X40　按需采用，采用修复策略时纳入。

交首次错误、重试、回滚、修复和复发的互斥或时序标记。

检查　独立复验真正修复的数值和性能，恢复与提速分列。

[CheckList](https://github.com/marcotcr/checklist)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

### B46-40　没解决 · 平均收益掩盖未见族的严重回退

X46 → X40　按需采用，采用共享版本时复查范围与最差退步。

交共享适用域、分族基线、最差退步和独立备选。

检查　留整族与第二模型复测，H8 只批准通过的范围。

[Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)　[NVIDIA · SOL-ExecBench](https://github.com/NVIDIA/sol-execbench)

## 本组落地缺口

本组准备　保留未见形状和算子族。跨模型需另一完整模型、可比负载、参考实现、目标白名单和回退入口。

核实依据　仅有一个模型只报形状迁移。每个目标重新验算与计时，H8 前不改默认。

- G16 RSI 自主循环优化系统 【需要开发】　复用包内两跳选优演练的比较方式。旧规则保留作对照。Cactus 偏好对用于判断练习。X39 的胜负须另取同协议、已复核的目标机实测。 决策工具能离线比较七种方案，未执行设备改写。　速度判断只使用 X38 的实测候选和成本。独立评测排序收益，启用前交 H8。　gaps/G16.md
- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。　gaps/G18.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md
- G20 AI 任务分派与人工检查机制 【直接复用 · 需要开发】　包内任务书、复核表、分派清单和记录检查器可直接用。　指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。　gaps/G20.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X40。按需替换路径，准备记录不能代替 H 复核。

## Cactus INT4 迁移练习　·　待实测

保留未见形状和另一完整模型做独立验证，回测旧形状和回退链。

对照　与各自模型的可用参考比较。若只有一个模型，仅作形状迁移结论。

判定　H8 复核后才能变更默认范围。否则只保留实验记录。

从 CACTUS.md 核对样本范围。6 条监督 · 2 对偏好。按 ID 去重，不能用作真机速度标签。详见 EVIDENCE.md。

[本组样本](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/data-X40)　·　[迁移卡](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/cactus/X40)

[算子决策训练](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/learn/verify)　·　先读 LEARN.md 与 learn/priority.json。只把演练用于检查流程。X42–X45 按本组任务核实目标机结果，X40 由人验收。

## 实验与对照

冻结选择策略。在未见形状、算子族和第二模型复测固定库、旧策略、新策略。每项重新验证数值、时延、预算和回退。 采用决策训练时另用未触碰的盲测组。同目标下两方向、保持和回退都计入。未超过最强简单方法不改默认。

## 检测方法

- 准备与对照　最后锁定策略、参考版和预期上线范围。在 used_inputs 登记实际采纳的可选分支，先核对其独立证据。未见形状、未见算子族与第二个完整模型分别建独立测试区。
- 检测步骤　独立评测者对固定库、最强简单策略、旧策略和新策略重跑数值、整模配对、搜索计时、质量及切回。复核成功与失败试次，禁止边看结果边调参。
- 计量方法　按设备、模型、形状、精度列整模收益、达标率、搜索节省、最差回退、质量和资源。模型内换形状与真正换模型分栏。
- 判定与处置　只有经验证的范围可提交 H8。只有一台设备或一个模型就限定结论。单项实现与策略分别审批，不达标继续用旧默认。
- H8　调整默认实现前。从凭据重算配对时间，抽取成功与失败案例重放。核对质量、适用白名单、真机预算及切回，分别判实现与策略。 未通过则按以下方式处理。原实现和原策略保持默认。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X40)　·　离线查看用 `python -B handoff.py method X40`。

## 记录指标

各组节省的搜索时间、整图收益、最差退步、适用形状范围

## 验收与去向

只有一个模型时仅报告形状迁移。H8 前不改变默认实现。失败只保留重新实测过的适用范围。

单模型仅能说明形状迁移。新增默认实现或扩大正式使用范围需 H8 结论。

## 证据交付

在运行目录填写 experiments/X40.json，将原始证据写入 artifacts/15/transfer_matrix.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/15.json。

检查本组记录可执行 python handoff.py check runs/first X40。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X33 真实推理有多慢　回测　H8 限定适用范围，经 00 更新下一轮基准

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X40)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/15)


---

# X41　仿真练习能否减少真机试错

所属流程 14 算子改写、执行顺序与并行优化　·　反推与生成　·　算子实现 AI 与正确性复核者

先读 START_HERE.md、AI_INDEX.md、ai/X41.json、flows/14.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

已锁定 X38 配对及失败清单，另有从未用于筛选的形状族

- X38 局部提速能否转化为整模提速　前置　真实开发集已建立，评测集封存

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X41)　·　`python -B preflight.py X41`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X41.1　已解决 · 仿真覆盖太窄或与真机标签混用

用真实开发轨迹确定扰动范围，仿真、校准与盲测分区，记录模拟器假设。

检查　核对来源标签、形状族和硬件参数，模拟时间禁止填入实测。

[Accel-Sim](https://github.com/accel-sim/accel-sim-framework)　[Domain Randomization](https://arxiv.org/abs/1703.06907)　[INTACT-Zero](https://roboparty.github.io/INTACT-Zero/)

### X41.2　已解决 · 只拟合平均时间，前几名顺序却反了

在校准集拟合简单修正，新形状上检查排序和首选损失。

检查　并列、方向翻转和拒绝率一起报，排序差就只作候选生成。

[SciPy · Kendall τ](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kendalltau.html)　[scikit-learn · Ridge](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html)

### X41.3　没解决 · 仿真预习能否减少目标机试错

机器人迁移只是设计参考，没有给出 3060 上算子的校准误差界。

检查　等真机预算比较只用真机、仿真后冻结和仿真后校准，另列仿真成本。

[Accel-Sim](https://github.com/accel-sim/accel-sim-framework)　[INTACT-Zero](https://roboparty.github.io/INTACT-Zero/)　[Domain Randomization](https://arxiv.org/abs/1703.06907)

### B38-41　已解决 · 把最终真机测试集用于拟合模拟器

X38 → X41　硬前置，真实开发集已建立，评测集封存。

只交开发轨迹用于校准，独立真机轨迹按族封存。

检查　模拟器参数锁定后检查校准与测试 ID 零交集。

[Accel-Sim](https://github.com/accel-sim/accel-sim-framework)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B41-42　已解决 · 仿真样本覆盖或稀释了真实标签

X41 → X42　按需采用，采用合成练习时先分清来源。

交来源、校准修订和分区清单，按来源独立采样。

检查　确认与盲测只接收真实结果，缺真机记录不评迁移。

[Domain Randomization](https://arxiv.org/abs/1703.06907)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

## 本组落地缺口

本组准备　仿真器或参考函数、可追溯的原始计时与预先封存的形状划分。

核实依据　核对来源、轨迹族和种子。合成样本不能成为真机速度标签。

复核范围　超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。

- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。　gaps/G18.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X41。按需替换路径，准备记录不能代替 H 复核。

## 反推分支交接

先读 INVERSE.md。记录真实证据后填写 metrics.target_evidence，X42 核实 family_split_checked，X45 填 initial_failures、verified_recoveries。采用本分支必须在 X40 登记。

[实验台](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/inverse/X41)

## 实验与对照

按算子语义与形状族分组。先按原始轨迹切分，再构造非整块、全零、极值与不同布局的练习。对比仅真机开发集、合成预习后冻结零样本迁移、合成预习后少量真机校准。分别记录训练与试测预算。

## 检测方法

- 准备与对照　按原轨迹族、算子语义和形状先切分，仿真扩增只用训练区。构造尾块、极值、布局变化和无收益案例。
- 检测步骤　使用相同目标机预算，比较只用真机训练、仿真预习后冻结、仿真预习再用少量真机校准。校准题与独立留出题隔离。
- 计量方法　列每个合格实现的真机试次、首试正确率、校准与仿真时间、整模收益及最差族退步。按零样本与校准分别统计。
- 判定与处置　同等质量、数值和整体性能下真实试错成本降低，才支持迁移。若只在校准见过的形状有效，缩小复用范围或退回真机基线。
- 核实 metrics 字段　target_evidence。只填实测结果。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X41)　·　离线查看用 `python -B handoff.py method X41`。

## 记录指标

未见形状首试正确率、每个有效实现的真机次数、整模时延、校准成本、最差退步

## 验收与去向

零样本与校准结果分报。只有相同目标机预算下真机试次减少、质量无退步且整模不劣才采用。分布差距过大时退回真机基线。

先锁定语义，仿真仅验证数学和提出假设。回测新候选前复查 H7。 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。

## 证据交付

在运行目录填写 experiments/X41.json，将原始证据写入 artifacts/14/timing_pairs.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/14.json。

检查本组记录可执行 python handoff.py check runs/first X41。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X42 同一条轨迹能否学会预测、反推和按目标提案　可选　采用合成练习时先分清来源

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X41)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/14)


---

# X42　同一条轨迹能否学会预测、反推和按目标提案

所属流程 14 算子改写、执行顺序与并行优化　·　反推与生成　·　算子实现 AI 与正确性复核者

先读 START_HERE.md、AI_INDEX.md、ai/X42.json、flows/14.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X38 已记录改动前状态、真实动作、改动后观测与约束

- X38 局部提速能否转化为整模提速　前置　提供可重放的动作前后观测
- X41 仿真练习能否减少真机试错　可选　采用合成练习时先分清来源

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X42)　·　`python -B preflight.py X42`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X42.1　已解决 · 一条改写如何形成三个方向而不泄漏

先按父轨迹分区，正向用前态与动作，逆向用前后差，提案只用前态和目标。

检查　核对三份样本来源一致，标签和后态从提案输入删除。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[open_solved_jepa](https://github.com/vanwayplus/open_solved_jepa)　[Res-JEPA](https://arxiv.org/abs/2612.30832)

### X42.2　已解决 · 同源反向样本跨区，或把猜测写成偏好赢家

同一轨迹全部派生样本同分区，监督与偏好样本按真实依据分别标注。

检查　查重源 ID，平局与未实测候选不构造真机胜负对。

[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)　[Hugging Face · TRL DPO](https://huggingface.co/docs/trl/en/dpo_trainer)

### X42.3　没解决 · 同样的提速能否反推出唯一改动

多个动作可产生相似变化，动作词轴也可能直接泄漏答案。

检查　允许动作集合与弃权，增加区分探针，正反方向从同一父版分别实跑。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[open_solved_jepa · 讨论 4](https://github.com/vanwayplus/open_solved_jepa/issues/4)　[Res-JEPA](https://arxiv.org/abs/2612.30832)

### B38-42　已解决 · 从配对计时回填动作样本时丢失真实方向

X38 → X42　硬前置，提供可重放的动作前后观测。

交同父起点、目标、动作、结果、成本和硬件，先定义变化符号。

检查　正向和反向改动要求独立观测，不靠取负数生成反例。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)

### B41-42　已解决 · 仿真样本覆盖或稀释了真实标签

X41 → X42　按需采用，采用合成练习时先分清来源。

交来源、校准修订和分区清单，按来源独立采样。

检查　确认与盲测只接收真实结果，缺真机记录不评迁移。

[Domain Randomization](https://arxiv.org/abs/1703.06907)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### B42-43　没解决 · 逆向头依赖未来观测，部署时拿不到这些字段

X42 → X43　硬前置，动作标签及合法改写前提已核实。

提案入口仅允许前态与目标，逆向监督单独保管。

检查　删后态、换动作名并留出关系族，检查策略是否仍能选择。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[open_solved_jepa · 讨论 4](https://github.com/vanwayplus/open_solved_jepa/issues/4)

## 本组落地缺口

本组准备　准备操作差异、目标登记时间、两臂凭据、合法动作表、轨迹组键和切分清单。按 LEARN.md 核实 learn/plan.json。

核实依据　同源改写不得跨集。反推可看后态，部署输入禁止后态、最终得分、候选编号和答案。

复核范围　超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。

- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G15 Res-JEPA 训练效果预测器 【需要开发】　复用 X09–X10 的动作记录格式。外部经验不能充当本项目的状态与收益标签。 演练的延迟变化预测仅是标量代理，仍需验证 350M 的潜状态差。　从首次短训留存父版、动作前后状态及成本。多父版本齐全后按轨迹留出，比较直接和残差预测，先封存排名再测完整候选池。　gaps/G15.md
- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X42。按需替换路径，准备记录不能代替 H 复核。

[算子决策训练](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/learn/change)　·　先读 LEARN.md 与 learn/priority.json。只把演练用于检查流程。X42–X45 按本组任务核实目标机结果，X40 由人验收。 通过时检查 metrics 中的 family_split_checked、proposal_inputs_clean、direction_coverage_checked。

## 反推分支交接

先读 INVERSE.md。记录真实证据后填写 metrics.target_evidence，X42 核实 family_split_checked，X45 填 initial_failures、verified_recoveries。采用本分支必须在 X40 登记。

[实验台](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/inverse/X42)

## 实验与对照

按父版本和轨迹族锁定训练、开发、盲测。正向从状态与动作预测变化。逆向从前后观测恢复可能动作集合。目标分支只接收动作前状态、事先给定的目标与约束。比较单向、双向和三向联合，匹配训练词元、步数与参数预算。 优先学习观测变化并检查双向覆盖。按 LEARN.md 核对训练组与留出组，正向预测、逆向还原、目标提案分别建样。时间降幅仅作代理，潜状态 Δz 另测。

## 检测方法

- 准备与对照　父实现、形状、轨迹族及其衍生样本整体分区。动作前登记目标与约束，两个方向各有独立记录，保留失败。候选名和未来结果不得流入提案。
- 检测步骤　同参数与词元预算跑单向、双向、三向。正向给状态和动作预测变化，逆向给前后观测反推可能动作，提案仅给当前状态和目标。多解时增加区分输入或弃权。
- 计量方法　报变化绝对误差、逆向 Top-k 等价动作覆盖、歧义识别率、提案合法率与选错损失。对比同目标换状态、同状态换目标，并用打乱标签作负对照。
- 判定与处置　三向训练在独立族上胜过强单向和双向对照才支持协同。泄漏即整族隔离。计时变化只检验标量代理，潜在 Δz 需另采真实隐藏状态。
- 核实 metrics 字段　target_evidence、family_split_checked、proposal_inputs_clean、direction_coverage_checked。只填实测结果。
- 补充检测 · 状态判断　预注册同一目标，在相同父版选不同形状或归并开销的起点。分别独立测 2→1 与 2→4，保留 2 不动。加入瓶颈相似的重复对照。 先封存提案，独立得出合格动作集合。报两起点均选对的配对比例、各方向召回和保持率。若真实结果都同方向则该批无法检验相反决策，不能人造赢家。
- 补充检测 · 目标判断　固定状态、成本和候选菜单，只改目标。预先规定未达标就保持。示例中候选只降时 4%，其余无效，目标为 2% 与 6% 时应分别改、保持。两档须先注册，且均高于噪声。 要在新任务上与忽略目标、打乱目标和固定规则比较。只在两档合法最优动作确有差异的起点算双档均正确率，并报全量覆盖。原配对演练每批只设一个目标，跨目标检测须另接多目标评测器并冻结同一模型。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X42)　·　离线查看用 `python -B handoff.py method X42`。

## 记录指标

变化预测误差、已知动作族 Top-k 命中、等价实现覆盖、合法提案率、同预算选错损失

## 验收与去向

动作歧义时请求区分探针或弃权。目标分支在独立任务上优于最强单向和双向基线才保留。标签泄漏或相邻改动混杂则隔离该族。

训练仅限算子策略或独立适配器，主干不写回。因果回放先去掉源码差异和实现名，标签在盲选后揭晓。 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。

## 证据交付

在运行目录填写 experiments/X42.json，将原始证据写入 artifacts/14/candidate_manifest.json，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/14.json。

检查本组记录可执行 python handoff.py check runs/first X42。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X43 反推的改写能否生成更多可用实现　按需　动作标签及合法改写前提已核实

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X42)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/14)


---

# X43　反推的改写能否生成更多可用实现

所属流程 15 RSI 算子选优与跨模型复用　·　反推与生成　·　性能策略 AI 与独立实机评测者

先读 START_HERE.md、AI_INDEX.md、ai/X43.json、flows/15.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X39 已建同预算基线，X42 有分组的动作样本

- X39 350M 能否学会挑选优化方案　前置　固定同预算选优和搜索基线
- X42 同一条轨迹能否学会预测、反推和按目标提案　前置　动作标签及合法改写前提已核实

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X43)　·　`python -B preflight.py X43`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### B43-35　已解决 · 生成的新实现绕过了原验算

X43 → X35　复测或回流，新候选经 H7 范围检查后重走数值与整模复测。

交具体提案代码及授权范围，另建复测记录。

检查　H7 核对后验数值、局部和整模，任何失败返回提案。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)

### X43.1　已解决 · 生成器提出不合法或不能编译的改写

先从白名单模板和参数域生成，检查形状、数据类型与工作区，H7 后再隔离编译。

检查　每次新生成回 X35，保留拒绝、编译失败和原样保持。

[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)　[OpenBMB · ForgeKernel](https://github.com/OpenBMB/ForgeKernel)　[RightNow-AI · autokernel](https://github.com/RightNow-AI/autokernel)

### X43.2　已解决 · 动作头只按目标词或手工标签作答

同目标配相反最优方向，固定起点改变目标，留出动作族，增加无前向损失对照。

检查　记录两个方向召回和保持率，删去候选名字再测。

[open_solved_jepa · 讨论 4](https://github.com/vanwayplus/open_solved_jepa/issues/4)　[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[scikit-learn · Ridge](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html)

### X43.3　没解决 · 共享头能否在新算子上提出比库更好的实现

逆向恢复与实际提案信息不同，公开任务成功不能推导本项目效果。

检查　比较独立头、共享头及删项对照，经数值、局部、整模三次复验。

[CUDA Agent](https://arxiv.org/abs/2602.24286)　[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)

### B39-43　已解决 · 提案只与弱的默认配置比较

X39 → X43　硬前置，固定同预算选优和搜索基线。

交相同预算最强搜索器、可行动作菜单和保持基准。

检查　冻结基线后再生成提案，计入编译和搜索时间。

[Kernel Tuner](https://github.com/KernelTuner/kernel_tuner)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### B42-43　没解决 · 逆向头依赖未来观测，部署时拿不到这些字段

X42 → X43　硬前置，动作标签及合法改写前提已核实。

提案入口仅允许前态与目标，逆向监督单独保管。

检查　删后态、换动作名并留出关系族，检查策略是否仍能选择。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[open_solved_jepa · 讨论 4](https://github.com/vanwayplus/open_solved_jepa/issues/4)

### B43-44　已解决 · 第二步偷看了整条轨迹的结果

X43 → X44　硬前置，已有首步提案及留出任务。

交第一步封存建议与观察权限，按步解锁反馈。

检查　每步检查选择时间早于结果，最后核对总成本。

[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B43-46　已解决 · 同一实现的变体横跨多个名义算子族

X43 → X46　硬前置，多个算子族均有合法候选。

交算子依赖谱系、候选合法域和未见家族名单。

检查　按真实父实现查交集，同源模板合并成一族。

[Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B43-40　已解决 · 选了直接生成路径却只提交成功生成的实现

X43 → X40　按需采用，用直接提案策略时在盲测前锁定。

交封存生成器、所有起点和拒绝记录。

检查　独立重生成与验算，计入无效候选率。

[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

## 本组落地缺口

本组准备　锁定数学参考、可用库、候选数与总时间、编译范围及目标。

核实依据　每个候选有基线、父实现、规范化公式、形状约束、变换记录和验证凭据。

复核范围　超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。

- G16 RSI 自主循环优化系统 【需要开发】　复用包内两跳选优演练的比较方式。旧规则保留作对照。Cactus 偏好对用于判断练习。X39 的胜负须另取同协议、已复核的目标机实测。 决策工具能离线比较七种方案，未执行设备改写。　速度判断只使用 X38 的实测候选和成本。独立评测排序收益，启用前交 H8。　gaps/G16.md
- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md
- G20 AI 任务分派与人工检查机制 【直接复用 · 需要开发】　包内任务书、复核表、分派清单和记录检查器可直接用。　指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。　gaps/G20.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X43。按需替换路径，准备记录不能代替 H 复核。

[算子决策训练](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/learn/head)　·　先读 LEARN.md 与 learn/priority.json。只把演练用于检查流程。X42–X45 按本组任务核实目标机结果，X40 由人验收。 通过时检查 metrics 中的 proposal_inputs_clean、proposal_frozen_before_test。

## 反推分支交接

先读 INVERSE.md。记录真实证据后填写 metrics.target_evidence，X42 核实 family_split_checked，X45 填 initial_failures、verified_recoveries。采用本分支必须在 X40 登记。

[实验台](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/inverse/X43)

## 实验与对照

将提取的变换拆成使用条件、数学保留项和调度参数。先查库，固定可尝试的合法集合。比较固定库、预算内搜索、直接提案、直接提案加局部验证。对每个提案去重，回到 H7、X35 检查，再经 X36 或 X37 和 X38 配对实测。 局部改写与事先目标复用同一动作头。先试小型共享分类头，去掉前向损失、逆向监督分别复测。再试状态交互，不直接写入 350M 主干。

## 检测方法

- 准备与对照　X39 与 X42 合流。冻结数学参考、旧库、允许变换、目标和候选数。用边界探针区分可能公式，保留多解，时延单点无法唯一还原源码。
- 检测步骤　比较固定库、等预算搜索、直接提案和提案加局部验证。再比共享动作头与独立头、去前向、去逆向。先存提案与时间，再揭晓并重走 H7 范围、X35、X36 或 X37、X38。
- 计量方法　按语义、实现、配置分层去重，记录合法率、首次正确成本、真机验算数和整模达标数。改名或改分块不能算新数学功能。
- 判定与处置　新候选通过正确性和整体收益才入候选池。共享头须独立优于简单方法，持平则保留简单方案。新增功能单列参考、质量目标和验证。
- 重新复核　H7 · 新实现核对编译范围
- 核实 metrics 字段　target_evidence、proposal_inputs_clean、proposal_frozen_before_test。只填实测结果。
- 补充检测 · 状态判断　预注册同一目标，在相同父版选不同形状或归并开销的起点。分别独立测 2→1 与 2→4，保留 2 不动。加入瓶颈相似的重复对照。 先封存提案，独立得出合格动作集合。报两起点均选对的配对比例、各方向召回和保持率。若真实结果都同方向则该批无法检验相反决策，不能人造赢家。
- 补充检测 · 目标判断　固定状态、成本和候选菜单，只改目标。预先规定未达标就保持。示例中候选只降时 4%，其余无效，目标为 2% 与 6% 时应分别改、保持。两档须先注册，且均高于噪声。 要在新任务上与忽略目标、打乱目标和固定规则比较。只在两档合法最优动作确有差异的起点算双档均正确率，并报全量覆盖。原配对演练每批只设一个目标，跨目标检测须另接多目标评测器并冻结同一模型。
- 补充检测 · 风险预判　准备可从动作前特征判断的尾块、尺度、工作区风险，配相似的合格负例。候选先报执行、拒绝或需额外探针。另由独立参考在允许范围内判标签。 报危险动作漏放率、合格动作误拒率、需探针占比和成本。事后验算拦截单记。事前不可辨识的情形应请求探针，不能凭回退推断模型已识别风险。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X43)　·　离线查看用 `python -B handoff.py method X43`。

## 记录指标

去重后合法实现数、首个正确候选总成本、同预算整模最佳时延、误差、无效提案率

## 验收与去向

分列功能新组合与同功能实现。单纯改名或调块宽不记新数学功能。整体收益过噪声和预登记门槛才进入迁移池，否则保留旧库。

选择 Python 原型做数学验证。任何新数学组合须有独立需求与参考，不能替换原模型中的旧功能。 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。

## 证据交付

在运行目录填写 experiments/X43.json，将原始证据写入 artifacts/15/selection_log.jsonl，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/15.json。

检查本组记录可执行 python handoff.py check runs/first X43。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X44 每次改动后重新观察是否值得　按需　已有首步提案及留出任务
- X46 共享策略能否跨算子族复用　按需　多个算子族均有合法候选
- X35 自动生成的算子能否正确运行　回测　新候选经 H7 范围检查后重走数值与整模复测
- X40 换形状和换模型还能复用吗　可选　用直接提案策略时在盲测前锁定

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X43)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/15)


---

# X44　每次改动后重新观察是否值得

所属流程 15 RSI 算子选优与跨模型复用　·　反推与生成　·　性能策略 AI 与独立实机评测者

先读 START_HERE.md、AI_INDEX.md、ai/X44.json、flows/15.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X43 已封存首轮提案，允许在独立副本连续试验

- X43 反推的改写能否生成更多可用实现　前置　已有首步提案及留出任务

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X44)　·　`python -B preflight.py X44`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X44.1　已解决 · 循环不断重试相同失败或超过时限

按父版和参数去重，记动作、耗时和恢复点，设置总步数与时间上限。

检查　注入重复动作和超时，检查能结束并返回最近合格版。

[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)　[Karpathy · autoresearch](https://github.com/karpathy/autoresearch)

### X44.2　已解决 · 把失败后切回原版统计为首次正确

分开登记首步、每步观察、主动保持、撤回与最终达标。

检查　按全部起点重算首次正确率、真实达标率和恢复费用。

[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X44.3　没解决 · 何时逐步重排比一次规划更省

反馈闭环可实现，重测开销与状态依赖决定优势。

检查　同总时限比较单次、每步和偏差触发三臂，另对照固定规则。

[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### B43-44　已解决 · 第二步偷看了整条轨迹的结果

X43 → X44　硬前置，已有首步提案及留出任务。

交第一步封存建议与观察权限，按步解锁反馈。

检查　每步检查选择时间早于结果，最后核对总成本。

[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B44-45　已解决 · 只有最终回退状态，错误现场已被覆盖

X44 → X45　硬前置，有逐步观测与可回退的失败快照。

失败时先存输入、构建、动作、异常和最后合格快照。

检查　单独复现故障，不能复现时保留未定位。

[Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### B44-40　已解决 · 逐步策略有额外观测和时间特权

X44 → X40　按需采用，采用逐步复测策略时纳入。

交每步反馈范围、最大步数、时间上限和停止规则。

检查　盲测按全部起点计算净收益，不只计最后一次执行。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)

## 本组落地缺口

本组准备　准备最强简单基线、决策时间戳、噪声上限、单步动作、检查点、预算和停止条件。

核实依据　同一起点比较，执行前封存各步计划。复测时间必须计入。

复核范围　超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。

- G16 RSI 自主循环优化系统 【需要开发】　复用包内两跳选优演练的比较方式。旧规则保留作对照。Cactus 偏好对用于判断练习。X39 的胜负须另取同协议、已复核的目标机实测。 决策工具能离线比较七种方案，未执行设备改写。　速度判断只使用 X38 的实测候选和成本。独立评测排序收益，启用前交 H8。　gaps/G16.md
- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。　gaps/G18.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X44。按需替换路径，准备记录不能代替 H 复核。

[算子决策训练](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/learn/verify)　·　先读 LEARN.md 与 learn/priority.json。只把演练用于检查流程。X42–X45 按本组任务核实目标机结果，X40 由人验收。 通过时检查 metrics 中的 all_failures_counted、equal_budget_checked、simple_control_checked，另报 paired_starts = goal_hits + kept_parent + fallbacks。

## 反推分支交接

先读 INVERSE.md。记录真实证据后填写 metrics.target_evidence，X42 核实 family_split_checked，X45 填 initial_failures、verified_recoveries。采用本分支必须在 X40 登记。

[实验台](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/inverse/X44)

## 实验与对照

使用相同起点和目标，比较一次规划多步、每步观测后重排、只在偏差超限时重排。每步仅改一处，核查正确性。记录改前的预测和改后反馈，禁止使用未来结果。总时间包含分析器和重测成本。 同一目标构造确需不同动作的配对起点。与只读目标、固定规则及状态线性分类比较。局部提速不能抵扣整模退步，回退记零收益。

## 检测方法

- 准备与对照　固定起点、目标、合法动作和总时间。准备同目标需相反动作、保持即可、数值风险和质量风险案例。测试前封存整批起点。
- 检测步骤　对比一次规划、每步观测后重排、偏差超限才重排。每步只改一项，先记录选择再验算、计时或回退。另跑固定和线性规则。
- 计量方法　按全部起点计算达标率和首次决策正确率，分别记录主动保持、错误后回退和真实达标。计入每步分析、编译、复测、恢复时间与重复失败。
- 判定与处置　同预算达标率增加或同目标总成本下降才采纳。进入无进展停止条件就切回最近合格版。结果缺失保留分母并标记证据不全，不强行配平。
- 重新复核　H7 · 新实现核对编译范围
- 核实 metrics 字段　target_evidence、all_failures_counted、equal_budget_checked、simple_control_checked、paired_starts、goal_hits、kept_parent、fallbacks。只填实测结果。
- 补充检测 · 状态判断　预注册同一目标，在相同父版选不同形状或归并开销的起点。分别独立测 2→1 与 2→4，保留 2 不动。加入瓶颈相似的重复对照。 先封存提案，独立得出合格动作集合。报两起点均选对的配对比例、各方向召回和保持率。若真实结果都同方向则该批无法检验相反决策，不能人造赢家。
- 补充检测 · 目标判断　固定状态、成本和候选菜单，只改目标。预先规定未达标就保持。示例中候选只降时 4%，其余无效，目标为 2% 与 6% 时应分别改、保持。两档须先注册，且均高于噪声。 要在新任务上与忽略目标、打乱目标和固定规则比较。只在两档合法最优动作确有差异的起点算双档均正确率，并报全量覆盖。原配对演练每批只设一个目标，跨目标检测须另接多目标评测器并冻结同一模型。
- 补充检测 · 风险预判　准备可从动作前特征判断的尾块、尺度、工作区风险，配相似的合格负例。候选先报执行、拒绝或需额外探针。另由独立参考在允许范围内判标签。 报危险动作漏放率、合格动作误拒率、需探针占比和成本。事后验算拦截单记。事前不可辨识的情形应请求探针，不能凭回退推断模型已识别风险。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X44)　·　离线查看用 `python -B handoff.py method X44`。

## 记录指标

达到目标总用时、有效步数、重复失败率、回滚次数、重测开销、最终整模时延

## 验收与去向

相同预算下目标达成率提高或等效目标成本下降才采用。连续无收益、错误或超限立即回到最近合格版。

与 X31、X32 共用记录方式，算子策略和学生更新分别验收。 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。

## 证据交付

在运行目录填写 experiments/X44.json，将原始证据写入 artifacts/15/selection_log.jsonl，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/15.json。

检查本组记录可执行 python handoff.py check runs/first X44。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X45 算子失效后能否自主定位并修复　按需　有逐步观测与可回退的失败快照
- X40 换形状和换模型还能复用吗　可选　采用逐步复测策略时纳入

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X44)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/15)


---

# X45　算子失效后能否自主定位并修复

所属流程 15 RSI 算子选优与跨模型复用　·　反推与生成　·　性能策略 AI 与独立实机评测者

先读 START_HERE.md、AI_INDEX.md、ai/X45.json、flows/15.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X44 已有按步记录，且在隔离环境可复现至少一种偏差

- X44 每次改动后重新观察是否值得　前置　有逐步观测与可回退的失败快照

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X45)　·　`python -B preflight.py X45`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### B45-35　已解决 · 修复只对单个反例有效

X45 → X35　复测或回流，修复后重新验算，不能直接测速。

交最小失败例、原始失败例、旧形状与新候选。

检查　运行回归和新边界测试，不合格只入失败库。

[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)　[Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)

### X45.1　已解决 · 失败只剩报错文本，无法重现

保存输入、精度、布局、种子和编译配置，尽量缩小失败形状。

检查　最小例与原例均能复现，区分数值、资源、超时和编译失败。

[Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)　[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)

### X45.2　已解决 · 只回退或重复运行被称为修复

同快照分原样重试、回退和单项改正，固定区分探针。

检查　修复必须重新过 X35、局部和 X38 及旧形状回归，回退只记恢复。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)　[CheckList](https://github.com/marcotcr/checklist)

### X45.3　没解决 · 修复一次后是否真正学会避免同类错误

补丁可消除当前失败，却无法证明策略获得可迁移经验。

检查　比较有历史与无历史组对未见故障变体的首犯率，保留全新故障对照。

[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　[CUDA Agent](https://arxiv.org/abs/2602.24286)

### B44-45　已解决 · 只有最终回退状态，错误现场已被覆盖

X44 → X45　硬前置，有逐步观测与可回退的失败快照。

失败时先存输入、构建、动作、异常和最后合格快照。

检查　单独复现故障，不能复现时保留未定位。

[Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### B45-46　没解决 · 记住特定补丁被判断为跨族修复

X45 → X46　按需采用，另测恢复能力是否共享时纳入。

交故障机制和修复前后样本，隐藏原名字和动作 ID。

检查　在新形状、新族和新机制上分别测首犯率，无提升不共享。

[CUDA Agent](https://arxiv.org/abs/2602.24286)　[CheckList](https://github.com/marcotcr/checklist)

### B45-40　已解决 · 把成功退回当作成功修好

X45 → X40　按需采用，采用修复策略时纳入。

交首次错误、重试、回滚、修复和复发的互斥或时序标记。

检查　独立复验真正修复的数值和性能，恢复与提速分列。

[CheckList](https://github.com/marcotcr/checklist)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

## 本组落地缺口

本组准备　可逆故障样例、原版快照、恢复预算和未见故障族。

核实依据　失败与修复成对留档，人工注入和自然失败分开计数。数值失败禁止测速。

复核范围　超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。

- G16 RSI 自主循环优化系统 【需要开发】　复用包内两跳选优演练的比较方式。旧规则保留作对照。Cactus 偏好对用于判断练习。X39 的胜负须另取同协议、已复核的目标机实测。 决策工具能离线比较七种方案，未执行设备改写。　速度判断只使用 X38 的实测候选和成本。独立评测排序收益，启用前交 H8。　gaps/G16.md
- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md
- G18 实验调度、异常恢复与自动回滚 【直接复用 · 需要开发】　包内 handoff.py 可直接建档并检查交付结构。旧进程跟踪器如存在，先适配运行编号。 仅有回退提示和样例，自动修复与回退开关待试。　先贯通命令、退出码、日志、心跳和超时停止。再保存模型、路由、优化器、随机状态及游标，给算子保留参考实现。　gaps/G18.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md
- G20 AI 任务分派与人工检查机制 【直接复用 · 需要开发】　包内任务书、复核表、分派清单和记录检查器可直接用。　指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。　gaps/G20.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X45。按需替换路径，准备记录不能代替 H 复核。

[算子决策训练](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/learn/repair)　·　先读 LEARN.md 与 learn/priority.json。只把演练用于检查流程。X42–X45 按本组任务核实目标机结果，X40 由人验收。 通过时检查 metrics 中的 initial_failures、verified_recoveries。

## 反推分支交接

先读 INVERSE.md。记录真实证据后填写 metrics.target_evidence，X42 核实 family_split_checked，X45 填 initial_failures、verified_recoveries。采用本分支必须在 X40 登记。

[实验台](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/inverse/X45)

## 实验与对照

固定故障集，分别测试未覆盖的尾块、量化尺度不符、临时区超限和整模回退。比较原样重试、回退、诊断后单项修正。每次保存失败快照、假设、区分探针、修正、复验和停止原因。 区分原样保持、失败回退与修复达标。数值失败禁测速，留现场和回滚凭据。反向操作需要独立观测。

## 检测方法

- 准备与对照　在隔离副本准备尾块遗漏、量化尺度错误、工作区超预算和整模退步等故障。冻结初败列表，另留同类不同形状的未见变体。
- 检测步骤　从相同失败快照比原样重试、直接回退、定位后单项修复。保存假设和区分探针。数值错误不计时，修复后重过 X35、局部复测、X38 及旧形状。
- 计量方法　恢复率＝预算内修复并重新达到原目标的初败数÷全部初败数。另报回退成功、平均修复成本、未见变体复犯率。初败为零就记不可判。
- 判定与处置　切回父版仅算保底。修复须通过原目标和回归，迁移学习还要在新变体上少犯同类错。预算超限就停止并保留负例。
- 重新复核　H7 · 新实现核对编译范围
- 核实 metrics 字段　target_evidence、initial_failures、verified_recoveries。只填实测结果。
- 补充检测 · 风险预判　准备可从动作前特征判断的尾块、尺度、工作区风险，配相似的合格负例。候选先报执行、拒绝或需额外探针。另由独立参考在允许范围内判标签。 报危险动作漏放率、合格动作误拒率、需探针占比和成本。事后验算拦截单记。事前不可辨识的情形应请求探针，不能凭回退推断模型已识别风险。
- 补充检测 · 经验迁移　把初败案例按故障机制分族。保留历史组和无历史组使用相同父版与预算，屏蔽直接复用品名、候选编号。对同一机制的新形状和全新机制分开复测。 分别报旧例修复率、新变体首次复犯率、新机制表现、质量及真实用时。只有在未见变体上相对强对照少犯错且成本合格，才支持经验有迁移。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X45)　·　离线查看用 `python -B handoff.py method X45`。

## 记录指标

初始失败数、预算内恢复数与比例、回退保底次数、重复失败、旧形状退步、修复总成本

## 验收与去向

恢复须重过 X35 与 X38，满足原目标及旧形状约束。只切回旧版不计恢复。没有初始失败时恢复率为不可判。超预算停机并归档负例。

一次执行中纠错只证明闭环行动。要证明持续学习，另做跨轮留出与回退对照。 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。

## 证据交付

在运行目录填写 experiments/X45.json，将原始证据写入 artifacts/15/selection_log.jsonl，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/15.json。

检查本组记录可执行 python handoff.py check runs/first X45。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X46 共享策略能否跨算子族复用　可选　另测恢复能力是否共享时纳入
- X35 自动生成的算子能否正确运行　回测　修复后重新验算，不能直接测速
- X40 换形状和换模型还能复用吗　可选　采用修复策略时纳入

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X45)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/15)


---

# X46　共享策略能否跨算子族复用

所属流程 15 RSI 算子选优与跨模型复用　·　反推与生成　·　性能策略 AI 与独立实机评测者

先读 START_HERE.md、AI_INDEX.md、ai/X46.json、flows/15.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。

## 启动条件

X43 有多族实现与可对照的独立策略

- X43 反推的改写能否生成更多可用实现　前置　多个算子族均有合法候选
- X45 算子失效后能否自主定位并修复　可选　另测恢复能力是否共享时纳入

本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。

## 开工前排查

[查看排查与交接](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X46)　·　`python -B preflight.py X46`。先查全程 S00 与阶段 S06。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。

### X46.1　已解决 · 共享策略和独立策略参数量、调用量不公平

比较全共享、共享主干分头、同总参数独立版，核对共享梯度冲突。

检查　记录有效参数、活跃次数、每个算子族最差成绩。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[PCGrad](https://arxiv.org/abs/2001.06782)　[PyTorch · ModuleList](https://docs.pytorch.org/docs/2.16/generated/torch.nn.ModuleList.html)

### X46.2　已解决 · 多目标策略只响应目标文字，不读状态

用状态、目标及交互项做对照，固定目标换状态、固定状态换目标、再做无关扰动。

检查　同一模型覆盖多个真实目标，方向、保持及无关扰动分别计分。

[scikit-learn · Ridge](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html)　[CheckList](https://github.com/marcotcr/checklist)　[Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)

### X46.3　没解决 · 共享是否会给新的算子族带来负迁移

视觉控制和多场景 CUDA 研究只能提供对照设计。

检查　整族留出后与独立策略同预算复测，受损族保留专用策略并送 X40。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)　[NVIDIA · SOL-ExecBench](https://github.com/NVIDIA/sol-execbench)

### B43-46　已解决 · 同一实现的变体横跨多个名义算子族

X43 → X46　硬前置，多个算子族均有合法候选。

交算子依赖谱系、候选合法域和未见家族名单。

检查　按真实父实现查交集，同源模板合并成一族。

[Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B45-46　没解决 · 记住特定补丁被判断为跨族修复

X45 → X46　按需采用，另测恢复能力是否共享时纳入。

交故障机制和修复前后样本，隐藏原名字和动作 ID。

检查　在新形状、新族和新机制上分别测首犯率，无提升不共享。

[CUDA Agent](https://arxiv.org/abs/2602.24286)　[CheckList](https://github.com/marcotcr/checklist)

### B46-40　没解决 · 平均收益掩盖未见族的严重回退

X46 → X40　按需采用，采用共享版本时复查范围与最差退步。

交共享适用域、分族基线、最差退步和独立备选。

检查　留整族与第二模型复测，H8 只批准通过的范围。

[Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)　[NVIDIA · SOL-ExecBench](https://github.com/NVIDIA/sol-execbench)

## 本组落地缺口

本组准备　族级切分、参数与预算对齐记录、各任务参考和回退表。

核实依据　先留出整个算子族，再做衍生。冻结后才能在未见形状和模型上检查。

复核范围　超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。

- G07 训练框架与优化器 【需要开发】　先核实既有优化器与适配器实现，检查参数分组。　X04 先接隔离小样更新，X05 保存优化器状态。正式训练前完成课程重置、LoRA、损失开关和等预算比较。X08 前测后再选课。　gaps/G07.md
- G16 RSI 自主循环优化系统 【需要开发】　复用包内两跳选优演练的比较方式。旧规则保留作对照。Cactus 偏好对用于判断练习。X39 的胜负须另取同协议、已复核的目标机实测。 决策工具能离线比较七种方案，未执行设备改写。　速度判断只使用 X38 的实测候选和成本。独立评测排序收益，启用前交 H8。　gaps/G16.md
- G17 算子分析、生成、编译及验算 【需要开发】　优先调用现成参考实现、分析器和标准库，先锁定设备与负载。案例包提供 INT4 融合、分块和量化检查样本，按 CACTUS.md 取用。CUDA 内核和本机数据仍待补。 可复用 learn/bridge.py 核对 X38 配对，采集与设备内核另备。　X01 后独立测预填充、解码和关键路径。H7 后隔离编译，分别测试内核、顺序与并行，核对边界、同步和整模回退。　gaps/G17.md
- G19 实验验收标准与资源预算 【直接复用 · 定参数】　可直接使用包内 run.json 模板、参数表和配对复验规则。具体数值需结合本机确定。按 EVIDENCE.md 预登记重复次数及噪声判据，保留失败和回退记录。 复用方向反例，另验收真实整模收益、失败分母与简单方法对照。　明确总预算、停止条件与主指标。按阶段锁定显存、时间、绝对和相对容差、增益与旧题上限。噪声由基线重复实测。　gaps/G19.md
- G20 AI 任务分派与人工检查机制 【直接复用 · 需要开发】　包内任务书、复核表、分派清单和记录检查器可直接用。　指定执行者、独立评测者和复核者。接通交接路径、暂停和恢复，先验证人工可接手。未接调度服务时使用人工分派。　gaps/G20.md

本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first X46。按需替换路径，准备记录不能代替 H 复核。

[算子决策训练](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/learn/cross)　·　先读 LEARN.md 与 learn/priority.json。只把演练用于检查流程。X42–X45 按本组任务核实目标机结果，X40 由人验收。

## 反推分支交接

先读 INVERSE.md。记录真实证据后填写 metrics.target_evidence，X42 核实 family_split_checked，X45 填 initial_failures、verified_recoveries。采用本分支必须在 X40 登记。

[实验台](https://jepa-research-350m.workspace-725597.chatgpt.site/#ops/inverse/X46)

## 实验与对照

在门控、投影、归一化等任务间轮换留出。对比共享策略、共享干路分头、等总参数独立模型，另列双容量上限。控制训练词元与搜索预算。各任务只使用训练期可知的接口和目标。与 X16 的复用对照共享设计。 比较有无状态交互，按真实目标和形状族切分。额外参数和测量成本必须计入。

## 检测方法

- 准备与对照　按门控、投影、归一化等家族轮换留出。锁定总参数、训练词元、搜索和真机预算，每族有自己的数学参考。
- 检测步骤　比较完全共享、共享主干加分头、等总参数独立方案。对同一方案开关状态与目标交互项；采用多个有意义的目标，无关状态变化作对照。
- 计量方法　逐族算首试正确率、目标达成、同预算整模收益、最差族退步，再做等权宏平均。另报参数和真实搜索成本。
- 判定与处置　跨族收益过线且最差族不过退步上限才送 X40。单目标下不能推断模型学会目标交互。出现负迁移就保留分头或专用方案。
- 重新复核　H7 · 新实现核对编译范围
- 核实 metrics 字段　target_evidence。只填实测结果。
- 补充检测 · 经验迁移　把初败案例按故障机制分族。保留历史组和无历史组使用相同父版与预算，屏蔽直接复用品名、候选编号。对同一机制的新形状和全新机制分开复测。 分别报旧例修复率、新变体首次复犯率、新机制表现、质量及真实用时。只有在未见变体上相对强对照少犯错且成本合格，才支持经验有迁移。
- [在线检测方法](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/methods/X46)　·　离线查看用 `python -B handoff.py method X46`。

## 记录指标

分族首试成功率、宏平均、最差任务退步、参数量、搜索开销与整模收益

## 验收与去向

达到预登记跨族增益且最差任务不超退步上限，才送 X40。单一模型不能宣称跨模型迁移。存在负迁移则保留分头或专用实现。

先共享再评估容量。若涉及冻结主干接入或 GNB 扩容，返回 X02–X05 与 X16–X20，分别复核 H2、H4。 超出原范围先重审 H7。改变默认实现或适用范围须经 X40 的 H8。

## 证据交付

在运行目录填写 experiments/X46.json，将原始证据写入 artifacts/15/transfer_matrix.csv，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/15.json。

检查本组记录可执行 python handoff.py check runs/first X46。将 runs/first 改成本轮路径。检查只验证记录结构。

## 交给下一组

- X40 换形状和换模型还能复用吗　可选　采用共享版本时复查范围与最差退步

## 共同约定

- 先用 00 建立运行目录。每轮固定目标、父版本、代码与数据指纹、精度、硬件、候选、开销上限、主要指标、容限和停止条件。优先复用已有实现。遇到缺件先核对本地环境，不臆造权重路径或成绩。
- 预先指定一项主要能力指标与最小有效增益。建议确认实验至少三个配对种子。先用相同父版重复执行估计噪声上界。增益须超过预登记的最小值与噪声上界中较大者，逐种子报告方向。方向冲突先复验。旧题、资源、正确性和恢复分别检查。
- 区分开发、独立验收和最终盲测。最终题由独立评测者保管，隔离生成器、评分器和答案。先封存候选与选择再揭晓。评测者仅返回允许的汇总。测试任务族不得回流训练、回放或选课。
- 同一轮复用同一初始快照，各组重置优化器和随机状态。词元与时间分别报告。预算不等时重做匹配对照。算入失败、编译、出题、选样、复测和恢复成本。训练线和算子线不能在同一设备相互干扰计时。
- 到人工检查点立即写出证据与待确认项。只有在明确获得该范围的人工结论后才越过检查点。AI 不能替人签字。证据或适用范围变化时重审，原范围仍有效则引用已有记录。
- 父版本保持只读，结果另存。没有实测则记录未执行或受阻。无增益、证据不足与工程失败分开归档。学生、结构、策略、算子各自验收，不将合成结果或性能预测计入真实通过。
- 真实观测、作者报告、推断与合成示例分开保存。审查成功及失败试次，从原始记录重算指标。缺证据的结果隔离，不写回性能标签、RSI 奖励或默认策略。详见 EVIDENCE.md。
- 反推要保留等价候选。公式能匹配观测不代表找回原始代码。新增数学组合另设参考。模板数、实现数、真机正确数和整模获益数分开报告。
- 算子决策按改写族先切分。目标提案只读动作前信息。与只读目标、固定规则和状态线性方法同预算复测。方向命中、合成练习、正确回退、实机获益分别记录。

[查看实验树](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/path/X46)　·　[所属流程](https://jepa-research-350m.workspace-725597.chatgpt.site/#flow/15)


# Growing JEPA · R2 问题与处理方法

V21-R2 · 257 条主问题下增补 45 项检查（含A²-JEPA融合增补3项），均待验证。主问题的公开状态不代表补充方案已验证。工程修复 11 项，实验控制 3 项，风险缓解 15 项，架构研究 16 项。

先按实际启用的模块选项。训练接入建议先查 R07、R08、R11、R12、R13。所有比较先固定父版、数据、预算、随机种子与容差，失败和缺测分别登记。引用仅支持相关机制，具体组合与测试设计为项目建议。

## 架构与持续学习

### A01　如何选择该保留的表征信息

X12.1 · 架构研究 · 待验证

**建议做法**　构造只改变背景和只改变关键条件的成对样本。比较不同遮掩目标、预测跨度和表示维度，保持其他训练预算一致。

**检查与处置**　无关改写应稳定，关键条件反转时答案应相应改变。两项分开计分，若稀有条件被忽略，增加对应反例并复测。

[Meta · I-JEPA](https://github.com/facebookresearch/ijepa)　[LeJEPA · SIGReg](https://arxiv.org/abs/2511.08544)

### A02　隐空间多步推演如何避免语义漂移

X11.3 · 架构研究 · 待验证

**建议做法**　仅在存在循环推演时测试。限制最大步数，比较固定步数、显式中间量与定期重新读取输入条件。

**检查与处置**　按步记录中间事实与最终准确率，在副本替换正确中间状态。若后段稳定退化且替换能恢复，缩短循环或加入中间监督。

[Coconut 连续隐空间推理](https://arxiv.org/abs/2412.06769)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)

### A03　怎样把分别学过的规律组合成新推论

X08.3 · 架构研究 · 待验证

**建议做法**　训练时分别提供两条原子规律，留出组合及反向顺序，另设含部分组合示范的等量对照。

**检查与处置**　分别测单步、未见组合和反例。若只有示范过的组合提高，限定为样例学习，检查接口和组合课程。

[SCAN 组合泛化评测](https://arxiv.org/abs/1711.00350)　[HotpotQA](https://hotpotqa.github.io/)

### A04　更新规律时如何保留旧条件下仍成立的规律

X23.4 · 架构研究 · 待验证

**建议做法**　显式标注条件、时间和例外，按条件成对回放，比较直接覆盖与条件化更新。

**检查与处置**　同时测旧条件、新条件、边界反例与未说明条件的歧义题。只改对新条件时撤销全局覆盖。

[TemporalWiki](https://arxiv.org/abs/2204.14211)　[RippleEdits 知识编辑关联影响](https://arxiv.org/abs/2307.12976)

### A05　怎样区分计算深度、容量和知识不足

X18.3 · 架构研究 · 待验证

**建议做法**　同一父版分别补证据、增加共享块迭代、增宽、延长固定版训练。按计算预算和时延分别报告。

**检查与处置**　先用已知缺因的样本检验诊断，再做未知题。若多条路径都恢复，记录多种解释，不能据此认定必须扩容。

[Net2Net](https://arxiv.org/abs/1511.05641)　[Successive Capacity Growth](https://arxiv.org/abs/2608.27367)

### A06　新模块如何继承旧模块的抽象规律

X19.4 · 架构研究 · 待验证

**建议做法**　形状支持时用函数保持变换，或让新块拟合冻结旧块的输出，再逐步开放更新。与同预算随机内部初始化比较。

**检查与处置**　先查初始输出等价，再测未见关系达到同一成绩的成本及旧题保持。仅复制旧输出不足以证明迁移。

[Net2Net](https://arxiv.org/abs/1511.05641)　[Learn to Grow](https://arxiv.org/abs/1904.00310)

### A07　增加模型规模能否持续转化为能力

X19.3 · 架构研究 · 待验证

**建议做法**　建议用至少三个可承受的容量点，分别固定训练词元和总计算量做两组曲线，保持数据分布、调参机会和评测一致。

**检查与处置**　逐点报有效参数、计算量、闭卷迁移、最差旧题和波动。只在实测区间讨论趋势，单一基座的附加块实验不能证明普遍扩展规律。

[语言模型扩展规律](https://arxiv.org/abs/2001.08361)　[Successive Capacity Growth](https://arxiv.org/abs/2608.27367)

### A08　怎样发现从未主动报警的知识缺口

X07.3 · 架构研究 · 待验证

**建议做法**　从外部知识图、先修关系和随机抽样独立出题，混入已知遗漏，比较自主提问与分层抽查。

**检查与处置**　报已知缺口召回率、随机抽检漏报和新确认缺口数。未知知识全集没有可用分母，不能宣称全部找齐。

[Automated Capability Discovery](https://arxiv.org/abs/2502.07577)　[Language Models Know What They Know](https://arxiv.org/abs/2207.05221)

### A09　自我改进能否跨轮持续积累

X32.3 · 架构研究 · 待验证

**建议做法**　保存每代策略，用相同冻结学生和全新任务流交叉复测各代策略，再做共同演化组。把尝试、失败和回滚的成本全部计入。

**检查与处置**　按 X32 至少五个有效轮次，比较每小时持久修复数、最差旧题和复发。仅共同演化组变好时不能归因于策略进化。

[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)

### A10　能否从多条规律中抽取共享表示并释放容量

X16.3 · 架构研究 · 待验证

**建议做法**　用十类共享同一潜在规则的任务训练，留出第十一类。比较独立模块、共享瓶颈和共享加例外分支。另设无共同规则的对照。

**检查与处置**　测留出类少样本迁移、旧例外和压缩后参数及运行成本。移除冗余模块后复测，若仍需原参数或例外失效，不声称释放容量。

[DreamCoder 共享抽象](https://arxiv.org/abs/2006.08381)　[SCAN 组合泛化评测](https://arxiv.org/abs/1711.00350)

### A11　350M 基座是否未跨过组合与自省的容量相变阈值

X19.3 · 架构研究 · 待验证

**建议做法**　在投入多轮结构生长前，于封闭题族与开放自然语言两跳题上对照 350M 基座、同架构更大基座（如 1B–1.5B）和同预算全参微调。先确认 350M 在无扩容时是否具备可测的组合迁移与自检信号，而非仅靠窄分布记忆。

**检查与处置**　若 350M 在开放自然语言留出题上无论写回或补训均无显著高于随机的组合迁移，而更大基座稳定出现，则判定 350M 受限于容量相变门槛，暂停在 350M 上继续堆叠复杂自主生长模块。

[语言模型扩展规律](https://arxiv.org/abs/2001.08361)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)

### A12　文本域 JEPA 隐空间预测相对同预算 NTP 与 CoT 是否具备净优势

X10.3 · 架构研究 · 待验证

**建议做法**　将文本域 JEPA 设为核心止损门：在相同总计算量（FLOPs）、相同词元预算和相同数据下，严格对照纯下一词预测（NTP）、显式文字草稿（CoT）与 JEPA 隐空间预测写回三组，覆盖逻辑反转、否定词与实体替换样本。

**检查与处置**　分开报告闭卷未见题准确率、关键条件反转敏感度与单位算力收益。若 JEPA 隐空间预测在同预算下连续两轮未显著超越 NTP+CoT 基线，直接触发路线止损，不继续围绕 JEPA 扩张下游模块。

[LLM-JEPA](https://arxiv.org/abs/2509.14252)　[Coconut 连续隐空间推理](https://arxiv.org/abs/2412.06769)

### A13　封闭题族验收引发 Goodhart 效应，开放分布泛化断崖失效

X08.3 · 架构研究 · 待验证

**建议做法**　在原有固定格式两跳与关系表题族之外，单设独立开放域盲测集（自然语言表述变化、长链条多跳、模糊语义与无结构干扰句），且该集合全程禁止参与提示选择、超参调优或策略训练。

**检查与处置**　每轮升级同时记录封闭题族与开放域盲测得分。若封闭题族持续上升而开放域盲测停滞或下降，判定为题型特化捷径，冻结当前补课模板并重构数据多样性。

[SCAN 组合泛化评测](https://arxiv.org/abs/1711.00350)　[HotpotQA](https://hotpotqa.github.io/)　[Dwork 等 · Generalization in Adaptive Data Analysis and Holdout Reuse](https://arxiv.org/abs/1506.02629)

### A14　极度保守的防退步门禁扼杀需要短期震荡的表征重组

X23.1 · 架构研究 · 待验证

**建议做法**　区分「线上发布分支」与「沙盒探索分支」：在沙盒中允许短窗口（如固定步数或两轮）内的非单调旧题回撤，允许结构重组或表征重排完成后再统一回测与回放恢复，而不因单步回撤立刻回滚。

**检查与处置**　对照严格单步防退步组与沙盒宽容窗口组在多轮后的未见题上限与恢复后旧题保持率。仅当沙盒分支在恢复阶段达标且净增益更高时，才合并回主干。

[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　[Successive Capacity Growth](https://arxiv.org/abs/2608.27367)

### A15　长视野归因难题导致「铺路型」改动在单轮验收中被误杀

X32.3 · 架构研究 · 待验证

**建议做法**　针对需要多步结构变化或连续几轮叠加才显效的改动，引入多轮窗口评估与少量并行演化分支，避免把单轮收益为零但为下一轮打开空间的中间表示改动直接标为 no_gain 丢弃。

**检查与处置**　在已知需要两阶段铺垫的合成与真实任务上，比较单轮贪心回滚与 2–3 轮窗口评估的最终达标率及总算力成本，并记录各分支的中间表征可复用度。

[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### A16　训练期逆动力学辅助头能否给文本域JEPA补上关系变换信息

X10.3 · 架构研究 · 待验证

**建议做法**　借鉴A²-JEPA：训练时加一个逆动力学头，从相邻两段真实隐藏态回归本步的变换标签，推理前丢弃；头只读真实嵌入，不读预测输出。它挂在G05可选头、读G06隐藏态，和X10前向λ分开记λ_idm，保留λ_idm=0组，只在X09含多种后续的课程上比较。论文在仿真机械臂上专家演示23.9%对加头23.6%，动作激发后45.4%对71.9%，说明该头只在数据有变换变异时有效。

**检查与处置**　待X10既有四组跑完后，加测λ_idm>0对λ_idm=0：报闭卷未见关系净增益、最差旧题、训练成本与变换标签线性探针R²；IDM开启时替换不可见目标，预测端前向输出须不变（同X10.1）。只有知识收益同时过线才保留，损失下降不算；无增益则回退。

[A²-JEPA 动作激发与逆动力学](https://arxiv.org/abs/2612.28528)　[LLM-JEPA](https://arxiv.org/abs/2509.14252)

## 运行与评测

### R01　自生成错事实在反复补课中扩散

X23.3 · 风险缓解 · 待验证

**建议做法**　保留可追溯的原始材料，生成内容先进入隔离池。按事实来源去重，独立核验后才回放。混入真实数据仍可能保留具体错答。

**检查与处置**　隔离副本中标记一条虚构错事实，比较允许与禁止回流两组。追踪后代样本、独立题的错答率和纠正后复发。若传播，隔离同源内容并重核证据。

[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[真实及合成数据累积实验](https://arxiv.org/abs/2404.01413)

### R02　JEPA 与语言生成目标相互干扰

X10.3 · 风险缓解 · 待验证

**建议做法**　先扫预测损失权重并保留零权重组。确认共享参数存在干扰后，比较分阶段训练与 PCGrad 投影，只有相同预算下迁移和语言能力同时合格才采用。

**检查与处置**　在共享可训练参数上分算两种梯度，再比较单目标、联合更新后的独立语言题和迁移题。夹角只作线索，能力受损才调整权重。

[PCGrad](https://arxiv.org/abs/2001.06782)　[LLM-JEPA](https://arxiv.org/abs/2509.14252)

### R03　多轮小退步累积，逐轮对比仍合格

X23.1 · 风险缓解 · 待验证

**建议做法**　设累积退步上限和稳定检查点，按受损题族补充独立回放样本。持续退化时回退并降低更新幅度，历史监测题不参与训练。

**检查与处置**　固定一组稳定事实和通用能力监测题，每轮同时比较上一版、初版和历史最好。累计退步超预设预算则暂停升级，独立盲题另存。

[Avalanche](https://github.com/ContinualAI/avalanche)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### R04　学生升级后缺口诊断器失准

X07.2 · 风险缓解 · 待验证

**建议做法**　在独立校准集上重估分数与正确率的关系，按难度设报警阈值并保留随机抽检，校准集与验收集分离。

**检查与处置**　对新旧学生使用同一批外部核验题，分难度统计漏报和误报。漏报升高先校准诊断器，再用于选课。

[scikit-learn · 概率校准](https://scikit-learn.org/stable/modules/calibration.html)　[Language Models Know What They Know](https://arxiv.org/abs/2207.05221)

### R05　扩容后旧模块调用或贡献逐渐消失

X19.6 · 风险缓解 · 待验证

**建议做法**　有稀疏路由时试均衡分配与旧任务回放。密集模块用关断实验估计贡献。仅当移除后旧题和新题均达标才考虑压缩。

**检查与处置**　同一批新旧题逐轮关断各块，测能力差。有路由时另记命中率。低调用但关键题依赖的块保留。

[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)　[Learn to Grow](https://arxiv.org/abs/1904.00310)

### R06　多轮扩容的累计推理成本超标

X19.3 · 风险缓解 · 待验证

**建议做法**　将延迟、显存和旧题保持列为扩容约束。先试复用固定块，再比较增宽、插块和蒸馏回小模型的净收益。

**检查与处置**　回放同一长度和生成量的请求，逐版记首词、逐词耗时、峰值显存及能力。总成本超过预算即停止扩容，排除热降频。

[PyTorch Profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)　[Successive Capacity Growth](https://arxiv.org/abs/2608.27367)

### R07　数据整理和模型内部各移动一次标签，学成预测下下个词

X04.4 · 工程修复 · 待验证

**建议做法**　核对当前模型损失函数是否内部移位。由单一组件完成输入和目标对齐，掩码随实际目标位置移动。

**检查与处置**　用 5 个不同词元，逐位列输入、有效标签、实际预测位置。手算一次下一词损失与训练器核对，偏移只留一处。

[PyTorch · CrossEntropyLoss](https://docs.pytorch.org/docs/2.16/generated/torch.nn.CrossEntropyLoss.html)　[Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)

### R08　截断或掩码后整批没有监督词元

X09.1 · 工程修复 · 待验证

**建议做法**　在截断后按目标分别统计有效计数。单项为空时仅屏蔽该项，整次累积均无有效目标时跳过优化器及按有效更新推进的调度器。

**检查与处置**　构造仅题干、超长题干和正常样本。分别统计语言与 JEPA 有效目标数。零分母不得参与平均，整批无目标时跳过更新并记录。

[PyTorch · CrossEntropyLoss](https://docs.pytorch.org/docs/2.16/generated/torch.nn.CrossEntropyLoss.html)　[Accelerate · Gradient accumulation](https://huggingface.co/docs/accelerate/en/usage_guides/gradient_accumulation)

### R09　题干与答案分词边界变化，答案首词被屏蔽

X09.1 · 工程修复 · 待验证

**建议做法**　优先使用模板返回的答案掩码或整串字符偏移。跨界词元按预设规则处理，无法确定时使用稳定分隔符并重验。

**检查与处置**　用中文、数字、空格和换行四组样例检查完整串分词和标签起点。逐例解码实际计分部分，首词丢失就重建边界。

[Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)　[PyTorch · CrossEntropyLoss](https://docs.pytorch.org/docs/2.16/generated/torch.nn.CrossEntropyLoss.html)

### R10　流式数据被多个加载进程重复消费

X05.1 · 工程修复 · 待验证

**建议做法**　流式数据按分布式进程和加载工作进程共同分片。禁止重复分片，实际消费后登记样本 ID。

**检查与处置**　在禁用重复采样的固定样本集上比较 0 和 2 个工作进程的样本 ID 多重集。重复或缺失则先分片，重算实际训练量。

[PyTorch 数据加载](https://docs.pytorch.org/docs/stable/data.html)　[TorchData · StatefulDataLoader](https://meta-pytorch.org/data/main/stateful_dataloader_tutorial.html)

### R11　累积 4 个微批时在第 2 个中断，恢复后丢掉前半梯度

X05.1 · 工程修复 · 待验证

**建议做法**　默认仅在完整更新结束后提交快照。确需中途续跑时保存梯度、累积相位、计数、缩放器、随机源和数据位置。

**检查与处置**　对照连续运行，比较恢复后首次更新的样本集合、参数差和步号。若不保存未提交梯度，回到上次完整更新边界重放。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[PyTorch · 保存与加载](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html)

### R12　混合精度下提前反缩放或逐微批裁剪

X04.4 · 工程修复 · 待验证

**建议做法**　使用梯度缩放时，同一有效批次保持缩放因子不变。累积完成后每个优化器反缩放一次，再裁剪、执行更新并更新缩放器。

**检查与处置**　构造方向相反且大小不同的微批，对比有效整批一次裁剪。统一损失分母，累积结束再反缩放和裁剪，核对参数差。

[PyTorch 混合精度示例](https://docs.pytorch.org/docs/stable/notes/amp_examples.html)　[Accelerate · Gradient accumulation](https://huggingface.co/docs/accelerate/en/usage_guides/gradient_accumulation)

### R13　中间评测改变后续训练模式或随机状态

X04.2 · 工程修复 · 待验证

**建议做法**　独立运行评测，或保存各模块原始模式、随机生成器及采样状态，异常退出也要还原。禁用求导与切换评估模式分别处理。

**检查与处置**　同一父版分别插入和跳过评测，比较下一批 ID、各子模块训练标志和下一次更新。隔离评测随机状态并还原原有模式。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[PyTorch · 可复现性](https://docs.pytorch.org/docs/2.16/notes/randomness.html)

### R14　未选中的旧分支仍被动量或权重衰减改变

X19.2 · 工程修复 · 待验证

**建议做法**　按参数粒度跳过未参与分支。若同一张量仅部分行闲置，整张量空梯度无法隔离，需拆参或同步屏蔽状态与衰减。

**检查与处置**　先激活一次建立动量，再连续绕过该块。比较梯度为空、梯度为零时参数差。若设计要求完全不动，按优化器行为显式跳过。

[PyTorch 空梯度与零梯度](https://docs.pytorch.org/docs/main/generated/torch.optim.Optimizer.zero_grad.html)　[PyTorch · 优化器状态字典](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.state_dict.html)

### R15　预取游标领先于真正完成的更新

X05.1 · 工程修复 · 待验证

**建议做法**　按已提交批次保存数据状态，区分已派发和已消费位置。无法重放的流先落盘或禁止承诺精确续训。

**检查与处置**　开预取后中断，对照连续运行的后续多个批次及增强结果。按已完成更新登记进度，重建待消费队列或确定性重放。

[TorchData · StatefulDataLoader](https://meta-pytorch.org/data/main/stateful_dataloader_tutorial.html)　[PyTorch · 可复现性](https://docs.pytorch.org/docs/2.16/notes/randomness.html)

### R16　只挑偶然答错的题，重测自然回升被算成补课效果

X09.3 · 实验控制 · 待验证

**建议做法**　从同一父版复制训练与不更新两组，按独立题族分组。比较两组前后变化之差，保留重测自然波动。

**检查与处置**　同一批报警题随机分配补课和不更新对照，独立换问法复测。两组回升相当就不记修复收益。

[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### R17　只看两步都答对的子集，困难题掉出分母后合问率虚高

X08.1 · 实验控制 · 待验证

**建议做法**　同时报告全体题、前测锁定子集和当前合格子集。对同一题族做配对比较，缺失和失败单报。

**检查与处置**　锁定前测题 ID，逐版列进入、退出和保留的题数。固定题集无增益时，不凭条件率升级。原 X11 已要求双分母，此处补成员流动。

[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)　[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)

### R18　一次试很多层位、跨度和权重，碰巧获胜的方案被当成发现

S00.4 · 实验控制 · 待验证

**建议做法**　预登记确认性比较范围。多项同时判断可用 Holm 校正，反复查看结果另设停止规则。新确认集仅用于最终锁定方案。

**检查与处置**　用无差异候选重放完整选优流程，统计任一项误过线的频率。探索后只在新封存题上确认锁定方案，必要时修正多重比较。

[Dwork 等 · Generalization in Adaptive Data Analysis and Holdout Reuse](https://arxiv.org/abs/1506.02629)　[SciPy · power](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.power.html)

### R19　改正一个实体时，同名实体或相似关系被连带改坏

X23.4 · 风险缓解 · 待验证

**建议做法**　用实体标识和时间限定编辑范围。配合受保护的近邻样本约束更新，区分应联动改变的推论与应保持的无关事实。

**检查与处置**　每次纠错配同名异实体、同实体异关系和无关题。分开报告目标改对率及近邻误改率，超限撤回该次更新。

[RippleEdits 知识编辑关联影响](https://arxiv.org/abs/2307.12976)　[MQuAKE](https://aclanthology.org/2023.emnlp-main.971/)

### R20　多轮独立确认耗尽可用题族，后续被迫重复使用

X31.5 · 风险缓解 · 待验证

**建议做法**　按独立事实族分批封存。新增题须核对来源和共享事实，原题改写不能补充独立样本量。

**检查与处置**　每轮登记未揭晓独立题族余额和最低确认需求。余额不足时只做探索，暂停确认性升级。

[Dwork 等 · Generalization in Adaptive Data Analysis and Holdout Reuse](https://arxiv.org/abs/1506.02629)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### R21　两个学生当前得分相同，因优化器历史不同而需要相反动作

X27.3 · 风险缓解 · 待验证

**建议做法**　加入行动前可读的历史损失、更新幅度和优化器状态摘要，比较仅看当前分与加入历史两组。按父轨迹留出测试。

**检查与处置**　选成绩接近但历史不同的快照，各自复制后试同一组动作。若排名稳定翻转，加入历史特征，无法区分时保留固定策略。

[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[scikit-learn · TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)

### R22　训练日志长期保留带梯度的张量，显存缓慢增加

X01.2 · 工程修复 · 待验证

**建议做法**　日志仅保留标量或脱离计算图的 CPU 摘要，限制队列长度。区分活跃张量和分配器保留显存。

**检查与处置**　固定形状、预热后对比开关日志两组每步结束的活跃显存。只有开启组持续增长时检查张量引用，改存脱离计算图的统计量。

[PyTorch · detach](https://docs.pytorch.org/docs/2.16/generated/torch.Tensor.detach.html)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)

### R23　磁盘能放单份快照，却容不下旧版、临时分片和新版

X05.1 · 工程修复 · 待验证

**建议做法**　先估算保存峰值，写入同一文件系统的临时目录。校验分片后原子替换版本指针，保留上一份完整快照，失败不推进指针。

**检查与处置**　在限额测试目录模拟空间不足，核实旧版能恢复、半成品不会发布。按同时存活文件峰值预留空间，不在真实系统盘做写满测试。

[PyTorch · 保存与加载](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### R24　适配器合并、重新量化后能力变化，部署版本沿用训练成绩

X35.6 · 风险缓解 · 待验证

**建议做法**　保留高精度父版与适配器。对支持的配置先在浮点副本合并，再用独立校准集量化。退化超限就保留未合并路径或提高敏感层精度。

**检查与处置**　若实际部署需合并，依次比较未合并、合并浮点、最终量化三版，固定输入和解码，逐阶段测输出与最差题族。只批准实测过的部署版本。

[TorchAO](https://github.com/pytorch/ao)　[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)

### R25　持续自举导致分布尾部坍塌，或退化为对强教师模型的变相蒸馏

X23.3 · 风险缓解 · 待验证

**建议做法**　在自生成与教师整理数据流中，除过滤明显错事实外，同步监测输出词汇熵、句式与推理模板多样性及长尾事实覆盖率；明确区分「无外部强教师的纯自举」与「强教师蒸馏」两条实验线，不混记收益。

**检查与处置**　逐轮统计生成分布的熵值、去重后模板占比及尾部稀有题正确率。若常规准确率上升但多样性指标连续下降超阈值，暂停自举回流并补充外部真实异构语料。

[真实及合成数据累积实验](https://arxiv.org/abs/2404.01413)　[MIT · SEAL](https://arxiv.org/abs/2506.10943)

### R26　动态分支与隐空间循环写回破坏 GPU 规则访存，真实壁钟性价比不及更大静态模型

X19.3 · 风险缓解 · 待验证

**建议做法**　在目标硬件上，用真实并发与批处理工作负载对比「350M 动态生长 + 隐空间循环写回」与「常规静态 1B–1.5B 基线模型」，实测端到端壁钟延迟、KV-Cache 碎片与显存带宽利用率，而非仅看理论参数量或 FLOPs。

**检查与处置**　固定相同吞吐与首词/逐词延迟预算，绘制能力-壁钟时延帕累托前沿。若动态 350M 在真实硬件上既慢于又弱于静态更大模型，标记为工程性价比不成立并优先裁剪动态控制流。

[PyTorch Profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)

### R27　验证状态机过度膨胀反噬研究进度，迟迟未对核心假说执行最小证伪

S00.4 · 风险缓解 · 待验证

**建议做法**　按影响权重设立「核心假说最小证伪路径（MVP）」：在补齐全部外围探针和长尾排查前，优先用最小闭环在 350M 真机上跑通最关键的三道生死门（E0 真机加载 → P1/A12 同预算 NTP+CoT 对照 → P2 写回因果检验）。

**检查与处置**　限制外围工程与看板维护时间占比，设定明确里程碑截止点。若核心假说 MVP 未在预算内拿出正向真机证据，停止继续扩写外围检查项，先重构或切换研究假设。

[Automated Capability Discovery](https://arxiv.org/abs/2502.07577)　[Dwork 等 · Generalization in Adaptive Data Analysis and Holdout Reuse](https://arxiv.org/abs/1506.02629)

### R28　逆动力学头靠模板、长度或位置猜变换标签，或经目标侧嵌入泄漏答案

X10.3 · 风险缓解 · 待验证

**建议做法**　变换标签要在长度、模板和位置间均衡分布；IDM头只读真实隐藏态并写明哪一侧停止梯度；沿用X10.4与X11.2的同模板错配、异关系族负对照，保留λ_idm=0组。

**检查与处置**　同样本置换或错配变换标签后同时看IDM损失与下游成绩；错配组增益相当就按X10.4暂缓归因；IDM开启时核对X10.1的预测端前向输出不随不可见目标变化。

[A²-JEPA 动作激发与逆动力学](https://arxiv.org/abs/2612.28528)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### R29　同一上下文只有一种标准续写，预测或逆动力学项学成续写偏置

X09.1 · 风险缓解 · 待验证

**建议做法**　同一上下文配多种不同的后续并记变换标签（X09的组合与反例课程）；先统计给定上下文的后续变异量，近零的课程不排λ_idm对照；另设保留激励状态、把变换标签换回默认的错配组，对齐X10.4与X11.2。

**检查与处置**　按变异量高低两类课程比较λ_idm=0与>0；若低变异课程上没有增益（论文专家演示+IDM 23.9%对23.6%），如实记录并回退到课程标准课程，不改判定阈值。

[A²-JEPA 动作激发与逆动力学](https://arxiv.org/abs/2612.28528)　[Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)
