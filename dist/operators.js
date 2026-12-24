'use strict';
// An operator is changed only in the proposal. This board does not submit code to a GPU.
const opBranches=[
 {id:'knowledge',name:'知识成长',icon:'book',lead:'学会预测瓶颈',steps:['opTrace','opArchive','opPredict'],
  takeaway:'把硬件、输入形状、实现改动和实测结果对应起来。下一轮优先试有证据支持的候选，保留少量探索。',exchange:'知识提供瓶颈证据和候选排名，RSI 回传试验记录。'},
 {id:'strategy',name:'学习能力成长',icon:'loop',lead:'改进搜索策略',steps:['opDiagnose','opSelect','opPolicy'],
  takeaway:'RSI 根据偏差和失败原因调整选法。在未见算子上用同样预算复测，决定下轮是否改用新策略。',exchange:'RSI 选择改写动作，结构分支回报实现限制和代价。'},
 {id:'structure',name:'结构成长',icon:'layers',lead:'重排算子与数据流',steps:['opSpace','opBuild','opTest'],
  takeaway:'保持算子语义、模型权重与精度约定。验证分块、融合、并行和调度改动，分列单核、组合和整模收益，整模复测通过后才默认替换。'}
];
const opSignals=[['瓶颈证据','试验记录','候选排名'],['实现约束','改写动作','实测代价']];
const opItems={
 root:{label:'算子优化',sub:'当前稳定实现',icon:'tune'},
 opTrace:{label:'采集轨迹',sub:'CPU · GPU · 传输',short:'测量推理关键路径',name:'哪段计算或等待真正拖慢推理？',s:0,adopt:0,sources:['K01','K02','K09'],
  finding:'Nsight Systems 能把主机调用、GPU 执行、复制和同步对齐，Nsight Compute 可进一步分析内核的访存和并行行为。',
  how:'锁定硬件、精度、批量、输入与输出长度。分别测预填充与逐词解码。先按时间线定位阻塞，再采集热点的显存吞吐、缓存命中、占用率与等待原因。',
  out:'把关键路径上的耗时、输入形状和硬件指标交给 RSI，标明哪些复制与计算已经重叠。',
  limit:'调用次数只能定位检查对象。相互重叠的 CPU 和 GPU 时间不能直接相加，分析器采集耗时也不能当正式成绩。',
  trial:'重放固定输入，标记 Down、Gate/Up、归约、回填和主机等待。另做关闭分析器的多次计时，再决定先改哪一段。',
  stat:['320 token','历史计数样本','现有记录含操作次数，缺少同批次的关键路径耗时。'],method:'复用 CPU 与 GPU 时间线，先区分数据等待、启动开销和内核执行。'},
 opArchive:{label:'积累经验',sub:'形状 · 改动 · 实测',short:'建立算子经验库',name:'一次试验如何变成可复用的经验？',s:0,adopt:0,sources:['K07','K05','K03','N04'],
  finding:'CompoundingKernel 将正确候选和亲本关系保存在模型之外。Triton 支持按输入条件选择配置并缓存调优结果。',
  how:'借鉴 Transfer-Tuning，换模型时先查相似算子的调度候选。按硬件、编译环境、形状、布局、步幅和精度匹配，重测数值、组合耗时与整图延迟。记录父实现、改动、测试输入族、数值误差、耗时分布、峰值显存与搜索开销。',
  out:'正确的候选可供下轮复用或变异。错误候选隔离，保留失败类别与代价，用于减少重复错误。',
  limit:'旧设备的冠军不保证在新设备上有效。训练与测试按算子家族或形状组切分，防止记住同一组配置。',
  trial:'换一组未见矩阵形状，比较从经验库选起点和从固定默认值起步，各用多少次真机测量才能达到同一目标。',
  stat:['两类记录','合格实现与失败经验分开','错误实现不进入可用版本库，也不参与最快成绩排名。'],method:'按形状与硬件分组保存候选、父版本和复测结果。'},
 opPredict:{label:'预测收益',sub:'残差预测 · 待测',short:'JEPA 预测运行状态',name:'JEPA 能否减少昂贵的真机试验？',s:2,adopt:2,sources:['K04','J02','K05'],
  finding:'Ansor 已使用学习到的代价模型辅助搜索。Res-JEPA 在视觉规划中显式预测变化。把它用于预测算子改写后的硬件行为，是本项目待验证的假设。',
  how:'输入改写前轨迹、硬件、形状和候选动作。用当前表征加预测增量，读出等待、组合耗时、整图延迟和显存的变化。先登记排序，实测结果仅供事后训练与独立审计。',
  out:'把候选排序、预测区间和低把握的输入交给 RSI。仍保留一部分随机探索，避免只看到自己偏好的方案。',
  limit:'预测分只决定先测谁。若普通代价模型更便宜且效果相同，就继续用普通模型。任何候选都要真机验收。',
  trial:'按算子家族留出测试集，对比随机、传统代价模型、直接预测与 Res-JEPA 排序，保留不改动选项。固定总时间，比较最快正确实现、前几名命中率和达到目标所需测量次数。',
  stat:['待验证','能否用更少实测找到同等或更快的实现','没有本项目的算子表征训练结果。'],method:'先建立传统代价模型基线，再对照 JEPA 的预测成本与跨形状迁移。'},
 opDiagnose:{label:'判断瓶颈',sub:'计算 · 访存 · 等待',short:'诊断实际瓶颈',name:'应先改算子内部，还是先改调度？',s:0,adopt:1,sources:['K05','K01','K02'],
  finding:'KernelAgent 把硬件分析、瓶颈判断、提出改法和验证串联起来，提供了依据实测选择动作的参考流程。',
  how:'先看设备空闲是否与 CPU 提交、复制或同步相关。内核确实占据关键路径时，再检查读写带宽、指令利用率、并行度和停顿。为每个判断保留一个可推翻它的对照。',
  out:'向候选生成器发送具体假设。例如，小任务启动过密就试合并提交，重复写回过多就试融合。',
  limit:'高占用率或缓存命中率无法独自证明瓶颈。若改动没有缩短关键路径，重新采集轨迹。',
  trial:'在相同输入上分别改变提交粒度和矩阵分块，每组只动一个因素。比较 GPU 空闲区间和解码耗时是否同步下降。',
  stat:['三类线索','计算、访存、主机与设备等待','同一算子在不同形状下可能需要不同动作。'],method:'沿用硬件指标驱动的诊断流程，适配当前运行时与日志。'},
 opSelect:{label:'选择动作',sub:'RSI · 分配预算',short:'用 RSI 选择优化动作',name:'这一轮把实测预算花在哪些候选上？',s:1,adopt:1,sources:['K07','K03','K05'],
  finding:'已有系统能依据历史记录选亲本、分配搜索方向并独立验证。哪些动作适合本机持续优化，还要按工作负载对照。',
  how:'先跑成熟库、当前实现与自动调参基线。RSI 结合瓶颈、历史胜率、失败记录与剩余预算，选择复用、调参或让 LLM 改写一处。保留探索名额。',
  out:'交给结构循环一份明确任务，包含目标形状、可改参数、精度约定、预期改善、最大试验数与时间上限。把候选及结果回写经验库。',
  limit:'生成、编译、失败、测量和重测都计入开销。策略不能改验收器、参考输出或盲测集。超预算停止并保留当前稳定版。',
  trial:'与固定调参顺序做配对对照，限制相同的总时间和设备。统计有效候选数与达到目标速度所需时间。',
  stat:['两笔预算','实测次数与搜索总时间','一次更快的内核未必值得反复编译和筛选。'],method:'继承候选归档、搜索预算与停止条件，优先复用已有实现。'},
 opPolicy:{label:'对照策略',sub:'未见算子 · 等预算',short:'验证搜索能力能否迁移',name:'下一次遇到新算子，能否更快找到好方案？',s:2,adopt:2,sources:['K07','K04','R06'],
  finding:'控制器能组织搜索已有案例。跨算子持续改进的关键是把策略和被优化的实现分开评测，本项目尚无独立实测。',
  how:'冻结设备、初始候选库、生成模型、可用动作和总时间。离线先验数值，再比较所选实现与候选内最快正确实现的整图时延差。编译、失败和搜索开销另计。在未参与调参的算子家族上，对照固定搜索、旧策略和新策略，重复不同随机种子。',
  out:'只有新策略在未见任务上稳定节省搜索成本或提高最佳正确实现的速度，且旧任务没有明显回退，才更新策略版本。',
  limit:'只找到一个更快内核，收益归到该实现。候选变多若来自增加设备或时间，不能算作策略提升。',
  trial:'分别报告固定时间内的最佳端到端速度，以及达到同一目标所需的实测次数与总时间。未达到目标的任务也纳入统计。',
  stat:['独立验收','实现提速与优化器进步分开记','当前任务的最好成绩不能代替跨任务测试。'],method:'用同一算子池的独立切分验证旧策略、新策略与固定规则。'},
 opSpace:{label:'限定改动',sub:'分块 · 融合 · 调度',short:'规划可改的计算结构',name:'哪些软件结构可以改，哪些约束必须保留？',s:0,adopt:1,sources:['K03','K04','K06'],
  finding:'Triton 可以搜索分块与线程配置。Ansor 和 KernelEvolve 分别提供程序搜索与多硬件候选生成的参考。',
  how:'固定模型结构与权重、计算语义、量化精度、设备资源、CPU/GPU 分工和分层部署。分别试计算方法、访存、数据流、内部调度、冗余消除、融合、执行顺序与并行时机。',
  out:'把形状、对齐、依赖、峰值显存、并行资源与不支持的场景返回给控制器。为不适配的形状保留原始实现。',
  limit:'这里的结构成长指优化算子的计算和数据流。新增神经元、改变模型容量或悄悄降低精度应另设实验。',
  trial:'在确认 Gate 与 Up 相互独立后，对比顺序执行、重叠执行和融合。直接量输入就绪至两路全部完成的时长，避免重复累计。另测全图。',
  stat:['软件侧','模型权重与语义固定','允许调整计算组织和调度。任何精度变化都要单独比较。'],method:'用已有调优框架限制候选范围，先确认运行时支持的改动。'},
 opBuild:{label:'生成候选',sub:'库实现 · 自动改写',short:'生成并编译候选算子',name:'从成熟实现出发，怎样构造可追溯的候选？',s:0,adopt:1,sources:['K03','K05','K06'],
  finding:'现有工具可以自动搜索参数，或根据性能分析生成新的内核实现。具体可编译性和收益依赖目标硬件与软件栈。',
  how:'给当前实现和成熟库版本编号。先改变一个块尺寸、并行参数或提交方式，再尝试融合。必要时让 LLM 依据瓶颈证据改写，隔离编译、限制运行时间并记录差异。',
  out:'把候选实现、亲本、配置、适用形状、编译日志和资源需求交给独立测试。编译失败则归档原因，继续下一候选。',
  limit:'可编译不等于算对。多次调参要恢复会被修改的缓冲区。保留回退入口，避免一个形状的专用实现覆盖全部输入。',
  trial:'给 Down 合并切片、Gate/Up 融合和 Split-K 分别建立候选。先用单项对照找收益来源，再组合有效动作。',
  stat:['逐项归因','先单独改动，再合并已验证的改动','候选版本记录依赖和支持范围。'],method:'先跑库实现和自动调参，再按需要引入生成式改写。'},
 opTest:{label:'真机复测',sub:'先验正确再测速',short:'真机验算与整模测速',name:'算子跑得更快，整模也会更快吗？',s:0,adopt:0,sources:['K08','K09','K01'],
  finding:'KernelBench-Verified 显示狭窄的输入分布可能让错误实现通过测试。NVIDIA 的基准文档提供预热与 GPU 计时方法。',
  how:'与可信参考实现核对形状、精度、绝对和相对误差，加入负值、零、不同量级、非整块尺寸及支持的非连续输入。先验算，再预热并交替重复测量基线与候选。',
  out:'回传数值误差、内核时间、峰值显存和端到端延迟分布。分别报告预填充、逐词解码及吞吐，连同失败成本交给 RSI 和经验库。',
  limit:'关闭分析器单独计时，GPU 计时与主机端整段计时分别同步。正确性失败立即拒绝，只有局部变快也不自动替换整模路径。',
  trial:'固定模型、输入长度、批量、输出长度、精度和功耗条件，交替多次运行。比较每词延迟中位数与 P95、tokens/s 和显存变化。',
  stat:['双重对照','局部内核与完整推理路径','同精度、同形状、同设备条件下独立复测。'],method:'复用多分布校验和预热计时协议，按实际精度预先约定容差。'},
 judge:{label:'独立验收',sub:'保留或回滚',icon:'verify'}
};
opItems.opBuild.sources.push('K10','S04','S02');
opItems.opBuild.how+=' 从前后轨迹反推改写，保留多种解释并补探针，再在合法动作内生成候选。';
opItems.opBuild.name='如何反推改写方法并生成新算子？';
opItems.opArchive.how+=' 用同一条记录构造正向、逆向、目标提案三个视角，同族先切分。';
opItems.opPolicy.trial+=' 在 X44、X45 比较每步复测、诊断修复和直接回退。';
opItems.opTest.sources.push('K11','K13');
opItems.opPredict.sources.push('K12','S02');
opItems.opBuild.sources.push('K12');
opItems.opPredict.trial+=' 比较有无前向损失及逆向监督。只用改前状态及目标选动作，真实变化仅供离线监督。';
opItems.opTest.limit+=' 同一目标应覆盖相反方向。局部收益、方向和整模结果分别记录。';
const operatorSources=new Set([...Object.keys(bookInfo).filter(k=>/^K\d\d$/.test(k)),'J02','N04','S02','S04']);
groups.splice(1,0,{id:'ops',name:'算子循环优化',icon:'tune',color:'#0e716f',tint:'#e2f5f3'});
for(const b of opBranches){
 for(const id of b.steps){
  const t=opItems[id];
  topics.push({...t,id,g:'ops',twig:b.name,stage:'算子优化',model:'算子循环优化 GPU kernel CUDA CPU 内核 推理 '+t.sub+' '+t.how+' '+t.out})
 }
}
const opLink=(id='root',label='算子循环优化',cls='action')=>`<a class="${cls}" href="#ops${id==='root'?'':'/'+id}">${ico('tune',16)}${label}</a>`;
const opOwner=id=>opBranches.find(b=>b.steps.includes(id));


