# Growing JEPA · 开工前排查与交接

V21 · JEPA-WF-3.6 · 2026-12-24 · [在线筛选](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight)

覆盖 46 组实验。共 257 项排查，公开做法可用 188 项，没解决 69 项。71 条交接中有 20 条跨阶段。项目实测通过 0 项。

已解决只表示已有公开工具、算法或可照做的实验方法，能处理题名所述的具体问题。还需核对版本、接线和验收。组合步骤是本项目的实施建议。

没解决表示本次未找到能直接满足所列条件的完整公开证据。仍列出最接近的做法和最小判别实验，不能由此断言世界上不存在解法。

本项目全部待验证。外部论文结果、作者报告、仿真和工具自测不能替代 LFM2.5-350M 或目标机记录。两种标记都不授予执行权限。

每项只按一个主位置计数，交接计入接收阶段。同一机制在不同位置可产生不同风险。按本轮选定路径使用，按需分支和回流不新增硬前置。

来源以官方文档、公开仓库、原始论文和项目页为主。论文包含预印本，社区讨论仅用于构造反例。Cactus 使用本看板已有提交复核档案。安装前锁修订、检查许可和平台。检索范围不保证穷尽。按问题列出的多份资料支持不同组件，组合步骤须另测。

## 先做哪几件事

- [X01 先锁定基座与设备](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X01)　盘点本机配置和已有快照。H1 后先得出可复放对照，再分出知识与算子线。

- [X06 在出题前切分事实族](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X06)　把概念、共享第二跳与同源改写放在同一区。H3 复核，发现污染就先重建题集。

- [X07 先证明能找到真缺口](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X07)　比较随机、错题扩展和先修搜索。抽查未报警题，用 X08 追踪错因，X11 做干预。

- [X18 扩容先排除误诊](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X18)　X12 若合格可直接到 X21。只有固定版仍失败，才走 X17–X20，H4 后仅在副本试扩。

- [X31 把选课能力与学生能力分开](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X31)　冻结学生，比较策略在同批起点上的修复成本和复发。纳入旧规则，H6 前不升级。

- [X35 算子先验数学再测速](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/X35)　X01 后从 X33 独立取基准。H7 复核后再编译。单项走 X36 或 X37，组合需另走 X38。

## 执行方法

在交接包根目录运行 `python -B preflight.py X07` 可列相关问题。`python -B preflight.py --help` 查看只读检查。另读 DETECTION.md、GAP_MAP.md 和任务书。G 是关联主题，硬依赖以任务书为准。H 是涉及的人工复核，触发时机按复核表。

每项交回编号、可复用版本、实际改动、原始输出、适用范围和失败处置。问题标签不代替既有实验结果。

V21-R1 编辑副本 · 15 项新增，13 项补判据。补充检查均待验证，原条目的公开状态仅指原问题。按实际实现选用，在对应 X 的证据文件按问题编号记录对照、分母、预算、旧题和失败。超限停止并回到父版。

## 阶段分布

交接按接收阶段计入。共用 6 项和阶段前 21 项不再重复计入验证点。

| 阶段 | 准备 | 验证点 | 交接 | 已解决 | 没解决 |
|---|---:|---:|---:|---:|---:|
| [全程共用](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/S00) | 6 | 0 | 0 | 6 | 0 |
| [基础接入](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/S01) | 4 | 17 | 4 | 21 | 4 |
| [知识学习](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/S02) | 4 | 25 | 12 | 30 | 11 |
| [自主生长](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/S03) | 3 | 29 | 11 | 30 | 13 |
| [持续学习](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/S04) | 3 | 20 | 9 | 24 | 8 |
| [RSI 自我改进](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/S05) | 3 | 21 | 10 | 22 | 12 |
| [算子自主研发](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/S06) | 4 | 47 | 25 | 55 | 21 |

