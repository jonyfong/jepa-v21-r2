# Cactus INT4 MLP 如何用于 LFM2.5-350M 的算子研发训练

**证据审计与数据说明 · 2026-12-23 · 1.0**

[指定提交 a53f0ce4](https://github.com/jonyfong/cactus/commit/a53f0ce487a1c6ac4b9745d48e10a702330297dc) · [与父提交的差异](https://github.com/jonyfong/cactus/compare/b338aebea5d97df0b0de55caead0d01c45584c63...a53f0ce487a1c6ac4b9745d48e10a702330297dc) · [目标模型配置](https://huggingface.co/LiquidAI/LFM2.5-350M-Base/blob/defd34ca40fa6913bfb473a2efa4bb484717744b/config.json) · [对应 LFM2 实现](https://github.com/huggingface/transformers/blob/bdc85cb85c8772d37aa29ce447860b44d7fad6ef/src/transformers/models/lfm2/modeling_lfm2.py#L134-L151)

## 先给执行者的结论

最值得学习的是**用数学约束决定如何分工，再用整模实验决定是否保留**。第一阶段切出来的中间通道，是 gate 和 up 的输出轴，却是 down 的归约轴。这个角色转换同时决定能否独立写回，是否需要跨工人归并，以及何时才能知道全行量化尺度。

- 先继承两阶段的数据依赖、单项回退、分组点积参考和失败归档。迁移 LFM 时保留 SiLU。
- 重新确定分块和工作尺度。按目标配置推算，F 为 4608，单行量化小于 Cactus 普通逐元素并行门槛。原作者的整行内联优化在此处可能已经没有可消除的分派。
- 训练数据用于教模型提出候选、检查数学和设计对照。要训练真实设备上的速度排序器，还需要目标机的成对计时。当前 RTX 3060 Laptop 实测条数为 **0**。

## 1　实验历史如何读

[主提交](https://github.com/jonyfong/cactus/commit/a53f0ce487a1c6ac4b9745d48e10a702330297dc) 是 2026-05-04 的一次合入。其说明中有十段迭代叙述。以下 R 编号是资料中的定位符，十段共用一个 Git SHA。所给 fork 上合入版与 [直接父提交 b338aebe](https://github.com/jonyfong/cactus/commit/b338aebea5d97df0b0de55caead0d01c45584c63) 的比较涉及 7 个文件，新增 332 行、删除 2 行。说明中的 +373 和 +306 属于中间版本。

**作者报告的 Gemma-4 E2B INT4、Apple M4 Pro、256 token 解码窗口**。有同段开关数值的只有四段，单位均为整模 tok/s。百分比照录作者口径。区间没有提供逐次配对和分布。

| 段落 | 主要改动 | 关闭 | 开启 | 作者报告 | 训练时如何使用 |
|---|---|---:|---:|---:|---|
| R01 | 单次分派、局部 h 尺度、down 切 K | 37 | 44 | +19% | 学习减少等待，同时标注量化定义改变 |
| R02 | 两阶段、全行 h 尺度、down 切 N | 37 | 45–46 | +22% 至 +24% | 学习整体方案，不拆出纯缓存或纯尺度收益 |
| R04 | 修正 tanh 并内联对齐算术 | 35–36 | 43–45，中位 44 | +22% 至 +26% | 对照本段，保留不同基线 |
| R06 | 三处镜像改回规范调用 | 36 | 42–43 | +17% 至 +19% | 记录可维护性和调度成本权衡 |

R03 恢复通用 GEMV，复述 45–46。R05 清理分支，复述 43–45。这两处没有新增关闭对照。R07 单独恢复 h 量化内联，R08 精简注释，R09 更名开关。这三处没有独立吞吐结果。R10 记录暖态工作区分配约 1–3 微秒，吞吐约 **44–45 tok/s**，沿用同一实验文境。该段没有重述窗口、未提供新关闭值，因而数据保留空值。不能取 35、36 或 37 与 45 拼出“最终提升”。

R02 的 45–46 早于 R04 的数学修正。若按最高吞吐把 R02 直接排在所有后续实现之前，模型会学到一个不可靠的优化准则。正确做法是先确定同一数学和验收范围，再比较同条件计时。R06 对量化镜像的约 1 tok/s 差异也明确提到噪声。后续保留该实现并没有补齐它的独立计时证据。

资料范围为指定 GitHub fork 的提交说明、固定版本源码与测试、相邻及相关提交。上游 PR #617 独立讨论未能取回。对指定 fork 的这个 SHA 查询 push 和 pull_request 均未返回工作流，不能据此判断上游 CI。没有取得逐轮原始日志、完整基准命令和方差。本包没有在 M4 Pro 或 RTX 3060 上重新跑基准，没有实际训练模型，也没有修改原仓库。

## 2　沿源码核对融合边界

| 位置 | 核对结果 | 对算子研发模型的训练要求 |
|---|---|---|
| [父版稠密图](https://github.com/jonyfong/cactus/blob/b338aebea5d97df0b0de55caead0d01c45584c63/cactus/models/gemma4/model_gemma4.cpp#L313-L319) 和 [新入口](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/models/gemma4/model_gemma4.cpp#L313-L338) | Gemma 稠密路径把三投影、GeLU 与乘法折到一个图节点。MoE 另有入口。禁用变量在首次调用时读取，首字符为 0 时不禁用。 | 两个独立进程分别清除或设置 CACTUS_DISABLE_DENSE_MLP_FUSED=1，同时记录真实节点，排除双方都未进入候选。 |
| [构图](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/graph/graph_builder.cpp#L358-L381) 和 [执行检查](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/graph/graph_ops_nn.cpp#L548-L589) | 构图保留前导维。执行侧查 FP16 输入、三权重类型、共同正组长、尺寸和 128 行约束。入口筛查更宽。 | 不匹配时要在进入专用核前选择兼容路径。规范输入下可执行多行，长提示仍需与[一般 GEMM 分派](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/kernel/kernel_matmul.cpp#L842-L862)对照。 |
| [第一阶段](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/graph/graph_ops_nn.cpp#L650-L671) | 量化 x 后按中间输出区间取权重，依次做 gate、GeLU、up、乘积，写入互不重叠的 FP16 h。 | 使用原激活合同，同一 tile 的 gate/up 工作区可以短时复用。避免假定原图重复量化，因为[普通路径有缓存](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/graph/graph_ops_nn.cpp#L39-L70)。 |
| [阶段交界与输出](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/graph/graph_ops_nn.cpp#L673-L687) | 全行 h 完成后求最大绝对值，定一个激活尺度并量化。down 每个输出块扫完整 K，直接写各自的 y。 | 图级融合仍有完成依赖。后端可采用多个有序 kernel。 |
| [区间微核](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/kernel/kernel_matmul.cpp#L647-L744) 与 [普通 GEMV](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/kernel/kernel_matmul.cpp#L513-L645) | 32 个四元块等于 128 个输出。区间内优先一次处理两个四元块，尾部仍写完整的 4 个输出。普通 GEMV 主体同父版。 | 不能把“单块尾部”解释成已支持任意非四对齐输出。 |
| [工人分派](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/graph/graph_ops_nn.cpp#L638-L661) 和 [线程池](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/kernel/kernel_utils.h#L379-L413) | 每阶段使用独立原子计数器。并发上限是池容量与任务数中较小者。调用线程参加，其他逻辑任务入池。 | fetch_add 分配工作，完成信号保证可读。两者不能互相替代。 |

若 x 的宽度为 H，中间宽度为 F，gate/up 的矩阵为 [F,H]，down 为 [H,F]。R01 的每个工人只消费自己生成的一部分 h，需要对同一最终输出归并。W 个工人保留长度 H 的 FP32 部分和，逻辑开销为 4WH 字节。R02 改成整行 h 加独占输出，消除了这份合并，却为 h 保留约 3F 字节，并需要每个工作槽约 512 字节的局部 FP16 缓冲。两种安排各有成本。

## 3　数学一致性是独立验收项

### 量化与打包

[转换器](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/python/src/tensor_io.py#L287-L323) 采用每组 32 个 K 元素，四行交错，INT4 权重分组尺度按最大绝对值除以 7 后取下限，落盘转 FP16。[打包](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/python/src/tensor_io.py#L94-L111) 前先交错，每 32 个交错值的前 16 个进低半字节，后 16 个进高半字节。[解包](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/kernel/kernel_utils.h#L175-L179) 做符号扩展。运行时 x 和 h 的动态激活尺度各为 max(maxabs/127, 1e-10)，并不与文件中每组的权重尺度混用。

对输出行 n，先算每组的 INT32 点积 d[n,g]，FP32 累加 d[n,g] × s_w[n,g]，再乘该行输入的共享尺度 s_a，最后转 FP16。逐片激活尺度则要在归并前作用到对应片。强行改变乘加次序或舍入点，即使实数表达式相等，低精度结果也可能变化。

### 激活近似和舍入

- [相关修正 #565](https://github.com/jonyfong/cactus/commit/f2385f31a432d4668a9aa54275a3ad116a5a5ca5) 记录较早的 Padé 近似及对规范 tanh 的修正。[当前实现](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/kernel/kernel_utils.h#L111-L146) 在 ±9 处截断，以 u=x² 写成 xP₆(u)/Q₃(u)。按 x 次数是 13/6。主提交 R04 纠正融合路径中再次出现的数学偏离。早期手工双向量 tanh 也曾撤回，M3 的元素吞吐不能并入 M4 Pro 的解码数据。
- [tanh 单测](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/tests/test_kernel.cpp#L479-L492) 逐通道对照 20001 个输入和 1e-5 绝对容差。[基础 INT4 单测](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/tests/test_kernel.cpp#L333-L428) 覆盖 M=1、5，K=128，N=8，G=32，最大绝对误差要求小于 0.1。这些局部标准不能替代端到端验收。
- [内联量化](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/graph/graph_ops_nn.cpp#L521-L544) 和 [规范量化](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/kernel/kernel_quants.cpp#L159-L195) 都在向量部分使用 [FCVTNS](https://arm-software.github.io/acle/neon_intrinsics/advsimd.html#vcvtnq_s32_f32) 的[半整数选偶](https://www.scs.stanford.edu/~zyedidia/arm64/fcvtns_advsimd.html)，而 [标量 round/lround](https://en.cppreference.com/w/cpp/numeric/math/round.html) 将半整数向远离零的方向舍入。普通实现会在[每段](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/kernel/kernel_utils.h#L540-L570)各自处理尾部。下表 P5 说明为什么仍需主动反测逐位一致性。它没有证明作者真实样本发生错误。

### 独立算例的实跑结果

用随包 Python 标量参考复算，无需网络、模型或 GPU。使用可精确表示的测试值或实数近似，不模拟设备全部 FP16、FMA、缓存和并发行为。

| 算例 | 观测 | 可支持的判断 |
|---|---|---|
| P1 | 1536 个有符号值打包为 768 字节，正确还原零差异，故意按普通相邻对解包错 1425 个 | 两个 4 位值的字节关系不能替代地址合同 |
| P2 | N=12，K=128，按 N 独占与按 K 正确归并都吻合。故意只留末片则 12 个输出全错 | 给调度器负例，说明覆盖写丢失贡献 |
| P3 | 组长 64，唯一非零项位于 48，完整和为 1，固定仅读 32 项结果为 0 | 特化验收需查组长，不能仅查整除 |
| P4 | 小块全 0.25，另块含 127。整体量化将 0.25 编成 0，局部量化编成 127 | 两种尺度不等价。实际整模优劣待测 |
| P5 | 12288 元素分 2457、2457、2457、2457、2460，尺度为 1。位置 2456 与 12287 的 ±0.5 从整行的 0、0 变为分段的 1、−1 | 把分片边界纳入舍入测试 |
| P6 | 在 [-10,10] 以 0.001 步长复算旧式，最大绝对误差约 0.02352 | 旧式会违反上述 tanh 局部门槛 |
| P7 | gate=−2，up=1，SiLU 与 tanh 形式 GeLU 差约 0.19300 | 更换激活会改变目标函数 |
| P8 | 推算 F=4608，两阶段任务数 36 和 8，三投影裸权重与尺度共 7962624 字节 | 描述逻辑载荷，不能替代显存读写计数 |

## 4　失败、回退和静态疑点要分开教

1. **已经记录的取舍**包括数学偏离、撤回通用 GEMV 重构、精简镜像、恢复单处量化内联、隔离每次调用的暂存。R10 说明共享静态区存在并发风险，没有给出已发生崩溃的日志。
2. **组长约束**。[区间核](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/kernel/kernel_matmul.cpp#L647-L744) 每组固定读取 32 个激活。标准转换器的 [G=32](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/python/src/tensor_io.py#L13-L14) 与之匹配。正组长且可整除 128 的输入并不一定都正确。新增格式应先限制支持范围。
3. **局部输出指针**。[第一阶段](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/graph/graph_ops_nn.cpp#L650-L671) 向区间核传入向前偏移的局部指针。非零块可能先形成数组前指针，按 [C++ 指针运算规则](https://eel.is/c++draft/expr.add#4) 有风险。建议权重仍用全局块号，输出改用相对块号。
4. **持久化**。[保存](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/graph/graph_io.cpp#L86-L95) 写原始枚举值，[新枚举](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/graph/graph.h#L123-L154) 放在末尾保留旧值。但是[读取检查](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/graph/graph_io.cpp#L187-L196) 的上限仍然是 STATS_POOL。应补旧图回放和含新节点的保存读取测试。该问题来自静态核对。
5. **后续提交的边界**。[#618](https://github.com/jonyfong/cactus/commit/d917981f4a4658719420353c2dfffeca30201a7f) 优化了 [inner_size=1 轴归约](https://github.com/jonyfong/cactus/blob/d917981f4a4658719420353c2dfffeca30201a7f/cactus/kernel/kernel_reduce.cpp#L7-L107)。本融合路径使用[独立 max-abs](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/kernel/kernel_quants.cpp#L197-L222)，后者在[下一提交](https://github.com/jonyfong/cactus/blob/d917981f4a4658719420353c2dfffeca30201a7f/cactus/kernel/kernel_quants.cpp#L197-L222)的文件 blob 未变，不可把 #618 的潜在收益记到 #617。

## 5　LFM 与 RTX 3060 的下一轮

[目标配置](https://huggingface.co/LiquidAI/LFM2.5-350M-Base/blob/defd34ca40fa6913bfb473a2efa4bb484717744b/config.json) 给出 H=1024、原始 F=6656、自动调整、乘数 1、对齐量 256。[配套代码](https://github.com/huggingface/transformers/blob/bdc85cb85c8772d37aa29ce447860b44d7fad6ef/src/transformers/models/lfm2/modeling_lfm2.py#L134-L151) 先取整为 4437，再向上对齐为 4608。此为逻辑推导。真正启动前以加载的张量尺寸、步长、权重格式和运行精度为准。原始配置为 BF16，目标上的 W4A8 需要显式转换及独立对照。

[该版 Cactus 的 LFM 路径](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/models/model_lfm2.cpp#L267-L275) 使用 SiLU。在其 CPU 代码中，[普通逐元素门槛](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/kernel/kernel_utils.h#L415-L446) 为 5000，单行 h 的 4608 不触发多任务。相反，[SiLU](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/cactus/kernel/kernel_nn.cpp#L25-L57) 采用另一门槛，非 Android 配置下整行可能拆成四份。应在实际追踪中判断调度成本在哪里，ARM 的任务数不能当 CUDA 的线程块设置。

| 看板节点 | 独立可检验的问题 | 失败时的决定 |
|---|---|---|
| X33–X34 | 锁定输入、后端、精度和短长上下文，分别测预填充与逐 token 解码。拆读写、复制、等待、归约。 | 两边路由相同或计时受分析器影响时重建基准。 |
| X35 | 先以同量化的未融合版验证中间张量，再与原精度质量锚点比。隔离编译前按 H7 检查。 | 数值、尾部或同步不合格的实现列入诊断，退出速度排名。 |
| X36 | 固定调度比较门控融合。单独扫描 down 的输出块宽 32/64/128 与 split-K 1/2/4，保持 h、尺度和权重一致。 | 部分和及归并开销吞掉收益时按形状回退。 |
| X37 | 固定核体比较单流、双流同起和错峰。消费流等待两条生产流，量化等待整行完成。 | [块内同步不能替代跨块完成依赖](https://docs.nvidia.com/cuda/archive/12.8.0/cuda-c-programming-guide/index.html#thread-hierarchy)。变更并发范围重新核实 H7。 |
| X38 | 固定轨迹交替计时，另测自由生成。[设备事件](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html#using-cuda-gpu-timers)与同步后的墙钟分列。 | 只有局部收益时保留旧整模默认实现。 |
| X39–X40 | 只用同条件真实数据生成速度偏好，留出形状和模型。检查回退，按 H8 决定默认接入。 | 证据不足时弃权。单模型只说明该模型上的结果。 |

## 6　如何训练与复核

训练集为 **80 条 SFT 和 40 对偏好**，另有 10 条监督挑战题和 5 对偏好挑战题。两组按问题族分离，仍然共享相同项目与基础事实。挑战集只能测试该案例内的迁移，无法证明跨仓库泛化。

- 先让 SFT 教会形状推导、数学约束、代码片段、失败分类与测量计划。编码时只对助手答案计算监督损失。
- 偏好样本采用共同 prompt 加 chosen、rejected 两个独立回答。负回答由本包设计，所选回答依据源码和实验纪律排序。不能当作真实人的偏好票、设备跑分或作者原话。模型未提供合适模板时固定一种用户与助手边界，两个阶段一致使用。
- 直接使用纯消息版可避免把 meta、来源链接或偏好理由当成输入。主文件则保留追溯字段。两版是同一批样本，切勿拼接重复训练。原始设备日志待采，不应将这个小型案例集单独用于宣称算子模型已经获得稳定优化能力。
- 用包内 tools/verify.py 复核结构、引用、切分和数值算例。更多字段、目录和运行方式见 README.md。

资料采用重新撰写的问答、独立标量算例和定位链接。没有分发仓库源码、原模型权重或设备运行日志。若另行复用原软件，请查阅[该版本的许可文件](https://github.com/jonyfong/cactus/blob/a53f0ce487a1c6ac4b9745d48e10a702330297dc/LICENSE)。