// Counts are from an earlier 320-token log. They are not durations or new measurements.
const opHotspots=[
 ['Down 矩阵切片','4,303','启动间隔、访存与分块边界','尝试合并小任务或调整矩阵分块','opTrace'],
 ['Gate / Up 矩阵切片','各 1,232','输入重读、两路访存与并行重叠','比较共享输入与双路融合','opSpace'],
 ['Gate / Up 激活','872','中间张量的读写与启动开销','检查能否把激活并入相邻计算','opBuild'],
 ['Down Split-K 归约','816','并行收益、额外归约与临时显存','对照不同切分数和不切分的实现','opSelect'],
 ['Down 结果回填','636','复制、布局变换与同步等待','尝试直接写到下游需要的布局','opTest']
];
const opExample={
 start:['opTrace','Down 矩阵切片记录了 4,303 次，值得先改吗？','历史样本覆盖 320 token，只记录了操作次数。先看 CPU 提交、GPU 执行和复制有没有重叠，再确认这段工作是否卡住逐词解码。','cause'],
 cause:['opDiagnose','假设时间线显示大量短任务之间存在空隙','若 CPU 提交跟不上，先试合并任务。若 GPU 已经连续工作，改查访存与归约。这里沿第一条假设继续，目标是缩短整段解码时间。','limit'],
 limit:['opSpace','锁定哪些地方可以改','保持权重、数学运算和精度约定。检查分块大小、边界对齐、临时显存和输出布局。给不支持的形状保留原路径。','rank'],
 rank:['opPredict','先调查已有实现，再决定测哪些候选','比较普通代价模型与 Res-JEPA。仅用改动前的轨迹、形状和动作预测等待与整模延迟的变化。将不改动也放入候选池，封存排序后再实跑。','pick'],
 pick:['opSelect','用同一份试验预算挑动作','RSI 选一次最容易归因的改动，优先合并相邻小任务。先保留原分块和数据类型，另留一个探索名额，并把编译和失败时间算入预算。','build'],
 build:['opBuild','生成候选并保存原实现','记录基线、父版本和合并配置。单独编译候选，检查非整块矩阵的尾部处理，给每个支持的输入形状保留回退路径。','check'],
 check:['opTest','先比较数值结果，选择一种假设','用参考实现检查正常尺寸、尾块、正负值与不同量级，逐项检查误差和精度约定。错误候选不能进入速度排名。',[['measure','正确性通过'],['wrong','边界出错']]],
 wrong:['judge','停止测速，保留原实现','假设最后一块的结果越界或超出容差。记录失败形状与改动，撤下候选，下一轮优先补充尾块检查。错误结果不进入可复用版本库。','nextReject'],
 nextReject:['opArchive','失败也能帮助下一轮','将出错尺寸加入独立回归测试，向控制器提供失败类别。新一轮从正确的父版本重新生成实现。'],
 measure:['opTest','假设内核耗时从 100 降到 70 微秒','局部耗时下降 30%。接下来关掉分析器、充分预热，交替测整段解码，检查峰值显存、P95 延迟与其他形状。选择下方一种假设结果。',[['win','整模也更快'],['flat','仅局部更快']]],
 flat:['judge','内核加速，整模延迟却没有下降','假设同样的解码任务仍需 10 毫秒每词。回滚默认路径，排查新增布局转换、同步等待或其他瓶颈。不能把局部 30% 的降幅算成整模收益。','nextFlat'],
 nextFlat:['opArchive','更新下一轮的瓶颈判断','保存这次局部收益与整模无收益的反例。下一轮优先检查回填复制和 CPU 等待，重新评价候选的端到端代价。'],
 win:['judge','假设整模每词延迟从 10 降到 9 毫秒','端到端延迟下降 10%，独立复测确认超出噪声范围，尾延迟与显存合格。只在通过验证的设备、形状和精度范围内启用候选。','save'],
 save:['opArchive','把实测结果写回经验库','记录父版本、输入形状、合并配置、数值误差、内核和整模两种耗时。为未覆盖的场景保留原实现，再把预测偏差交给控制器。','policy'],
 policy:['opPolicy','更快的算子已保留，搜索规则还要再测','拿出未参与调参的算子家族，锁定总时间与初始候选。比较固定搜索、原策略和候选策略。若新策略找不到更好的实现，也没有更省时间，就保留旧策略。','nextWork'],
 nextWork:['opTrace','从新瓶颈开始下一轮','切换到通过验收的实现并重新采集轨迹。即使 Down 已加速，下一处瓶颈仍需测量，可能是 Gate/Up、归约、结果回填或主机等待。']
};
function opDetail(id){
 if(id==='root')return `<div class="tcIntro opOverview"><h2>三个循环分别留下什么？</h2>
 <div class="tcCarry">${opBranches.map((b,i)=>`<section class="tc-${b.id}"><h3>${ico(b.icon,18)}${['可复用的运行经验','更有效的选择规则','经过验证的算子实现'][i]}</h3><p>${b.takeaway}</p>
 <button data-tc="${['opPredict','opPolicy','opTest'][i]}">${['JEPA 预测能省几次实测？','如何验证 RSI 的进步？','怎样同时检查正确性与速度？'][i]}</button></section>`).join('')}</div>
 <div class="tcLimit"><b>本质性优化</b><span>固定精度、设备分工和模型部署。执行顺序与并行时机均可调整。组合从输入就绪量到全部输出就绪，另报预填充和逐词延迟。只有利用率上升时，记录为待核查。</span></div>
 <section class="opLog"><div class="tcHeading"><h2>从 320 token 的历史记录选检查对象</h2><button class="action" data-rail="start">${ico('tune',16)}演示 Down 优化</button></div>
 <p>以下是此前记录的操作次数。没有对应的用时，也未确认来自当前 350M，不能直接按次数判断瓶颈。</p>
 <div class="opTraceList"><div class="opTraceHead"><b>操作</b><b>次数</b><b>先测什么</b><b>候选改动</b></div>
 ${opHotspots.map(([name,n,check,action,key])=>`<div><button data-tc="${key}">${name}</button><b>${n}</b><span>${check}</span><span>${action}</span></div>`).join('')}</div></section>
 <div class="links">${roleLink("select","从选课到算子选优","")}<a href="#ops/judge">${ico('test',16)}试算能否保留候选</a>${trainingLink('root','回看训练三个循环')}<a href="#tree/group/ops">${ico('tree',16)}研究全景中的算子主枝</a></div></div>`;
 if(id==='judge')return opDecision();
 const t=opItems[id],owner=opOwner(id);
 return `<div class="tcFocus tc-${owner.id}"><div class="tcHeading"><div><span>${owner.name} · ${t.label}</span><h2>${t.name}</h2></div><button class="action" data-tc="root">${ico('tree',16)}返回总览</button></div>
 <div class="tcExplanation"><div><h3>公开依据　${badge(t.s)}</h3><p>${t.finding}</p></div><div><h3>具体做法</h3><p>${t.how}</p></div><div><h3>交给其他循环</h3><p>${t.out}</p></div></div>
 <div class="tcLimit"><b>验收边界</b><span>${t.limit}</span></div>
 <p class="opTrial"><b>拟议对照</b>　${t.trial}</p>
 <div class="links tcRefs"><a href="#ops/learn/lab">配对试验</a><a href="#ops/inverse">${ico('code',16)}反推与生成</a>${resLink('ops','Res-JEPA 候选复测','')}<a href="#tree/${id}">${ico('tree',16)}研究节点</a>${papers(t.sources)}<button data-tc="judge">试算验收</button></div></div>`
}
const opPresets=[
 ['仅局部更快',[100,70,10,10,2],true,true],
 ['整模也更快',[100,70,10,9,2],true,true],
 ['精度不合格',[100,60,10,8,2],false,true]
];
function opVerdict(values,correct,limits){
 if(!Array.isArray(values)||values.length!==5||values.some(v=>!Number.isFinite(v)))return null;
 const [ka,kb,a,b,floor]=values;
 if(Math.min(ka,kb,a,b)<=0||floor<0||floor>=100)return null;
 const local=100*(1-kb/ka),total=100*(1-b/a);
 if(![local,total].every(Number.isFinite))return null;
 const pass=correct&&limits&&total>floor+1e-9;
 const note=!correct?'拒绝。数值测试未通过，速度成绩无效。':!limits?'回滚。尾延迟、显存或其他形状未通过复测。':pass?'可保留。仅适用于通过独立复测的范围。':local>0?'保留原版。内核变快，整模降幅没有超过门槛。':'保留原版。端到端延迟降幅没有超过门槛。';
 return {local,total,pass,note}
}
function opResult(values,correct,limits){
 const r=opVerdict(values,correct,limits);
 if(!r)return '<p>请填入四个大于零的耗时，门槛应在 0%（含）到 100%（不含）之间。</p>';
 const delta=v=>!correct?'不计分':Math.abs(v)<1e-9?'持平':(v>0?'下降 ':'上升 ')+Number(Math.abs(v).toFixed(3))+'%';
 return `<div class="opScore ${r.pass?'positive':''}"><span>内核耗时 <b>${delta(r.local)}</b></span><span>整模每词延迟 <b>${delta(r.total)}</b></span><strong>${r.note}</strong></div>`
}
function opDecision(){
 return `<div class="tcFocus tc-end"><div class="tcHeading"><div><span>独立验收 · 仅作试算</span><h2>局部加速是否值得保留？</h2></div><button class="action" data-tc="root">${ico('tree',16)}返回总览</button></div>
 <p class="opTrial">下列为可替换的示例数值。填写同一批量、形状、精度下预热并重复测量的中位数。延迟降幅等于（基线耗时 − 候选耗时）÷ 基线耗时。示例门槛应由重复测量的波动和项目目标决定。</p>
 <div class="choiceLinks">${opPresets.map(([name],i)=>`<button class="action" data-op-preset="${i}">${name}</button>`).join('')}</div>
 <div class="opFields">${['基线内核（μs）','候选内核（μs）','基线整模（ms/词）','候选整模（ms/词）','整模降幅门槛（%）'].map((name,i)=>`<label>${name}<input type="number" inputmode="decimal" step="any" min="0" value="${opPresets[0][1][i]}" id="opValue${i}"></label>`).join('')}</div>
 <div class="opChecks"><label><input type="checkbox" id="opCorrect" checked>误差与边界输入合格</label><label><input type="checkbox" id="opLimits" checked>P95、显存、其他形状及独立复测合格</label></div>
 <div id="opResult" aria-live="polite">${opResult(opPresets[0][1],true,true)}</div>
 <div class="tcLimit"><b>下一轮</b><span>验收通过就只替换适用范围内的实现，未通过则保留父版本并记录原因。优化策略要在未见任务上另测。输入仅用于本页试算，切换节点后重置。</span></div>
 <div class="links tcRefs"><button data-tc="opPolicy">验证学习策略</button><button data-tc="opTest">真机复测协议</button>${papers(['K08','K09'])}</div></div>`
}
function bindOpDecision(){
 const fields=Array.from({length:5},(_,i)=>el('opValue'+i));
 const ok=el('opCorrect'),safe=el('opLimits');
 const refresh=()=>el('opResult').innerHTML=opResult(fields.map(n=>n.valueAsNumber),ok.checked,safe.checked);
 [...fields,ok,safe].forEach(n=>n.addEventListener('input',refresh));
 document.querySelectorAll('#ops [data-op-preset]').forEach(b=>b.onclick=()=>{
  const [,v,c,l]=opPresets[Number(b.dataset.opPreset)];
  fields.forEach((n,i)=>n.value=v[i]);ok.checked=c;safe.checked=l;refresh()
 })
}
