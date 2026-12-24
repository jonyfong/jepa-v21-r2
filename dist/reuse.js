'use strict';
// Each source has one suggested time of use. Evidence ratings stay independent.
const useGroups=[
 ["首轮","判定补训效果","S03 C13 N01 R02"],
 ["首轮","沿错题找缺口","G02 W07"],
 ["首轮","冻结基座短训","lfm config W11 W12"],
 ["先做对照","核查层与权重","W13 T03 W10 T02 T04"],
 ["先做对照","检验辅助目标","llm er audit risk"],
 ["先做对照","记录退化与成本","R06 R07 R09"],
 ["先做对照","比较预测方案","J02 J03"],
 ["先做对照","两跳调用与参数共享","B03 C14 S02"],
 ["按需调用","旧知识退化","L01 B01 B11 B13 D07 D08 L02 L04"],
 ["按需调用","遇到事实更新","B02 B14 B15"],
 ["按需调用","提取或运用失败","W01 B05 B06 B09 B12 C12"],
 ["按需调用","收集材料与出题","B04 B08 B10 W02 W03 W04 W08 W09 L03"],
 ["按需调用","样本或配置过多","N02 N03 T01"],
 ["按需调用","样本表征趋同","S01 sig E01 E02 E03 E04 E05 E06 E08 E09 E10 E11 E13"],
 ["按需调用","单一目标不稳","lang E07 A07"],
 ["按需调用","比较预测目标","A01 A05 A08 A09 A10 A11 A14"],
 ["按需调用","预测难转成回答","A02 A06 A12 A13"],
 ["按需调用","验证推理与迁移","math crux A03 A04 C08 C09 C10 C11 C15"],
 ["按需调用","构建概念关系","graph book C01 C02 C03 C04 C05 C06 C07"],
 ["多轮验证","发现与优化策略","G03 R01 R03 R04 R05 R08"],
 ["容量排查","固定容量对照","B07 G05 G12 D05 D06 W06"],
 ["容量排查","试扩与回滚","G01 W05 grow D01 D02 D03 D04 G04 G06 G07 G08 G09 G10 G11 G13"],
 ["算子专项","定位与验收","K01 K02 K08 K09 K10 K11 K12 K13 S04"],
 ["算子专项","复用与搜索","N04 K03 K04 K05 K06 K07"],
 ["后置","规划与动作实验","J01 long E12 act"],
 ["后置","跨模态或新任务","image video audio vl scale time align"]
];

