'use strict';
// The only measured figures on these screens are Table 2 and other attributed paper results.
// No example or edited value changes the project record.
const resTasks=[
 {key:'plan',rank:'rank',tab:'知识补训',heading:'哪种补训能让学生独立解出组合题？',
  parent:'同一学生快照',anchor:'固定 350M 与探针题组',actions:['补足先修事实','改写同一关系','训练组合反例'],
  outputs:['新题答对多少','旧题遗忘多少','耗费多少词元'],measure:'组合题正确率的变化',unit:'百分点',
  test:'按概念族留出。教师与检索退出后，学生独立回答新题、旧题、条件反转和跨章题。逐题区分新学会和原来会、现在错。',
  pass:'新题提升超过预设波动，旧题、迁移、成本与恢复均通过。只提交经独立复验的学生版本。',
  fail:'回退候选。先修正确而组合错，先查第二步单步覆盖、传递与写回，再决定是否练组合。',
  links:()=>trainingLink('learn','学生训练')+loopAction('test','JEPA × 回放')+labLink('P1')},
 {key:'gnb',rank:'grow',tab:'GNB 试扩',heading:'增加容量比继续训练原结构更有效吗？',
  parent:'最佳固定容量版',anchor:'先查数据、写回、分步与共享对照',actions:['复用已有块','扩宽已有块','插入新块'],
  outputs:['新题净增益','旧知识损失','额外显存与延迟'],measure:'相对固定容量的正确率变化',unit:'百分点',
  test:'同一快照、数据与总成本。先查零输出等价、梯度、传递和共享模块。固定容量仍停滞，再比较续训、复用、扩宽、插入。测试时隐藏原始故障类型。',
  pass:'新结构稳定超过最佳固定对照，旧能力、成本和恢复合格。保留结构、权重和路由的兼容版本。',
  fail:'恢复父结构、优化器与随机状态。归档误扩和漏扩。剩余偏差只用于提出下一次调查。',
  links:()=>trainingLink('attach','GNB 写回')+labLink('P3')+'<a href="#growth/capacity">容量排查</a>'},
 {key:'kernel',rank:'ops',tab:'算子改写',heading:'调整 Gate 与 Up 的执行关系，整图会更快吗？',
  parent:'已验证的算子版本',anchor:'固定硬件、模型、精度与设备分工',actions:['交换执行顺序','调整并行时机','合并两路计算'],
  outputs:['关键路径等待','组合完成时间','整图逐词延迟'],measure:'整图每词延迟的变化',unit:'ms/token',
  test:'先确认 Gate 和 Up 读取同一输入且无相互依赖。固定形状和布局，预热后交替复测。组合从输入就绪量到两路全部完成，不能累加重叠时间。',
  pass:'精度和边界输入通过，整图逐词延迟降幅超出波动。另测预填充、P95、显存及不同形状。只在复测通过的范围内替换。',
  fail:'分开记录单核与组合的有效加速。整图未获益时保持默认实现。错误输出无速度成绩，回查依赖和资源争用。',
  links:()=>opLink('opPredict','预测收益')+opLink('judge','整模验收')+opLink('opPolicy','跨算子复测')}
];
function resTaskNav(i,rank=false){
 return `<div class="rxToggle" role="group" aria-label="试验对象">${resTasks.map((d,j)=>`<a href="#lab/res/${rank?d.rank:d.key}" ${i===j?'aria-current="true"':''}>${d.tab}</a>`).join('')}</div>`
}
function resView(route){
 const i=Math.max(0,resTasks.findIndex(d=>d.key===route||d.rank===route));
 const page=resTasks.some(d=>d.rank===route)?'rank':route==='gap'||route==='evidence'?route:'plan';
 const title={plan:'预测一次改动会带来什么',evidence:'残差预测在什么条件下有效',gap:'预测偏差值得追查吗',rank:'哪种预测能选对方案'};
 el('lab').innerHTML=`<div class="wrap mentor rx">
 <div class="pageHead"><div><div class="kicker">${ico('test',17)}Res-JEPA　·　${page==='evidence'?'公开论文数据':'实验设计 · 尚未实测'}</div><h1>${title[page]}</h1></div>
 <div class="links">${roleLink(page==='rank'?'select':i===1?'share':'diagnose','两跳实验','')}<a href="#tree/group/res">${ico('tree',16)}残差研究树</a><a href="#lab/P1">${ico('cpu',16)}350M 实验路线</a><a href="#refs/res">${ico('library',16)}资料索引</a></div></div>
 <nav class="mentorTabs" aria-label="残差实验">${Object.entries(resSections).map(([k,n])=>`<a href="#lab/res/${k==='rank'?resTasks[i].rank:k==='plan'?resTasks[i].key:k}" ${page===k?'aria-current="page"':''}>${n}</a>`).join('')}</nav>
 ${page==='plan'?resPlan(i):page==='evidence'?resEvidence():page==='gap'?resGap():resRank(i)}
 </div>`;
 if(page==='evidence')bindResEvidence();
 if(page==='gap')bindResGap();
 if(page==='rank')bindResRank(i)
}
function resPlan(i){
 const d=resTasks[i];
 return `<section class="mentorBox rxPlan">
 <div class="rxLine"><h2>${d.heading}</h2>${resTaskNav(i)}</div>
 <div class="rxDiagram" aria-label="从父版本分出三项动作，用预测排序，再复测选中的方案">
 <div class="rxAnchor">${ico(i===2?'tune':'layers',23)}<b>${d.parent}</b><span>${d.anchor}</span></div>
 <div class="rxLanes">${d.actions.map((a,j)=>`<span><b>${a}</b></span>`).join('')}</div>
 <div class="rxPredict"><b>预演每种动作</b><strong>ẑ′ = z + Δẑ</strong><span>先登记排序与预算</span></div>
 <div class="rxLanes rxOutput">${d.outputs.map(a=>`<span>${a}</span>`).join('')}</div>
 <div class="rxAnchor rxFinish">${ico('verify',24)}<b>独立复测</b><span>保留或恢复父版</span></div>
 </div>
 <div class="rxFeedback">${ico('loop')}用实际变化校正下轮判断。每个动作都预测三项结果，同时保留基线选择。</div>
 <div class="rxCols">${[['怎样试',d.test],['何时保留',d.pass],['失败后怎么做',d.fail]].map(([h,p])=>`<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
 <div class="links">${resLink(d.rank,'试算候选排序')}${resLink('gap','复查预测偏差')}${d.links()}</div>
 </section>
 <section class="mentorBox"><div class="rxLine"><h2>如何训练变化预测器</h2><span class="rxTag">拟议迁移方法</span></div>
 <p>预测器只决定优先试什么。学生仍按原配方训练，GNB 另测激活写回。先用开发试验建立配对记录，再离线训练预测器。</p>
 <ol class="rxList">
 <li><b>保存同一起点</b><span>记录父版本、输入族、种子和可见的原始状态。对照无改动与同动作复跑，估计自然波动。按父轨迹和任务族分开训练、开发与留出数据。</span></li>
 <li><b>用同一把尺编码</b><span>用固定探针采集前后记录。共享编码器在同一参数版本中生成 z 和 z′。真实差值为 z′ − z。更换探针后重测基准。预测端只能看 z、动作和事先已知的条件。</span></li>
 <li><b>分离两类预测</b><span>直接组预测 ẑ′，取 ẑ′ − sg(z) 作为预测变化。残差组先预测 Δẑ，再加上 sg(z)。sg 仅切断相加路径的反向梯度。两组最小化未来表征的均方误差。</span></li>
 <li><b>核对动作与结果</b><span>四组共用观测差反推动作、当前状态读出和防坍塌约束。只切换两项额外监督，分别从预测增量恢复动作、回归实测变化。若多个动作不可区分，标记歧义并单测去掉动作损失的版本。</span></li>
 <li><b>在新任务上选方案</b><span>同一起点、候选、参数规模、评价规则与总预算。加上预测零变化、简单回归和固定规则。做动作打乱、相似动作不同结果及未见任务族测试。若预测更准却选得更差，保留旧策略。</span></li>
 </ol>
 <div class="rxNote">学生能力、结构收益和选方案的能力分别验收。只把允许的开发记录写回经验库。盲测题与逐题反馈隔离，不参与下一轮提案。</div>
 <div class="links">${useLink('course','记录四次短训','')}${resLink('evidence','查看论文两组消融')}${trainingLink()}${labLink('P6')}${papers(['J02','risk','S01'])}</div></section>`
}
// Table 2, columns kept in the paper's displayed precision. Index 0 is the reported mean.
const resAblations=[
 ['四项平均',88.80,89.00,82.60,92.20],
 ['Cube',81.93,82.73,80.53,95.40],
 ['Push-T',92.40,92.20,78.73,89.40],
 ['Reacher',81.80,82.20,71.53,84.00],
 ['Two-Room',99.07,98.87,99.60,100.00]
];
const resNum=n=>(n>1e-9?'+':'')+(Math.abs(n)<1e-9?0:n).toFixed(2).replace('-','−');
function resEvidence(){
 return `<section class="mentorBox"><div class="rxLine"><h2>预测方式 × 变化监督</h2><span class="rxTag">原论文表 2 · 规划成功率</span></div>
 <div class="rxToggle rxBench" role="group" aria-label="切换论文任务">${resAblations.map(([n],j)=>`<button data-rx-task="${j}" aria-pressed="${j===0}">${n}</button>`).join('')}</div>
 <div id="rxMatrix" aria-live="polite">${resMatrix(0)}</div>
 <p>四组都保留观测差反推动作（ORAG）和当前状态监督（PSG）。开关的两项是从预测变化恢复动作（PRAG），以及读出物理变化（PTG）。直接组先预测未来再求差。</p>
 <div class="links">${link('https://arxiv.org/pdf/2612.30832#page=6','原文表 2')}${resLink('plan','350M 迁移对照')}${loopAction('test','另一个实验 · JEPA × 回放')}</div>
 </section>
 ${useAblations()}
 <section class="mentorBox"><h2>三个指标分别回答不同的问题</h2><div class="rxCols">
 <div><h3>95.40%　规划成功率</h3><p>表 1 的 OGBench-Cube 仿真结果。Delta-JEPA 的 79.27% 引用自原论文。两者相差 16.13 个百分点，包含多项差异。</p></div>
 <div><h3>5.444 mm　位置读出</h3><p>表 3 在冻结表征上拟合独立线性探针，测当前方块位置的均方根误差。最终到位判据见图 3，阈值为 40 mm。</p></div>
 <div><h3>61.6%　选优差距降幅</h3><p>表 5 在相同的 48 个候选上比较。选中项与最佳项的平均代价差从 40.418 降到 15.507 mm。单位是距离，不能换算成算子提速。</p></div>
 </div><div class="rxNote">Chen 的有限反例提醒我们，即使表征没有坍塌且预测误差很低，仍可能遗漏任务关键信息。保留条件反转、独立测验和最简预测器对照。</div>
 <div class="links">${papers(['J02','J03','risk'])}${resLink('rank','同池排序试算')}</div></section>`
}
function resMatrix(j){
 const [name,a,b,c,d]=resAblations[j],off=b-a,on=d-c,diff=on-off;
 const best=Math.max(a,b,c,d);
 const val=v=>`<td class="${v===best?'rxBest':''}"><strong>${v.toFixed(2)}%</strong><span class="rxMeter"><i style="width:${v}%"></i></span></td>`;
 return `<div class="rxCompare"><table><caption class="sr">${name}四组成功率</caption>
 <thead><tr><th>变化监督</th><th>直接预测</th><th>残差预测</th><th>残差增益</th></tr></thead>
 <tbody>${[['关闭',a,b,off],['开启',c,d,on]].map(([s,x,y,g])=>`<tr><th scope="row">${s}</th>${val(x)}${val(y)}<td>${resNum(g)}</td></tr>`).join('')}</tbody></table>
 <div class="rxNumber"><span>${name} · 交互差</span><b>${resNum(diff)} <small>个百分点</small></b><p>${d<best?'该任务中完整组合未获最高分，需保留简化对照。':'完整组合在此对照中得分最高。应再检查跨种子稳定性。'}</p></div></div>
 <p class="rxHint">残差增益按同一行相减，单位为百分点。交互差 = 开启后的增益 − 关闭后的增益。依据论文展示值计算，未检验统计显著性。</p>`
}
function bindResEvidence(){
 bindUseAblations();
 const bs=el('lab').querySelectorAll('[data-rx-task]');
 for(const b of bs)b.onclick=()=>{for(const o of bs)o.setAttribute('aria-pressed',String(b===o));el('rxMatrix').innerHTML=resMatrix(+b.dataset.rxTask)}
}


const resGapCases=[
 ['先排噪声',6,1,2,false,true,false,false,false,false],
 ['预测准仍失败',0,0,2,true,true,false,false,false,false],
 ['只需校准预测器',2,8,2,true,false,false,false,false,false],
 ['先查调用',6,0,2,true,true,true,false,false,true],
 ['申请试扩',6,0,2,true,true,true,true,true,true]
];
function resDecision(values,checks){
 if(values.length!==3||values.some(n=>!Number.isFinite(n)||Math.abs(n)>100)||values[2]<0)return null;
 const [pred,actual,tol]=values,[repeat,fail,clean,called,shared,plateau]=checks;
 const error=Math.abs(pred-actual),alarm=error>tol+1e-9;
 let step,reason,dest;
 if(!repeat){step='先重测，暂缓归因';reason='从父快照复跑，固定探针、数据划分与种子。检查标签、样本量、测量漂移和无改动波动。';dest='P0'}
 else if(!fail){
  step=alarm?'校准预测器，保留当前结构':'暂未发现该项缺口';
  reason=alarm?'任务已通过。复核动作描述、训练分布与读出误差。若变化对任务有利，另按独立验收规则判断是否保留。':'保留随机探题，另查旧知识、条件反转和迁移，避免只检查预测器挑出的任务。';dest=alarm?'P1':'P4'
 }else if(!clean){
  step='复查学生的真实失败';reason='重查错标、泄漏和先修，比较开卷、闭卷、改写与组合题。核对梯度、H 与 Z 的区分度以及预测写回。';dest='P1'
 }else if(!called){
  step='先检查第二步知识调用';reason='拆问两条事实、直接组合、传入学生自己的中间答案。给正确答案仍错查第二步覆盖，分步能恢复则比较错配、草稿和传递方式。';dest='P2'
 }else if(!shared){
  step='先对照共享和独立模块';reason='固定两个位置，比较同一块调用两次与独立小块，分别开关接口转换。未排除复用不足前，暂缓试扩。';dest='P3'
 }else if(!plateau){
  step='先做固定容量修复';reason='从同一快照比较补先修、换训练对、继续训练与修复写回。记录最好固定方案和成本，冻结容量。';dest='P3'
 }else{
  step='可申请 GNB 对照试验';reason='只允许在隔离快照试扩。复用、增宽、加深与最佳固定方案等预算对照，通过独立答题、旧知、资源和恢复测试后再决定是否保留。';dest='P3'
 }
 return {error,alarm,step,reason,dest,calibrate:repeat&&fail&&alarm}
}
function resGap(){
 return `<section class="mentorBox">
 <div class="rxLine"><h2>补训后的组合题表现</h2><span class="rxTag">开发集试算 · 示例可改</span></div>
 <p>一条线核对预测与实测的差距，另一条线检查学生是否仍在失败。下方数值是正确率变化的百分点，容限由无改动和重复试训事先校准。</p>
 <div class="rxToggle rxBench">${resGapCases.map(([title],j)=>`<button data-rx-gap="${j}">${title}</button>`).join('')}</div>
 <div class="rxGapLayout"><div>
 <div class="rxNums">${['预测变化','实际变化','波动容限'].map((n,j)=>`<label>${n}<input data-rx-num type="number" min="${j===2?0:-100}" max="100" step="any" inputmode="decimal"></label>`).join('')}</div>
 <div class="rxChecks">${['相同条件多次复测，测量可信','独立开发题仍然未达标','已排除错标、先修、梯度、表征与写回故障','已核对第二步覆盖、自答分步与接口转换','已对照共享与独立模块，复用仍不足','同预算下最佳固定容量方案仍停滞'].map(t=>`<label><input type="checkbox" data-rx-flag>${t}</label>`).join('')}</div>
 </div><div class="rxNote rxDecision" id="rxDecision" role="status"></div></div>
 </section>
 <section class="mentorBox"><h2>怎样证明多发现了真实缺口？</h2>
 <p>在预先标注、对发现器隐藏错因的题组中，分别执行随机探题、按错题探查、按偏差探查、两路联合探查。每组使用相同题量与总成本，另随机复核未触发项，记录查准率、召回率、误扩与漏扩。</p>
 <div class="links"><a href="#growth/detect">自主发现</a><a href="#growth/llm/diagnose">教师复核</a>${resLink('gnb','试扩对照')}${resLink('rank','试算预演效果')}</div></section>`
}
function bindResGap(){
 const list=k=>[...el('lab').querySelectorAll('[data-rx-'+k+']')],nums=list('num'),flags=list('flag'),btns=list('gap');
 function render(active=-1){
  btns.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===active)));
  const d=resDecision(nums.map(n=>n.valueAsNumber),flags.map(f=>f.checked));
  el('rxDecision').innerHTML=d?`<span>绝对偏差　<b>${Number(d.error.toFixed(4))} 个百分点</b> · ${d.alarm?'超出容限':'容限内'}</span><h3>${d.step}</h3><p>${d.reason}${d.calibrate?' 同时检查预测器失准。':''}</p><div class="links">${labLink(d.dest)}${roleLink(flags[3].checked?'share':'diagnose','两跳对照','')}${flags[1].checked&&flags.every(f=>f.checked)?resLink('gnb','试扩方案'):trainingLink('discover','定位缺口')}</div>`:'请填写有效数值。变化在 −100 至 100 之间，容限在 0 至 100 之间。'
 }
 function apply(j){
  const [,a,b,c,...checks]=resGapCases[j];
  nums.forEach((n,i)=>n.value=[a,b,c][i]);flags.forEach((n,i)=>n.checked=checks[i]);render(j)
 }
 btns.forEach((b,j)=>b.onclick=()=>apply(j));
 [...nums,...flags].forEach(n=>n.oninput=()=>render());
 apply(0)
}
// All gains are signed changes from the same parent. Lower raw latency is better.
// Each row contains direct forecast, residual forecast, measured change, and independent guard.
const resSamples=[
 [[5,1,0,true],[3,4,3,true],[2,7,6,true]],
 [[1,2,1,true],[3,4,2,true],[2,5,4,false]],
 [[-.03,-.02,-.01,true],[-.08,-.04,-.02,true],[-.05,-.10,-.06,true]]
];
function resChoice(rows,col,latency){
 let winner=-1,best=0;
 rows.forEach((r,j)=>{
  if(col===2&&!r[3])return;
  const benefit=latency?-r[col]:r[col];
  if(benefit>best){winner=j;best=benefit}
 });
 return winner
}
function resScore(rows,latency){
 if(rows.length!==3||!rows.every(r=>r.length===4&&r.slice(0,3).every(n=>Number.isFinite(n)&&Math.abs(n)<=(latency?1e6:100))&&typeof r[3]==='boolean'))return null;
 const best=resChoice(rows,2,latency),value=j=>j===-1?0:rows[j][2],sign=latency?-1:1;
 return {best,choices:[0,1].map(col=>{
  const j=resChoice(rows,col,latency),ok=j===-1||rows[j][3];
  return {j,valid:ok,delta:ok?value(j):null,regret:ok?Math.max(0,sign*(value(best)-value(j))):null}
 })}
}
function resRank(i){
 const item=resTasks[i];
 return `<section class="mentorBox">
 <div class="rxLine"><h2>同一起点、同一批候选</h2>${resTaskNav(i,true)}</div>
 <p>填入${item.measure}（${item.unit}）。${i===2?'延迟下降记为负数，越小越好。':'正确率上升记为正数，越大越好。'} 先比较两种预测各自会选什么，再揭晓可替换的模拟实测数据。</p>
 <div class="rxPool" id="rxPool">
 <div class="rxPoolHeader"><span>候选动作</span><span>直接预测</span><span>残差预测</span><span class="rxTruth">实测变化</span><span class="rxTruth">约束通过</span></div>
 <div class="rxBaseRow"><b>${i===1?'固定容量续训':'不改动'}</b><span>0</span><span>0</span><span class="rxTruth">0</span><span class="rxTruth">基准</span></div>
 ${item.actions.map((a,j)=>`<div class="rxRow"><b>${a}</b>${['直接预测','残差预测','实测变化'].map((n,c)=>`<label class="${c===2?'rxTruth':''}"><span>${n}</span><input data-rx-score type="number" step="any" aria-label="${a}的${n}" value="${resSamples[i][j][c]}"></label>`).join('')}<label class="rxTruth rxValid"><input type="checkbox" data-rx-valid aria-label="${a}通过约束" ${resSamples[i][j][3]?'checked':''}><span>合格</span></label></div>`).join('')}</div>
 <div class="rxLine rxControls"><div class="links"><button id="rxReveal">锁定选择并揭晓结果</button><button id="rxReset">重置示例</button></div><span class="rxHint" id="rxMode">模拟数据 · 切换页面后清空</span></div>
 <div id="rxScores" aria-live="polite"></div>
 <p class="rxHint">零变化基准始终可选。同分优先基准，再按表格顺序。未通过约束的选择记失败，不补选、不计有效差距。调整输入只更新本页。</p>
 </section>
 <section class="mentorBox"><h2>怎样验收排序策略</h2><div class="rxCols">
 <div><h3>先检查约束</h3><p>${i===2?'数值、边界、P95、预填充、显存与复测稳定性一并检查。输入使用同设备同负载下逐词延迟的配对差。':'用独立题单检查旧知保持、迁移、预算与回滚。对试扩还要核对接入时的输出等价性。'}所有失败照计成本。</p></div>
 <div><h3>离线算选择代价</h3><p>同一父快照逐个测试全部候选。对合格选择，计算与池内最佳合格项相差多少。无效选择率单独报告。切勿根据实测改写原选择。</p></div>
 <div><h3>在线测实际节省</h3><p>不掌握完整真值时，保留随机探索。改用等总预算比较达到目标的成本与最终收益。换未见任务和种子复测，再决定是否更新策略。</p></div>
 </div><div class="links">${resLink(item.key,'查看试验约束')}${item.links()}${rsiGo('protocol','RSI 提案模板')}</div></section>`
}
function bindResRank(i){
 const root=el('rxPool'),rows=[...root.querySelectorAll('.rxRow')],button=el('rxReveal'),output=el('rxScores');
 const name=j=>j<0?(i===1?'固定容量续训':'不改动'):resTasks[i].actions[j];
 let reveal=false,custom=false;
 function render(){
  const data=rows.map(r=>[...[...r.querySelectorAll('[data-rx-score]')].map(n=>n.valueAsNumber),r.querySelector('[data-rx-valid]').checked]);
  if(!reveal)for(const r of data){r[2]=0;r[3]=true}
  const score=resScore(data,i===2),fmt=n=>String(Number(n.toFixed(5)))+' '+resTasks[i].unit;
  button.disabled=!score&&!reveal;
  el('rxMode').textContent=(custom?'自填试算':'模拟数据')+' · 切换页面后清空';
  if(!score){output.textContent='请填完整有效的变化量。'+(i===2?'延迟变化的绝对值不得超过一百万。':'正确率变化应在 −100 至 100 个百分点之间。');return}
  output.innerHTML=`<div class="rxResults">${score.choices.map((a,j)=>`<div class="${reveal&&!a.valid?'rxFailed':''}"><span>${j?'残差预测':'直接预测'}选择</span><h3>${name(a.j)}</h3>${reveal?`<p>${a.valid?'实际变化 '+fmt(a.delta)+' · 差距 '+fmt(a.regret):'约束未通过，选择无效。'}</p>`:''}</div>`).join('')}</div>${reveal?`<div class="rxNote">池内最佳合格项　<b>${name(score.best)}</b>。这次比较只检验当前排序，还不能证明策略已改进。</div>`:''}`
 }
 function switchMode(){
  root.classList.toggle('revealed',reveal);
  rows.forEach(r=>[...r.querySelectorAll('[data-rx-score]')].slice(0,2).forEach(n=>n.readOnly=reveal));
  button.textContent=reveal?'重新预测':'锁定选择并揭晓结果';
  render()
 }
 root.oninput=()=>{custom=true;render()};
 button.onclick=()=>{reveal=!reveal;switchMode()};
 el('rxReset').onclick=()=>{resView(resTasks[i].rank)};
 switchMode()
}

