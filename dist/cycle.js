'use strict';
// Each handoff is a proposal for this project. The source evidence has its own field.
const loopSteps = [
 {id:'discover',name:'发现缺口',tag:'SEA · SENATOR',stage:'P6',topics:'detect searchgap generate pair book',sources:'G02 W02 G03 C01',
 title:'把一道错题变成一组可复测的关系',
 evidence:'SEA 从已知事实错误寻找相关错误。SENATOR 沿知识图谱寻找不确定的路径，并据此合成补训数据。',
 input:'上轮稳定版本、教材原文、错题和按章节随机抽取的题。保留随机入口，覆盖从未出过错的区域。',
 output:'给每个疑似缺口记录概念、关系、证据段落、题目变体与错误频率，交给诊断环节。按文档或关系族隔离训练题和验收题。',
 stop:'找不到原文或多次采样无法复现时，先复核题目。模型自信度只用来排查。',
 next:['diagnose']},
 {id:'diagnose',name:'重判错因',tag:'RKI · 开闭卷',stage:'P6',topics:'openbook retrieval composition assist reverse combine',sources:'W01 W07 C13 B05 B06',
 title:'同一题再次答错，下一轮可能要换方法',
 evidence:'RKI 在更新后重新测识别、回忆与应用。组合缺口研究先确认每条前提都能答对，再统计推论的失败率。',
 input:'对同一关系分别做识别、换说法闭卷回忆、提供原文、逐条前提和组合推理。固定解码条件并打乱选项。',
 output:'前提缺失就补材料，换问法不稳就练提取，前提全对而总题错，先测第二步与自答分步。分步恢复查接口，给正确中间答案仍错查第二步覆盖。多类题一起恶化时先检查训练分支。',
 stop:'开卷改善只能缩小范围。排除数据、梯度、训练不足并确认固定容量停滞后，才允许试扩。',
 next:['teach','stability','grow']},
 {id:'teach',name:'补知识',tag:'SEAL · SOAR',stage:'P4',topics:'origins interlink transfer sample curriculum trialfit',sources:'N01 W04 R02 L03 B08 W08 N02',
 title:'让教师出题，用学生的进步选材料',
 evidence:'SEAL 用临时适配器评估学习材料。SOAR 在数学任务上用学生在另一批题上的进步指导教师。自编辑模板搜索未超过最强的固定改写基线。',
 input:'教师 LLM 只读已核对的教材段落和开发集错因。为缺失事实做改写，为组合错误做跨段题与只改一个条件的反例。',
 output:'先按 Skill-it! 的思路，比较均匀抽样、补先修、练提取和练组合。每组短训后都测事实、改写、组合与旧知。选样复杂时，再拿 LESS 与简单检索比较，留下有原文依据、能改善未见变体的训练对及来源编号。丢弃试跑权重。',
 stop:'教师与原文冲突就隔离样本。仅原题提高就退回重判，搜索不胜固定改写就保留更简单的方案。',
 next:['train','diagnose']},
 {id:'stability',name:'修训练',tag:'SADL · 梯度',stage:'P1',topics:'stable shortcut plasticity drift',sources:'S01 S03 G12 D08',
 title:'先分清学不动和装不下',
 evidence:'孙俊涵等的 SADL 工作提示，投影输出 Z 仍有变化时，编码器输出 H 可能已经难以区分样本。该证据来自视觉世界模型。',
 input:'用固定探针分别测基座隐藏层、可训练分支 H 和投影 Z 的样本差异、有效秩及梯度，检查标签泄漏与无效更新。',
 output:'在能接收梯度的分支单独试表征约束，和无约束组比较。恢复区分度后，再用相同训练对复测答题与迁移。',
 stop:'冻结层不会被该损失直接更新。只有投影指标变好或梯度断开时，修正接入点，暂缓扩容。',
 next:['train','diagnose']},
 {id:'grow',name:'试扩容',tag:'SCG · FiUni',stage:'P3',topics:'expand capacity where reuse preserve',sources:'G01 G11 W05 W06 D04',
 title:'在固定容量对照失败后，才试新单元',
 evidence:'SCG 在合成视觉环境试增宽、加深和失败恢复。FiUni 提供复用或新建的参考，Gate-Zero 提供保持初始输出的接入方式。',
 input:'同一稳定快照、反复出现的缺口和固定容量的最佳对照。先对照共享或独立的模块、原始或转换的接口。复用不足，才比较一次只改一个位置的试扩候选。',
 output:'记录层位、参数增量、显存与训练成本。比较零输出投影和零门控两种初始化，逐个核对初始输出、缓存一致性及后续梯度。',
 stop:'两处同时置零可能切断梯度。若固定容量追平、输出漂移或资源超限，撤销试扩，恢复原结构。',
 next:['train','reject']},
 {id:'train',name:'新旧同训',tag:'LLM-JEPA · ER-JEPA',stage:'P4',topics:'write causal sem replay continual',sources:'llm er L01 W11',
 title:'把新材料和历史样本一起交给 JEPA',
 evidence:'ER-JEPA 已把历史配对样本回放接入 LLM-JEPA，在四个任务上做过对照。推理时无需读取该回放库。多轮教材学习的保持率仍需测量。',
 input:'新知识的语义配对、上轮已核实的历史训练对、稳定快照。先按固定比例均匀取旧样本，记录每个样本的来源和版本。',
 output:'从同一起点比较普通微调、加 JEPA、加回放和两者同用。只把候选参数、训练清单、损失与成本送去独立验收。',
 stop:'先查过期事实和冲突，再尝试 CAMR 的兼容性筛选。若只有训练损失改善，回查语义配对及预测写回是否有效。',
 next:['verify','stability']},
 {id:'verify',name:'独立验收',tag:'CLIF · MQuAKE',stage:'P5',topics:'pairtest blind stamp chain abstract',sources:'B01 B14 B15 S03 R07 L02',
 title:'同时测会了什么、忘了什么、能否迁移',
 evidence:'CLIF 提供持续学习评测，MQuAKE 检查知识改动后的多跳推论。借鉴孙俊涵等 CLEAR-LeWM 的固定清单与配对对照原则，文本任务另设判分规则。',
 input:'用未交给教师的验收集，固定题目、随机种子和推理预算。关掉外部检索、提示增强及教师，配对运行父版本、候选和同预算对照。',
 output:'按轮记录新题收益、旧题逐组最大回退、改写与跨章迁移、推论一致性、总成本。过期事实按时间标签另算。最终盲测单独封存。',
 stop:'新知识无增益、旧能力超出噪声容限、迁移或预算失败均拒绝。结果不确定时保留父版本，独立复测。',
 next:['accept','reject']},
 {id:'accept',name:'保留新版',tag:'版本库 · 回放库',stage:'P6',topics:'lineage',sources:'R03 T03 T04',
 title:'让下一轮继承确实学会的内容',
 evidence:'DGM 提供保存与再选历史版本的思路。适配器格式和训练检查点文档说明了保存范围，动态结构需自行验证恢复。',
 input:'通过验收的候选、父版本编号、模型与结构配置、优化器、随机状态、回放样本版本及成本记录。',
 output:'先在独立进程验证恢复后的输出和下一训练步，再提升为稳定版。只把合格训练对并入回放库，将这一轮的新任务列入下一轮旧题组。',
 stop:'恢复不一致就不提升版本。验收题和最终盲测题均不得进入回放库。',
 next:['next','reject']},
 {id:'reject',name:'回到旧版',tag:'恢复 · 失败记录',stage:'P6',topics:'rollback resume repair',sources:'T02 T03 T04 R07',
 title:'撤销失败更新，保留这次失败的教训',
 evidence:'训练恢复文档给出检查点机制。ErrorBook-RSI 把应保留的改进与需要修正的退化分开记录。',
 input:'验收失败的原因类别、父快照和本轮开销。比如同义改写提高了，但上轮刚学会的事实显著退步。',
 output:'恢复父模型、优化器、路由、随机状态和回放库。只保留开发集错因、汇总退化和消耗，下一轮试回放或更小的更新。',
 stop:'不把失败候选当成新起点。恢复校验失败、连续无进步或用完预算时暂停并交人复查。',
 next:['next','diagnose']},
 {id:'next',name:'更新学习策略',tag:'RSI · GEPA · RKI',stage:'P6',topics:'prompts budget economy rsi cycles',sources:'R01 R06 R08 L04 R09 W01 N03',
 title:'把学生的进步和控制器的进步分开测',
 evidence:'GEPA 可用文字反馈优化提示。Waiting for Gödel 的对照显示，验证分上涨未必使后续提案更好。智能体的共享提示和记忆同样可能遗忘。',
 input:'稳定版本、开发集失败类型、各动作的净收益和剩余预算。只让控制器读开发记录，验收由独立程序负责。',
 output:'对相同的新目标与父快照，比较固定规则、旧策略和新策略。仅当新策略在独立任务上稳定胜出且成本合格时才更新它，再重新抽样找缺口。',
 stop:'策略失败只回退策略，保留已通过的学生版本。若只改善提示表现，不能记作学生权重获得新知识。',
 next:['discover']}
].map(item=>({...item,topics:item.topics.split(' '),sources:item.sources.split(' ')}));
for(const [key,ids,keys] of [['discover',['resGap'],['J02']],['stability',['resProbe'],['risk']],['train',['residual','resEffect','resAction'],['J02','J03']],['next',['resGrow','resRank'],['J02']]]){
 const s=loopSteps.find(s=>s.id===key);
 s.topics.push(...ids);s.sources=[...new Set([...s.sources,...keys])];
 if(key==='discover')s.input+=' 同时复查偏差超出波动的开发记录和被预测器准确预报的失败。';
 if(key==='train'){
  s.evidence+=' Res-JEPA 只在视觉规划检验了变化预测，可借用其监督设计。';
  s.output+=' 固定学生配方后，另用同批试验记录对照直接预测与残差预测。'
 }
 if(key==='next')s.output+=' 在共享候选池封存排序，独立评测选中项和池内最佳可行项之间的差距。';
}
for(const [key,id,src] of [['diagnose','twoHop',['B03','C14']],['grow','tieBlock',['S02','C14']],['next','pickCost',['J02','R06']]]){
 const s=loopSteps.find(v=>v.id===key);s.topics.push(id);s.sources=[...new Set([...s.sources,...src])]
}
const loopSources=new Set(loopSteps.flatMap(s=>s.sources));
const loopStep=id=>loopSteps.find(s=>s.id===id);
function loopAction(view='map',label='论文协作图'){
 return `<a class="action" href="#loop/${view}">${ico('loop',17)}${label}</a>`
}
function loopLinkForTopic(t){
 const m=loopSteps.find(s=>s.topics.includes(t.id));
 return m?`<a class="growthLink loopEntry" href="#loop/map/${m.id}">${ico('loop',17)}论文协作 · ${m.name}</a>`:''
}
function loopRefLink(k){
 return loopSteps.filter(s=>s.sources.includes(k)).map(s=>`<a href="#loop/map/${s.id}">${ico('loop',15)}${s.name}</a>`).join('')
}