const useTimes={any:'全部时机',first:'首轮',control:'先做对照',needed:'按需调用',multi:'多轮验证',capacity:'容量排查',ops:'算子专项',later:'后置'};
const useIndex=Object.fromEntries(useGroups.flatMap(([time,why,keys])=>keys.split(' ').map(k=>[k,[time,why]])));
const useOrder=Object.keys(useIndex);
const useStageMatch=(k,key)=>!key||key==='any'||useIndex[k]?.[0]===useTimes[key];
function useRefLocation(){
 const timing=state.refStage==='any'?'':'/'+state.refStage;
 history.replaceState(null,'','#refs/'+state.refType+timing)
}
function useRefBar(){
 return `<div class="useRefBar"><label>使用时机 <span class="useSelect"><select id="useStage">${Object.entries(useTimes).map(([k,label])=>`<option value="${k}" ${state.refStage===k?'selected':''}>${label} · ${Object.keys(refs).filter(id=>useStageMatch(id,k)).length} 项</option>`).join('')}</select>${ico('right',16)}</span></label>
 <div class="links">${useLink('course','四次短训','')}<a href="#refs/all/first">首轮 10 项</a><a href="#refs/methods">新增 4 项</a><a href="#refs">重置筛选</a></div></div>`
}
function useLink(key='course',text='论文复用',cls='action'){
 return `<a class="${cls}" href="#loop/reuse/${key}">${ico('test',16)}${text}</a>`
}
function useStageLink(stage){
 const route={P0:['course','先固定题单和起点'],P1:['course','四组短训记录'],P2:['methods','单项与合用收益'],P3:['course','复查固定容量下的收益'],P4:['methods','比较回放与旧题保持'],P5:['methods','查看交互效应'],P6:['cost','比较策略总耗时']}[stage];
 return route?useLink(route[0],'论文复用 · '+route[1],'growthLink'):''
}
function useQuickLinks(){
 return `<a class="action" href="#refs/all/first">${ico('library',16)}首轮 10 项</a><a class="action" href="jepa-trials.xlsx" download="JEPA_论文复用与试验设计.xlsx">${ico('paper',16)}四组短训空表 · 12 月 22 日</a>`
}
function useAttach(keys,extra){
 for(const id of keys.split(' ')){
  const t=topics.find(x=>x.id===id);
  t.sources=[...new Set([...t.sources,...extra])]
 }
}
useAttach('curriculum transfer',['N01']);
useAttach('trialfit sample',['N02']);
useAttach('budget economy',['N03']);
useAttach('opSelect',['N04']);
for(const [id,extra] of Object.entries({learn:['N02'],transfer:['N01'],choose:['N01','N02'],compare:['N03']})){
 trainingItems[id].refs.push(...extra)
}
trainingItems.transfer.how+=' 每次只换一类练习，同时测事实、改写、组合和旧知。把变化记成一行，观察哪个训练动作也改善了其他题。';
trainingItems.choose.how+=' 先用均匀抽样做基准。候选样本很多时，再验证 LESS 选样扣除建库成本后是否更划算。';
trainingItems.compare.guard+=' 只有短训排序可靠才分批续训，抽查低排名候选。四组确认性实验均跑完整预算。';
for(const [stage,k] of [['P1','N01'],['P1','N02'],['P6','N03']]){
 stageNotes[stages.findIndex(s=>s.id===stage)][5].push(k)
}
const useTask=id=>stages.flatMap(s=>s.tasks).find(t=>t.id===id);
useTask('P1.04').description='记录不更新的父版本。重置同一 LoRA 初值，等预算短训四次，分别均匀抽样、补先修、换说法练提取、练组合与反例。保留固定原文练习供另测。每次用相同探针测全部题型。选课时只看训练前信息和动作描述。';
useTask('P1.04').acceptance+=' 每一行对应一次训练，记录四类能力和先修全对组表现。四次短训不足以验证预测器。';
useTask('P5.03').description+=' 先在开发集选定课程。JEPA 和回放单独降分也要跑完合用组，锁定独立复测题。';
useTask('P6.05').acceptance+=' 等能力和旧题保持门槛下比较出题、训练、评测、选样建库与失败成本。';
stageNotes[2][2]='先用 P1.06 区分调用障碍和缺少知识。记录冻结权重的表现，再从同一快照比较四种练习。积累多个父版本后再训练选课器。';

