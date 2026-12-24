'use strict';
// Project design only. The examples never call a model or change project milestones.
const trainingBranches=[
 {id:'knowledge',name:'知识成长',icon:'book',lead:'检查分步与组合',steps:['discover','learn','transfer'],
  takeaway:'保留通过复测的知识。下轮把它当作推理前提，也当作要保护的旧能力。',exchange:'知识循环回传单步和组合的差异，RSI 按错因选动作。'},
 {id:'strategy',name:'学习能力成长',icon:'loop',lead:'改进学习方法',steps:['review','choose','compare'],
  takeaway:'保留经独立对照验证的策略。下轮用它选择材料、训练动作和试扩条件。',exchange:'RSI 先比较共享与传递方案，再判断试扩是否值得。'},
 {id:'structure',name:'结构成长',icon:'layers',lead:'先复用，再试扩',steps:['capacity','attach','restore'],
  takeaway:'保留有效的结构与配套权重。下轮先复用已有块，再判断需要多少新容量。'}
];
const trainingItems={
 root:{label:'持续成长',sub:'上轮稳定版本',icon:'sprout',title:'从上一轮保留下来的能力继续学',
  idea:'把已经掌握的关系当作新问题的前提。模型学会运用它，控制器学会怎样教它。遇到瓶颈时，再验证是否需要新的计算单元。',
  how:'从上轮通过验收的模型与结构、已核实的回放样本和控制策略启动。首轮使用原始 350M 基座、空回放库和固定规则。模型、结构与策略都记录版本。',
  out:'先查学生独立能做什么，再挑一处缺口。先判断知识能否跨步调用。学习策略在同批候选中选修复方案。结构循环先试共享与复用，只有瓶颈证据充分才试扩。',
  guard:'学生要独立解决未见题。新增结构须超过固定容量对照。策略改进须在相同起点和预算下复现。三项结论分别记录。',stage:'P0',topic:'expand',loop:'discover',refs:['lfm','W01','er','R06']},
 discover:{label:'分步诊断',sub:'单步 · 组合 · 调用',title:'找出推理在哪一步断开',
  idea:'同一道错题可能缺少事实、难以稳定提取，或只在组合多个前提时出错。每次更新后都要重新诊断。',
  how:'沿教材中的先修关系采样，保留一部分随机探题。先做闭卷单事实题，再换问法、提供原文、逐条验证前提。若两步都会但总题错，保持权重不变，比较一次作答、传学生自己的中间答案和等预算草稿。换一个中间答案再查下游是否跟随。',
  out:'单步不稳先查知识和提取。给定正确中间答案仍错，查第二步。分步恢复先查接口和计算量，其余再试组合练习。把可复现的错误交给 RSI。',
  guard:'预测偏差或重复失败均可触发复查，准确预报失败也要调查。证据冲突、错题不可复现或题目本身有歧义时，先复核材料。',stage:'P1',topic:'twoHop',loop:'diagnose',refs:['B03','C14','G02','W01','W07','C13']},
 learn:{label:'预测与补训',sub:'JEPA ＋ 回放',title:'让预测误差改变真正参与回答的参数',
  idea:'对同一个知识关系准备两种表达。学生只看前提，尝试预测另一种表达的内部表征，同时继续训练正确答案的生成。',
  how:'将条件 X 与目标 Y 分开编码，避免预测端看到答案。冻结基座时，把可训练的 LoRA 或 GNB 接进生成路径。反向传播更新这些参数与预测器，再用历史训练对混合训练。',
  out:'将候选参数、新旧训练对清单与消耗交给复测。推理时关闭教师与外部检索，检验学生能否独立答题。',
  guard:'检查语言损失与 JEPA 损失各自的梯度能否到达生成路径。只更新预测器，或只看到表征误差下降，都不足以认定学生学会了。',stage:'P1',topic:'write',loop:'train',refs:['llm','er','W11','W13']},
 transfer:{label:'检验迁移',sub:'新题 · 旧题 · 反例',title:'换一个情境，还会用同一条关系吗？',
  idea:'学会原题只是起点。用新问法、条件反转和跨章节任务，检查学生有没有学到可以重复使用的关系。',
  how:'隔离训练题、开发题、独立验收题和最终盲测题。关闭教师、检索与回放读取。对父版、候选和同预算对照运行相同题目，按关系族统计配对变化。',
  out:'把通过验收的新能力加入下一轮旧题组，合格训练对才可加入回放库。只向策略端反馈开发记录和允许的汇总信息，保留独立验收集。',
  guard:'既看这一轮，也看历史稳定版本以来的累计退步。用重复基线校准波动，过时事实单独计分。',stage:'P5',topic:'transfer',loop:'verify',refs:['B01','B14','L02','S03']},
 review:{label:'复盘偏差',sub:'预测 · 实际 · 错因',title:'让控制器知道哪种学习方法值得再用',
  idea:'同样的分数变化可能来自不同原因。把新学会的、遗忘的、需要多少次试训分别记下，才能改进学习策略。',
  how:'对同一快照封存动作、预测增量、预算和容限。复测后记录实际增量与偏差，附上材料来源。区分学生参数变化、结构变化和仅靠提示获得的提升。失败尝试同样计费。',
  out:'从开发记录提炼可检验的判断。例如，单步全对但合问错误，先查分步调用能否恢复，再比较接口转换与组合反例。',
  guard:'控制器可以读开发记录，不能读取最终盲测答案或更改验收器。检索冲突与提示退化也要记录。',stage:'P6',topic:'repair',loop:'next',refs:['R07','R09','L04','J02']},
 choose:{label:'同池选优',sub:'先选 · 再揭晓',title:'本轮该补知识、修训练，还是试扩？',
  idea:'先复用成本低、已有依据的方案。递归自我改进（RSI）还要检验控制器能否根据本轮经验，改进下一轮的选择规则。',
  how:'从补先修、改写、组合练习与不改动中选。让普通预测和残差预测分别排序，封存选择后再测。多类题一起退步时检查梯度和表征。固定容量停滞且训练正常，才提议试扩。每次只更改一条规则。',
  out:'把训练对与回放配比交给知识循环，把试扩触发条件和预算交给结构循环。普通 32、普通 96 和第二步专测 32 题分别选，预先记录同分规则。独立评测者用另外 96 题揭晓。',
  guard:'LLM 教师只提出候选练习。独立程序负责预算、评测和恢复。若新规则没有优势，继续使用原规则。',stage:'P6',topic:'rsi',loop:'next',refs:['W04','R01','W01','L03']},
 compare:{label:'对照策略',sub:'相同起点与预算',title:'学生学得更好，还是控制器更会教了？',
  idea:'把提案者和被训练的学生分开。当前学生的分数上升，不能单独证明下一轮的学习决策更好。',
  how:'从相同的学生快照出发，分别运行固定规则、原策略和候选策略。选择最佳方案会变化的新任务流，锁定教师、预算和候选。先封存每次选择，再比较所选分数、与最优方案的差距、旧题保持和成本。',
  out:'新策略在多组任务上稳定胜出，才让它参与下一轮选题与试扩。策略版本与模型版本分开保存。',
  guard:'若固定选同一方案也能全中，或未稳定胜过最强固定策略，保留旧策略。已经独立通过验收的学生版本仍可保留。',stage:'P6',topic:'pickCost',loop:'next',refs:['J02','R06','R07','R09','L04']},
 capacity:{label:'排查瓶颈',sub:'梯度 · 表征 · 容量',title:'先排除训练问题，再判断容量',
  idea:'训练停滞时，要区分没有收到有效梯度、不同输入的表征变得相似，以及现有容量确实难以同时容纳新旧关系。',
  how:'固定一组输入，分别检查可训练分支的编码器输出 H、投影 Z、梯度和真实参数更新。借鉴孙俊涵等的 SADL，若 H 的区分度退化，先在可训练分支验证修复。',
  out:'修复后能继续学习就回到知识循环。逐一复测单步覆盖、第二步调用、传递、共享、写回、数据与训练时长。固定容量方案仍停滞，才向 RSI 提交试扩依据。',
  guard:'SADL 的原始证据来自视觉与控制任务。冻结层不会被损失直接更新。H 或 Z 指标改善后仍需用未见题复测。',stage:'P1',topic:'stable',loop:'stability',refs:['S01','G12','D08']},
 attach:{label:'共享与复用',sub:'GNB · 接入与试扩',title:'先让同一个 GNB 用两次，再判断是否要新增',
  idea:'借鉴 INTACT 的共享对照。在两个固定位置调用同一块，另设两个独立块。每组都比较原始和转换后的输入。冻结主干，基座各层保持独立。',
  how:'在第 n 层读取隐藏状态 h。新块并行处理 h，把增量加回原路径，融合结果进入后续层。冻结基座，先单独试零输出投影，或另设零门控对照。',
  out:'记录插入位置、结构版本、可训练参数量、峰值显存和成本。分别做等宽与等参数对照。初始输出等价，且复用、修复及续训都不足时，再同预算试扩。',
  guard:'初始等价只证明能接入。必须确认新块能拿到梯度，训练后禁用新块会改变目标任务表现，且对照试验支持它有净收益。',stage:'P3',topic:'tieBlock',loop:'grow',refs:['S02','C14','W05','G11','W06','W13']},
 restore:{label:'检验增量',sub:'保留或撤销新块',title:'新增的容量有没有带来独立收益？',
  idea:'同样的计算预算也可以用于多训练几步原模型。扩容要超过最好的固定容量对照，才值得长期维护。',
  how:'从同一父快照复跑相同任务。比较新题、旧题、跨章迁移和全程成本。使用独立进程恢复模型、路由、优化器、随机状态与回放库，核对输出和下一步更新。',
  out:'通过时连同配套权重保留新结构，供下一轮优先复用。失败时恢复兼容的父快照，只保留允许的失败记录和开销。',
  guard:'不能把依赖新块的权重直接装回旧结构。超预算、恢复不一致或没有可靠增益时停止试扩并复核。',stage:'P3',topic:'rollback',loop:'reject',refs:['G01','T02','T03','T04']},
 judge:{label:'独立验收',sub:'保留或回退',icon:'verify',title:'学到的知识、增加的结构和改进的方法分别验收',
  idea:'每轮都要能说明留下了什么。默认沿用最近一次通过验收的版本，任何候选都要证明它带来的收益。',
  how:'学生独立通过新旧题与迁移复测，结构独立超过同预算对照，策略另在新任务流对照。验收器与提案者分离，实验前固定题目、评分、波动容限与成本上限。',
  out:'把通过的学生及其兼容结构、合格训练对、通过的策略作为下轮起点。失败候选只留下汇总结果。下一轮重新诊断，不沿用上一次错因判断。',
  guard:'模型与依赖的结构成套恢复。策略可以单独回退。即使所有候选都失败，也要计入开销，预算用完或连续无进步就暂停复核。',stage:'P5',topic:'pairtest',loop:'verify',refs:['S03','B01','R06','R07']}
};
const trainingOwner=k=>trainingBranches.find(b=>b.steps.includes(k));
const trainingItem=k=>Object.hasOwn(trainingItems,k)?trainingItems[k]:null;
const trainingLink=(id='root',label='三个成长循环',cls='action')=>`<a class="${cls}" href="#training${id==='root'?'':'/'+id}">${ico('layers',16)}${label}</a>`;
function trainingTopic(t){
 const routes={composition:'discover',blind:'compare',preserve:'attach',expand:'root',combine:'discover',openbook:'discover',retrieval:'discover',detect:'discover',assist:'choose',pair:'discover',replay:'learn',causal:'learn',curriculum:'choose',trialfit:'choose',where:'attach',capacity:'capacity',plasticity:'capacity',reuse:'attach',resume:'restore',lineage:'restore',budget:'review',prompts:'choose',cycles:'compare',economy:'compare',continual:'transfer',chain:'transfer',drift:'capacity',...Object.fromEntries(Object.entries(trainingItems).map(([k,n])=>[n.topic,k]))};
 const id=routes[t.id];
 return id?trainingLink(id,'训练原理 · '+trainingItems[id].label,'growthLink'):''
}
function trainingStage(stage){
 const id=({P0:'root',P1:'learn',P2:'learn',P3:'attach',P4:'transfer',P5:'judge',P6:'choose'})[stage];
 return id?trainingLink(id,'训练原理 · '+trainingItems[id].title,'growthLink'):''
}
function trainingFromLoop(key){
 const id=({discover:'discover',diagnose:'discover',teach:'choose',stability:'capacity',grow:'attach',train:'learn',verify:'transfer',accept:'judge',reject:'restore',next:'compare'})[key];
 return id?trainingLink(id,'训练原理 · '+trainingItems[id].label,''):''
}