[阶段准备](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/before)　·　[跨阶段](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/cross)　·　[查看没解决项](https://jepa-research-350m.workspace-725597.chatgpt.site/?v=21#flow/preflight/open)

## S00 · 全程共用

### S00.1　编号顺序被当成执行顺序，返工造成死循环

S00 全程共用　·　已解决　·　本地待验证

只给硬依赖排序。可选采纳后登记，二选一单独判断，回流创建新运行号。

**检查**　关掉 X13–X20 仍能走 X12 到 X21，X40 不能抢在已选分支之前。

[Python · graphlib](https://docs.python.org/3/library/graphlib.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### S00.2　同一个 AI 既提案又确认通过

S00 全程共用　·　已解决　·　本地待验证

复用人工中断与外部审批记录，拆分提案、独立复测和批准身份。

**检查**　用缺签、错版本、越范围各试一次，检查实际审批者身份，任一错误须停。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[GitHub · 部署审批](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### S00.3　代码、语料和预算版本漂移，下一轮无法复算

S00 全程共用　·　已解决　·　本地待验证

版本化数据和配置，每轮使用新的运行号，关联父版、限额、截止条件与制品。

**检查**　抽一条记录还原原始输入，核对运行号、修订与预算。补查「任务重试后同一结果被重复计分」时，同一试次重复提交，再提交同编号不同内容的记录。相同记录只计一次，冲突隔离，实际重试成本全留。

[DVC](https://doc.dvc.org/start)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### S00.4　看到结果才改阈值，单个随机种子决定升降级

S00 全程共用　·　已解决　·　本地待验证

先做原版对原版，锁最小有效差、旧题和成本上限，再做配对重采样。

**检查**　核对随机源、独立簇和原始分母，区间跨门槛时补测。补查「重复补测直到过线，偶然波动被当成收益」时，预定查看次数、最大样本量和序贯规则，用无差异数据模拟完整停止过程。误报率超预设上限则重设规则，已看结果只作探索。

[PyTorch · 可复现性](https://docs.pytorch.org/docs/2.16/notes/randomness.html)　[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)

### S00.5　失败和超时被删掉，成本看似很低

S00 全程共用　·　已解决　·　本地待验证

登记全部起点和终止状态，设置 CPU、内存及时间限额，显存另监测。

**检查**　模拟一次超时，确认仍计入总尝试数并保留原件。补查「只有容易样本完成配对，速度收益被高估」时，按难度和长度分层列双方完成率、双方独有失败和配对收益。缺失集中在困难层时限定可比范围，补齐后再判全域收益。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[Docker · 资源限制](https://docs.docker.com/engine/containers/resource_constraints/)　[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)

### S00.6　独立题族太少，测不出有用差异

S00 全程共用　·　已解决　·　本地待验证

用开发集簇间波动和预设最小收益模拟检出率。

**检查**　预算达不到预设功效时，区间宽的结果保留待定。

[SciPy · power](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.power.html)　[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)

## S01 · 基础接入

### S01.1　权重或分词器拿错，Base 和指令版混用

S01 基础接入　·　已解决　·　本地待验证

按模型卡核对用途，记录实际修订和 tokenizer 文件，锁定本地快照。

**检查**　H1 前仅盘点，缺权重或授权范围不明就停止加载。

H1　[LiquidAI · 350M Base](https://huggingface.co/LiquidAI/LFM2.5-350M-Base)　[Hugging Face Hub · revision](https://huggingface.co/docs/huggingface_hub/en/guides/download)

### S01.2　给 16 层全套统一注意力探针

S01 基础接入　·　已解决　·　本地待验证

按 config 枚举 10 个卷积层和 6 个全注意力层，分别决定可读状态。

**检查**　核对隐藏宽度 1024 和运行时层名，配置不合即重新映射。

[LiquidAI · config.json](https://huggingface.co/LiquidAI/LFM2.5-350M-Base/raw/main/config.json)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)

### S01.3　6 GiB 设备上预留不足，加载或反向时爆显存

S01 基础接入　·　已解决　·　本地待验证

分阶段记驱动空闲量与框架峰值，起步用短序列、微批 1、冻结主干。

**检查**　在批准上限内逐档增长，保留首个越界设置，不能拿权重大小代替训练峰值。

[NVIDIA · nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html)　[PyTorch · max_memory_allocated](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.memory.max_memory_allocated.html)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)

### S01.4　同一套量化、反传和缓存实现能否直接覆盖目标软件栈

S01 基础接入　·　没解决　·　本地待验证

已有离散组件，未找到该组合的兼容性保证。先锁系统、框架、驱动、设备能力和精度。

**检查**　用可回退的原生精度小样通过 X01–X05，再只换一项量化配置复验。

[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)　[TorchAO](https://github.com/pytorch/ao)　[LiquidAI · 350M GGUF](https://huggingface.co/LiquidAI/LFM2.5-350M-GGUF)

### X01.1　同名权重每次生成不同

X01 复现基座与读取状态　·　已解决　·　本地待验证

锁模型与分词器修订、精度、随机源和输入 token，先做贪心重放。

**检查**　在两个独立进程比逐位置 logits 和首个分歧。

H1　[Hugging Face Hub · revision](https://huggingface.co/docs/huggingface_hub/en/guides/download)　[LiquidAI · 350M Base](https://huggingface.co/LiquidAI/LFM2.5-350M-Base)　[PyTorch · 可复现性](https://docs.pytorch.org/docs/2.16/notes/randomness.html)　[LiquidAI · 350M GGUF](https://huggingface.co/LiquidAI/LFM2.5-350M-GGUF)

### X01.2　读状态的探针本身增加占用并改变结果

X01 复现基座与读取状态　·　已解决　·　本地待验证

使用可移除前向钩子，按层记录摘要，分离无探针、只读、卸载三次。

**检查**　卸载后检查输出、钩子数量和峰值，性能基线禁用探针。

H1　[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[PyTorch · max_memory_allocated](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.memory.max_memory_allocated.html)

### X01.3　驱动报告的 CUDA 版本被当成框架实际运行时

X01 复现基座与读取状态　·　已解决　·　本地待验证

对照驱动、框架编译版本、设备能力和实际可用算子。

**检查**　H1 后用同精度小张量触发一次目标路径并同步，失败先修环境。

H1　[NVIDIA · nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)　[NVIDIA · Compute Capabilities](https://docs.nvidia.com/cuda/cuda-programming-guide/05-appendices/compute-capabilities.html)

### X02.1　新增模块随机输出导致基线漂移

X02 空模块等价性　·　已解决　·　本地待验证

沿用零输出投影和非零内部初始化，保留旁路开关。

**检查**　同输入对比裸模型、关闭分支和单点置零版。

[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)　[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[Gate-Zero Growth](https://arxiv.org/abs/2607.14571)

### X02.2　最终 token 相同却掩盖中间层漂移

X02 空模块等价性　·　已解决　·　本地待验证

逐层比较写前、写后向量和 logits，先查非有限值再按绝对加相对容差比对。

**检查**　注入一处小扰动，定位第一处分歧，不能只报平均误差。

[PyTorch · assert_close](https://docs.pytorch.org/docs/2.16/testing.html)　[PyTorch · isfinite](https://docs.pytorch.org/docs/2.16/generated/torch.isfinite.html)

### X02.3　哪些卷积与注意力位置值得同时接入 GNB

X02 空模块等价性　·　没解决　·　本地待验证

可用钩子定位候选，但缺少该模型的最佳层位证据。

**检查**　同预算比较单点、跨类型双点和关闭分支，未测前不锁最佳位置。

[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### B01-02　接入时换了基座快照，等价对照失效

X01 → X02　·　已解决　·　本地待验证　·　硬前置，基座可复现，固定参考输出

交模型修订、token 轨迹和未加探针的逐层基线。

**检查**　加载后复放一条，指纹或容限不合回 X01。

H1　[Hugging Face Hub · revision](https://huggingface.co/docs/huggingface_hub/en/guides/download)　[PyTorch · 可复现性](https://docs.pytorch.org/docs/2.16/notes/randomness.html)

### X03.1　分支从后缀、标签或掩码读到了答案

X03 因果性和缓存一致性　·　已解决　·　本地待验证

保持前缀不变，替换未来词元和标签，分别检查因果掩码及训练对齐。

**检查**　相同前缀处的可见输出须在容限内，首个异常位置回查输入。

[CheckList](https://github.com/marcotcr/checklist)　[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)

### X03.2　只检查 KV，短卷积状态或跨请求残留漏检

X03 因果性和缓存一致性　·　已解决　·　本地待验证

同时记录卷积状态与 KV 位置，比较整段、分块和单词元三条路径。

**检查**　改变分块边界与上一请求，清空后应与干净进程一致。补查「变长批中卷积状态受填充或批次换位污染」时，对支持的填充方式比较单跑、混批、交换顺序和移除已完成请求。按请求还原后有效位置 logits 与单跑一致，越界则禁用该批处理路径。

[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)　[PyTorch · assert_close](https://docs.pytorch.org/docs/2.16/testing.html)

### X03.3　新增跨层状态可否沿用现有缓存生命周期

X03 因果性和缓存一致性　·　没解决　·　本地待验证

基座缓存仅覆盖自身实现，新状态的重置、分支和裁剪语义需接线。

**检查**　把新状态显式加入保存与清空接口，补空前缀、不同批长和重入测试。

[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)

### B02-03　零分支遮住新模块的未来信息泄漏

X02 → X03　·　已解决　·　本地待验证　·　硬前置，空模块与基座等价

交空接版本和只用于检查的受控非零分支。

**检查**　两种状态都要替换未来输入，开启后出错退回接线。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)

### X04.1　冻结基座时误断了通往新块的梯度

X04 梯度与有效权重更新　·　已解决　·　本地待验证

按叶参数冻结，保留穿过冻结层的反传，检查门控和输出投影是否同时为零。

**检查**　核对首步输出端梯度及开通后内部梯度，基座参数不得移动。

[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)　[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)

### X04.2　有梯度却没有实际更新

X04 梯度与有效权重更新　·　已解决　·　本地待验证

先在双精度平滑小例做梯度检查，再看反缩放梯度、优化器成员、跳步和参数差。

**检查**　禁更新副本作对照，记录有效步数与写回变化。

[PyTorch · AMP](https://docs.pytorch.org/docs/2.16/notes/amp_examples.html)　[PyTorch · gradcheck](https://docs.pytorch.org/docs/2.16/generated/torch.autograd.gradcheck.gradcheck.html)　[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)

### X04.3　仅看低秩因子范数误判学习幅度

X04 梯度与有效权重更新　·　已解决　·　本地待验证

按实际缩放比较 BA 乘积变化，借用包内 checkpoint_tools.py。

**检查**　对 A 乘常数、B 除同一常数，有效变化应接近零。

[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)　[NumPy · SVD](https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html)

### X04.4　变长微批的梯度累积按批等权，短答案权重过大

X04 梯度与有效权重更新　·　已解决　·　本地待验证

固定有效标签与样本，关闭随机层，比较合批和不等长微批累积一次更新。

**检查**　按全批有效标签数归一的目标下，裁剪前梯度和更新差须在预设容限内。

[Accelerate · Gradient accumulation](https://huggingface.co/docs/accelerate/en/usage_guides/gradient_accumulation)　[PyTorch · CrossEntropyLoss](https://docs.pytorch.org/docs/2.16/generated/torch.nn.CrossEntropyLoss.html)

### X04.5　激活检查点重算时有状态模块被写入两次

X04 梯度与有效权重更新　·　已解决　·　本地待验证

相同随机状态下开关检查点重算，比较一次反传后的路由计数、缓存和梯度。

**检查**　持久状态仅按逻辑前向推进，梯度超容限先关闭该路径。

[PyTorch · Checkpoint](https://docs.pytorch.org/docs/2.16/utils/checkpoint.html)　[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)

### B03-04　推理解码缓存被带进训练图

X03 → X04　·　已解决　·　本地待验证　·　硬前置，通过因果与缓存检查

交训练和推理各自的缓存与掩码配置。

**检查**　清空旧状态比较独立批次，检查目标侧无梯度。

[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)　[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)

### X05.1　恢复模型却跳过或重复读了一批数据

X05 异进程恢复与无损拆除　·　已解决　·　本地待验证

连同优化器、调度器、随机源、缩放器保存批次游标，自定义路由单独注册。

**检查**　退出进程后恢复，核对下一批 ID、损失和下一次更新。补查「写入中断后最新快照混合了两个步号」时，在副本上中断分片写入再恢复，检查清单、步号、下一批和更新。拒绝半成品并恢复最近完整版本，下一步与连续运行一致。

H2　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[TorchData · StatefulDataLoader](https://meta-pytorch.org/data/main/stateful_dataloader_tutorial.html)　[PyTorch · 可复现性](https://docs.pytorch.org/docs/2.16/notes/randomness.html)　[PyTorch · 保存与加载](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html)

### X05.2　卸载模块后残留钩子或优化器错绑

X05 异进程恢复与无损拆除　·　已解决　·　本地待验证

用干净原模型回载并逐项对照状态键、参数顺序、形状及钩子句柄。

**检查**　拆除后重放旧题，对比 X01，异常先恢复父版。

H2　[PyTorch · 保存与加载](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html)　[PyTorch · 优化器状态字典](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.state_dict.html)　[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)

### X05.3　新增路由在不同内核或不同设备上能否逐位续训

X05 异进程恢复与无损拆除　·　没解决　·　本地待验证

常规检查点无法保证跨后端逐位重放，需明确支持矩阵。

**检查**　先限定同后端。换设备重建误差基线，超过容限禁止合并证据。

H2　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)

### B04-05　检查点没有包括刚放开的参数组

X04 → X05　·　已解决　·　本地待验证　·　硬前置，确认可训练分支有效更新

交可训练参数名单、优化器槽和有效步号。

**检查**　恢复后逐项对应同名参数并核对下一步。

H2　[PyTorch · 优化器状态字典](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.state_dict.html)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

## S02 · 知识学习

### S02.1　题库缺先修关系和可核验的中间事实

S02 知识学习　·　已解决　·　本地待验证

借用先修链与证据句结构，登记来源、有效时间、事实 ID 和同义变体。

**检查**　同一事实及其派生题同分区，人工抽查两段证据。

[TutorialBank](https://aclanthology.org/P18-1057/)　[HotpotQA](https://hotpotqa.github.io/)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### S02.2　教师、答题者与裁判读到相同答案文件

S02 知识学习　·　已解决　·　本地待验证

将出题、闭卷推理、打分拆开，按角色生成不含答案的输入副本。

**检查**　置入标记答案并查模型实际输入，错误样本须被裁判拒绝。

[EleutherAI · lm-eval](https://github.com/EleutherAI/lm-evaluation-harness)　[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)　[CheckList](https://github.com/marcotcr/checklist)

### S02.3　能否自动分清真缺知识、提取失败与表达失败

S02 知识学习　·　没解决　·　本地待验证

置信度和多模型分歧只能提名，缺少跨章节可靠归因器。

**检查**　只改变给证据、给中间量、换问法三个因素，无法区分时保留未知。

[Don’t Hallucinate, Abstain](https://arxiv.org/abs/2402.00367)　[Language Models Know What They Know](https://arxiv.org/abs/2207.05221)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)

### S02.4　从教材摘出的知识、练习题和原文失去对应关系

S02 知识学习　·　已解决　·　本地待验证

抽取时保留章节、文档版本与字符跨度，再从证据图合成单跳和多跳候选。

**检查**　回放证据片段，查否定词、代词和表格，证据不足的候选不进题库。

[Google · LangExtract](https://github.com/google/langextract)　[Ragas · 测试集生成](https://docs.ragas.io/en/stable/concepts/test_data_generation/rag/)

### X06.1　同源改写和共享第二跳泄漏到盲题

X06 题目隔离与评分器校准　·　已解决　·　本地待验证

先去重，再把共享事实、来源及改写连接成族，按族分区。

**检查**　按事实、父文档和变体分别求交集，非空则整族退回。

H3　[Google Research · deduplicate-text-datasets](https://github.com/google-research/deduplicate-text-datasets)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### X06.2　评委偏好长答案或固定位置

X06 题目隔离与评分器校准　·　已解决　·　本地待验证

制作已知对错、等义和歧义样例，交换答案顺序并盲校评分器。

**检查**　记录误收、误拒及人工分歧，H3 后才冻结题单。

H3　[MT-Bench · LLM 评委](https://arxiv.org/abs/2306.05685)　[CheckList](https://github.com/marcotcr/checklist)　[EleutherAI · lm-eval](https://github.com/EleutherAI/lm-evaluation-harness)

### X06.3　未公开的预训练语料会不会已出现测试事实

X06 题目隔离与评分器校准　·　没解决　·　本地待验证

公开去重只能覆盖可见语料，无法证明预训练从未接触。

**检查**　添加随机新实体和新关系、训练前闭卷探测，单列疑似已知题。

H3　[Google Research · deduplicate-text-datasets](https://github.com/google-research/deduplicate-text-datasets)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)

### X06.4　样本拼接后，后一题能读到前题答案

X06 题目隔离与评分器校准　·　没解决　·　本地待验证

固定后题和位置，仅替换等长前题，分别检查注意力和短卷积跨段状态。

**检查**　独立样本模式下后题预测应在容限内一致，否则分开输入。

[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)

### B05-06　工程小样被复用为正式盲题

X05 → X06　·　已解决　·　本地待验证　·　硬前置，H2 通过后准备独立题单

交 H2 结论、父版及工程样本排除表。

**检查**　题族相交则整族剔除，加载或恢复仍失败时不进入正式训练。

H2　H3　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### X07.1　模型口头说不知道却经常答对

X07 自主发现知识缺口　·　已解决　·　本地待验证

用独立开发题校准自报概率，对同义输出分组估计不确定性。

**检查**　以真实对错画分箱曲线，换主题重新检验。

[Language Models Know What They Know](https://arxiv.org/abs/2207.05221)　[scikit-learn · 概率校准](https://scikit-learn.org/stable/modules/calibration.html)　[Semantic Uncertainty](https://arxiv.org/abs/2302.09664)

### X07.2　只回看报错题，漏掉自信的错答

X07 自主发现知识缺口　·　已解决　·　本地待验证

沿先修链提问，同时随机抽样未报警题，复用多人或多模型交叉标注。

**检查**　记录抽样概率和报警混淆矩阵，按覆盖范围报告漏报。

[TutorialBank](https://aclanthology.org/P18-1057/)　[Don’t Hallucinate, Abstain](https://arxiv.org/abs/2402.00367)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

### X07.3　能否无需外部真值准确定位缺口原因

X07 自主发现知识缺口　·　没解决　·　本地待验证

多模型可能犯同一种错，独立证据和干预仍不可缺。

**检查**　换问法、给证据、给正确中间量独立复测，仍有多解就标未定。

[Don’t Hallucinate, Abstain](https://arxiv.org/abs/2402.00367)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)　[Hopping Too Late](https://aclanthology.org/2024.emnlp-main.781/)　[SEA](https://arxiv.org/abs/2503.23361)

### X07.4　随机抽题在大范围知识中难以命中错误密集区

X07 自主发现知识缺口　·　已解决　·　本地待验证

由种子错例沿语义邻域和知识图扩展，保留随机探索与任务去重。

**检查**　同样调用预算比较独立确认的新错因数和全域漏报抽查。

[SEA](https://arxiv.org/abs/2503.23361)　[SENATOR](https://arxiv.org/abs/2505.07184)　[Automated Capability Discovery](https://arxiv.org/abs/2502.07577)

### B06-07　自主出题读到了封存题或标准答案

X06 → X07　·　已解决　·　本地待验证　·　硬前置，H3 放行开发题集

交 H3 批准的开发子集与评分接口，独立保管最终题。

**检查**　复查权限和实际提示，泄漏则重分题库。

H3　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### B32-07　把上一轮答案和未批准策略一并回流

X32 → X07　·　已解决　·　本地待验证　·　复测或回流，H6 裁决后经 00 新建一轮，重新发现缺口

经流程 00 新建轮次，只交 H6 结论、获批策略和允许回用的训练材料。

**检查**　核对父版、下一轮权限和新留出集，旧盲题不得回灌。

H6　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[DVC](https://doc.dvc.org/start)　[RKI](https://arxiv.org/abs/2610.36811)

### X08.1　合问失败却不知哪一步先错

X08 两步知识调用前测　·　已解决　·　本地待验证

将 A 到 B、B 到 C 和 A 到 C 绑定为同族，先分别闭卷测试。

**检查**　只在两步单独均正确的子集计算组合缺口，另报全体分母。

[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)　[HotpotQA](https://hotpotqa.github.io/)　[CheckList](https://github.com/marcotcr/checklist)

### X08.2　给出 B 后变好也可能只是多了提示词

X08 两步知识调用前测　·　已解决　·　本地待验证

加入自生成 B、正确 B、错误 B 和等长无信息草稿，重置独立会话。

**检查**　比较条件差与错 B 诱导率，检查 B 未泄漏最终答案。

[Hopping Too Late](https://aclanthology.org/2024.emnlp-main.781/)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[CheckList](https://github.com/marcotcr/checklist)

### X08.3　两步都会就能保证在新关系上自动组合吗

X08 两步知识调用前测　·　没解决　·　本地待验证

已有受控两跳研究，语言、关系与训练暴露改变时缺少保证。

**检查**　分别留出新实体和新关系，X11 重用同口径，不把给答案成绩算闭卷提升。

[Hopping Too Late](https://aclanthology.org/2024.emnlp-main.781/)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)

### B07-08　一条报警直接成为知识缺失标签

X07 → X08　·　没解决　·　本地待验证　·　硬前置，已有可复现缺口

交证据、置信度、未报警对照和疑似原因，暂不写入训练真值。

**检查**　换问法重现后做两跳分解，未重现退回观察池。

[Don’t Hallucinate, Abstain](https://arxiv.org/abs/2402.00367)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)　[RKI](https://arxiv.org/abs/2610.36811)

### X09.1　补课损失主要来自题干和填充

X09 比较补课方法　·　已解决　·　本地待验证

复用监督训练与忽略标签，按实际 tokenizer 检查目标边界。

**检查**　解码一条参与损失的 token，核对标签偏移和有效数，空目标停批。

[Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)　[PyTorch · CrossEntropyLoss](https://docs.pytorch.org/docs/2.16/generated/torch.nn.CrossEntropyLoss.html)

### X09.2　主动选课因更多生成和筛选时间虚高

X09 比较补课方法　·　已解决　·　本地待验证

同父版比较随机、错题、先修和试训选课，计入出题、选样和失败开销。

**检查**　比较等词元及等时间曲线，并报最差旧题。

[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)　[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X09.3　哪种补课策略在低预算下对新章最好

X09 比较补课方法　·　没解决　·　本地待验证

学习进度和试训奖励可复用，没有对该任务流稳定的固定优先级。

**检查**　先在开发区对称试训，冻结赢家后用新章节与简单规则配对。

[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)

### X09.4　不同错因总是接受同一种补课

X09 比较补课方法　·　已解决　·　本地待验证

用状态驱动的候选表，分别尝试补事实、补提取练习、补组合与保持。

**检查**　同一弱项经训练后重新诊断，按独立后测比较各动作。

[RKI](https://arxiv.org/abs/2610.36811)　[MIT · SEAL](https://arxiv.org/abs/2506.10943)

### B08-09　补课材料抄入前测的正确中间量

X08 → X09　·　已解决　·　本地待验证　·　硬前置，已归档分步调用前测

只交训练族和诊断类型，留出 B 与评测变体独立封存。

**检查**　按共享事实比对训练与测试，冲突退回出题。

[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[CheckList](https://github.com/marcotcr/checklist)

### X10.1　目标编码器反向收梯度或读取未来答案

X10 分离 JEPA 预测目标的贡献　·　已解决　·　本地待验证

目标端停止梯度并隔离输入，若采用 EMA 单独记录更新顺序。

**检查**　检查目标参数无梯度，替换不可见目标时预测器的前向输出不变。补查「混合精度跳步时 EMA 教师仍推进」时，若按成功更新计步，制造一次跳步并记录学生、教师、动量调度和恢复后首步。跳步时教师及调度不推进，恢复后与同一成功步序列对齐。

[Meta · I-JEPA](https://github.com/facebookresearch/ijepa)　[PyTorch · detach](https://docs.pytorch.org/docs/2.16/generated/torch.Tensor.detach.html)　[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)　[PyTorch · AMP](https://docs.pytorch.org/docs/2.16/notes/amp_examples.html)

### X10.2　新增训练目标和增加训练量混在一起

X10 分离 JEPA 预测目标的贡献　·　已解决　·　本地待验证

保留同数据普通监督，分别加表征预测和语义轨迹目标，匹配训练参数与预算。

**检查**　只切一项损失，关闭教师与检索后统一评测。

[LLM-JEPA](https://arxiv.org/abs/2509.14252)　[Semantic Tube Prediction](https://proceedings.mlr.press/v306/huang26s.html)　[Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)

### X10.3　JEPA 对本项目关系迁移有多少独立净增益

X10 分离 JEPA 预测目标的贡献　·　没解决　·　本地待验证

已知论文提供任务内结果，缺少本组合等预算外推依据。

**检查**　核实 X09 配置，按概念簇比较闭卷新关系和旧题，区间跨门槛补测。

[LLM-JEPA](https://arxiv.org/abs/2509.14252)　[The JEPA Paradox in Language](https://arxiv.org/abs/2607.23531)　[ER-JEPA](https://arxiv.org/abs/2609.36952)

### X10.4　预测器靠目标位置、长度或模板降低损失

X10 分离 JEPA 预测目标的贡献　·　没解决　·　本地待验证

同模板同长度同位置内错配不同关系族的语义目标，增加只读元数据的基线。等预算比较原配对、错配和 λ=0 组的闭卷未见关系成绩。

**检查**　若置换后收益相当或元数据已能解释收益，暂缓语义迁移归因。

[Meta · I-JEPA](https://github.com/facebookresearch/ijepa)　[CheckList](https://github.com/marcotcr/checklist)

### B09-10　切换损失时同时换了课程

X09 → X10　·　已解决　·　本地待验证　·　硬前置，锁定训练课程与预算

交父快照、课程顺序、有效词元和用时限额。

**检查**　比输入批次清单及训练参数数，不匹配分开报告。

[Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B14-10　修学习率后未同步重跑监督对照

X14 → X10　·　已解决　·　本地待验证　·　复测或回流，更改学习率后重跑训练和后测

交新分组参数、步长和旧赢家搜索成本。

**检查**　同父版本补跑普通监督与预测训练。

[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X11.1　看到相关性就认为模型用到了写回

X11 写回内容的因果检验　·　已解决　·　本地待验证

在同层同位置切换关闭、真实、错配和等范数向量，锁定后续计算。

**检查**　相同输入保存每个干预前后差及首个分歧。

[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[Activation Patching 最佳实践](https://arxiv.org/abs/2309.16042)

### X11.2　打乱后的向量仍含正确关系或长度提示

X11 写回内容的因果检验　·　已解决　·　本地待验证

从异关系族抽负对照并匹配位置、范数和长度，登记配对表。

**检查**　过滤同义答案碰撞，若对照也提升先查共同提示。

[CheckList](https://github.com/marcotcr/checklist)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### X11.3　怎样证明跨层写回传的是可复用知识而非单个答案

X11 写回内容的因果检验　·　没解决　·　本地待验证

干预可证明特定案例依赖，无法自动排除所有捷径。

**检查**　换实体、交换关系、保留语义改变措辞，独立复测后仅声明对应范围。

[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[Hopping Too Late](https://aclanthology.org/2024.emnlp-main.781/)　[Subspace Activation Patching](https://arxiv.org/abs/2311.17030)

### B10-11　干预时权重仍在更新

X10 → X11　·　已解决　·　本地待验证　·　硬前置，冻结候选，切换写回方式

交冻结候选、写回层位、幅度和开关表。

**检查**　停训练后同输入复跑原候选，再做错配。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### B13-11　更换接口却继续引用旧写回因果结论

X13 → X11　·　已解决　·　本地待验证　·　复测或回流，更改接口后重做写回干预

交变更前后映射和原干预表，另建复测号。

**检查**　同位置重做真实、关闭和错配，原结论只保留在旧版。

[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[CheckList](https://github.com/marcotcr/checklist)

### B15-11　正则抬高有效秩就结束检查

X15 → X11　·　已解决　·　本地待验证　·　复测或回流，正则改变后复查写回与稳定性

交新候选、正则强度和 H、Z 曲线。

**检查**　重走写回干预与 X12 短学，缺任务增益不宣布修复。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### X12.1　投影 Z 看起来分散，编码 H 已退化

X12 表征健康与继续学习　·　已解决　·　本地待验证

固定有效位置并中心化，分别看 H 和 Z 的奇异值谱、有效秩与尺度。

**检查**　同样本数比较，零谱单列，秩上限为样本数减一与维数的较小值。补查「全局有效秩正常，单个关系族内部已经塌缩」时，按关系和位置等量分层，比较族内中心化谱、同族区分率和新题表现。族内谱与能力同步恶化时查该族，样本不足时单列。

[NumPy · SVD](https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html)　[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)

### X12.2　旧题成绩正常但学不进下一批

X12 表征健康与继续学习　·　已解决　·　本地待验证

对候选和对照追加等量新任务，记录达到同一成绩所需步数和旧题变化。

**检查**　固定额外预算，未达标单列，不从均值剔除。

[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### X12.3　能否用单一秩阈值预测语言模型后续可学性

X12 表征健康与继续学习　·　没解决　·　本地待验证

几何指标能报警，未找到跨层、跨章节的充分判据。

**检查**　对照未来学习曲线校准告警，单看秩变化不触发扩容。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[LeJEPA · SIGReg](https://arxiv.org/abs/2511.08544)　[The JEPA Paradox in Language](https://arxiv.org/abs/2607.23531)

### B10-12　训练曲线与表征来自不同步号

X10 → X12　·　已解决　·　本地待验证　·　硬前置，提供同预算训练曲线

连同快照交固定探针批、掩码、步号和 H、Z 采样口径。

**检查**　按运行号和步号关联，无法重建的点标缺测。

[NumPy · SVD](https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B11-12　把暂时干预后的网络当健康候选

X11 → X12　·　已解决　·　本地待验证　·　硬前置，写回后测已归档

交干预记录和原始未干预版本，卸载全部临时钩子。

**检查**　原候选复放一致后再做短学与旧题复测。

[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

## S03 · 自主生长

### S03.1　一遇到平台就新增参数，缺少固定版对手

S03 自主生长　·　已解决　·　本地待验证

保存固定、共享、独立和试扩四类副本，预留相同总预算。

**检查**　每个试扩点都可定位对应的固定父版和重调记录。

[Net2Net](https://arxiv.org/abs/1511.05641)　[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)

### S03.2　只保存投影结果，无法追溯编码器退化

S03 自主生长　·　已解决　·　本地待验证

在同一批、同一掩码上分别采集投影前 H 和投影后 Z，记录样本数与归一化。

**检查**　用常量输出和有变化输出试算，确认指标分得开。

[NumPy · SVD](https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html)　[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)

### S03.3　何时必须扩容、扩在哪一层、扩多少

S03 自主生长　·　没解决　·　本地待验证

扩容算法能给候选，缺少可跨任务排除数据与接口故障的通用判据。

**检查**　按 X18 六项证据逐项排错，H4 后用副本比较，证据不齐保留固定版。

H4　[Successive Capacity Growth](https://arxiv.org/abs/2608.27367)　[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)　[Net2Net](https://arxiv.org/abs/1511.05641)

### X13.1　前后模块坐标系不同，对齐时又用到了测题

X13 中间表示转换　·　已解决　·　本地待验证

只在训练锚点拟合等维正交映射，固定后在独立锚点验证。

**检查**　检查维数、中心化与残差，打乱锚点应削弱对齐效果。

[SciPy · 正交 Procrustes](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.orthogonal_procrustes.html)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### X13.2　直接传向量与重新编码缺少参照

X13 中间表示转换　·　已解决　·　本地待验证

在训练区建原型，比较原向量、正确原型、错误原型及读出再编码。

**检查**　固定接收层和后续词元，记录重建误差及合问成绩。

[Prototypical Networks](https://arxiv.org/abs/1703.05175)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### X13.3　一个转换器能否通用到不同层位和新关系

X13 中间表示转换　·　没解决　·　本地待验证

线性对齐仅覆盖已拟合空间，不能保证语义等价。

**检查**　留出层对与关系族，若收益只在锚点出现就回 X11。

[Hopping Too Late](https://aclanthology.org/2024.emnlp-main.781/)　[SciPy · 正交 Procrustes](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.orthogonal_procrustes.html)

### B08-13　单步本身不会却送去修表示传递

X08 → X13　·　已解决　·　本地待验证　·　硬前置，前测表明单步可用

交两步独立均过的题族、错误链路和分母。

**检查**　先重查每个单步，缺事实的返回 X07。

[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

### B11-13　写回有效能否证明两个模块的表示不匹配

X11 → X13　·　没解决　·　本地待验证　·　硬前置，后测显示传递受阻

交 X08 两个单步均正确的题族和 X11 等幅错配记录。在训练锚点上拟合对齐，另用打乱锚点、原向量、读出再编码作对照。

**检查**　固定接收端，在新关系上同时比较合问正确率和答案对数概率。若打乱锚点也改善或方向随指标改变，退回 X11 排除幅度和提示效应。

[Subspace Activation Patching](https://arxiv.org/abs/2311.17030)　[Activation Patching 最佳实践](https://arxiv.org/abs/2309.16042)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　[SciPy · 正交 Procrustes](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.orthogonal_procrustes.html)

### X14.1　前后两块学习率不同却放进一个参数组

X14 前后模块更新归因　·　已解决　·　本地待验证

显式按模块名分组，分别冻结或调速，检查重复参数 ID。

**检查**　导出每组参数数、步长和实际更新范数。

[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)　[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)

### X14.2　一侧有效更新太小被另一侧掩盖

X14 前后模块更新归因　·　已解决　·　本地待验证

使用都关、前、后、都开四组，低秩层比较有效矩阵差。

**检查**　检验冻结侧更新为零，单步和合问分开看。

[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)

### X14.3　梯度失衡能否唯一定位知识传递方向

X14 前后模块更新归因　·　没解决　·　本地待验证

梯度冲突、尺度差和数据覆盖均能产生失衡。

**检查**　交换更新侧并做写回干预，因果方向不一致时保留多种解释。

[PCGrad](https://arxiv.org/abs/2001.06782)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### B10-14　只看损失曲线无法复盘哪侧失衡

X10 → X14　·　已解决　·　本地待验证　·　硬前置，两侧有效更新失衡时复查

交同一训练步的参数组、缩放、梯度与有效更新。

**检查**　检查冻结侧位移，再开四组对照。

[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)　[PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)

### B12-14　看到秩下降就能判定是哪一侧的学习率错了吗

X12 → X14　·　没解决　·　本地待验证　·　按需采用，表征诊断提示单侧更新异常

交相同样本和掩码下的 H、Z 谱、两侧梯度与实际权重位移。先复算有效样本数和表征相似度，再跑都不变、只调前、只调后、同时调四组。

**检查**　同父版同预算复测两步和合问。若只恢复秩、任务仍差，退回 X12 查样本覆盖和正则，不能据此改学习率或扩容。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[Kornblith 等 · CKA](https://proceedings.mlr.press/v97/kornblith19a.html)　[PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)

### X15.1　只约束投影分布仍观察到编码器趋同

X15 表征退化预防与恢复　·　已解决　·　本地待验证

原目标、加 SIGReg、再加 SADL 三臂比较，在能训练的编码分支检查约束。

**检查**　同时记录 H、Z、损失和梯度，冻结主干不得误更新。

[LeJEPA · SIGReg](https://arxiv.org/abs/2511.08544)　[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)

### X15.2　防退化与已退化后的恢复被合并报告

X15 表征退化预防与恢复　·　已解决　·　本地待验证

分别从健康快照和退化快照开试验，恢复前保留父版。

**检查**　分开报告首次退化时间、恢复后任务分和再学习成本。

[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### X15.3　已有退化能否在不丢旧知识下修复

X15 表征退化预防与恢复　·　没解决　·　本地待验证

控制与视觉结果不足以证明语言恢复，正则还可能压制合理多解。

**检查**　用新关系、旧章、替代说法三组检验，失败切回健康父版。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[The JEPA Paradox in Language](https://arxiv.org/abs/2607.23531)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

### B12-15　只交最后一个退化快照，无法区分预防和修复

X12 → X15　·　已解决　·　本地待验证　·　硬前置，表征退化时再比较正则

同时保存异常前健康版和首次异常版。

**检查**　同一批探针确认退化再分两路开跑。

[孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### X16.1　名为共享的块实际复制了参数

X16 参数共享与接口的交叉对照　·　已解决　·　本地待验证

多个位置引用同一模块，按参数身份去重，钩子记录调用次数。

**检查**　检查优化器只有一份状态，单处更新能从另一处读到。补查「共享块重载后值相等但共享关系丢失」时，新进程恢复后从一个入口更新，检查其余入口和优化器状态数。共享入口同步且状态份数与设计一致。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[PyTorch · ModuleList](https://docs.pytorch.org/docs/2.16/generated/torch.nn.ModuleList.html)

### X16.2　共享梯度互相抵消但总损失下降

X16 参数共享与接口的交叉对照　·　已解决　·　本地待验证

同快照分别求各任务梯度、夹角和合并梯度，再试冲突消解。

**检查**　按任务报告最差损失变化，投影方法另设对照。

[PCGrad](https://arxiv.org/abs/2001.06782)　[PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)

### X16.3　共享带来的节省是否抵得过跨任务干扰

X16 参数共享与接口的交叉对照　·　没解决　·　本地待验证

INTACT 提供共享思路，无法确定语言层的最优共享范围。

**检查**　先匹配宽度再匹配总参数，交叉测试是否对齐接口，计入调用成本。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[PCGrad](https://arxiv.org/abs/2001.06782)

### X16.4　每个新任务一律新增一整块

X16 参数共享与接口的交叉对照　·　已解决　·　本地待验证

复用三选一结构空间，逐层评估直接复用、局部适配和新增。

**检查**　先在开发副本登记质量与新增开销，未优于复用不提名新块。

[Learn to Grow](https://arxiv.org/abs/1904.00310)　[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)

### B12-16　共享试验换了输入位置或可用参数量

X12 → X16　·　已解决　·　本地待验证　·　硬前置，检查稳定性后仍有复用疑点

交合格固定版、候选位置、调用次数和任务分层。

**检查**　参数与调用成本双口径不全则补基线。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[PCGrad](https://arxiv.org/abs/2001.06782)

### B13-16　对齐器拟合过后续共享评测题

X13 → X16　·　已解决　·　本地待验证　·　按需采用，使用验证过的对齐接口

交训练锚点清单、冻结映射和维数协议。

**检查**　重放未见锚点，交集非空则重拟合。

[SciPy · 正交 Procrustes](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.orthogonal_procrustes.html)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### X17.1　单次平缓曲线被判定为容量到顶

X17 固定容量平台期判定　·　已解决　·　本地待验证

列出原学习率、上档、下档和续训配置，对每条路线等额搜索。

**检查**　只用开发数据挑赢家，换独立分区检查后段斜率。

[PyTorch · ReduceLROnPlateau](https://docs.pytorch.org/docs/2.16/generated/torch.optim.lr_scheduler.ReduceLROnPlateau.html)　[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)

### X17.2　挑选最好一次种子造成假平台或假突破

X17 固定容量平台期判定　·　已解决　·　本地待验证

预登记比较窗口，保存失败曲线，用相同起点配对分析。

**检查**　按概念簇重采样，种子方向分裂或边界重叠先补测。

[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X17.3　能否由有限步平台推出结构必须改变

X17 固定容量平台期判定　·　没解决　·　本地待验证

学习率、任务顺序和容量都可能限制结果，平台仅是候选信号。

**检查**　继续固定版并修复接口，记录排障后仍失败的样本才送 X18。

[PyTorch · ReduceLROnPlateau](https://docs.pytorch.org/docs/2.16/generated/torch.optim.lr_scheduler.ReduceLROnPlateau.html)　[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)

### B16-17　共享版调参更多，固定版成了弱对照

X16 → X17　·　已解决　·　本地待验证　·　硬前置，先让固定版获得同等调参机会

交共享与独立同预算清单，列已消耗搜索成本。

**检查**　比较各组有效搜索点及最强固定版，差额先补齐。

[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　[PCGrad](https://arxiv.org/abs/2001.06782)

### X18.1　诊断器没见过假性容量不足

X18 容量误诊压力测试　·　已解决　·　本地待验证

构造单因子故障样例，分别改数据覆盖、标签、更新量、传递或秩，隐藏真因。

**检查**　独立修复单个故障后复测，列出被误判为扩容的比例。

H4　[CheckList](https://github.com/marcotcr/checklist)　[Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)

### X18.2　提名试扩后才补理由，漏检没提名的案例

X18 容量误诊压力测试　·　已解决　·　本地待验证

预先封存原因、位置和六项证据，对提名与未提名样本都抽查。

**检查**　H4 核对真实失败、复现、排障、传递、共享、固定平台六项及副本预算。

H4　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

### X18.3　多个故障叠加时可否稳定区分真容量不足

X18 容量误诊压力测试　·　没解决　·　本地待验证

单故障排除法不足以识别交互，最终标签需固定与试扩反事实。

**检查**　对叠加故障设盲组，在 X20 回填误扩、漏扩及未定案例。

H4　[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)　[LACE](https://arxiv.org/abs/2603.28611)

### X18.4　要试的层位太多，逐层完整训练代价高

X18 容量误诊压力测试　·　已解决　·　本地待验证

用持续损失偏移产生候选时点，利用小样反向信息排序层位。

**检查**　用少量随机层作对照，记录提名命中率，排序不替代 H4。

H4　[LACE](https://arxiv.org/abs/2603.28611)　[Growing Tiny Networks](https://arxiv.org/abs/2405.19816)

### B17-18　平台期标签被直接当作容量故障真值

X17 → X18　·　没解决　·　本地待验证　·　硬前置，最强固定版重调后仍停滞

交重调曲线、失败任务、覆盖证据和未排除原因。

**检查**　X18 独立注入隐藏故障，排除数据、接口等原因后才提名。

H4　[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

### X19.1　新单元接入后初始函数突变

X19 增宽和插块的边际价值　·　已解决　·　本地待验证

满足条件的前馈层按 Net2Wider 分摊出权，新残差块采用零输出。

**检查**　归一化、共享或量化改变时不假定等价，先重做 X02–X05 和 H2。

H2　[Net2Net](https://arxiv.org/abs/1511.05641)　[PyTorch · ModuleList](https://docs.pytorch.org/docs/2.16/generated/torch.nn.ModuleList.html)

### X19.2　新增参数不在优化器或旧动量错位

X19 增宽和插块的边际价值　·　已解决　·　本地待验证

用 ModuleList 注册新增模块并加入参数组，变形参数按名核对旧状态。

**检查**　检查新单元确实更新，形状不同的动量禁止按序盲载。

H2　[PyTorch · add_param_group](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.add_param_group.html)　[PyTorch · 优化器状态字典](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.state_dict.html)

### X19.3　是否有可直接使用的混合层在线增宽和动量迁移

X19 增宽和插块的边际价值　·　没解决　·　本地待验证

标准保函数变换未覆盖此处卷积缓存、归一化、量化与共享路由。

**检查**　先只扩大附加分支，依次验证函数等价、恢复、学习及边际收益。

H2　[Net2Net](https://arxiv.org/abs/1511.05641)　[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[Successive Capacity Growth](https://arxiv.org/abs/2608.27367)

### X19.4　新单元完全对称，初始函数没变但学不起来

X19 增宽和插块的边际价值　·　已解决　·　本地待验证

比较随机内部加零输出、单独零门控和 GradMax 初始化，在副本短训后决定保留或撤销。

**检查**　核验初始等价、各单元首个非零梯度和短训增益。

H2　[GradMax](https://arxiv.org/abs/2201.05125)　[Gate-Zero Growth](https://arxiv.org/abs/2607.14571)　[Successive Capacity Growth](https://arxiv.org/abs/2608.27367)

### X19.5　扩容后新增参数组漏接学习率调度

X19 增宽和插块的边际价值　·　已解决　·　本地待验证

记录新增组和旧组在预热、衰减边界与恢复后的实际学习率。

**检查**　逐步对照预登记曲线，偏离则先修调度再比较扩容。

[PyTorch · StepLR](https://docs.pytorch.org/docs/2.16/generated/torch.optim.lr_scheduler.StepLR.html)　[PyTorch · add_param_group](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.add_param_group.html)

### X19.6　新增单元只服务少数高频题，低频题从未激活

X19 增宽和插块的边际价值　·　没解决　·　本地待验证

有稀疏路由时按题族记录命中率、丢弃率和梯度，配对均衡路由。

**检查**　若均衡后恢复，先查分配机制再决定是否继续扩容。

[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)

### B18-19　未获批就改动唯一稳定模型

X18 → X19　·　已解决　·　本地待验证　·　硬前置，H4 通过后仅在隔离副本试扩

交 H4 允许层、参数上限、隔离副本、终止条件和父版位置。

**检查**　核对范围，接入改变再走 X02–X05 及 H2。

H4　H2　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Net2Net](https://arxiv.org/abs/1511.05641)

### X20.1　撤销只改结构文件，权重或游标仍是新版本

X20 误扩、漏扩和撤销　·　已解决　·　本地待验证

同时回退结构清单、训练快照和数据游标，重启干净进程。

**检查**　模拟安全中断，核对父版指纹、下一批和下一次更新。补查「单次可撤销，反复扩撤后显存和钩子累积」时，相同父版反复扩撤，预热后跟踪活跃显存、钩子、参数引用及输出。活跃资源持续增长或输出漂移就停止循环，区分分配器缓存。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[DVC](https://doc.dvc.org/start)　[PyTorch · 保存与加载](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html)　[PyTorch · max_memory_allocated](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.memory.max_memory_allocated.html)

### X20.2　只验证已扩样本而无法估计漏扩

X20 误扩、漏扩和撤销　·　已解决　·　本地待验证

分层抽取被拒和获批案例，用相同父版跑固定与扩展两臂。

**检查**　报告分层抽样率、误扩、漏扩和不确定区间，未实跑者不得判真值。

[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)　[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)

### X20.3　未执行另一条路线时能否精确获知是否误扩

X20 误扩、漏扩和撤销　·　没解决　·　本地待验证

单路径日志缺少反事实，抽样只能给覆盖范围内的估计。

**检查**　为高不确定样本补配对实跑，剩余部分记录缺失。

[Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[Successive Capacity Growth](https://arxiv.org/abs/2608.27367)

### B19-20　只保留成功扩容，无法估计误扩或漏扩

X19 → X20　·　已解决　·　本地待验证　·　硬前置，用真实反事实试跑验证扩容判断

交全部提名、抽取的拒绝案例、配对试跑及撤销脚本。

**检查**　核对采样分母并实际切回，未覆盖部分标未知。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

## S04 · 持续学习

### S04.1　没有时间线，旧事实更正被计作遗忘

S04 持续学习　·　已解决　·　本地待验证

建立章节、事实版本、评测时点三维记录，标记新增、仍真、已替代。

**检查**　每章都有初测和延迟复测，过期与仍真题分开算。

[Avalanche](https://github.com/ContinualAI/avalanche)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)　[TemporalWiki](https://arxiv.org/abs/2204.14211)

### S04.2　回放样本从盲测区取出或额外增加训练量

S04 持续学习　·　已解决　·　本地待验证

只从已授权训练区建缓冲，按词元把回放计入总额。

**检查**　逐条查来源并重算消耗，超过限额就取消比较。

[ER-JEPA](https://arxiv.org/abs/2609.36952)　[Avalanche](https://github.com/ContinualAI/avalanche)

### S04.3　无限章节中如何同时控制遗忘、可塑性和缓存上限

S04 持续学习　·　没解决　·　本地待验证

现有回放与可塑性研究只覆盖特定任务流。先定义有限试验窗口。

**检查**　分别报告最差旧章、下一章学习成本与缓存占用，不外推无限保持。

[ER-JEPA](https://arxiv.org/abs/2609.36952)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

### X21.1　旧章帮助新章还是只因多看了词元

X21 先修知识的正迁移　·　已解决　·　本地待验证

比较正确先修、等量无关知识和未先修，用相同预算采样学习曲线。

**检查**　计算同进度成绩与首次达标成本，未达标记录下界。

[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)　[TutorialBank](https://aclanthology.org/P18-1057/)

### X21.2　章节之间重复实体让背诵冒充迁移

X21 先修知识的正迁移　·　已解决　·　本地待验证

把共享推理规则与共享题面分开，保留换实体、换顺序测试。

**检查**　核对允许共享的先修事实白名单和未见组合交集。

[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)

### X21.3　能否预知哪些先修顺序一定产生正迁移

X21 先修知识的正迁移　·　没解决　·　本地待验证

先修图能定可能路径，公开任务表现无法决定本章最优次序。

**检查**　随机交换两个可替代次序，若优势只在原题面出现则不推广。

[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### X21.4　章节难度与出现顺序混淆

X21 先修知识的正迁移　·　没解决　·　本地待验证

先修图允许时交换同级章节顺序，固定各章词元和复测间隔。

**检查**　收益随顺序翻转就限定到对应课程顺序。

[Avalanche](https://github.com/ContinualAI/avalanche)

### B12-21　合格固定版被强制经过扩容

X12 → X21　·　已解决　·　本地待验证　·　硬前置，固定候选已合格时可直达持续学习

交通过 X12 的固定版本和未启用分支记录。

**检查**　核对原版可恢复，直接建新章起点，不把跳过写成通过。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### B17-21　选用重调版但后续加载旧检查点

X17 → X21　·　已解决　·　本地待验证　·　按需采用，采用重调后的固定容量版本

交搜索赢家 ID、快照、配置和重测结果。

**检查**　实载指纹与赢家一致，记入前期成本。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)

### B20-21　试扩版缺少新参数状态，进入下一章失效

X20 → X21　·　已解决　·　本地待验证　·　按需采用，采用已通过回滚检查的试扩版本

交已通过撤销和恢复的结构清单、优化器和父版。

**检查**　恢复后验证新增参数参加更新，只采用一个学生起点。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[PyTorch · add_param_group](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.add_param_group.html)

### X22.1　长跨度任务在截断后丢掉了必要条件

X22 短距离与跨章预测　·　已解决　·　本地待验证

登记目标跨度、可见范围与截断位置，分别构造近、远和跨章掩码。

**检查**　逐题确认目标不可见且所有前置证据仍可访问。

[Meta · I-JEPA](https://github.com/facebookresearch/ijepa)　[CheckList](https://github.com/marcotcr/checklist)

### X22.2　多尺度一起启动无法分解贡献

X22 短距离与跨章预测　·　已解决　·　本地待验证

逐块关闭或置换输出，在邻近跨度上做负对照。

**检查**　核对调用计数、有效词元和每个跨度的边际变化。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[Stanford · pyvene](https://github.com/stanfordnlp/pyvene)

### X22.3　如何自动选择预测跨度和分层深度

X22 短距离与跨章预测　·　没解决　·　本地待验证

已有语言目标可做对照，缺少本任务分布的最佳路由。

**检查**　与单一短距及固定长距对比，额外上下文和延迟计入成本。

[Semantic Tube Prediction](https://proceedings.mlr.press/v306/huang26s.html)　[LLM-JEPA](https://arxiv.org/abs/2509.14252)

### B21-22　跨章样本没有跨度标签或共享了答案

X21 → X22　·　已解决　·　本地待验证　·　硬前置，有多跨度候选时比较

交章节顺序、先修关系和证据距离。

**检查**　重新计算距离，剔除截断后无证据的任务。

[TutorialBank](https://aclanthology.org/P18-1057/)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### X23.1　只看总分，某一章完全遗忘却未被发现

X23 遗忘、回放和事实更新　·　已解决　·　本地待验证

保存每章在每个时间点的成绩矩阵，分别算相对历史最好与学习时分数的变化。

**检查**　列最差章、延迟保持和有效题数，缺测格保留为空。

[Avalanche](https://github.com/ContinualAI/avalanche)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### X23.2　模型接受新事实后被旧答案错误扣分

X23 遗忘、回放和事实更新　·　已解决　·　本地待验证

按事实 ID 标注生效区间和问句时间，区分当时有效和现在有效。

**检查**　同题分别询问过去与当前，冲突标签回交人工。

[TemporalWiki](https://arxiv.org/abs/2204.14211)　[CheckList](https://github.com/marcotcr/checklist)

### X23.3　有限回放池如何自动兼顾稀有事实和最新纠错

X23 遗忘、回放和事实更新　·　没解决　·　本地待验证

现有采样方法可作基线，未确定对本数据流的通用配额。

**检查**　对比均匀、分层与错题优先，按陈旧错误复发和稀有题保持选。补查「回放池把新近纠正的事实反复改回旧值」时，比较保留旧样本、按时间标注、清除失效版本三组，在回放前后复测。当前事实复错单列，历史可答性同步记录，按两项约束选取。

[ER-JEPA](https://arxiv.org/abs/2609.36952)　[Avalanche](https://github.com/ContinualAI/avalanche)

### X23.4　直接事实改对，依赖它的多跳答案仍旧

X23 遗忘、回放和事实更新　·　已解决　·　本地待验证

更正 A→B 为 A→C，设 B→D、C→E。分开询问过去和当前的两跳终点，另测无关邻居。

**检查**　分别报告直接更正、派生更新、历史保留和误改率，任何必测项超限则退回。

[MQuAKE](https://aclanthology.org/2023.emnlp-main.971/)　[TemporalWiki](https://arxiv.org/abs/2204.14211)

### B21-23　第一章没有留下可比基准成绩

X21 → X23　·　已解决　·　本地待验证　·　硬前置，有按章学习记录即可测遗忘

交各章初学时分数和该时点事实版本。

**检查**　没有旧版基线的格子记缺测，不能按零估算遗忘。

[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)　[TemporalWiki](https://arxiv.org/abs/2204.14211)

### B22-23　延迟测时少开启一个跨度模块

X22 → X23　·　已解决　·　本地待验证　·　按需采用，使用多跨度时先固定候选

交路由配置、跨度定义、调用统计和候选指纹。

**检查**　相同请求比调用轨迹再记保持率。

[PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X24.1　联合训练受益来自回放还是预测目标

X24 JEPA 与回放的独立贡献　·　已解决　·　本地待验证

固定父版跑预测开关乘回放开关四格，回放替换同量新词元。

**检查**　四格都有匹配种子和完整消耗，缺格只报可比对照。

[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　[ER-JEPA](https://arxiv.org/abs/2609.36952)

### X24.2　两个主效应叠加被当作协同

X24 JEPA 与回放的独立贡献　·　已解决　·　本地待验证

逐簇计算联合减仅预测减仅回放加两者关闭，配对估计区间。

**检查**　用无交互的构造数据验算差上差为零。

[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### X24.3　二者协同能否在更新事实和长延迟后持续

X24 JEPA 与回放的独立贡献　·　没解决　·　本地待验证

短期结果未覆盖此任务的事实变动和长期保留。

**检查**　同一四格增加延迟时点，交互项与最差旧题同时报告。

[ER-JEPA](https://arxiv.org/abs/2609.36952)　[LLM-JEPA](https://arxiv.org/abs/2509.14252)

### B23-24　回放算法改变时四格训练量不等

X23 → X24　·　已解决　·　本地待验证　·　硬前置，冻结逐章保持矩阵

交回放池版本、抽样规则、替换的词元和时点矩阵。

**检查**　检查每组已用总量及训练区来源，缺格不估交互。

[Avalanche](https://github.com/ContinualAI/avalanche)　[ER-JEPA](https://arxiv.org/abs/2609.36952)

### X25.1　一条路线获得更多调参或重试机会

X25 等额重调复验　·　已解决　·　本地待验证

预登记搜索域、试验数、墙钟和词元上限，对失败同样记账。

**检查**　按实际展开配置核对重复、被剪和超时，锁定每组赢家。

[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　[Optuna · Study](https://optuna.readthedocs.io/en/stable/tutorial/10_key_features/001_first.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X25.2　反复用确认题挑超参导致乐观估计

X25 等额重调复验　·　已解决　·　本地待验证

训练、开发选型、独立确认与最终盲测分离，归一化只在训练区拟合。

**检查**　评测前冻结候选列表，检查概念组交集与访问历史。

[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### B24-25　按四格结果只给优势路线重调

X24 → X25　·　已解决　·　本地待验证　·　硬前置，核心四组按计划跑完

交四臂全部曲线、失败及剩余预算。

**检查**　预登记每臂同等搜索机会再重跑。

[Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X26.1　盲测期间替换权重或改变解码条件

X26 学生独立盲测与升级　·　已解决　·　本地待验证

提交候选指纹、权限、解码配置和父版，独立评测后 H5 决定。

**检查**　抽一条日志匹配候选，揭盲后重调必须换确认题。

H5　[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X26.2　均值增长但最差旧章退步，且无法切回

X26 学生独立盲测与升级　·　已解决　·　本地待验证

预先锁非退化界限，检查逐章配对差并演练恢复。

**检查**　关键旧题、预算、恢复任一不合就保留原学生。

H5　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)　[Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)

### X26.3　一次盲测能否保证长期稳定替换

X26 学生独立盲测与升级　·　没解决　·　本地待验证

单次确认只覆盖封存任务，未来漂移与罕见故障仍未知。

**检查**　以有限范围批准，保存延迟复测计划和撤回点。

H5　[TemporalWiki](https://arxiv.org/abs/2204.14211)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

### X26.4　切换学生版本后旧缓存仍参与推理

X26 学生独立盲测与升级　·　没解决　·　本地待验证

若跨请求复用前缀，旧版预填充后切新再切回，与各自冷启动对照。

**检查**　跨版本缓存应失效或按版本隔离，输出符合对应版本。

[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)

### B25-26　调参胜者在最终集继续筛选

X25 → X26　·　已解决　·　本地待验证　·　硬前置，锁定候选，交独立评测者

交冻结模型、评分器版本、候选名单和独立保管记录。

**检查**　盲测揭晓后任何改动都另建运行，不允许同题重选。

H5　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)

## S05 · RSI 自我改进

### S05.1　策略日志只有胜者，没有当时可选动作

S05 RSI 自我改进　·　已解决　·　本地待验证

在提案前登记状态、候选菜单、保持选项、成本、选择概率或确定性规则。

**检查**　从日志还原当时能看到的信息，不能为未试动作补造回报。补查「历史策略几乎从不选某动作，离线排名由少数样本决定」时，若用日志估值，按状态分层查选择概率、权重集中度与有效样本数。零覆盖不外推，低覆盖动作按 X28 同父版实跑。

[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### S05.2　同一轮反馈又被当下一轮独立答案

S05 RSI 自我改进　·　已解决　·　本地待验证

前推时间切分，再按父版本和概念族排除同源数据，分离评测者。

**检查**　追踪一个后代样本，若回流到封存集则重分。

[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)　[scikit-learn · TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)

### S05.3　学生变强是否就能证明优化策略持续变强

S05 RSI 自我改进　·　没解决　·　本地待验证

已有自改进框架，学生、任务难度和策略会同步变化。

**检查**　同一个冻结学生交叉测试旧、新策略，单列各轮净收益与退化，H6 决定采纳。

H6　[RKI](https://arxiv.org/abs/2610.36811)　[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[Karpathy · autoresearch](https://github.com/karpathy/autoresearch)

### X27.1　把动作结果或未来训练曲线当作预测输入

X27 预测训练动作的后果　·　已解决　·　本地待验证

按时间和父轨迹分区，定义行动前特征白名单，执行前归档预测。

**检查**　删除后态、得分和文件名线索再推理，提案应不变。补查「不同父版实际共享上游轨迹，同源片段跨分区」时，追溯训练轨迹派生关系，按共同分叉前缀分组重测，公共基座另记。移除重复片段后优势消失则撤回跨轨迹泛化判断。

[scikit-learn · TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### X27.2　只和复杂模型比，忽略不变预测已很强

X27 预测训练动作的后果　·　已解决　·　本地待验证

同时做零变化、线性回归、完整后态与残差目标，固定输入和容量。

**检查**　报告绝对误差、方向与选错损失，零变化单独分层。

[Res-JEPA](https://arxiv.org/abs/2612.30832)　[scikit-learn · Ridge](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html)

### X27.3　物理残差预测能否迁移到训练动作收益

X27 预测训练动作的后果　·　没解决　·　本地待验证

语言训练时编码器可能随时间改变，潜差不能直接视为进步。

**检查**　锁定参考编码器与评测坐标，在新父版上比较任务净变化。

[Res-JEPA](https://arxiv.org/abs/2612.30832)　[The JEPA Paradox in Language](https://arxiv.org/abs/2607.23531)

### B09-27　日志只留最佳课程，状态动作组合缺乏覆盖

X09 → X27　·　已解决　·　本地待验证　·　硬前置，留下多次课程动作记录

交可选课程、选择时可见特征、拒绝项和所有实跑回报。

**检查**　逐条核对时间顺序，未试动作只作未知。

[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B10-27　同一父轨迹的相邻步骤被拆入训练和验证

X10 → X27　·　已解决　·　本地待验证　·　硬前置，有多个父版本及可留出的真实试训

交父子关系、试训轨迹和预测时间截点。

**检查**　按父轨迹整族隔离，再核对时间先后。

[scikit-learn · TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### X28.1　策略只能挑动作，不能拒绝无效更新

X28 选课与拒绝无效更新　·　已解决　·　本地待验证

加入保持选项并记录可行动作、真实成本与选择概率。

**检查**　构造所有训练动作均劣于保持的案例，分别报误改和漏改。

[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

### X28.2　不同动作的结果来自不同初始版本

X28 选课与拒绝无效更新　·　已解决　·　本地待验证

每个候选重置同一快照，执行前封存排序，事后由独立评测计算池内差距。

**检查**　检查成本、父版及可选菜单一致，缺动作不冒充全池最优。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### X28.3　更小预测误差是否足以保证更优选课

X28 选课与拒绝无效更新　·　没解决　·　本地待验证

误差最小和选择收益最高是不同目标，未实跑回报无法确定。

**检查**　与固定、随机、仅看目标及线性规则比较总成本和选错损失。

[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### X28.4　短期最优动作透支下一轮可学性

X28 选课与拒绝无效更新　·　没解决　·　本地待验证

同父版比较即时收益和固定后续课程后的累计收益、遗忘与成本。

**检查**　排名翻转则限制短期策略适用范围。

[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)　[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)

### B27-28　残差误差变小却不改善动作排序

X27 → X28　·　没解决　·　本地待验证　·　硬前置，残差预测通过隔离检查

交冻结预测、排序和独立真实动作池。

**检查**　比较首选损失及保持决策，未优于规则不进入策略。

[Res-JEPA](https://arxiv.org/abs/2612.30832)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### X29.1　早停轮次、资源单位和观测窗口混乱

X29 早停漏判检查　·　已解决　·　本地待验证

用统一进度单位保存中间分数，固定各方法可读前缀。

**检查**　遮住尾段重放一次，确认剪枝只依赖此前数据。

[Optuna · Hyperband](https://optuna.readthedocs.io/en/stable/reference/generated/optuna.pruners.HyperbandPruner.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X29.2　剪掉的候选从来没有最终成绩，漏判不可见

X29 早停漏判检查　·　已解决　·　本地待验证

分层随机抽取拟停止样本补跑，记录入选概率和补跑开销。

**检查**　列出分层漏杀率、样本覆盖和概率加权估计，零覆盖层单列。

[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### X29.3　何时能无损剪掉慢热候选

X29 早停漏判检查　·　没解决　·　本地待验证

学习曲线可能交叉，未发现对本任务流无漏判的早停策略。

**检查**　用新轨迹检验漏杀上限，超线即关闭探索剪枝，确认组跑全。

[Optuna · Hyperband](https://optuna.readthedocs.io/en/stable/reference/generated/optuna.pruners.HyperbandPruner.html)　[Maintaining Plasticity](https://arxiv.org/abs/2306.13812)

### B26-29　用学生最终盲测记录训练剪枝器

X26 → X29　·　已解决　·　本地待验证　·　硬前置，学生版本已确认且探索曲线充足

交 H5 认可的学生版本和另建的开发探索曲线。

**检查**　剪枝只在探索副本使用，盲测组不参与拟合。

H5　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Optuna · Hyperband](https://optuna.readthedocs.io/en/stable/reference/generated/optuna.pruners.HyperbandPruner.html)

### X30.1　小题集榜首随几道题波动

X30 小测能否选出真赢家　·　已解决　·　本地待验证

在候选排序封存后用独立大集合评估 Kendall τ 和榜首选错损失。

**检查**　对概念族重采样并保留并列，核对弱差距候选。

[SciPy · Kendall τ](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kendalltau.html)　[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)

### X30.2　针对性命题只放大某个候选优势

X30 小测能否选出真赢家　·　已解决　·　本地待验证

在不同开发候选上设计诊断题，正式比较同量普通、增量普通和针对组。

**检查**　换一批模型和题族揭晓，重复候选特征不得进入正式题。

[CheckList](https://github.com/marcotcr/checklist)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### X30.3　能否固定少量题替代每轮大测

X30 小测能否选出真赢家　·　没解决　·　本地待验证

排名稳定性随候选差距和任务漂移改变。

**检查**　预登记允许错选代价和触发大测条件，证据不足回全量评测。

[SciPy · Kendall τ](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kendalltau.html)　[scikit-learn · 概率校准](https://scikit-learn.org/stable/modules/calibration.html)

### B26-30　同一盲题既确认学生又挑小测

X26 → X30　·　已解决　·　本地待验证　·　硬前置，H5 确认基线，再用独立题单盲选

交已锁学生和新的独立开发题族。

**检查**　核对评测者可见范围，题族不重叠才开始。

H5　[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### X31.1　发现、出题、训练、评价共享同一上下文

X31 自主诊断和补缺效率　·　已解决　·　本地待验证

按角色保留最少字段，每轮先封存待补项再执行，评价使用独立变体。

**检查**　比对选择时间和揭晓时间，防止正确答案回传。

[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X31.2　反复修同一道题被计作多个新能力

X31 自主诊断和补缺效率　·　已解决　·　本地待验证

按概念、事实版本和缺口类型登记首次出现、修复与复发。

**检查**　报告每小时新修复且延迟保持的独立概念数，含误报成本。

[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)　[TemporalWiki](https://arxiv.org/abs/2204.14211)

### X31.3　自主闭环能否比最强简单规则更省成本

X31 自主诊断和补缺效率　·　没解决　·　本地待验证

已有组件能提名与试训，端到端净收益仍依赖本任务。

**检查**　对照旧规则、随机和先修规则，等成本比较延迟修复、遗忘和复发。

[RKI](https://arxiv.org/abs/2610.36811)　[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)

### X31.4　策略沿着同一类错误不断追问，探索范围收缩

X31 自主诊断和补缺效率　·　已解决　·　本地待验证

维护已探测知识图和不同状态下的干预记录，预留独立探索样本。

**检查**　逐轮监测新簇覆盖、重复率和每单位成本修复量。

[RKI](https://arxiv.org/abs/2610.36811)　[SENATOR](https://arxiv.org/abs/2505.07184)　[Automated Capability Discovery](https://arxiv.org/abs/2502.07577)

### X31.5　策略反复读取汇总反馈，逐轮适配同一确认集

X31 自主诊断和补缺效率　·　没解决　·　本地待验证

按题族登记反馈次数，冻结策略与学生父版，在旧确认集和新封存同分布题族上分别对比固定策略，保持预算一致。

**检查**　只在旧集提升则停止升级，查反馈访问路径。

[Dwork 等 · Generalization in Adaptive Data Analysis and Holdout Reuse](https://arxiv.org/abs/1506.02629)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### B26-31　学生不断变化，策略对比没有共同起点

X26 → X31　·　已解决　·　本地待验证　·　硬前置，学生基线已锁定

交 H5 版本和可恢复的同一父快照。

**检查**　两个策略先在同一控制输入上重放学生再执行。

H5　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

### B30-31　旧小测在新课程上未必能选出赢家

X30 → X31　·　没解决　·　本地待验证　·　硬前置，已选定可靠的评测方法

交题量、覆盖范围、选错损失和失效条件。

**检查**　对新轮次抽取候选做大测，排名漂移时回全量。

[SciPy · Kendall τ](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kendalltau.html)　[scikit-learn · 概率校准](https://scikit-learn.org/stable/modules/calibration.html)

### B28-31　只按预测误差选择策略

X28 → X31　·　已解决　·　本地待验证　·　按需采用，只有同成本选错损失降低才使用

交不同策略等成本的实际选错损失和保持记录。

**检查**　仅在独立对照显示净改进时采纳，否则沿用规则。

[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B29-31　节省的时间掩盖错杀候选的损失

X29 → X31　·　已解决　·　本地待验证　·　按需采用，只在可选探索分支使用早停

交剪枝配置、补跑样本、抽样率和漏杀区间。

**检查**　不稳定则关闭剪枝，确认试验不允许中途筛除。

[Optuna · Hyperband](https://optuna.readthedocs.io/en/stable/reference/generated/optuna.pruners.HyperbandPruner.html)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

### X32.1　成功轮被挑出来，失败和回滚消失

X32 多轮 RSI 独立复验　·　已解决　·　本地待验证

逐轮只追加候选、选择理由、执行结果、失败和恢复点，关联父版本。

**检查**　至少五个有效轮次是本项目观察下限，所有失败保留分母。

H6　[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　[Karpathy · autoresearch](https://github.com/karpathy/autoresearch)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X32.2　策略更新和学生更新被一起批准

X32 多轮 RSI 独立复验　·　已解决　·　本地待验证

冻结学生比较新旧策略，H5 与 H6 分开，坏决策副本演练恢复。

**检查**　故意触发拒绝条件，确认下一轮仅取已批准组合。

H6　H5　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### X32.3　策略能否在连续新任务上稳定自我改进

X32 多轮 RSI 独立复验　·　没解决　·　本地待验证

自动试验已可复用，未找到对长期单调收益与不退化的保证。

**检查**　轮换未见任务和种子，比较冻结策略、旧策略和新策略，超预算或退化即回滚。

H6　[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　[MIT · SEAL](https://arxiv.org/abs/2506.10943)　[Karpathy · autoresearch](https://github.com/karpathy/autoresearch)

### B31-32　单轮挑到容易的缺口就宣布策略升级

X31 → X32　·　没解决　·　本地待验证　·　硬前置，自主补缺胜过固定与旧规则

交每轮起点、独立修复数、复发、时间及失败。

**检查**　冻结学生换任务重复，至少五个有效轮次后仍需 H6。

H6　[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　[Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)

## S06 · 算子自主研发

### S06.1　目标机驱动、功耗和热状态不清，沿用外机速度

S06 算子自主研发　·　已解决　·　本地待验证

记录实际 GPU、驱动、运行时、频率与温度，分开记录交流供电和电源模式。

**检查**　原版交替复跑至波动可估，缺测字段留空，异机数据单列。

[NVIDIA · nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html)　[NVIDIA · Compute Capabilities](https://docs.nvidia.com/cuda/cuda-programming-guide/05-appendices/compute-capabilities.html)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)

### S06.2　照抄 Cactus 的激活、布局或分块常数

S06 算子自主研发　·　已解决　·　本地待验证

只移用分组参考、融合依赖和失败记录。LFM2 查实际 gate、up、down 权重形状和 SiLU 顺序。

**检查**　写清 N 与 K 在两阶段的含义，拿独立浮点参考逐项核对。

[Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)　[LiquidAI · config.json](https://huggingface.co/LiquidAI/LFM2.5-350M-Base/raw/main/config.json)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)

### S06.3　生成代码未经审查直接接入主进程

S06 算子自主研发　·　已解决　·　本地待验证

先做 H7 范围复核，在分离的受限测试环境做参考算子对比、错误检测与超时处置。

**检查**　缺隔离或授权时只做静态审阅，任何异常停止计时，留故障输入。

H7　[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

### S06.4　M4 Pro 的 INT4 优化能否原样加速 3060 Laptop

S06 算子自主研发　·　没解决　·　本地待验证

融合与分块模板可借用，平台、模型、量化格式和瓶颈均不同。

**检查**　分离尺度、分块、融合、调度四项，过 X35 再到 X38。外部报告不得填为本机实测。

[Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)　[NVIDIA · CUTLASS](https://github.com/NVIDIA/cutlass)　[TorchAO](https://github.com/pytorch/ao)

### X33.1　CUDA 异步提交被当成实际完成时间

X33 真机推理基线和噪声　·　已解决　·　本地待验证

设备事件测 GPU 区间，等待依赖流后用同步墙钟测整段，编译与预热分列。

**检查**　用多窗口原版对原版检查波动，首词、预填充和逐词解码分开。

[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[PyTorch · CUDA Event](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.Event.html)　[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)

### X33.2　温控降频、显存换页或后台训练污染对照

X33 真机推理基线和噪声　·　已解决　·　本地待验证

在同电源和显存区间交替复跑，记录时间戳、温度、频率与其他负载。

**检查**　出现漂移暂停配对，保留被排除窗口和原因。

[NVIDIA · nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)　[PyTorch · max_memory_allocated](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.memory.max_memory_allocated.html)

### X33.3　自由生成不同词元导致两次工作量不同

X33 真机推理基线和噪声　·　已解决　·　本地待验证

固定 token 轨迹、长度和缓存起点做计时，自由生成单列质量。

**检查**　核对逐位置输入、请求批次和缓存重置记录。

[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　[Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[LiquidAI · 350M GGUF](https://huggingface.co/LiquidAI/LFM2.5-350M-GGUF)

### B01-33　训练进程占用同卡，基准不干净

X01 → X33　·　已解决　·　本地待验证　·　硬前置，设备可用，算子线独立启动

交设备标识、精度、负载范围和独占计时窗口。

**检查**　复测 A/A，无法稳定则延期，不必等知识线结束。

H1　[NVIDIA · nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)

### B40-33　换默认算子后继续沿用旧版噪声和基准

X40 → X33　·　已解决　·　本地待验证　·　复测或回流，H8 限定适用范围，经 00 更新下一轮基准

经 00 交 H8 的适用域、旧版回退点和新基准版本。

**检查**　用新运行号重做 A/A，域外仍使用原默认。

H8　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

### X34.1　把累计耗时最高的算子直接当关键路径

X34 定位关键路径　·　已解决　·　本地待验证

按依赖关系对齐 CPU 提交、复制、GPU 执行和等待，区分重叠时间。

**检查**　做单因素替换或禁用探针，验证整段是否缩短。

[PyTorch Profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)　[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[FlashInfer-Bench](https://github.com/flashinfer-ai/flashinfer-bench)

### X34.2　仅有总时长，分不清访存、计算与等待

X34 定位关键路径　·　已解决　·　本地待验证

只对热点另测读写量、带宽、缓存、活跃度和停顿，记录分析器扰动。

**检查**　无计数器权限则保留时间线和字节估计，原因标为假设。

[NVIDIA · Nsight Compute](https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)

### X34.3　能否由一次剖析自动给出所有形状的最佳改法

X34 定位关键路径　·　没解决　·　本地待验证

瓶颈会随上下文长度和并发变化，单次轨迹不能决定改法。

**检查**　按预填充、单词元、不同长度分层复跑，先选可证伪的一个瓶颈。

[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[NVIDIA · Nsight Compute](https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html)

### B33-34　分析器开启后的耗时充当无探针基线

X33 → X34　·　已解决　·　本地待验证　·　硬前置，已标定无分析器的计时噪声

交无分析器窗口、负载指纹与噪声范围。

**检查**　再跑带分析器副本，分别标扰动和热点排序。

[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[PyTorch Profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)

### X35.1　尾块、步长、极值或 NaN 逃过均值误差检查

X35 先验算再测速　·　已解决　·　本地待验证

用性质测试生成整除与非整除形状，逐元素检查有限值和容差。

**检查**　插入符号翻转与尾块错一位的故障，验算器必须拒绝。

H7　[PyTorch · assert_close](https://docs.pytorch.org/docs/2.16/testing.html)　[PyTorch · isfinite](https://docs.pytorch.org/docs/2.16/generated/torch.isfinite.html)　[Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)

### X35.2　INT4 解包与组尺度读错，融合顺序改变公式

X35 先验算再测速　·　已解决　·　本地待验证

先按格式写独立解包和逐组反量化对照，再逐段比 gate、up、SiLU 乘积和 down。

**检查**　覆盖符号边界、全零组、组尾、跨组归约及不同尺度，区分量化误差和实现误差。

H7　[TorchAO](https://github.com/pytorch/ao)　[Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)

### X35.3　生成实现只对已知形状正确或出现越界

X35 先验算再测速　·　已解决　·　本地待验证

参考公开验证器，隔离编译后增加隐藏形状与内存、同步检查。

**检查**　H7 覆盖当前范围，错误、超时和不支持都不得作为测速成功。

H7　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)　[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)　[NVIDIA · SOL-ExecBench](https://github.com/NVIDIA/sol-execbench)　[Stanford · KernelBench](https://github.com/ScalingIntelligence/KernelBench)

### X35.4　有限随机测试能否保证所有输入和并发都正确

X35 先验算再测速　·　没解决　·　本地待验证

现有工具只能覆盖执行到的路径和特定错误类型。

**检查**　限定支持域，边界外回退参考实现，失败缩小为可重放反例。

H7　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)　[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)

### X35.5　优化算子前向合格，反向梯度或参数更新错误

X35 先验算再测速　·　已解决　·　本地待验证

仅训练用途，固定上游梯度对照参考反向和一步更新，覆盖尾块与低精度。

**检查**　输入梯度、参数梯度和更新分别达标才纳入训练。

[PyTorch · Custom operators](https://docs.pytorch.org/tutorials/advanced/python_custom_ops.html)　[PyTorch · gradcheck](https://docs.pytorch.org/docs/2.16/generated/torch.autograd.gradcheck.gradcheck.html)

### X35.6　量化校准数据偏短，长上下文出现激活饱和

X35 先验算再测速　·　没解决　·　本地待验证

采用校准量化时隔离校准集，按长度和领域统计截断率及任务质量。

**检查**　任一上线负载质量超限就限制该配置，重新校准后独立复验。

[TorchAO](https://github.com/pytorch/ao)

### B34-35　优化了热函数却拿不到准确数学定义

X34 → X35　·　已解决　·　本地待验证　·　硬前置，关键路径瓶颈可重复定位

交关键路径、实际形状、步长、精度、激活、尺度域和同输入参考。

**检查**　重放热点输入，缺参考先补数学规范，H7 前不编译。

H7　[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)

### B43-35　生成的新实现绕过了原验算

X43 → X35　·　已解决　·　本地待验证　·　复测或回流，新候选经 H7 范围检查后重走数值与整模复测

交具体提案代码及授权范围，另建复测记录。

**检查**　H7 核对后验数值、局部和整模，任何失败返回提案。

H7　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)

### B45-35　修复只对单个反例有效

X45 → X35　·　已解决　·　本地待验证　·　复测或回流，修复后重新验算，不能直接测速

交最小失败例、原始失败例、旧形状与新候选。

**检查**　运行回归和新边界测试，不合格只入失败库。

H7　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)　[Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)

### X36.1　N 分块和 K 分块被混用，归约结果重复写回

X36 单因素内核优化　·　已解决　·　本地待验证

沿输出轴分配独立 tile，沿 K 拆分时明确部分和、归约和临时区。

**检查**　分别测 1、2、4 分片，固定 epilogue 并复验尾块。

[Triton · 矩阵乘教程](https://triton-lang.org/main/getting-started/tutorials/03-matrix-multiplication.html)　[NVIDIA · CUTLASS](https://github.com/NVIDIA/cutlass)　[Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)

### X36.2　局部融合后用局部最大值替代整行量化尺度

X36 单因素内核优化　·　已解决　·　本地待验证

沿用全行或原约定的分组尺度计算域，分片先归约统计量再量化。

**检查**　构造极值落在另一片的输入，核对尺度与参考结果。

[TorchAO](https://github.com/pytorch/ao)　[Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)　[Triton · 矩阵乘教程](https://triton-lang.org/main/getting-started/tutorials/03-matrix-multiplication.html)

### X36.3　更换算法、分块和融合后不知收益来自哪项

X36 单因素内核优化　·　已解决　·　本地待验证

以适配的库实现为基线，锁定其他变量，单独搜索一个配置轴。

**检查**　复测同一候选并清理可变输出，计入解包、临时区和归约。

[Kernel Tuner](https://github.com/KernelTuner/kernel_tuner)　[Triton · autotune](https://triton-lang.org/main/python-api/generated/triton.autotune.html)　[NVIDIA · cuBLAS](https://docs.nvidia.com/cuda/cublas/index.html)

### X36.4　某个分块和融合组合是否普遍最优

X36 单因素内核优化　·　没解决　·　本地待验证

寄存器、布局和有效带宽改变最优点，平台常数不能直接继承。

**检查**　按形状与设备缓存实测赢家，未覆盖形状回库默认。

[NVIDIA · CUTLASS](https://github.com/NVIDIA/cutlass)　[Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)　[Triton · autotune](https://triton-lang.org/main/python-api/generated/triton.autotune.html)

### B35-36　验算一版，调优又偷偷换了代码或编译参数

X35 → X36　·　已解决　·　本地待验证　·　硬前置，数值通过，隔离测试内核改写

交已核对实现的代码、精度与构建标识，限定调优空间。

**检查**　每个变体都重验，超出范围回 H7。

H7　[PyTorch · assert_close](https://docs.pytorch.org/docs/2.16/testing.html)　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)

### X37.1　多流并行打破读写先后或缓冲区寿命

X37 执行顺序和并行时机　·　已解决　·　本地待验证

显式标注生产者、消费者和流事件，跨流等待并管理内存复用。

**检查**　对同一请求重放不同启动间隔，逐项对照串行输出。

[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)　[PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)

### X37.2　时间线有重叠却未缩短关键路径

X37 执行顺序和并行时机　·　已解决　·　本地待验证

原顺序、换序、改时机和联合四组分别验算，量等待与同步成本。

**检查**　检查共享内存竞争和同步，另外用事件审计跨流依赖，关闭分析器复跑。

[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)

### X37.3　不同负载下的最优并行时机能否离线固定

X37 执行顺序和并行时机　·　没解决　·　本地待验证

运行时争用、CPU 提交抖动与任务长度会改变选择。

**检查**　分负载登记启用区间，尾延迟恶化就回串行。

[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)

### B35-37　单流数学正确被当成多流依赖合法

X35 → X37　·　已解决　·　本地待验证　·　硬前置，依赖合法，单独测试顺序与并行时机

交读写集合、别名、临时区寿命与事件图。

**检查**　覆盖每个生产者和消费者，事件顺序改变重查授权与数值。

H7　[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)

### X38.1　单核快了但整模更慢

X38 整模配对复测　·　已解决　·　本地待验证

固定同一批轨迹，随机交错 A/B 与 B/A，关闭分析器计完整解码。

**检查**　交回 timing_pairs.csv，按配对中位降时、区间和 P95 判断。

[SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[PyTorch · CUDA Event](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.Event.html)　[FlashInfer-Bench](https://github.com/flashinfer-ai/flashinfer-bench)

### X38.2　加速建立在输出变差、词元变少或显存增加上

X38 整模配对复测　·　已解决　·　本地待验证

固定轨迹测速度，独立自由生成测质量，保留峰值和切回耗时。

**检查**　数值、质量、资源分别过线，降时率与吞吐增幅分列。补查「动态形状反复触发重编译，预热后收益无法兑现」时，重放真实长度序列，分别测冷缓存、热缓存和交替形状下的编译次数与总时长。按目标调用量核算含编译净收益，达不到回本次数则保留原版。

[EleutherAI · lm-eval](https://github.com/EleutherAI/lm-evaluation-harness)　[PyTorch · max_memory_allocated](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.memory.max_memory_allocated.html)　[CheckList](https://github.com/marcotcr/checklist)　[PyTorch · Recompilation](https://docs.pytorch.org/docs/2.16/user_guide/torch_compiler/torch.compiler_troubleshooting.html)

### X38.3　单项内核或调度收益能否相加

X38 整模配对复测　·　没解决　·　本地待验证

二者可能争用同一资源或转移瓶颈，不能相加外推。

**检查**　原版、单项、组合重新测整模，未验证组合保持禁用。

[Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)

### X38.4　并发长短请求时吞吐提高，短请求等待变长

X38 整模配对复测　·　没解决　·　本地待验证

若支持并发服务，固定到达轨迹和负载，按长度统计排队、首词及逐词延迟。

**检查**　各服务分组尾延迟均满足事先约定才扩大使用范围。

[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)

### B36-38　仅凭内核时间推算整模加速

X36 → X38　·　没解决　·　本地待验证　·　至少一路，用正确的内核改写候选复测整模

交单项内核、原实现、临时区和编译成本。

**检查**　核对真实调用次数并测端到端，未过噪声不提名。

[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　[PyTorch Profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)

### B37-38　局部重叠带来的改善被后续同步抵消

X37 → X38　·　没解决　·　本地待验证　·　至少一路，用正确的并行候选复测整模

交事件时间线、等待点和可关闭的调度开关。

**检查**　在实际解码图重放并查尾延迟，不能只看流覆盖比例。

[NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　[NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)

### X39.1　搜索只统计赢家耗时，忽略编译和失败

X39 选择策略的搜索效率　·　已解决　·　本地待验证

保留库默认、从头搜索及历史复用，在统一时限内记录每次试验。

**检查**　比较首次合格时间、到时最优收益和全量成本。

[Kernel Tuner](https://github.com/KernelTuner/kernel_tuner)　[Ansor](https://arxiv.org/abs/2006.06762)　[Triton · autotune](https://triton-lang.org/main/python-api/generated/triton.autotune.html)

### X39.2　策略仅凭形状 ID 记住最优配置

X39 选择策略的搜索效率　·　已解决　·　本地待验证

按父实现和形状族划分，加入仅目标、线性状态和不改动基线。

**检查**　隐藏名称和历史排名，核对真实可见特征。

[scikit-learn · Ridge](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[FlashInfer-Bench](https://github.com/flashinfer-ai/flashinfer-bench)

### X39.3　训练 350M 选优是否比成熟调优器划算

X39 选择策略的搜索效率　·　没解决　·　本地待验证

调优器与学习策略已有原型，冷启动与训练摊销依赖实际调用量。

**检查**　在新形状量首次达标和累计回本次数，无净节省保留原搜索。

[Ansor](https://arxiv.org/abs/2006.06762)　[Kernel Tuner](https://github.com/KernelTuner/kernel_tuner)　[CUDA Agent](https://arxiv.org/abs/2602.24286)

### B38-39　只留下提速成功的形状导致策略偏向激进改写

X38 → X39　·　已解决　·　本地待验证　·　硬前置，多形状均有真机记录

交每次实测的父版、形状、有效对和失败状态。

**检查**　按家族分组，保持、无收益、超时和错误都保留。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### X41.1　仿真覆盖太窄或与真机标签混用

X41 仿真到真机的迁移　·　已解决　·　本地待验证

用真实开发轨迹确定扰动范围，仿真、校准与盲测分区，记录模拟器假设。

**检查**　核对来源标签、形状族和硬件参数，模拟时间禁止填入实测。

[Accel-Sim](https://github.com/accel-sim/accel-sim-framework)　[Domain Randomization](https://arxiv.org/abs/1703.06907)　[INTACT-Zero](https://roboparty.github.io/INTACT-Zero/)

### X41.2　只拟合平均时间，前几名顺序却反了

X41 仿真到真机的迁移　·　已解决　·　本地待验证

在校准集拟合简单修正，新形状上检查排序和首选损失。

**检查**　并列、方向翻转和拒绝率一起报，排序差就只作候选生成。

[SciPy · Kendall τ](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kendalltau.html)　[scikit-learn · Ridge](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html)

### X41.3　仿真预习能否减少目标机试错

X41 仿真到真机的迁移　·　没解决　·　本地待验证

机器人迁移只是设计参考，没有给出 3060 上算子的校准误差界。

**检查**　等真机预算比较只用真机、仿真后冻结和仿真后校准，另列仿真成本。

[Accel-Sim](https://github.com/accel-sim/accel-sim-framework)　[INTACT-Zero](https://roboparty.github.io/INTACT-Zero/)　[Domain Randomization](https://arxiv.org/abs/1703.06907)

### B38-41　把最终真机测试集用于拟合模拟器

X38 → X41　·　已解决　·　本地待验证　·　硬前置，真实开发集已建立，评测集封存

只交开发轨迹用于校准，独立真机轨迹按族封存。

**检查**　模拟器参数锁定后检查校准与测试 ID 零交集。

[Accel-Sim](https://github.com/accel-sim/accel-sim-framework)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### X42.1　一条改写如何形成三个方向而不泄漏

X42 从同一改写学习三个方向　·　已解决　·　本地待验证

先按父轨迹分区，正向用前态与动作，逆向用前后差，提案只用前态和目标。

**检查**　核对三份样本来源一致，标签和后态从提案输入删除。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[open_solved_jepa](https://github.com/vanwayplus/open_solved_jepa)　[Res-JEPA](https://arxiv.org/abs/2612.30832)

### X42.2　同源反向样本跨区，或把猜测写成偏好赢家

X42 从同一改写学习三个方向　·　已解决　·　本地待验证

同一轨迹全部派生样本同分区，监督与偏好样本按真实依据分别标注。

**检查**　查重源 ID，平局与未实测候选不构造真机胜负对。

[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)　[Hugging Face · TRL DPO](https://huggingface.co/docs/trl/en/dpo_trainer)

### X42.3　同样的提速能否反推出唯一改动

X42 从同一改写学习三个方向　·　没解决　·　本地待验证

多个动作可产生相似变化，动作词轴也可能直接泄漏答案。

**检查**　允许动作集合与弃权，增加区分探针，正反方向从同一父版分别实跑。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[open_solved_jepa · 讨论 4](https://github.com/vanwayplus/open_solved_jepa/issues/4)　[Res-JEPA](https://arxiv.org/abs/2612.30832)

### B38-42　从配对计时回填动作样本时丢失真实方向

X38 → X42　·　已解决　·　本地待验证　·　硬前置，提供可重放的动作前后观测

交同父起点、目标、动作、结果、成本和硬件，先定义变化符号。

**检查**　正向和反向改动要求独立观测，不靠取负数生成反例。

[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)

### B41-42　仿真样本覆盖或稀释了真实标签

X41 → X42　·　已解决　·　本地待验证　·　按需采用，采用合成练习时先分清来源

交来源、校准修订和分区清单，按来源独立采样。

**检查**　确认与盲测只接收真实结果，缺真机记录不评迁移。

[Domain Randomization](https://arxiv.org/abs/1703.06907)　[scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)

### X43.1　生成器提出不合法或不能编译的改写

X43 按目标提出新实现　·　已解决　·　本地待验证

先从白名单模板和参数域生成，检查形状、数据类型与工作区，H7 后再隔离编译。

**检查**　每次新生成回 X35，保留拒绝、编译失败和原样保持。

H7　[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)　[OpenBMB · ForgeKernel](https://github.com/OpenBMB/ForgeKernel)　[RightNow-AI · autokernel](https://github.com/RightNow-AI/autokernel)

### X43.2　动作头只按目标词或手工标签作答

X43 按目标提出新实现　·　已解决　·　本地待验证

同目标配相反最优方向，固定起点改变目标，留出动作族，增加无前向损失对照。

**检查**　记录两个方向召回和保持率，删去候选名字再测。

[open_solved_jepa · 讨论 4](https://github.com/vanwayplus/open_solved_jepa/issues/4)　[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[scikit-learn · Ridge](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html)

### X43.3　共享头能否在新算子上提出比库更好的实现

X43 按目标提出新实现　·　没解决　·　本地待验证

逆向恢复与实际提案信息不同，公开任务成功不能推导本项目效果。

**检查**　比较独立头、共享头及删项对照，经数值、局部、整模三次复验。

[CUDA Agent](https://arxiv.org/abs/2602.24286)　[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)

### B39-43　提案只与弱的默认配置比较

X39 → X43　·　已解决　·　本地待验证　·　硬前置，固定同预算选优和搜索基线

交相同预算最强搜索器、可行动作菜单和保持基准。

**检查**　冻结基线后再生成提案，计入编译和搜索时间。

[Kernel Tuner](https://github.com/KernelTuner/kernel_tuner)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### B42-43　逆向头依赖未来观测，部署时拿不到这些字段

X42 → X43　·　没解决　·　本地待验证　·　硬前置，动作标签及合法改写前提已核实

提案入口仅允许前态与目标，逆向监督单独保管。

**检查**　删后态、换动作名并留出关系族，检查策略是否仍能选择。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[open_solved_jepa · 讨论 4](https://github.com/vanwayplus/open_solved_jepa/issues/4)

### X44.1　循环不断重试相同失败或超过时限

X44 闭环逐步修改　·　已解决　·　本地待验证

按父版和参数去重，记动作、耗时和恢复点，设置总步数与时间上限。

**检查**　注入重复动作和超时，检查能结束并返回最近合格版。

[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)　[Karpathy · autoresearch](https://github.com/karpathy/autoresearch)

### X44.2　把失败后切回原版统计为首次正确

X44 闭环逐步修改　·　已解决　·　本地待验证

分开登记首步、每步观察、主动保持、撤回与最终达标。

**检查**　按全部起点重算首次正确率、真实达标率和恢复费用。

[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X44.3　何时逐步重排比一次规划更省

X44 闭环逐步修改　·　没解决　·　本地待验证

反馈闭环可实现，重测开销与状态依赖决定优势。

**检查**　同总时限比较单次、每步和偏差触发三臂，另对照固定规则。

[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)　[Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)

### B43-44　第二步偷看了整条轨迹的结果

X43 → X44　·　已解决　·　本地待验证　·　硬前置，已有首步提案及留出任务

交第一步封存建议与观察权限，按步解锁反馈。

**检查**　每步检查选择时间早于结果，最后核对总成本。

[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### X45.1　失败只剩报错文本，无法重现

X45 区分回退、修复与学习　·　已解决　·　本地待验证

保存输入、精度、布局、种子和编译配置，尽量缩小失败形状。

**检查**　最小例与原例均能复现，区分数值、资源、超时和编译失败。

[Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)　[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)　[NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)

### X45.2　只回退或重复运行被称为修复

X45 区分回退、修复与学习　·　已解决　·　本地待验证

同快照分原样重试、回退和单项改正，固定区分探针。

**检查**　修复必须重新过 X35、局部和 X38 及旧形状回归，回退只记恢复。

[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　[NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)　[CheckList](https://github.com/marcotcr/checklist)

### X45.3　修复一次后是否真正学会避免同类错误

X45 区分回退、修复与学习　·　没解决　·　本地待验证

补丁可消除当前失败，却无法证明策略获得可迁移经验。

**检查**　比较有历史与无历史组对未见故障变体的首犯率，保留全新故障对照。

[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　[CUDA Agent](https://arxiv.org/abs/2602.24286)

### B44-45　只有最终回退状态，错误现场已被覆盖

X44 → X45　·　已解决　·　本地待验证　·　硬前置，有逐步观测与可回退的失败快照

失败时先存输入、构建、动作、异常和最后合格快照。

**检查**　单独复现故障，不能复现时保留未定位。

[Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### X46.1　共享策略和独立策略参数量、调用量不公平

X46 跨算子共享与状态交互　·　已解决　·　本地待验证

比较全共享、共享主干分头、同总参数独立版，核对共享梯度冲突。

**检查**　记录有效参数、活跃次数、每个算子族最差成绩。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[PCGrad](https://arxiv.org/abs/2001.06782)　[PyTorch · ModuleList](https://docs.pytorch.org/docs/2.16/generated/torch.nn.ModuleList.html)

### X46.2　多目标策略只响应目标文字，不读状态

X46 跨算子共享与状态交互　·　已解决　·　本地待验证

用状态、目标及交互项做对照，固定目标换状态、固定状态换目标、再做无关扰动。

**检查**　同一模型覆盖多个真实目标，方向、保持及无关扰动分别计分。

[scikit-learn · Ridge](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html)　[CheckList](https://github.com/marcotcr/checklist)　[Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)

### X46.3　共享是否会给新的算子族带来负迁移

X46 跨算子共享与状态交互　·　没解决　·　本地待验证

视觉控制和多场景 CUDA 研究只能提供对照设计。

**检查**　整族留出后与独立策略同预算复测，受损族保留专用策略并送 X40。

[孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　[Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)　[NVIDIA · SOL-ExecBench](https://github.com/NVIDIA/sol-execbench)

### B43-46　同一实现的变体横跨多个名义算子族

X43 → X46　·　已解决　·　本地待验证　·　硬前置，多个算子族均有合法候选

交算子依赖谱系、候选合法域和未见家族名单。

**检查**　按真实父实现查交集，同源模板合并成一族。

[Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)

### B45-46　记住特定补丁被判断为跨族修复

X45 → X46　·　没解决　·　本地待验证　·　按需采用，另测恢复能力是否共享时纳入

交故障机制和修复前后样本，隐藏原名字和动作 ID。

**检查**　在新形状、新族和新机制上分别测首犯率，无提升不共享。

[CUDA Agent](https://arxiv.org/abs/2602.24286)　[CheckList](https://github.com/marcotcr/checklist)

### X40.1　形状留出被误报为跨模型迁移

X40 独立盲测与跨模型准入　·　已解决　·　本地待验证

形状、算子族、模型和设备分别编号留出，锁定策略后独立实跑。

**检查**　没有第二模型只报形状迁移，失败计入全体起点。

H8　[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)　[NVIDIA · SOL-ExecBench](https://github.com/NVIDIA/sol-execbench)　[scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　[FlashInfer-Bench](https://github.com/flashinfer-ai/flashinfer-bench)

### X40.2　通过某组后默认替换所有负载

X40 独立盲测与跨模型准入　·　已解决　·　本地待验证

记录允许的模型修订、精度、设备和形状域，H8 后有限启用。

**检查**　重放支持域内和域外请求，域外或超限自动选参考路径。

H8　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)

### X40.3　相同策略能否跨架构和模型持续获益

X40 独立盲测与跨模型准入　·　没解决　·　本地待验证

公开多场景结果无法代替未见模型与目标设备的独立确认。

**检查**　分别报告每个留出族的质量、整模收益与最差退步，证据不足不扩大范围。

H8　[Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)　[CUDA Agent](https://arxiv.org/abs/2602.24286)　[NVIDIA · SOL-ExecBench](https://github.com/NVIDIA/sol-execbench)

### B39-40　盲测前继续调排序器，或跳过已经采用的分支

X39 → X40　·　已解决　·　本地待验证　·　硬前置，锁定策略，留出形状与另一模型

交冻结策略、最强简单基线、选用分支清单和封存负载。

**检查**　先核对所有已选分支已结束，盲测后 H8 决定适用范围。

H8　[Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)　[LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)

### B43-40　选了直接生成路径却只提交成功生成的实现

X43 → X40　·　已解决　·　本地待验证　·　按需采用，用直接提案策略时在盲测前锁定

交封存生成器、所有起点和拒绝记录。

**检查**　独立重生成与验算，计入无效候选率。

H8　[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)

### B44-40　逐步策略有额外观测和时间特权

X44 → X40　·　已解决　·　本地待验证　·　按需采用，采用逐步复测策略时纳入

交每步反馈范围、最大步数、时间上限和停止规则。

**检查**　盲测按全部起点计算净收益，不只计最后一次执行。

H8　[MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　[PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)

### B45-40　把成功退回当作成功修好

X45 → X40　·　已解决　·　本地待验证　·　按需采用，采用修复策略时纳入

交首次错误、重试、回滚、修复和复发的互斥或时序标记。

**检查**　独立复验真正修复的数值和性能，恢复与提速分列。

H8　[CheckList](https://github.com/marcotcr/checklist)　[scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)

### B46-40　平均收益掩盖未见族的严重回退

X46 → X40　·　没解决　·　本地待验证　·　按需采用，采用共享版本时复查范围与最差退步

交共享适用域、分族基线、最差退步和独立备选。

**检查**　留整族与第二模型复测，H8 只批准通过的范围。

H8　[Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)　[NVIDIA · SOL-ExecBench](https://github.com/NVIDIA/sol-execbench)

## 来源与适用范围

- [LiquidAI · 350M Base](https://huggingface.co/LiquidAI/LFM2.5-350M-Base)　权重与使用范围以模型卡为准，另核分词器。

- [LiquidAI · config.json](https://huggingface.co/LiquidAI/LFM2.5-350M-Base/raw/main/config.json)　16 层混合结构、1024 维、SwiGLU。实际矩阵形状需读权重。

- [Transformers · LFM2 源码](https://github.com/huggingface/transformers/blob/main/src/transformers/models/lfm2/modeling_lfm2.py)　按所装版本复核短卷积、注意力和缓存分支。

- [Hugging Face Hub · revision](https://huggingface.co/docs/huggingface_hub/en/guides/download)　按修订下载或定位本机快照。

- [PyTorch · 可复现性](https://docs.pytorch.org/docs/2.16/notes/randomness.html)　固定随机源和确定性设置，跨版本跨设备仍须实测。

- [Accelerate · Checkpoint](https://huggingface.co/docs/accelerate/en/usage_guides/checkpoint)　保存与恢复训练状态，自定义状态需登记。

- [PEFT · LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)　默认 A 随机、B 零初始化。可作为低秩基线。

- [PyTorch · Module](https://docs.pytorch.org/docs/2.16/generated/torch.nn.Module.html)　前向钩子、参数枚举、状态字典与冻结。

- [PyTorch · AMP](https://docs.pytorch.org/docs/2.16/notes/amp_examples.html)　梯度缩放、反缩放与跳步处理。

- [PyTorch · gradcheck](https://docs.pytorch.org/docs/2.16/generated/torch.autograd.gradcheck.gradcheck.html)　小型可微算子的数值梯度检查，优先双精度。

- [PyTorch · CUDA 语义](https://docs.pytorch.org/docs/2.16/notes/cuda.html)　流、同步、显存分配与缓存。

- [scikit-learn · GroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html)　组不跨折。概念族仍须先标注。

- [Google Research · deduplicate-text-datasets](https://github.com/google-research/deduplicate-text-datasets)　精确子串和近似文本去重，无法排除全部语义复述。

- [scikit-learn · 概率校准](https://scikit-learn.org/stable/modules/calibration.html)　校准曲线与独立校准集。

- [EleutherAI · lm-eval](https://github.com/EleutherAI/lm-evaluation-harness)　可配置评测任务、统一打分及样本输出。

- [Language Models Know What They Know](https://arxiv.org/abs/2207.05221)　研究 · 估计模型答对概率，校准未必跨任务保持。

- [HotpotQA](https://hotpotqa.github.io/)　数据 · 多跳证据句和问题样式。公开题只做开发参考。

- [TutorialBank](https://aclanthology.org/P18-1057/)　数据 · 先修关系与学习资料示例，按领域重建依赖。

- [SciPy · bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html)　按配对索引重采样，独立单位须自行选定。

- [LLM-JEPA](https://arxiv.org/abs/2509.14252)　研究 · 在文本训练中加入表征预测目标。

- [Meta · I-JEPA](https://github.com/facebookresearch/ijepa)　视觉代码 · 目标编码器、掩码和预测器参考。

- [LeJEPA · SIGReg](https://arxiv.org/abs/2511.08544)　研究 · 通过投影分布约束抑制坍塌，文本收益需实测。

- [INTACT-Zero](https://roboparty.github.io/INTACT-Zero/)　演示 · 机器人的仿真到现实测试。约 1800 万指参数量。

- [open_solved_jepa](https://github.com/vanwayplus/open_solved_jepa)　独立复现 · 学习动作反推和目标控制设计，非作者原实现。

- [open_solved_jepa · 讨论 4](https://github.com/vanwayplus/open_solved_jepa/issues/4)　质疑 · 词轴提示及前向损失归因。仅用于设计反例。

- [Res-JEPA](https://arxiv.org/abs/2612.30832)　研究 · 预测动作造成的潜状态变化。原任务为物理建模。

- [ER-JEPA](https://arxiv.org/abs/2609.36952)　研究 · 回放与语言表征训练，需要等预算消融。

- [Optuna · Hyperband](https://optuna.readthedocs.io/en/stable/reference/generated/optuna.pruners.HyperbandPruner.html)　分配试验资源与剪枝，无法知道被删候选的最终成绩。

- [MLflow Tracking](https://mlflow.org/docs/latest/ml/tracking/)　记录参数、指标、运行号和制品。盲集权限另管。

- [Net2Net](https://arxiv.org/abs/1511.05641)　研究 · 在满足算子假设下保函数增宽、加深。

- [Avalanche](https://github.com/ContinualAI/avalanche)　持续学习框架 · 任务流、回放、评价。语言任务需适配。

- [PCGrad](https://arxiv.org/abs/2001.06782)　研究 · 检查多任务梯度冲突及投影处理。

- [Stanford · pyvene](https://github.com/stanfordnlp/pyvene)　表征交换与干预，LFM2 须校验层映射。

- [Stanford · KernelBench](https://github.com/ScalingIntelligence/KernelBench)　提供参考算子和正确性、速度比较脚手架。

- [NVIDIA · Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html)　内存、共享内存竞争、同步等检查，无法证明所有并发路径正确。

- [PyTorch Profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)　按算子查看形状、内存及执行轨迹。

- [NVIDIA · Nsight Systems](https://docs.nvidia.com/nsight-systems/UserGuide/index.html)　CPU 与 GPU 时间线、提交、空闲和重叠。

- [NVIDIA · Nsight Compute](https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html)　内核计数器、访存与占用分析，依赖权限和支持。

- [NVIDIA · CUTLASS](https://github.com/NVIDIA/cutlass)　CUDA 矩阵乘、分块及融合模板。按目标架构选实例。

- [TorchAO](https://github.com/pytorch/ao)　量化配置与低比特内核，按版本检查设备和布局。

- [Triton · 矩阵乘教程](https://triton-lang.org/main/getting-started/tutorials/03-matrix-multiplication.html)　分块、尾块保护、内存访问和融合示例。

- [Triton · autotune](https://triton-lang.org/main/python-api/generated/triton.autotune.html)　按键评测候选配置，重复调用前处理可变状态。

- [Ansor](https://arxiv.org/abs/2006.06762)　研究 · 搜索、代价模型与程序调优思路。

- [Karpathy · autoresearch](https://github.com/karpathy/autoresearch)　单卡固定时限试验和保留、撤销流程，原脚本有特定设备要求。

- [Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)　研究 · 归档、选择及迭代改进编程智能体。

- [Optuna · Study](https://optuna.readthedocs.io/en/stable/tutorial/10_key_features/001_first.html)　可复用的优化试验和目标函数接口。

- [Python · graphlib](https://docs.python.org/3/library/graphlib.html)　对硬前置做拓扑排序并检查环，重试边另存。

- [SciPy · Kendall τ](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kendalltau.html)　候选排序一致性，含并列处理。

- [SciPy · 正交 Procrustes](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.orthogonal_procrustes.html)　在等维配对锚点上拟合正交对齐。

- [NumPy · SVD](https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html)　计算奇异值谱，中心化和归一化口径自行锁定。

- [PyTorch · assert_close](https://docs.pytorch.org/docs/2.16/testing.html)　按元素检查绝对及相对误差、形状和类型。

- [NVIDIA · nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html)　记录驱动、负载、温度和功耗。部分字段可能不可用。

- [DVC](https://doc.dvc.org/start)　数据版本、依赖与可重放流水线。

- [CheckList](https://github.com/marcotcr/checklist)　最小功能、输入不变性和方向性行为测试。

- [Teacher-Student Curriculum Learning](https://arxiv.org/abs/1707.00183)　研究 · 用学习进展选任务，仍需评估选择代价。

- [Vowpal Wabbit · Contextual Bandits](https://vowpalwabbit.org/docs/vowpal_wabbit/python/latest/tutorials/python_Contextual_bandits_and_Vowpal_Wabbit.html)　状态、动作、成本与选中概率的记录和策略学习。

- [Domain Randomization](https://arxiv.org/abs/1703.06907)　研究 · 仿真环境随机化，原证据在视觉迁移。

- [Semantic Uncertainty](https://arxiv.org/abs/2302.09664)　研究 · 按答案语义分组估计不确定性。

- [The JEPA Paradox in Language](https://arxiv.org/abs/2607.23531)　研究 · 语言多解和几何目标的局限。

- [Hugging Face · TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)　文本监督微调与训练目标掩码，先核对模板和样本。

- [Dynamically Expandable Networks](https://arxiv.org/abs/1708.01547)　研究 · 选择性重训与动态增容，需重新验证语言模型。

- [RightNow-AI · autokernel](https://github.com/RightNow-AI/autokernel)　自动寻找模型热点、尝试 Triton 实现的参考仓库。

- [OpenBMB · ForgeKernel](https://github.com/OpenBMB/ForgeKernel)　算子研发工作流参考，设备和后端适用性需复核。

- [NVIDIA · Kernel Design Agents](https://nvlabs.github.io/kda/)　项目 · 分析、生成、正确性和性能反馈。

- [CUDA Agent](https://arxiv.org/abs/2602.24286)　研究 · 面向 CUDA 生成的训练与执行反馈。

- [PyTorch · add_param_group](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.add_param_group.html)　向现有优化器登记新参数。旧张量变形需另迁移。

- [PyTorch · detach](https://docs.pytorch.org/docs/2.16/generated/torch.Tensor.detach.html)　截断梯度。共享存储时仍要防止原位修改。

- [TorchData · StatefulDataLoader](https://meta-pytorch.org/data/main/stateful_dataloader_tutorial.html)　保存数据游标和工作进程状态，按安装版本核对支持。

- [LangGraph · interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)　暂停与恢复。权限、身份、审批内容须另行落实。

- [PyTorch · CrossEntropyLoss](https://docs.pytorch.org/docs/2.16/generated/torch.nn.CrossEntropyLoss.html)　类别目标和 ignore_index，注意丢弃位置及归一化。

- [scikit-learn · TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)　按时间前后拆分，轨迹族隔离需另加。

- [Hopping Too Late](https://aclanthology.org/2024.emnlp-main.781/)　研究 · 检查两跳中间实体和读出时机。

- [MT-Bench · LLM 评委](https://arxiv.org/abs/2306.05685)　研究 · 位置和长度等判断偏差，需盲校准。

- [scikit-learn · 评测指标](https://scikit-learn.org/stable/modules/model_evaluation.html)　混淆矩阵、精确率、召回率和误差指标。

- [scikit-learn · Ridge](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html)　带正则的线性基线。

- [Optuna · GridSampler](https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.GridSampler.html)　有限网格枚举，记录实际完成的试验。

- [PyTorch · CUDA Event](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.Event.html)　设备事件和耗时，跨流依赖另核。

- [PyTorch · 优化器状态字典](https://docs.pytorch.org/docs/2.16/generated/torch.optim.Optimizer.state_dict.html)　按参数组和顺序对应状态，恢复前核对参数身份。

- [PyTorch · ModuleList](https://docs.pytorch.org/docs/2.16/generated/torch.nn.ModuleList.html)　让动态添加的模块参与参数遍历和存档。

- [Gradient Episodic Memory](https://arxiv.org/abs/1706.08840)　研究 · 跨任务成绩矩阵、前向和后向迁移。

- [Maintaining Plasticity](https://arxiv.org/abs/2306.13812)　研究 · 持续训练中后续学习能力退化与干预。

- [孙俊涵等 · SADL](https://arxiv.org/abs/2611.21596)　研究 · 分开检查编码器与投影，按需约束编码器。

- [孙俊涵等 · INTACT](https://arxiv.org/abs/2607.26056)　研究 · 从局部变化和未来目标共用动作映射。视觉控制证据。

- [MIT · SEAL](https://arxiv.org/abs/2506.10943)　研究 · 通过试训后收益筛选自生成学习内容。

- [Lessons from Two-Hop Latent Reasoning](https://arxiv.org/abs/2411.16353)　研究 · 分离单步掌握与隐式组合。

- [Semantic Tube Prediction](https://proceedings.mlr.press/v306/huang26s.html)　研究 · 语言训练中预测语义轨迹的备选对照。

- [Accel-Sim](https://github.com/accel-sim/accel-sim-framework)　GPU 模拟框架。需本机校准，支持的架构与模型有边界。

- [Docker · 资源限制](https://docs.docker.com/engine/containers/resource_constraints/)　常规进程配额。不能代替不可信代码隔离或限制所有显存。

- [PyTorch · max_memory_allocated](https://docs.pytorch.org/docs/2.16/generated/torch.cuda.memory.max_memory_allocated.html)　测量张量峰值显存，另查驱动与非框架开销。

- [NVIDIA · 异步执行](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)　CUDA 流、事件及显式依赖。

- [PyTorch · isfinite](https://docs.pytorch.org/docs/2.16/generated/torch.isfinite.html)　按元素检出 NaN 和无穷值。

- [PyTorch · 保存与加载](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html)　保存模型和优化器状态，独立恢复并复查。

- [Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)　独立评测任务、评分与评测日志。

- [Hugging Face · TRL DPO](https://huggingface.co/docs/trl/en/dpo_trainer)　偏好对训练，标签来源与有效性须独立核查。

- [PyTorch · Optim](https://docs.pytorch.org/docs/2.16/optim.html)　分组学习率、调度器和优化器状态。

- [NVIDIA · SOL-ExecBench](https://github.com/NVIDIA/sol-execbench)　现实深度学习算子任务和数值参考。目标机另测。

- [Meta · KernelBench-Verified](https://github.com/facebookresearch/kernel_bench_verified)　加强候选内核校验并提供实际基线。

- [Kernel Tuner](https://github.com/KernelTuner/kernel_tuner)　按配置空间自动搜索、验证和对比内核。

- [Don’t Hallucinate, Abstain](https://arxiv.org/abs/2402.00367)　研究 · 用多模型协作发现知识缺口与拒答信号。

- [TemporalWiki](https://arxiv.org/abs/2204.14211)　研究 · 版本化语料与时变事实评测。

- [scikit-learn · 数据泄漏](https://scikit-learn.org/stable/common_pitfalls.html)　先划分再拟合转换器，避免训练接触测试信息。

- [PyTorch · Autograd](https://docs.pytorch.org/docs/2.16/notes/autograd.html)　冻结叶参数、梯度模式和反向图的区别。

- [Transformers · 缓存](https://huggingface.co/docs/transformers/en/cache_explanation)　标准 KV 缓存及位置处理。混合卷积须对照 LFM2 源码。

- [Prototypical Networks](https://arxiv.org/abs/1703.05175)　研究 · 以类别原型表示少样本类别。

- [PyTorch · ReduceLROnPlateau](https://docs.pytorch.org/docs/2.16/generated/torch.optim.lr_scheduler.ReduceLROnPlateau.html)　根据验证指标停滞调整学习率。

- [PyTorch Benchmark](https://docs.pytorch.org/tutorials/recipes/recipes/benchmark.html)　预热、重复、同步与公平计时。

- [NVIDIA · cuBLAS](https://docs.nvidia.com/cuda/cublas/index.html)　矩阵乘、布局和算法接口。量化路径需复核支持范围。

- [Multi-Scenario CUDA Kernels](https://arxiv.org/abs/2603.07169)　研究 · 在多种工作负载下优化 CUDA 内核。

- [Hypothesis](https://hypothesis.readthedocs.io/en/latest/quickstart.html)　基于性质生成输入并缩小失败样例。

- [NVIDIA · Compute Capabilities](https://docs.nvidia.com/cuda/cuda-programming-guide/05-appendices/compute-capabilities.html)　核对目标架构指令特性，仍要看编译器和实际运行。

- [Cactus · a53f0ce4 复核档案](https://jepa-research-350m.workspace-725597.chatgpt.site/cactus-report.md)　本看板已有源码差异和作者测试记录。M4 Pro 上的 Gemma 不代表本机。

- [Google · LangExtract](https://github.com/google/langextract)　把抽取字段定位到原文。仍需审核正确性。

- [Ragas · 测试集生成](https://docs.ragas.io/en/stable/concepts/test_data_generation/rag/)　由文档图合成单跳和多跳候选题。

- [SEA](https://arxiv.org/abs/2503.23361)　研究 · 沿相关事实扩展错例搜索。

- [Automated Capability Discovery](https://arxiv.org/abs/2502.07577)　研究 · 用生成、评测与归档发现能力边界。

- [SENATOR](https://arxiv.org/abs/2505.07184)　研究 · 沿知识图定位和修复薄弱领域。

- [RKI](https://arxiv.org/abs/2610.36811)　研究 · 同一弱项在不同状态下可以选择不同补救措施。

- [Successive Capacity Growth](https://arxiv.org/abs/2608.27367)　研究 · JEPA 视觉编码器的逐步试扩与回滚，语言主干另测。

- [Gate-Zero Growth](https://arxiv.org/abs/2607.14571)　研究 · 零门控插入新分支时保持原函数。

- [GradMax](https://arxiv.org/abs/2201.05125)　研究 · 用梯度和奇异值分解初始化新增单元。

- [Growing Tiny Networks](https://arxiv.org/abs/2405.19816)　研究 · 从反向信号估计表达瓶颈与候选增量。

- [Learn to Grow](https://arxiv.org/abs/1904.00310)　研究 · 逐层复用、适配或新增的结构搜索。

- [LACE](https://arxiv.org/abs/2603.28611)　研究 · 相对历史损失的偏离可作为扩容提名信号。

- [Subspace Activation Patching](https://arxiv.org/abs/2311.17030)　研究 · 子空间干预可能导致错误的机制解释。

- [Activation Patching 最佳实践](https://arxiv.org/abs/2309.16042)　研究 · 污染手段与计量指标能改变因果定位。

- [Kornblith 等 · CKA](https://proceedings.mlr.press/v97/kornblith19a.html)　研究 · 比较成对样本的表征几何，不能独立判定任务因果。

- [LiquidAI · 350M GGUF](https://huggingface.co/LiquidAI/LFM2.5-350M-GGUF)　量化推理范例，模型卡指向 350M。不可将其直接当作已锁定的 Base 权重。

- [GitHub · 部署审批](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)　可参考必需复核者和禁止自批的配置，取决于仓库权限与部署条件。

- [FlashInfer-Bench](https://github.com/flashinfer-ai/flashinfer-bench)　真实工作负载和参考内核，可用来检验形状覆盖。运行环境与实际推理图另行核对。

- [Accelerate · Gradient accumulation](https://huggingface.co/docs/accelerate/en/usage_guides/gradient_accumulation)　按有效标签总数归一变长批次。

- [PyTorch · Checkpoint](https://docs.pytorch.org/docs/2.16/utils/checkpoint.html)　重算与原前向的全局状态差异可能引起梯度错误。

- [SciPy · power](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.power.html)　基于模拟估算检验功效，需自行定义题簇与停止规则。

- [PyTorch · Custom operators](https://docs.pytorch.org/tutorials/advanced/python_custom_ops.html)　注册反向后另用梯度检查验证数学正确性。

- [PyTorch · StepLR](https://docs.pytorch.org/docs/2.16/generated/torch.optim.lr_scheduler.StepLR.html)　按参数组检查当前学习率。

- [Dwork 等 · Generalization in Adaptive Data Analysis and Holdout Reuse](https://arxiv.org/abs/1506.02629)　重复反馈造成自适应过拟合。

- [PyTorch · Recompilation](https://docs.pytorch.org/docs/2.16/user_guide/torch_compiler/torch.compiler_troubleshooting.html)　输入形状变化可能触发重新编译。

- [MQuAKE](https://aclanthology.org/2023.emnlp-main.971/)　用多跳问题检查事实编辑的连带影响。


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