// Same residual model, switching PRAG and PTG only. Table 2, arXiv:2612.30832v1.
const useSingle={Cube:[84.07,90.87],'Push-T':[91.07,91.40],Reacher:[81.13,81.67],'Two-Room':[99.93,99.80]};
const useAbl=resAblations.slice(1).map(([name,,base,,full])=>{
 const [a,b]=useSingle[name];
 return {name,base,a,b,full,d:[a-base,b-base,full-base,full-a-b+base]}
});
function useMean(skip=-1){
 const rows=useAbl.filter((_,i)=>i!==skip);
 return rows.reduce((s,r)=>s+r.d[2],0)/rows.length
}
function useAblations(){
 return `<section class="mentorBox useStudy"><div class="rxLine"><h2>固定残差模型，拆开两项监督</h2><span class="rxTag">表 2 复算 · 百分点</span></div>
 <p>保持 ORAG 和 PSG 开启。A 从预测的变化恢复动作（PRAG），B 读出物理状态变化（PTG）。前三列相对两项都关闭，最后一列再扣除 A、B 的单项增益。</p>
 <table class="useHeat"><thead><tr><th>任务</th><th>只加 A</th><th>只加 B</th><th>两项合用</th><th>额外增益</th></tr></thead><tbody>
 ${useAbl.map(({name,d})=>`<tr><th scope="row">${name}</th>${d.map(v=>`<td class="${v<0?'uMinus':'uPlus'}">${resNum(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <div class="useReadout"><span>四项合用平均增益 <b>${resNum(useMean())}</b></span><label>去掉 <span class="useSelect"><select id="useExclude" aria-label="选择要剔除的任务">${useAbl.map(({name},i)=>`<option value="${i}">${name}</option>`).join('')}</select>${ico('right',16)}</span></label><span>其余三项平均 <b id="useRest" aria-live="polite">${resNum(useMean(0))}</b></span></div>
 <p>Reacher 两个单项都下降，合用却上升。Push-T 合用仍下降。筛选练习时保留有机制依据的组合，并按题型复核。仿真结果不能推断语言训练的收益或统计显著性。</p>
 <details><summary>核对四组原始成功率</summary><table class="useHeat"><thead><tr><th>任务</th><th>都关</th><th>仅 A</th><th>仅 B</th><th>合用</th></tr></thead><tbody>${useAbl.map(r=>`<tr><th>${r.name}</th>${[r.base,r.a,r.b,r.full].map(v=>`<td>${v.toFixed(2)}%</td>`).join('')}</tr>`).join('')}</tbody></table></details>
 <div class="links">${link('https://arxiv.org/html/2612.30832v1','Res-JEPA 原文')}\n${useLink('methods','迁移至 JEPA × 回放','')}</div></section>`
}
function bindUseAblations(){
 el('useExclude').onchange=e=>{el('useRest').textContent=resNum(useMean(Number(e.target.value)))}
}

const useTabs={
 course:{label:'选练习',title:'同一个起点，四种练习',sub:'固定基座与 LoRA 初值，按同一词元预算训练。每组都测独立开发题，比较哪种练习还能带动其他能力。',rows:['父版本 · 不训练','对照 · 均匀抽样','补先修事实','换说法练提取','组合与反例'],keys:['base','mix','fact','recall','combine'],sources:['G02','W07','S03','C13','N01','R02','W11']},
 methods:{label:'测组合',title:'JEPA 与回放合用，能否超过单项？',sub:'固定上一阶段选中的课程、训练词元和 LoRA 配置。回放用等量旧样本替代新样本。四组全部保留，禁止用早期排名淘汰其中一组。',rows:['仅 LoRA','加 JEPA','加回放','两项合用'],keys:['plain','jepa','replay','both'],sources:['llm','er','audit','S01','L01','J02']},
 cost:{label:'算成本',title:'达到同一能力目标，需要多少时间？',sub:'在新概念和新父版本上对照。只录入已达到同一目标和旧题保持标准的方案。按分钟填整批耗时，计入失败和恢复，避免重叠计时。没有开销填 0，未达标留空。',rows:['固定规则','新选课策略'],keys:['fixed','policy'],sources:['N02','N03','R06','R09','T01']}
};
const useTab=k=>Object.hasOwn(useTabs,k)?k:'course';
const useMeasures=['事实','改写','组合','先修全对组','旧题','总分钟'];
const useCosts=['出题与选样','训练','评测','建库与其他'];
const useDraft={}; // Session draft is separate from project status and example inputs.
const useFieldKey=(key,i)=>key+'_'+i;
const useSaveKey='jepa.learning.runs.v1';
function useValid(s,max=100){
 if(typeof s!=='string'||!s.trim())return null;
 const v=Number(s);return Number.isFinite(v)&&v>=0&&v<=max?v:null
}
function useVal(row,i){return useValid(useDraft[useFieldKey(row,i)],i===5||useTabs.cost.keys.includes(row)?Infinity:100)}
function useGap(a,b){return a===null||b===null?null:+(a-b).toFixed(6)}
function useScore(n,reverse=false){
 if(n===null)return '<span class="useEmpty">待填</span>';
 return `<b class="${n===0?'':(reverse?-n:n)>0?'uPlus':'uMinus'}">${resNum(n)}</b>`
}
function useCompute(k){
 const t=useTabs[k];
 if(k==='cost'){
  const total=t.keys.map(r=>{
   const vs=useCosts.map((_,i)=>useVal(r,i));
   if(vs.includes(null))return null;
   const n=vs.reduce((a,b)=>a+b,0);return n>0&&Number.isFinite(n)?n:null
  });
  return {total,saved:total.includes(null)?null:100*(1-total[1]/total[0])}
 }
 const limit=useValid(useDraft.limit),parent=useVal('base',4);
 const scores=t.keys.map((r,j)=>{
  const gain=useGap(useVal(r,2),useVal(k==='course'?'mix':'plain',2));
  const forget=useGap(parent,useVal(r,4));
  const ok=limit===null||forget===null?null:forget<=limit;
  return {gain,forget,ok}
 });
 const effects=k==='methods'?useMeasures.slice(0,5).map((_,i)=>interaction(t.keys.map(r=>useVal(r,i)))):[];
 return {scores,effects}
}
function useSummary(k){
 const {scores,effects,total,saved}=useCompute(k);
 if(k==='cost')return `<div class="useReadout">${total.map((v,i)=>`<span>${useTabs.cost.rows[i]} <b>${v===null?'待填':v.toFixed(2)+' 分钟'}</b></span>`).join('')}<span>节省比例 ${saved===null?'待填':useScore(saved)+'%'}</span></div>
 <p class="useFine">节省比例 = 1 − 新策略耗时 ÷ 固定规则耗时。负值表示变慢。总时间须大于零。</p>`;
 if(k==='course'){
  const ok=scores.slice(1).filter(x=>x.ok===true&&x.gain!==null);
  return `<p class="useFine">${scores.slice(1).some(x=>x.gain===null||x.ok===null)?'填入组合、旧题、父版本旧题和容忍值后，可比较各组的初步收益。':ok.length?'旧题未超限的练习中，组合增益最高为 '+resNum(Math.max(...ok.map(x=>x.gain)))+' 个百分点。先复测第二步专测题、新概念和旧知识，再核算成本。':'所有练习都超过了旧题容忍值。先查遗忘原因，保留父版本。'}</p>`
 }
 return `<div class="useEffect"><h3>合用比单项相加多出多少？</h3>
 <div>${effects.map((v,i)=>`<span>${useMeasures[i]}${useScore(v?.extra??null)}</span>`).join('')}</div>
 <p>合用 − 只加 JEPA − 只加回放 ＋ 仅 LoRA，单位为百分点。${effects[2]?'组合题合用相对最强对照为 '+resNum(effects[2].edge)+' 个百分点。':'四组齐全后再比较。'}还需复核种子、旧题和总耗时。</p></div>`
}
function useRowSummary(k,r){
 if(r==='base')return '<span>初测基准</span>';
 const s=useCompute(k).scores[useTabs[k].keys.indexOf(r)];
 return `<span><small>组合增益</small>${useScore(s.gain)}</span><span><small>旧题下降</small>${useScore(s.forget,true)}</span><span class="${s.ok===false?'uMinus':''}">${s.ok===null?'待判定':s.ok?'范围内':'超限'}</span>`
}
function useInput(label,key,max,unit='',positive=false){
 return `<label><small>${label}</small><span><input aria-label="${label}" data-ud="${key}" type="number" min="0" ${max?'max="100"':''} ${positive?'data-ptime="1"':''} step="any" inputmode="decimal" placeholder="—">${unit}</span></label>`
}
function usePanel(k){
 const t=useTabs[k],cost=k==='cost';
 const ms=cost?useCosts:useMeasures;
 return `<div class="useMode" role="group" aria-label="试验顺序">${Object.entries(useTabs).map(([id,o])=>`<button data-u-mode="${id}" aria-pressed="${id===k}">${o.label}</button>`).join('')}</div>
 <div class="usePanelHead"><h2>${t.title}</h2><span>手工记录 · 不触发训练</span></div><p>${t.sub}</p>
 ${cost?'':`<p class="useFine">正确率填 0 至 100。组合增益相对${k==='course'?'均匀抽样':'仅 LoRA'}，旧题下降相对父版本，均为百分点。先修全对组只统计初测先修都答对的组合题。</p>`}
 <div class="useMatrix ${cost?'useCost':''}">
 <div class="useGrid uHeader" aria-hidden="true"><span>方案</span>${ms.map(name=>`<span>${name}</span>`).join('')}${cost?'':'<div><span>组合增益</span><span>旧题下降</span><span>旧题约束</span></div>'}</div>
 ${t.keys.map((r,i)=>`<div class="useGrid uRow" role="group" aria-label="${t.rows[i]}"><strong>${t.rows[i]}</strong>
 ${ms.map((m,j)=>r==='base'&&j===5?'<span class="uVoid">—</span>':useInput(m,useFieldKey(r,j),!cost&&j!==5,!cost&&j!==5?'%':'',!cost&&j===5)).join('')}
 ${cost?'':`<div id="uRow-${r}" class="uResult">${useRowSummary(k,r)}</div>`}</div>`).join('')}</div>
 <div id="useSum" aria-live="polite">${useSummary(k)}</div>
 <div class="useFoot"><div class="links">${k==='methods'?resLink('evidence','复算组合效应',''):k==='cost'?resLink('rank','同池盲选',''):labLink('P1')}${papers(t.sources)}</div>
 ${k==='cost'?trainingLink('compare','回看 RSI 对照原理'):`<button class="action" data-u-mode="${k==='course'?'methods':'cost'}">${k==='course'?'继续测组合':'比较总耗时'}</button>`}</div>`
}

function useView(sub){
 return `<div class="usePage">
 <section class="useTree" aria-label="一份短训记录传给三个循环">
 <div class="useOrigin">${ico('layers',22)}<div><b>同一份短训记录</b><span>起点、练习、变化、成本</span></div></div>
 ${[['transfer','知识循环','先测分步调用','B03 · 两跳推理'],['choose','RSI 策略循环','比较选错的代价','SEA · Res-JEPA'],['capacity','结构循环','先比较复用与共享','INTACT · GNB']].map(([key,title,what,tool],i)=>`<a href="#training/${key}" class="useBranch useB${i}"><b>${title}</b><strong>${what}</strong><span>${tool}</span></a>`).join('')}</section>
 <div class="role-inline"><span>先拆问两步。若分开会、合起来错，保留原权重，先检查中间答案如何传给下一步。</span>${roleLink("diagnose","检查知识调用")}</div>
 <section class="mentorBox useLab"><div id="usePanel">${usePanel(useTab(sub))}</div>
 <div class="useBook">
 <div class="useMeta">${[['父版本','parent'],['题单 ID','set'],['随机种子','seed']].map(([title,key])=>`<label>${title}<input data-ud="${key}" type="text" maxlength="70" placeholder="填写标识"></label>`).join('')}${useInput('旧题下降容忍值','limit',true,'百分点')}</div>
 <div class="useTools"><button id="uSave" class="action">保存本轮</button><label class="useSelect"><select id="uHistory" aria-label="本机保存的记录"></select>${ico('right',16)}</label><button id="uNew" class="action">新建记录</button><button id="uExport" class="action">导出记录</button></div>
 <p id="useMsg" role="status">保存在当前浏览器。切换步骤会保留草稿，刷新前请保存。旧版空表用于记录四组短训，论文使用时机以看板新索引为准。</p></div></section>
 <section class="mentorBox useLibrary"><div class="usePanelHead"><h2>哪些论文现在值得用？</h2><a class="action" href="#refs/methods">查看新增四项</a></div>
 <div class="useRules">${[
 ['首轮选练习','先用 SEA 查相邻错例，借孙俊涵的 CLEAR-LeWM 固定题单。用 Skill-it! 估计不同练习之间的迁移，用 SOAR 的思路看学生在独立难题上的进步。','#refs/all/first','查看首轮 10 项'],
 ['候选过多时','先比较均匀抽样与检索，反复选样才试 LESS 梯度库。短训与长训排名吻合时才用 Hyperband 分批续训，抽查低排名组是否晚起效。','#tree/budget','预算与停机'],
 ['多轮之后','用相同的已测候选比较简单规则、直接预测和残差预测。按父版本、概念和文档留出，独立测试新选课策略。四次短训不足以训练可靠的选课器。','#lab/res/rank','验收选课策略'],
 ['算子独立试验','换模型时用 Transfer-Tuning 复用相似形状的调度候选。固定硬件分工、布局和精度，检查 Gate/Up 并行与 Down 顺序。分开验收数值、算子组和整图耗时。','#ops/opArchive','算子经验库']
 ].map(([h,p,url,label])=>`<article><h3>${h}</h3><p>${p}</p><a href="${url}">${label}</a></article>`).join('')}</div></section></div>`
}
function bindUse(sub){
 let active=useTab(sub),dirty=false;
 const root=el('loop').querySelector('.usePage'),notice=s=>el('useMsg').textContent=s;
 const list=el('uHistory');
 const records=()=>{
  const all=JSON.parse(localStorage.getItem(useSaveKey)||'[]');
  if(!Array.isArray(all))throw new Error('Unknown format');
  return all
 };
 function listSaved(){
  list.replaceChildren(new Option('查看本机记录',''));
  try{records().forEach(({stamp,fields},i)=>list.add(new Option((i+1)+' · '+[fields.parent,fields.set,fields.seed].filter(Boolean).join(' / ')+' · '+new Date(stamp).toLocaleString('zh-CN'),String(i))))}
  catch{notice('无法读取本机记录，当前草稿仍可导出。')}
 }
 const update=()=>{
  for(const key of useTabs[active].keys){
   const box=el('uRow-'+key);if(box)box.innerHTML=useRowSummary(active,key)
  }
  el('useSum').innerHTML=useSummary(active)
 };
 function show(){
  el('usePanel').innerHTML=usePanel(active);
  for(const item of root.querySelectorAll('[data-ud]'))item.value=useDraft[item.dataset.ud]??'';
  update()
 }
 const invalid=()=>root.querySelector('[data-ud][aria-invalid="true"]');
 root.oninput=e=>{
  const item=e.target,key=item.dataset.ud;if(!key)return;
  const bad=!item.validity.valid||(item.dataset.ptime&&item.value!==''&&item.valueAsNumber<=0);
  item.setAttribute('aria-invalid',bad?'true':'false');
  if(bad||!item.value.trim())delete useDraft[key];else useDraft[key]=item.value;
  dirty=true;
  notice(invalid()?'正确率和容忍值请填 0 至 100，时间不得为负，短训总时间须大于零。':'本轮有未保存的更改。切换步骤可继续填写，刷新前请保存。');
  update()
 };
 root.onclick=e=>{
  const b=e.target.closest('[data-u-mode]');if(!b)return;
  if(invalid()){invalid().focus();return}
  const next=useTab(b.dataset.uMode),wasBelow=b.closest('.useFoot');
  active=next;history.replaceState(null,'','#loop/reuse/'+active);show();
  root.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  if(wasBelow)el('usePanel').scrollIntoView({block:'start'})
 };
 const replace=fields=>{
  if((dirty||Object.keys(useDraft).length)&&!window.confirm('用选定的记录替换当前草稿？已保存在本机的记录会保留。'))return false;
  Object.keys(useDraft).forEach(k=>delete useDraft[k]);
  Object.assign(useDraft,fields);dirty=false;show();return true
 };
 list.onchange=()=>{
  if(list.value==='')return;
  try{const old=records()[Number(list.value)];if(old&&replace(old.fields))notice('已载入历史记录。再次保存会新增一条记录。')}
  catch{notice('未能读取这条记录。')}list.value=''
 };
 el('uNew').onclick=()=>{if(replace({}))notice('新草稿已就绪，历史记录仍保留。')};
 el('uSave').onclick=()=>{
  if(invalid()){invalid().focus();return}
  if(!Object.keys(useDraft).some(k=>/_\d$/.test(k))){notice('请先填写至少一项观测。');return}
  try{
   const all=records();all.unshift({stamp:new Date().toISOString(),fields:{...useDraft}});
   localStorage.setItem(useSaveKey,JSON.stringify(all));dirty=false;listSaved();
   notice('已保存在本机，共 '+all.length+' 条。记录不计入项目验收。')
  }catch{notice('当前浏览器不能保存，仍可用“导出记录”下载草稿。')}
 };
 el('uExport').onclick=()=>{
  if(invalid()){invalid().focus();return}
  let history=[];try{history=records()}catch{}
  if(!history.length&&!Object.keys(useDraft).length){notice('请先填写数据或载入记录。');return}
  const schema=Object.fromEntries(Object.entries(useTabs).flatMap(([k,t])=>t.keys.map((key,i)=>[key,{name:t.rows[i],columns:k==='cost'?useCosts:useMeasures}])));
  const data=JSON.stringify({schema,units:'分支名_列序号，列从 0 开始。正确率为百分数，时间为分钟，容忍值为百分点。',draft:useDraft,history},null,2);
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download='JEPA-短训记录.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
  notice('已生成包含草稿与本机记录的 JSON 文件。')
 };
 listSaved();show()
}