// Each case has an explicit predecessor so the branch can be shared as a URL.
const railExample={
 start:['discover','学生知道金属受热会伸长，为什么解释不了轨缝？','在简化的有缝钢轨例子中，学生能说出「钢轨由金属制成」和「这段钢轨受热会伸长」，却答不出升温时接缝宽度怎么变。先分别测前提、换问法和组合题。','review'],
 review:['review','把错题拆成可检查的关系','两条前提和同义题都能答对。遇到「两端朝接缝伸长」时，学生没有推出可用间隙会缩小。保持权重不变，先查中间结论能否传给下一步。','bridge'],
 bridge:['discover','把学生自己的第一步结论交给第二步','先让学生判断两端移动的方向，再把它自己的回答交给第二步。另做同预算草稿与改错方向的对照。',[['recover','分步后恢复'],['pick','分步仍错']]],
 recover:['attach','先验证接口和模块复用','从同一快照试原始和转换后的表征，分别用共享与独立模块。假设复用足以恢复，暂缓扩容。','auditReuse'],
 auditReuse:['compare','固定选复用也能全中吗？','先用开发题选方案，再用另一批事实复测。假设固定共享也同样有效，保留原策略，知识与结构单独验收。','keepReuse'],
 keepReuse:['judge','把复用方案交给下一轮','假设无教师的新题、旧题、延迟与恢复检查都通过。保留复用接口，下轮先换关系和位置复测。'],
 pick:['choose','选一组只改变方向的对照题','教师根据材料配出两组条件。两端朝缝靠近时，间隙缩小。两端向外退开时，间隙增大。用这组反例与反复阅读原文做对照。','fit'],
 fit:['learn','把条件与推论变成一对训练材料','输入端只看到两端向中间伸长的条件。目标端单独编码「间隙变小」。学生同时练习回答、预测目标表征，并回放旧的热胀冷缩训练对。','probe'],
 probe:['transfer','撤掉教师，改用两块金属板来问','在没有原文的情况下，换成两块板的间隙，再问降温时的反向情形。同时复测原先会答的题。下面可以选择一种假设结果。',[['fixed','补训通过'],['diagnose','多轮仍停滞']]],
 fixed:['compare','学生进步，新增参数的提议取消','固定容量已经学会，下一轮可以复用这个关系。另在新关系族对照两版选题策略，假设新策略没有稳定胜出，就沿用原策略。','kept'],
 kept:['judge','留下新关系，保持原结构和原策略','把这组关系列入未来的旧知识复测。保存通过验收的学生参数，只把合格的训练对写进回放库。控制器记录本次成本。','nextFixed'],
 nextFixed:['discover','下一轮用“间隙缩小”作已知前提','继续问「如果可用间隙已经耗尽，继续伸长会受到什么限制？」用新题找下一处缺口，同时确认上轮学到的关系还能独立调用。'],
 diagnose:['capacity','先检查为什么持续学不动','假设原文、题目、先修、梯度、写回和表征区分度均已复核，分步调用、换接口、共享已有块和固定容量续训仍未恢复。现在有理由试扩，容量瓶颈仍需对照证明。','insert'],
 insert:['attach','在候选层接入一个空白 GNB','保存父快照。新块读入隐藏状态，初始输出为零。核对接入前后的输出与缓存，再确认输出投影能先学，后续梯度能进入块内部。','retry'],
 retry:['learn','用同一批新旧题重跑训练','扩容组与固定容量组从同一父版本出发，都训练方向反例并回放旧题。用匹配的总计算预算比较，试扩和失败的开销一并计入。','weigh'],
 weigh:['restore','比较新增容量的实际贡献','重新检验金属板、反向条件和旧知识，记录显存与时间。只有扩容组稳定胜出、旧题合格、预算可接受且能恢复时，才保留新块。',[['win','试扩通过'],['fail','无益或退步']]],
 win:['compare','新块有效，策略还要单独测试','假设试扩组通过。再从相同父版本出发，对照新旧策略在不同章节里选择扩容时机的能力。若策略效果不稳定，就只保留学生及其新结构。','wide'],
 wide:['judge','新知识与配套结构一起留下','保存模型、GNB 及路由，再独立验证恢复。旧策略继续工作，下一轮优先复用已训练的块，避免为每条新关系重复扩容。','nextWide'],
 nextWide:['discover','换一章，检查能否复用新块','把接缝问题改写成两个物体的相对位移。先测学生能否运用上一轮关系，再检查新块是否仍然有贡献。'],
 fail:['compare','撤回新增结构，保留失败记录','若扩容无益或旧题明显退步，恢复父版本。让 RSI 比较两条规则，一条发现平台就试扩，另一条先查反例覆盖。假设后者在未见任务上稳定更省且表现不降。','back'],
 back:['judge','模型和结构回退，只有选题策略更新','不写入失败权重，不把未学会的关系列为已知。新策略通过了独立对照，可以单独保留。若连策略也未通过，就只记录这次尝试。','nextBack'],
 nextBack:['discover','重新诊断，改用新策略检查缺口','这次先测「两端同向移动」的反例，看看学生究竟缺少相对运动的前提，还是提取不稳。没有新增能力的证据就不计入模型成长。']
};
const tcChoices=(k,example=railExample)=>{const to=example[k]?.[3];return !to?[]:typeof to==='string'?[[to,to.startsWith('next')?'进入下一轮':'下一步']]:to};
function tcPath(step,example=railExample){
 const path=[step];
 while(path[0]!=='start'){
  const prev=Object.keys(example).find(k=>tcChoices(k,example).some(([id])=>id===path[0]));
  if(!prev||path.includes(prev))break;
  path.unshift(prev)
 }
 return path
}
function trainingFormula(id){
 if(id==='learn')return `<section class="tcFormula">
 <h3>学生损失怎样影响答题</h3><p>下式用于原有学生训练。新增的 Res-JEPA 预测器单独学习试训前后的变化，先验证选动作的价值，两种损失分开记录。</p>
 <div class="tcMath"><span>L = L<sub>语言</sub> + λ L<sub>预测</sub> + β L<sub>回放</sub></span>
 <span>L<sub>预测</sub> = 1 − cos(ẑ<sub>Y</sub>, z<sub>Y</sub>)</span></div>
 <p>ẑ<sub>Y</sub> 是从 X 预测的目标表征，z<sub>Y</sub> 是单独编码 Y 的结果。语言项训练生成答案，预测项约束关系，回放项在旧训练对上复算损失。λ、β 用开发集选定，控制后两项的权重。</p>
 <p>先固定同一批输入，分别检查每项损失对共享可训练参数的梯度。再比较启用、停用和打乱预测写回时的回答，区分辅助训练的收益与推理时写回的收益。</p>
 <div class="links">${labLink('P2')}${loopAction('test','四组训练对照')}${mentorLink('checks','梯度与接入检查')}</div></section>`;
 if(id==='attach')return `<section class="tcFormula">
 <h3>如何比较共享与新块接入</h3>
 <div class="tcMath"><span>h′ = h + W<sub>out</sub> F<sub>θ</sub>(h)</span><span>初始 W<sub>out</sub> = 0，h′ = h</span></div>
 <p>共享组在两个位置调用同一个 F 和输出投影，独立组各自持有一套。每组分别使用原始输入和预先定义的转换输入。固定两个位置，先比较复用，确需增加容量时再测试下式的零输出接入。</p>
 <p>F<sub>θ</sub> 是内部随机初始化的新块，W<sub>out</sub> 把它的输出投回原维度。新块读取原层的 h，后续层直接读取融合后的 h′。输出投影初始为零时，原路径不变。</p>
 <p>第一步先查输出投影是否收到梯度。待投影离开零点，再查梯度是否进入块内部。若同时把额外门控和投影都设成零，可能使两者都学不动。</p>
 <div class="links">${mentorLink('checks','查看梯度示例')}<a href="#growth/where">选择生长位置</a></div></section>`;
 if(id==='compare'||id==='choose')return `<section class="tcFormula"><h3>怎样单独验收 RSI</h3><div class="tcMath"><span>策略增益 = 新策略带来的学生进步 − 原策略带来的学生进步</span></div>
 <p>离线选错代价 = 同批可行方案最高留出分 − 所选方案留出分。选对次数、最终答题准确率和策略增益分开记。在线未执行的方案没有真值。</p>
 <p>两边都用同一个学生起点、同一批未见任务与相同总预算。先比较新题进步，再核对遗忘、迁移和成本。若只有教师在场时表现更好，就不能把收益记在学生权重上。</p>
 <div class="links">${rsiGo('replay','新旧策略对照')}${rsiGo('protocol','查看验收方法')}</div></section>`;
 return ''
}
function tcNode(key,items=trainingItems){
 const t=items[key];
 return `<button type="button" class="tcNode ${t.icon?'tcEdge':''}" id="tc-${key}" data-tc="${key}" aria-controls="tcDetail" aria-pressed="false">${t.icon?ico(t.icon,24):''}<b>${t.label}</b><span>${t.sub}</span></button>`
}
function tcBranch(b,items=trainingItems){
 return `<div class="tcLane tc-${b.id}" id="tcLane-${b.id}" role="group" aria-label="${b.name}">
 <button class="tcBranch" id="tcHead-${b.id}" data-fold-tc="${b.id}" aria-expanded="true" aria-controls="tcBody-${b.id}"><span>${ico(b.icon,18)}<b>${b.name}</b><i>${ico('minus',15)}</i></span><small>${b.lead}</small></button>
 <div class="tcPath" id="tcBody-${b.id}">${b.steps.map(k=>tcNode(k,items)).join('')}</div>
 <div class="tcCollapsed" hidden>${b.takeaway}</div></div>${b.exchange?`<div class="tcExchange">${b.exchange}</div>`:''}`
}
function tcDetail(id){
 const t=trainingItems[id],b=trainingOwner(id);
 if(id==='root')return `<div class="tcIntro">
 <h2>一轮结束，下一轮继承什么？</h2>
 <div class="tcCarry">${trainingBranches.map((l,i)=>`<section class="tc-${l.id}"><h3>${ico(l.icon,18)}${['已学会的关系','经验证的学习规则','可复用的神经元块'][i]}</h3><p>${l.takeaway}</p><button data-tc="${['learn','compare','attach'][i]}">${['查看训练损失与梯度','查看 RSI 对照原理','查看 GNB 接入公式'][i]}</button></section>`).join('')}</div>
 <details class="tcOrigin"><summary>首轮如何起步，后续由谁验收？</summary><p>${t.how}</p><p>${t.guard}</p><div class="links">${labLink(t.stage)}${papers(t.refs)}</div></details></div>`;
 return `<div class="tcFocus tc-${b?.id||'end'}"><div class="tcHeading">
 <div><span>${b?.name||'三条分支共同验收'} · ${t.label}</span><h2>${t.title}</h2></div>
 <button class="action" data-tc="root">${ico('tree',16)}返回总览</button></div>
 <div class="tcExplanation"><div><h3>训练理念</h3><p>${t.idea}</p></div><div><h3>实现原理</h3><p>${t.how}</p></div><div><h3>传给下一步</h3><p>${t.out}</p></div></div>
 ${trainingFormula(id)}
 ${wfAnchor(({discover:'03',learn:'04',transfer:'10',review:'06',choose:'12',compare:'12',capacity:'05',attach:'08',restore:'09',judge:'11'})[id]||'00','打开对应执行流程','growthLink')}
 ${['choose','review','compare','judge'].includes(id)?roleLink('select','查看选错方案的代价','growthLink'):['capacity','attach','restore'].includes(id)?roleLink('share','对照共享与独立模块','growthLink'):roleLink('diagnose','检查第二步知识调用','growthLink')}
 ${resLink(['choose','compare'].includes(id)?'rank':['discover','review','capacity'].includes(id)?'gap':id==='attach'||id==='restore'?'gnb':'plan','Res-JEPA · '+(['choose','compare'].includes(id)?'对照候选排序':['discover','review','capacity'].includes(id)?'检查预测偏差':'查看变化预测方法'),'growthLink')}
 <div class="tcLimit"><b>验收边界</b><span>${t.guard}</span></div>
 <div class="links tcRefs">${labLink(t.stage)}<a href="#tree/${t.topic}">${ico('tree',16)}对应研究</a><a href="#loop/map/${t.loop}">${ico('loop',16)}论文协作</a>${id==='judge'?loopAction('replay','七次验收演示'):''}${useLink(id==='compare'?'cost':id==='learn'?'methods':'course','查看短训记录','')}${papers(t.refs)}</div>
 </div>`
}
function tcCase(step,ops=false){
 const example=ops?opExample:railExample,owner=ops?opOwner:trainingOwner,items=ops?opItems:trainingItems;
 const [id,title,body]=example[step],path=tcPath(step,example),prev=path.at(-2),options=tcChoices(step,example);
 return `<div class="tcExample tc-${owner(id)?.id||'end'}">
 <div class="tcExampleText"><div class="tcCaseLabel">${ops?ico('tune',16)+'Down 矩阵切片 · 案例':ico('book',16)+'钢轨留缝 · 教学示例'}<span>假设路径，非实测</span></div>
 <div class="tcCaseWhere">第 ${path.length} 步 · ${owner(id)?.name||'三个循环'} · ${items[id].label}</div>
 <h2>${title}</h2><p>${body}</p></div>
 <div class="tcCaseControls">
 ${prev?`<button class="action" data-rail="${prev}">上一步</button>`:''}
 ${options.length?options.map(([key,label])=>`<button class="action tcPrimary" data-rail="${key}">${label}</button>`).join(''):'<button class="action tcPrimary" data-rail="start">重新演示</button>'}
 ${prev&&options.length?'<button class="tcReset" data-rail="start">从头看</button>':''}
 </div></div>`
}

