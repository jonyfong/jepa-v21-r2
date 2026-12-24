'use strict';
// Synthesis nodes keep public evidence, local controls and the untested 350M plan separate.
const roleSources=['B03','C14','S02','J02'];
const rolePages={diagnose:'知识调用',share:'模块复用',select:'RSI 选优'};
const roleHref=(page='diagnose')=>'#lab/role/'+page;
const roleLink=(page='diagnose',label=rolePages[page],cls='action')=>`<a href="${roleHref(page)}" class="${cls}">${ico(page==='select'?'loop':page==='share'?'layers':'test',16)}${label}</a>`;
const roleDownload=(label='下载实验包')=>`<a class="action" href="jepa-two-hop.zip" download="JEPA_两跳知识复用实验.zip">${ico('paper',16)}${label}</a>`;
groups.unshift({id:'roles',name:'知识复用',icon:'book',color:'#5145c9',tint:'#eeedff'});
const roleNodes=[
 {id:'twoHop',twig:'知识循环',s:1,adopt:0,short:'两步知识调用',name:'分别会答，为什么合起来就错？',stage:'P1',page:'diagnose',sources:['B03','C13','C14'],resRelated:['composition','detect','write','resGap'],
  model:'两跳 接口 知识调用 传递 隐藏向量 站点',
  finding:'先问两条单步事实，再让其中一条第一次出现在组合题的第二步。两跳推理研究中，增加中间实体监督也未能改善最终答题。需要直接检查下一步能否用上前一步。',
  method:'保持权重不变，比较直接作答和传入模型自己预测的中间答案。再故意换一个中间答案，检查输出是否跟着改变。',
  stat:['45.08% → 99.84%','合成实验 · 冻结权重后改传预测概率','10 组关系表的平均值。另 10 组从 47.81% 提高到 99.61%。使用封闭的 32 类站点，350M 待测。'],
  limit:'若给正确中间站仍失败，优先检查第二步是否会用这条事实。若分步恢复，需排除多一次计算和提示格式带来的变化。',
  trial:'记录两条事实均答对的样本数、该组直接组合正确率和分步增益。对照同预算文字草稿。真实中间答案仅作诊断。'},
 {id:'tieBlock',twig:'结构循环',s:1,adopt:1,short:'同一模块重复调用',name:'同一个模块能否承担两步计算？',stage:'P3',page:'share',sources:['S02','C14','B03'],resRelated:['reuse','capacity','preserve','intent'],
  model:'孙俊涵 Junhan Sun INTACT 参数共享 复用 GNB 扩容',
  finding:'孙俊涵等人的 INTACT 在 PushT 上发现，完全共享的动作模块优于独立且容量翻倍的模块。合成推理研究也在特定条件下观察到跨层共享有助于组合迁移。',
  method:'冻结 350M 主干，让同一小块在两个位置各调用一次。独立模块、共享模块分别试原始状态与转换后的状态，再决定是否试扩。',
  stat:['96.88%','合成实验 · 共享模块直接传向量','共享块 4,352 参数，等宽独立块 8,704 参数得到 45.08%。改传概率后二者接近，参数量不能代表计算量。'],
  limit:'视觉动作模块、合成推理和语言模型分属不同任务。不能据此直接合并基座的预训练层，也不能把节省参数量当成加速。',
  trial:'分别做等宽和等参数量对照，计入调用次数、时间、显存和旧知识退步。只有固定容量方案持续落后且排查完训练故障，才隔离试扩。'},
 {id:'pickCost',twig:'策略循环',s:2,adopt:0,short:'选错方案的代价',name:'RSI 用什么题才能选对方案？',stage:'P6',page:'select',sources:['J02','R06','R07','S03'],resRelated:['resRank','rsi','blind','opPolicy'],
  model:'Res-JEPA 选优差距 后悔值 regret RSI 专测题 固定策略',
  finding:'借用 Res-JEPA 表 5 的比较方式，让不同评估方法对同一批候选排序。先锁定选择，再看独立题上所选方案与候选中最优方案相差多少。',
  method:'同一批候选分别用普通组合题和第二步专测题选择。留出不同的第二条事实验收，同时比较始终用同一方案的固定策略。',
  stat:['2/10 与 10/10','合成实验 · 两个独立方案中选对的次数','分别用普通 32 题和专测 32 题选择。固定选轮流训练的方案也能 10 次全中。'],
  limit:'即使选中最优，学生准确率仍可能低。动态 RSI 能否跨任务超过最强固定策略，尚待独立验证。',
  trial:'设置最佳方案会随任务变化的题流。锁定候选、成本和同分规则，先登记再揭晓。算子另按正确实现的整图时延差验收。'}
];
topics.unshift(...roleNodes.map(n=>({...n,g:'roles'})));
const roleStages={
 P0:['固定第二步的留出事实','按第二条事实分组，保留单步教学，禁止该事实在任何训练组合中担当第二步。封存数据版本、模板、预算及多种子。','复现 416 条训练题与 352 条评测题的演练划分。开发与最终专测的第二条事实无交集。正式盲测另换种子。','diagnose'],
 P1:['测知识调用，再分配短训预算','闭卷拆问两步、合问一次、传入学生自己预测的中间答案，另做等预算文字草稿与改站反例。用真实中间答案复查第二步。','报告单步全对的数量、该组组合分、分步增益、换站跟随率、耗时与旧题保持。给答案的试验不得计为学生成绩。','diagnose'],
 P2:['隔离中间信息传递的影响','同一检查点先做无更新干预。显式两次调用与内部表示转换分开评估，比较原始、转换和故意错配。单独保留原有写回开关对照。','转交下游的信息来自学生预测。对照操作与额外计算后仍改善留出题，才支持换接口。换提示或分步获益单独归因。','diagnose'],
 P3:['比较共享、独立与复用后再试扩','冻结主干，在固定两个接入位置做共享或独立小块 × 原始或转换接口四组。分别匹配宽度和总参数量，保留原路径和固定容量续训。','先排除知识、调用、接口和训练故障。复用足够则停止。否则隔离试扩，只有超过最强固定方案、旧题和资源达标且恢复成功才保留。','share'],
 P4:['把学过的关系换到新位置','下一章用已学事实作第二步。另测不同表述、反向条件和历史题，按中间事实分组，使用新的验收题。','记录即时与延迟表现、旧知识退步及按事实分组的稳定性。盲题和答案不进入回放库。','diagnose'],
 P5:['分离共享与接口的收益','先固定学生训练配方，分别比较两种接口下共享相对独立的收益，再换任务族复测。与 JEPA × 回放、残差 × 监督分开。','给出四组原始分数、同种子差值、成本与旧题保持。检查得分上限，不能把两个单项收益直接相加。','share'],
 P6:['用同一批候选测选错代价','冻结候选顺序、同分规则和预算。对照普通 32 题、普通 96 题、第二步专测 32 题。先封存所选方案，独立评测者再用另外 96 题复测全池。','报告选中率、所选分、最优分与差距。跨任务对照最强固定策略与旧策略。若赢家不变或新策略无净优势，仅保留学生改进。算子单独验收。','select']
};
for(const [id,[title,description,acceptance,page]] of Object.entries(roleStages)){
 const j=stages.findIndex(s=>s.id===id),tasks=stages[j].tasks;
 const task={id:id+'.'+String(tasks.length+1).padStart(2,'0'),title,description,acceptance};
 // Show the reuse checks before structural trials, without changing existing task IDs.
 if(id==='P3'||id==='P1')tasks.unshift(task);else tasks.push(task);
 stageNotes[j][5]=[...new Set([...roleNodes.find(n=>n.page===page).sources,...stageNotes[j][5]])];
}
const roleStepLink=id=>roleStages[id]?roleLink(roleStages[id][3],'两跳实验 · '+roleStages[id][0],'growthLink'):'';