function loopDiagram(id){
 const rows=[['discover','diagnose'],['teach','stability','grow'],['train','verify'],['accept','reject'],['next']];
 const arrows=[
 'M276 33H319','M450 66V84H100V98','M450 84H300V98','M450 84H500V98',
 'M100 168V186H150V200','M300 168V186H150','M500 168V186H300',
 'M276 237H319','M450 270V288H150V302','M450 270V302',
 'M150 372V390H300V404','M450 372V390H300'
 ];
 return `<div class="loopCols">
 <section class="mentorBox loopChart" id="loopChart">
 <div class="mentorTitle"><h2>一轮学习怎么接起来</h2><span class="loopLabel">350M 拟议流程</span></div>
 <div class="flowHint">选一个环节，查看依据、交给下一步的内容和停止条件。</div>
 <div class="loopScheme">
 <svg aria-hidden="true" viewBox="0 0 600 474" preserveAspectRatio="none"><defs>
 <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 6 3 0 6Z" fill="#8495bd"/></marker>
 <marker id="arrBack" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 6 3 0 6Z" fill="#14876c"/></marker></defs>
 <g fill="none" stroke="#91a1c2" stroke-width="1.6" stroke-linejoin="round">
 ${arrows.map(d=>`<path vector-effect="non-scaling-stroke" d="${d}" ${/[398]8$|H319$|200$|302$|404$/.test(d)?'marker-end="url(#arr)"':''}/>`).join('')}
 <path d="M174 441H10Q-4 441 -4 425V48Q-4 33 10 33H20" stroke="#14876c" stroke-dasharray="5 4" marker-end="url(#arrBack)" vector-effect="non-scaling-stroke"/></g></svg>
 ${rows.map(row=>`<div class="loopRow ${row.length===3?'triple':''}">${row.map(k=>{let s=loopStep(k);return `<button data-network="${k}" aria-controls="loopDetail" aria-pressed="${k===id}"><b>${s.name}</b><small>${s.tag}</small></button>`}).join('')}</div>`).join('')}
 <span class="returnTag">下一轮</span>
 </div>
 <p class="flowHint">中间三条路按错因选择。先查分步调用，再补材料或修接口，共享与固定容量续训仍停滞才试扩。验收后只走保留或回退其中一条。</p>
 </section>
 <article class="mentorBox loopDetail" id="loopDetail" tabindex="-1" aria-live="polite">${loopExplain(id)}</article>
 </div>
 <div class="loopPair">
 <section class="mentorBox"><h3>学生把能力留下来</h3><p>把本轮学会的能力加入下轮旧题组。关掉教师和检索后，学生仍能回答新问法、组合旧前提，同时旧题不超限，才保留参数更新。</p><div class="links">${loopAction('test','看四组对照')}${loopAction('replay','看七次尝试')}</div></section>
 <section class="mentorBox"><h3>控制器把经验留下来</h3><p>失败也留下可复查的开发记录。用同样的任务、起点和总预算比较不同提案者。控制器与学生用独立版本号，任何一方都能单独回退。</p><div class="links">${rsiLink('核对 RSI 的边界')}${labLink('P6')}</div></section>
 </div>`
}
function loopExplain(id){
 const s=loopStep(id);
 return `<div class="mentorTitle"><div class="kicker">${ico('layers',16)}${s.name}</div>${labLink(s.stage)}</div>
 <h2>${s.title}</h2>
 <div class="loopProof"><b>论文或工具已支持的部分</b><div>${s.evidence}</div></div>
 <div class="loopHandoff">${[['接收',s.input],['交付',s.output],['止步',s.stop]].map(([k,v])=>`<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>
 <div class="loopSub">查阅依据</div><div class="links">${papers(s.sources)}</div>
 <div class="loopSub">沿这条线继续</div><div class="links">${useLink(id==='next'?'cost':id==='train'?'methods':'course','论文复用记录','')}${trainingFromLoop(id)}${roleLink(id==='next'?'select':id==='grow'||id==='stability'?'share':'diagnose','两跳对照','')}${resLink(id==='next'?'rank':id==='discover'?'gap':'plan','残差实验','')}${s.next.map(k=>`<button class="loopJump" data-hop="${k}">${loopStep(k).name}</button>`).join('')}
 <a href="#tree/${s.topics[0]}">${ico('tree',15)}研究树</a>
 <button class="toGraph" data-up="true">回到协作图</button></div>`
}
function activateLoopNode(id,fromDetail){
 if(!loopStep(id))return;
 el('loopDetail').innerHTML=loopExplain(id);
 document.querySelectorAll('#loop [data-network]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.network===id));
 window.history.replaceState(null,'','#loop/map/'+id);
 if(innerWidth<=900||fromDetail){
  el('loopDetail').focus({preventScroll:true});
  el('loopDetail').scrollIntoView({block:'start'})
 }
}
function loopMapEvents(sub){
 el('loopChart').onclick=e=>{
  const n=e.target.closest('[data-network]');if(n)activateLoopNode(n.dataset.network,false)
 };
 el('loopDetail').onclick=e=>{
  const n=e.target.closest('button');if(!n)return;
  if(n.dataset.hop)activateLoopNode(n.dataset.hop,true);
  if(n.dataset.up){
   const target=document.querySelector('#loopChart [aria-pressed=true]');
   if(target)target.focus({preventScroll:true});
   el('loopChart').scrollIntoView({block:'start'})
  }
 };
 if(loopStep(sub)&&innerWidth<=900)requestAnimationFrame(()=>el('loopDetail')?.scrollIntoView({block:'start'}))
}
const interactionExamples=[
 ['两项互补',[50,54,53,60]],
 ['只有相加',[50,54,53,57]],
 ['仍输给单项',[50,60,43,56]]
];
const groupNames=['普通微调','微调 ＋ JEPA','微调 ＋ 回放','微调 ＋ JEPA ＋ 回放'];
const loopFormat=v=>(v>0?'+':'')+Number(v.toFixed(2));
function interaction(values){
 if(values.length!==4||values.some(n=>typeof n!=='number'||!Number.isFinite(n)||n<0||n>100))return null;
 const [a,b,c,d]=values;
 const top=Math.max(a,b,c);
 return {extra:+(d-b-c+a).toFixed(2),edge:+(d-top).toFixed(2),best:'ABC'.split('').filter((k,i)=>values[i]===top).join('、')}
}
function interactionResult(values){
 const t=interaction(values);
 if(!t)return '<p>四组均需填写 0 至 100 之间的正确率。</p>';
 const {extra,edge,best}=t;
 return `<div class="loopPair measures">
 <div><small>D 相对最强对照（${best}）</small><strong>${loopFormat(edge)} <span>个百分点</span></strong><div>${edge>0?'组合分数最高':edge===0?'组合与最强对照持平':'组合低于最强对照'} · D − max(A, B, C)</div></div>
 <div><small>两种方法的交互效应</small><strong>${loopFormat(extra)} <span>个百分点</span></strong><div>${extra>0?'超过单项收益之和':extra===0?'与单项收益相加一致':'低于单项收益之和'} · D − B − C ＋ A</div></div>
 </div><p>${edge>0?(extra>0?'组合值得进入旧知识和迁移复测。':'即使组合领先，也没有观察到超出相加的收益。'):'优先复核更简单的对照。交互值单独为正，也不足以选用组合。'}这里仅计算正确率尺度的差值，单次分数无法证明统计显著性。</p>`
}
function loopTests(){
 return `<section class="mentorBox">
 <div class="mentorTitle"><h2>JEPA 和回放一起用，多学到了多少？</h2><span class="loopLabel warm">示例数据 · 可替换</span></div>
 <p>填入同一批未见新题的闭卷正确率（%）。四组从同一份 350M 权重出发，都使用 LoRA 和下一个词元预测损失。只切换表征预测与旧样本回放。</p>
 <div class="choiceLinks">${interactionExamples.map(([name],i)=>`<button class="action" data-demo="${i}">${name}</button>`).join('')}</div>
 <div class="loopInputs">${groupNames.map((label,i)=>`<label><span><b>${'ABCD'[i]}</b>${label}</span><span><input id="ablation${i}" type="number" step="any" inputmode="decimal" min="0" max="100" value="${interactionExamples[0][1][i]}" aria-label="${label}正确率">%</span></label>`).join('')}</div>
 <div id="interactionResult" aria-live="polite">${interactionResult(interactionExamples[0][1])}</div>
 <p class="flowHint">输入只用于当前页面的计算，离开页面即重置。示例值与论文结果、项目实测无关。</p></section>
 <section class="mentorBox"><h2>先复用已试过的搭配</h2><div class="links">${useLink("methods","记录五类题的实测分数","")}${resLink("evidence","为什么保留全部组合","")}</div>
 <div class="loopCompare">
 ${[
 ['LLM-JEPA × 历史回放','ER-JEPA 在 NL-RX、GSM8K、Spider 和 NQ-Open 上做过联合实验。','固定首轮选出的练习，完整保留 A 至 D。检查合用是否超过最强单项，同时看两项是否互补。长期保持另测。',['llm','er']],
 ['SEAL × 改写模板库','自编辑策略搜索把模板库接入 SEAL。在单段任务上胜过较弱基线，仍未超过最强手写改写。','保留固定改写作对照。教师只在开发集上生成和选择材料，先冻结策略再比较训练办法。',['W04','L03']],
 ['连续更新 × 旧题复测','SEAL 的连续更新实验出现旧任务退步。按时间和容量评测的研究还发现，比较时点可能改变方法排序。','逐轮保存旧题表现和参数量。分开测旧事实、修订过的事实及受影响的推论。',['W04','L02','B14','B15']]
 ].map(([title,prior,plan,ids])=>`<article><h3>${title}</h3><p>${prior}</p><p><b>350M 复验</b>　${plan}</p><div class="links">${papers(ids)}</div></article>`).join('')}
 </div></section>
 <section class="mentorBox"><h2>再逐项接入，避免一次改动太多</h2>
 <div class="loopSteps">${[
 ['01','锁定四组起点','在 E0、P0–P2 验证加载、无扰动接入、梯度和预测写回。锁定数据划分、LoRA 层位与秩、种子和训练词元上限。A 与 B 使用相同新题，C 与 D 用相同的历史训练对替换等量新题。另做等新样本量或等计算量复测。','test'],
 ['02','检验回放选样','在有回放的组内，用 CAMR 式筛选替换均匀回放，固定回放比例。单列过期、冲突、重复材料，防止把旧错误重新写回。','train'],
 ['03','检验选题和诊断','固定获胜的训练方案，逐个加入 SEA 相邻搜索、RKI 错因分流和 SEAL 试训选材。分别对照随机选题、统一补训、固定改写。教师推理和被丢弃的试训都计费。','diagnose'],
 ['04','检验容量和策略','先验证中间答案的调用和重复使用同一模块。固定容量仍停滞才试增宽和加深。冻结获胜训练配方，把新旧控制器放在相同的未见任务流上单独比较。','grow']
 ].map(([n,h,p,k])=>`<article><b>${n}</b><div><h3>${h}</h3><p>${p}</p></div><a class="topicInline" href="${k==='test'?'#lab/P0':'#loop/map/'+k}">${k==='test'?'接入':loopStep(k).name}</a></article>`).join('')}</div>
 <div class="loopProof"><b>进入多轮验证的条件</b>按同一题与种子配对，按独立章节或关系族估计不确定性，并跨种子复核。先用重复基线确定波动和退步容限，再锁定门槛。候选还要通过旧题、跨章迁移、成本和恢复测试。保留完全未参与选型的最终盲测集。</div>
 <div class="links">${loopAction('replay','看逐轮验收')}${labLink('P5')}${papers(['L01','W01','R06'])}</div></section>`
}
function bindLoopTests(){
 const inputs=groupNames.map((_,i)=>el('ablation'+i));
 const refresh=()=>el('interactionResult').innerHTML=interactionResult(inputs.map(n=>n.valueAsNumber));
 inputs.forEach(n=>n.addEventListener('input',refresh));
 document.querySelectorAll('#loop [data-demo]').forEach(b=>b.onclick=()=>{
  inputs.forEach((n,i)=>n.value=interactionExamples[+b.dataset.demo][1][i]);refresh()
 })
}

// Fictional scores and costs. Neither exported nor counted as project progress.
const loopCohorts=['原有知识','事实提取','同义改写','跨段组合','条件反例','跨章迁移'];
const loopTrials=[
 [44,57,[91,62],8,'核对原文后补事实','青岚站的接驳车只在工作日运营。教师生成可追溯到原文的问答，临时试训挑出有效材料。','把事实提取列入旧题组。下一轮改用不同说法复问。','teach'],
 [39,61,[90,55,65],10,'只练新问法','学生能回答更多同义问法，但原先会答的事实出现退步。','恢复父版本。再次尝试同一缺口，这次加入经过核实的旧样本。','reject'],
 [39,59,[90,61,63],12,'加入历史回放','从父版本重新训练，保留相同的新问法任务，并回放历史事实。','将新问法纳入保留清单，继续测试能否连接两段前提。','train'],
 [33,51,[90,61,62,57],13,'把事实组合成推论','第二段说明换乘要预留十分钟。学生两步都能答。假设已检查中间信息和调用，仍需组合练习。','把跨段推论记入旧题组。下一轮只改一个条件查边界。','diagnose'],
 [47,60,[90,61,62,56,59],24,'试扩一个候选块','假设共享、传递修复和固定容量续训都已停滞。针对周末停运的反例试增宽，同时复跑固定容量对照。','移除候选块并回到父版本。重新检查正例和反例能否区分，保留失败开销。','grow'],
 [47,60,[90,61,62,56,63],11,'换成成对反例','保持原结构，只把工作日和周末成对呈现，用未见日期复测。','把条件反例也纳入回归测试。用新章节检验迁移。','teach'],
 [31,44,[89,60,62,56,62,48],15,'复用关系处理新章节','迁移到另一个车站的班次与换乘规则。关掉教师和外部检索，单独测学生。','新章节变成下轮要保护的旧能力。重新抽查弱点，并另用未见任务对照新旧控制器。','next']
];
function computeLoopTrace(){
 let stable=[91],peaks=[91],spent=0,version=0;
 return loopTrials.map(([before,control,scores,cost,method,task,lesson,key],i)=>{
  const parent=version,old=stable.slice(),high=peaks.slice(),goal=old.length;
  const gain=scores[goal]-Math.max(control,before);
  const drops=peaks.map((p,j)=>p-scores[j]),drop=Math.max(...drops,0);
  spent+=cost;
  const reason=spent>100?'累计开销超过预算':drop>2?loopCohorts[drops.indexOf(drop)]+'回退 '+drop+' 个百分点':gain<=0?'新题未超过最强对照':'新题胜出，旧题与成本合格';
  const pass=spent<=100&&drop<=2&&gain>0;
  if(pass){stable=scores.slice();peaks=scores.map((v,j)=>Math.max(v,peaks[j]??v));version++}
  return {before,control,scores,cost,method,task,lesson,key,old,high,drop,goal,gain,pass,reason,spent,version,parent,step:i+1,result:stable.slice()}
 })
}
const loopTrace=computeLoopTrace();
function loopReplayCard(n){
 const r=loopTrace[n-1];
 return `<div class="traceTitle"><div><span>第 ${n} 次尝试 · ${loopCohorts[r.goal]}</span><h2>${r.method}</h2></div><strong class="traceDecision ${r.pass?'pass':'fail'}">${r.pass?'保留':'回退'} · V${r.parent} → V${r.version}</strong></div>
 <p>${r.task}</p>
 <div class="traceStats">${[['新题 · 候选 / 对照',r.scores[r.goal]+'% / '+r.control+'%'],['旧题最大回退',r.drop+' 个百分点'],['累计开销',r.spent+' / 100'],['已保留更新',r.version+' 次']].map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
 <div class="traceReason ${r.pass?'pass':'fail'}"><b>${r.reason}。</b>本轮用去 ${r.cost} 单位。${r.lesson}</div>
 <div class="traceGrid"><div>
 <div class="loopSub">本轮逐组核对 · 正确率 %</div>
 <table class="traceTable"><thead><tr><th>知识组</th><th>起点</th><th>历史峰值</th><th>候选</th><th>保留</th></tr></thead>
 <tbody>${r.scores.map((v,j)=>`<tr class="${j===r.goal?'fresh':r.high[j]-v>2?'loss':''}"><th>${loopCohorts[j]}${j===r.goal?' · 新':''}</th><td>${r.old[j]??r.before}</td><td>${r.high[j]??'—'}</td><td>${v}</td><td>${r.result[j]??r.before}</td></tr>`).join('')}</tbody></table>
 </div><div><div class="loopSub">版本记录 · 失败也计入成本</div>
 <div class="traceHistory">${loopTrace.slice(0,n).map(q=>`<button data-round="${q.step}" aria-current="${q.step===n?'step':'false'}"><span>${q.step}　${q.method}</span><b class="${q.pass?'pass':'fail'}">${q.pass?'保留':'回退'} V${q.version}</b></button>`).join('')}</div></div></div>
 <div class="links">${loopAction('map/'+r.key,'查看这一步的论文')}${labLink('P6')}</div>`
}
function loopReplay(n){
 return `<section class="mentorBox replayPanel">
 <div class="mentorTitle"><h2>青岚站教材 · 七次尝试，哪些能留下？</h2><span class="loopLabel warm">虚构演示 · 未运行模型</span></div>
 <p>示例规则要求新题同时超过训练前和同预算对照，每组旧题相对历次保留版本的峰值最多下降 2 个百分点，累计开销不超过 100 单位。假设其他检查均通过。</p>
 <div class="roundBar"><button class="action" id="previousTrial" data-round="${n-1}" ${n===1?'disabled':''}>上一步</button>
 <div>${loopTrace.map(r=>`<button data-round="${r.step}" aria-label="第 ${r.step} 次尝试" aria-current="${r.step===n?'step':'false'}">${r.step}</button>`).join('')}</div>
 <button class="action" id="nextTrial" data-round="${n===loopTrace.length?1:n+1}">${n===loopTrace.length?'从头看':'下一步'}</button></div>
 <div id="traceBody" aria-live="polite">${loopReplayCard(n)}</div></section>
 <section class="mentorBox"><h2>为什么每轮都要回头测？</h2>
 <p>如果每一轮只比上一轮，连续的小退步可能一直被放过。这里用各组在已保留版本里的最好成绩检查累计退步。真实试验要用独立重复测量校准容限，防止偶然的高分导致误拒。</p>
 <p>示例只演示验收逻辑。它不能证明回放一定有效，也不能认定扩容无效。归因需要同起点、同预算、多个随机种子的对照。控制器的跨任务改善还要独立验证。</p>
 <div class="links">${loopAction('test','查看四组对照')}${papers(['L02','R07','L04'])}</div></section>`
}
function bindLoopReplay(){
 const panel=el('loop').querySelector('.replayPanel');
 panel.onclick=e=>{
  const button=e.target.closest('button[data-round]');if(!button||button.disabled)return;
  const n=Number(button.dataset.round);
  if(!loopTrace[n-1])return;
  const back=el('previousTrial'),forward=el('nextTrial');
  back.disabled=n===1;back.dataset.round=n-1;
  forward.dataset.round=n===loopTrace.length?1:n+1;
  forward.textContent=n===loopTrace.length?'从头看':'下一步';
  panel.querySelectorAll('.roundBar>div button').forEach(b=>b.setAttribute('aria-current',+b.dataset.round===n?'step':'false'));
  const jump=!!button.closest('.traceHistory');
  el('traceBody').innerHTML=loopReplayCard(n);
  window.history.replaceState(null,'','#loop/replay/'+n);
  if(jump)panel.querySelector('.roundBar').scrollIntoView({block:'start'})
 }
}
function cycleView(tab,sub){
 const choices=[['map','协作图'],['reuse','论文复用'],['test','四组对照'],['replay','多轮演示']];
 const view=choices.some(([key])=>key===tab)?tab:'map';
 const n=Number.isInteger(+sub)&&loopTrace[+sub-1]?+sub:1;
 el('loop').innerHTML=`<div class="wrap mentor loopWrap">
 <div class="pageHead"><div><div class="kicker">${ico('sprout',16)}LFM2.5-350M + Growing JEPA</div>
 <h1>${view==='reuse'?'四次短训，下一轮练什么？':'让这一轮学会的，成为下一轮的起点'}</h1>
 <p class="intro">${view==='reuse'?'从同一份模型权重出发。先比较练习，再验证 JEPA 和回放的组合，最后核算全部耗时。':'把论文接成持续学习流程。分别验收学生能力和 RSI 策略，完整组合尚待 350M 实测。'}</p></div>
 <div class="mentorHeadLinks">${view==="reuse"?useQuickLinks():resLink('evidence','残差四组消融')}${trainingLink()}<a class="action" href="#refs/loop">${ico('library',16)}关联资料 · ${loopSources.size}</a><a class="action" href="#growth/rsi">${ico('loop',16)}RSI 方案</a></div></div>
 <nav class="mentorTabs" aria-label="持续成长视图">${choices.map(([key,label])=>`<a href="#loop/${key}" ${key===view?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
 ${view==='map'?loopDiagram(loopStep(sub)?.id||'train'):view==='reuse'?useView(sub):view==='test'?loopTests():loopReplay(n)}
 </div>`;
 if(view==='map')loopMapEvents(sub);
 else if(view==='reuse')bindUse(sub);
 else if(view==='test')bindLoopTests();
 else bindLoopReplay()
}