let tcObserver=null,tcAnimation=0;
function stopTrainingObserver(){
 tcObserver?.disconnect();tcObserver=null;
 if(tcAnimation)cancelAnimationFrame(tcAnimation);
 tcAnimation=0
}
function queueTrainingWires(){
 if(tcAnimation)return;
 tcAnimation=requestAnimationFrame(()=>{tcAnimation=0;drawTrainingWires()})
}
// All edge endpoints follow the visible buttons, including wrapped labels and folded branches.
function drawTrainingWires(){
 const scene=el('tcScene'),svg=el('tcWires');
 if(!['training','ops'].includes(state.view)||!scene||!scene.getBoundingClientRect)return;
 const rect=scene.getBoundingClientRect(),W=rect.width,H=rect.height;
 if(!W||!H)return;
 const phone=window.matchMedia('(max-width: 960px)').matches;
 const box=node=>{
  const b=node.getBoundingClientRect(),l=b.left-rect.left,t=b.top-rect.top;
  return {l,t,r:l+b.width,b:t+b.height,x:l+b.width/2,y:t+b.height/2}
 };
 const node=k=>box(el('tc-'+k)),root=node('root'),judge=node('judge'),carry=box(el('tcBack'));
 const colors={knowledge:'#6e66d9',strategy:'#147d73',structure:'#ad631b',common:'#8492ad',back:'#4e60a3'};
 let lines=[],labels=[];
 const edge=(d,c='common',end=true,back=false)=>lines.push(`<path d="${d}" stroke="${colors[c]}" ${end?`marker-end="url(#tce-${c})"`:''} ${back?'stroke-dasharray="5 5"':''}/>`);
 const rails=(state.view==='ops'?opBranches:trainingBranches).map(b=>{
  const head=el('tcHead-'+b.id),a=box(head),closed=head.getAttribute('aria-expanded')==='false';
  const parts=closed?[box(head.parentNode.querySelector('.tcCollapsed'))]:b.steps.map(node);
  const points=[a,...parts];
  points.forEach((item,j)=>{
   if(!j)return;
   const prev=points[j-1];
   if(j===1&&phone)edge(`M${a.x} ${a.b}V${a.b+(item.t-a.b)*.42}H${item.x}V${item.t-2}`,b.id);
   else edge(`M${prev.r} ${prev.y}H${item.l-2}`,b.id)
  });
  return {b,a,closed,parts,z:parts.at(-1)}
 });
 if(!phone){
  const first=rails[0],last=rails[2],lx=(root.r+first.a.l)/2,rx=(judge.l+first.z.r)/2;
  edge(`M${root.r} ${root.y}H${lx} M${lx} ${first.a.y}V${last.a.y}`,'common',false);
  edge(`M${rx} ${first.z.y}V${last.z.y} M${rx} ${judge.y}H${judge.l-3}`);
  rails.forEach(({a,b,z})=>{
   edge(`M${lx} ${a.y}H${a.l-2}`,b.id);
   edge(`M${z.r} ${z.y}H${rx}`,b.id,false)
  });
  const signals=state.view==='ops'?opSignals:[['复测偏差','动作与预期','迁移与遗忘'],['瓶颈证据','试扩条件','增益与代价']];
  for(let j=0;j<2;j++){
   if(rails[j].closed||rails[j+1].closed)continue;
   signals[j].forEach((label,i)=>{
    const high=rails[j].parts[i],low=rails[j+1].parts[i];
    const down=(j===0)===(i!==1);
    const x=high.x-((label.length*14+10)/2),start=down?high.b:low.t,finish=down?low.t-3:high.b+3;
    edge(`M${x} ${start}V${finish}`,down?rails[j].b.id:rails[j+1].b.id);
    labels.push(`<text x="${x+9}" y="${(high.b+low.t)/2}" dy=".35em">${label}</text>`)
   })
  }
  edge(`M${judge.x} ${judge.b}V${carry.y-10}q0 10 -10 10H${root.x+10}q-10 0 -10 -10V${root.b+3}`,'back',true,true)
 }else{
  const x=14,y=W-11;
  edge(`M${root.l} ${root.y}H${x}V${rails.at(-1).a.y}`,'common',false);
  edge(`M${y} ${rails[0].z.y}V${judge.y}H${judge.r+2}`);
  rails.forEach(({a,b,z})=>{
   edge(`M${x} ${a.y}H${a.l-2}`,b.id);
   edge(`M${z.r} ${z.y}H${y}`,b.id,false)
  });
  edge(`M${judge.x} ${judge.b}V${carry.y}H3V3H${root.x}V${root.t-2}`,'back',true,true)
 }
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 svg.innerHTML=`<defs>${Object.entries(colors).map(([key,c])=>`<marker id="tce-${key}" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L6 3 0 6Z" fill="${c}"/></marker>`).join('')}</defs>
 <g fill="none" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round">${lines.join('')}</g><g fill="#4c5d76" font-size="14">${labels.join('')}</g>`
}
function trainingView(id,sub){
 const view=state.view,ops=view==='ops',root=el(view);
 // Both screens share one diagram template and SVG IDs. Mount only the active instance.
 const inactive=el(ops?'training':'ops');
 inactive.innerHTML='';inactive.onclick=null;
 if(ops&&id==='learn'){root.onclick=null;root.classList.remove('tcWalking');dlView(root,sub);return}
 if(ops&&id==='inverse'){root.onclick=null;root.classList.remove('tcWalking');ivView(root,sub);return}
 if(ops&&id==='cactus'&&typeof cxView==='function'){root.onclick=null;root.classList.remove('tcWalking');cxView(root,sub);return}
 const items=ops?opItems:trainingItems,branches=ops?opBranches:trainingBranches;
 const owner=ops?opOwner:trainingOwner,example=ops?opExample:railExample;
 const known=k=>Object.hasOwn(items,k);
 const head=ops?`<div><div class="kicker">${ico('tune',17)}独立研究主线 · 软件与硬件性能</div>
 <h1>算子循环优化</h1><p class="intro">知识循环预测瓶颈，RSI 选择改法，结构循环改写算子。真机结果决定保留什么、下轮试什么。</p></div>
 <div class="tcHeaderLinks"><a class="action ivHome" href="#ai">AI 训练索引</a><a class="action" href="#ops/learn">算子决策训练</a><a class="action" href="#ops/inverse">算子反推与生成</a><a class="action" href="#ops/cactus">Cactus · INT4 案例</a><a class="action" href="#ops/cactus/audit">证据复核</a>${wfAnchor('13','算子执行流程')}${resLink('ops','预演算子改动')}<a class="action" href="#refs/ops">${ico('library',16)}资料 · ${operatorSources.size}</a></div>`:`<div><div class="kicker">${ico('sprout',17)}Growing JEPA · LFM2.5-350M</div>
 <h1>三个循环如何实现持续成长</h1>
 <p class="intro">知识循环查哪一步出错，策略循环挑修复方法，结构循环先复用已有模块。独立验收后再进入下一轮。</p></div>
 <div class="tcHeaderLinks"><a class="action ivHome" href="#ai">AI 训练索引</a><a class="action" href="#ops/learn">算子决策训练</a><a class="action" href="#ops/inverse/trace">一条轨迹三种监督</a>${wfAnchor('','实验流程树')}${roleLink('diagnose','两跳实验')}${useLink('course','论文复用')}${resLink()}${loopAction('map','论文协作图')}${opLink()}</div>`;
 const footer=ops?`<span>示例不运行内核。性能预测仅用于排序，保留实现需要真机对照。</span><div class="links">${trainingLink('root','训练原理树')}<a href="#tree/group/ops">算子分支</a><a href="#refs/ops">算子资料</a></div>`:`<span>图中组合为本项目的训练方案。原论文结论及适用范围见各节点与资料索引。</span><div class="links">${loopAction('test','四组对照')}${loopAction('replay','多轮验收')}<a href="#refs/loop">协作资料</a></div>`;
 let step=id==='case'?(Object.hasOwn(example,sub)?sub:'start'):null;
 let key=step?example[step][0]:known(id)?id:'root';
 root.innerHTML=`<div class="wrap trainWrap"><div class="pageHead">${head}</div>
 <section class="tcShell" aria-label="${ops?'算子循环优化树状图':'训练理念与实现原理树状图'}">
 <div class="tcBar"><div class="tcMode" role="group" aria-label="展示方式"><button data-view-tc="map">${ico('tree',16)}${ops?'三循环协作树':'训练原理树'}</button><button data-view-tc="case">${ico(ops?'tune':'book',16)}${ops?'Down 案例':'跟着例题走'}</button></div>
 <span class="tcHint"></span>
 <button class="action tcFoldAll" id="tcFoldAll">收起分支</button></div>
 <div class="tcScene" id="tcScene">
 <svg id="tcWires" aria-hidden="true"></svg>
 ${tcNode('root',items)}
 <div class="tcTrunk">${branches.map(b=>tcBranch(b,items)).join('')}</div>
 ${tcNode('judge',items)}
 <span class="tcBack" id="tcBack">${ico('loop',16)}${ops?'实测回流经验库，下一轮复用合格实现与策略':'下一轮沿用通过验收的知识、策略和结构'}</span></div>
 <div class="sr">${ops?'知识循环提供瓶颈证据和候选排序，学习策略选择改写方式，结构循环生成候选并复测。正确性、整模收益和搜索策略分别验收。':'知识循环向学习策略反馈错因、迁移与遗忘。学习策略选择训练材料并决定试扩条件。结构循环向学习策略反馈瓶颈与代价。三条分支独立验收后进入下一轮。'}</div>
 <div id="tcSample" aria-live="polite" hidden></div></section>
 <article id="tcDetail" tabindex="-1" aria-live="polite"></article>
 <div class="tcFooter">${ico('library',18)}${footer}</div>
 </div>`;
 const foldBranch=(id,closed)=>{
  const h=el('tcHead-'+id),lane=el('tcLane-'+id);
  h.setAttribute('aria-expanded',String(!closed));
  h.querySelector('i').innerHTML=ico(closed?'plus':'minus',15);
  el('tcBody-'+id).hidden=closed;
  lane.querySelector('.tcCollapsed').hidden=!closed;
  lane.classList.toggle('isClosed',closed)
 };
 const updateFolds=()=>{
  const anyClosed=branches.some(b=>el('tcBody-'+b.id).hidden);
  el('tcFoldAll').textContent=anyClosed?'展开分支':'收起分支';
  el('tcFoldAll').setAttribute('aria-expanded',String(!anyClosed));
  queueTrainingWires()
 };
 function render(rewrite=true){
  const b=owner(key);
  if(step)branches.forEach(g=>foldBranch(g.id,false));
  else if(b)foldBranch(b.id,false);
  root.querySelectorAll('[data-view-tc]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.viewTc===(step?'case':'map'))));
  root.querySelectorAll('.tcNode').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.tc===key)));
  root.querySelectorAll('[data-fold-tc]').forEach(n=>n.disabled=!!step);
  el('tcFoldAll').hidden=!!step;
  el('tcSample').hidden=!step;
  el('tcSample').innerHTML=step?tcCase(step,ops):'';
  el('tcDetail').innerHTML=ops?opDetail(key):tcDetail(key);
  if(ops&&key==='judge')bindOpDecision();
  root.classList.toggle('tcWalking',!!step);
  const hint=root.querySelector('.tcHint');
  hint.textContent=step?'高亮节点对应当前步骤。选择其他节点可返回树图。':ops?'横向看步骤，上下看反馈。点击独立验收可试算加速效果。':'横向看步骤，上下看反馈。点击节点查看实现原理。';
  if(rewrite)window.history.replaceState(null,'','#'+view+(step?'/case/'+step:key==='root'?'':'/'+key));
  updateFolds()
 }
 function align(area,focus=false){
  requestAnimationFrame(()=>{
   if(state.view!==view||!el(area))return;
   const target=el(area);
   if(focus)target.focus({preventScroll:true});
   target.scrollIntoView({block:area==='tcDetail'?'start':area==='tcSample'?'nearest':'start'})
  })
 }
 function goExample(next){
  if(!Object.hasOwn(example,next))return;
  step=next;key=example[step][0];render();
  const nextBtn=el('tcSample').querySelector('.tcPrimary');
  if(nextBtn)nextBtn.focus({preventScroll:true});
  align('tcSample')
 }
 root.onclick=e=>{
  const t=e.target.closest('button');
  if(!t||t.disabled)return;
  const {tc,foldTc,viewTc,rail}=t.dataset;
  if(rail){goExample(rail);return}
  if(viewTc==='case'){goExample(step||'start');return}
  if(viewTc==='map'){step=null;key='root';render();return}
  if(t.id==='tcFoldAll'||foldTc){
   const targets=foldTc?branches.filter(b=>b.id===foldTc):branches;
   const close=targets.every(b=>!el('tcBody-'+b.id).hidden);
   targets.forEach(b=>foldBranch(b.id,close));
   if(close&&targets.includes(owner(key))){key='root';render()}else updateFolds();
   return
  }
  if(known(tc)){
   const fromDetail=!!t.closest('#tcDetail');
   const isBack=tc==='root'&&fromDetail;
   step=null;key=tc;render();
   if(isBack){el('tc-root').focus({preventScroll:true});align('tcScene')}
   else if(innerWidth<=960||fromDetail){align('tcDetail',true)}
   else requestAnimationFrame(()=>el('tcDetail')?.scrollIntoView({block:'nearest'}))
  }
 };
 render(false);
 tcObserver=new ResizeObserver(queueTrainingWires);
 [el('tcScene'),...root.querySelectorAll('.tcNode,.tcBranch,.tcCollapsed')].forEach(n=>tcObserver.observe(n));
 if(step)align('tcSample');
 else if(key!=='root'&&innerWidth<=960)align('tcDetail')
}
