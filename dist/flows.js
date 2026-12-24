'use strict';
const wfList=wfPlan.flows;
const wfAt=id=>wfList.find(j=>j.id===id);
const wfTasks=Object.fromEntries(stages.flatMap(s=>s.tasks).map(t=>[t.id,t]));
const wfHuman=wfList.filter(j=>j.review).sort((a,b)=>a.review.id.localeCompare(b.review.id));
const wfColors={core:'准备与总控',know:'知识训练',structure:'结构复用',policy:'策略学习',ops:'算子主线'};
const wfRef=k=>({id:k,title:refs[k][0],url:refs[k][4].startsWith('https:')?refs[k][4]:'https://arxiv.org/abs/'+refs[k][4],code:refs[k][5]||''});
const wfGroups=[['00','01','02','03','07'],['13','04'],['14','05','08','09','06'],['15','10','11','12']];
const wfPlacement={
 '00':[1,1,1,1], '01':[2,1,2,1], '02':[3,1,3,1], '03':[4,1,3,2], '07':[5,1,2,2],
 '04':[3,2,2,3], '13':[1,2,1,2], '14':[1,3,1,3], '15':[1,4,1,4],
 '05':[2,3,2,4], '08':[3,3,1,5], '09':[4,3,2,5], '06':[5,3,3,3],
 '10':[3,4,1,6], '11':[4,4,2,6], '12':[5,4,3,6]
};
const wfEdges=[
 ['00','01','启动'],['01','02','模型基线'],['02','03','题单'],['03','07','分步诊断'],['07','04','先做前测'],
 ['01','13','独立性能线'],['13','14','瓶颈'],['14','15','可行实现'],
 ['04','05','稳定性'],['05','08','稳定性与 07 后测齐全后，按需复用','optional'],['04','06','积累多轮后','optional'],
 ['08','09','复用不足','optional'],['05','10','固定版'],['08','10','复用版','optional'],['09','10','试扩版','optional'],
 ['10','11','保持与迁移'],['11','12','学生版本'],['06','12','选课依据','optional']
];
const wfAnchor=(id='00',label='实验流程',cls='action')=>`<a href="#flow${id?'/'+id:''}" class="${cls}">${ico('tree',16)}${label}</a>`;
const wfZip=(title='下载 AI 交接包')=>`<a class="wf-download" href="jepa-workflows.zip?v=21" download="JEPA_16条流程_46组实验_20项缺口_AI交接包_V21.zip">${ico('paper',17)}${title}</a>`;
function wfManifest(){
 const keys=[...new Set(wfList.flatMap(j=>j.sources))];
 return {...wfPlan,...xpPlan,ai_index:aiPlan,detection:mtPlan,preflight:pfPlan,inverse:ivData,decision_lab:dlInfo,cactus:cxBook,flows:wfList.map(j=>({...j,gap_ids:j.id==='00'?xpPlan.gap_stages[0].gaps:[...new Set(xpFor(j.id).flatMap(x=>x.gap_ids))],experiment_ids:xpFor(j.id).map(x=>x.id),review_experiment:xpGate(j)?.id||null})),
 experiment_edge_types:{need:'启动目标时需要的前置',any:'至少完成一项',option:'采纳时引用',retry:'复测或新一轮，不属于本轮前置'},
 edges:wfEdges.map(([from,to,condition,mode])=>({from,to,condition,optional:!!mode})),sources:keys.map(wfRef),tasks:wfTasks,
 operator_nodes:Object.fromEntries(wfList.flatMap(j=>j.sourceNodes).map(k=>[k,opItems[k].name]))}
}
const wfNumList=xs=>xs.map((t,i)=>(i+1)+'. '+t).join('\n');
const wfBullet=xs=>xs.map(t=>'- '+t).join('\n');
function wfPrompt(j){
 const review=j.review;
 const out=[
 '# '+j.id+'　'+j.name,
 '本轮分工为'+j.owner+'。提案、独立评测与人工批准必须分别留痕。先读取 START_HERE.md、AI_INDEX.md、workflows.json 和本轮运行清单。只执行授权范围内的这条流程。先复用已有代码与数据，缺少依赖时写清具体缺件，不得虚构运行结果。',
 '## 目标',j.goal,
 '## 启动条件',j.start,
 '前置流程　'+(j.requires.map(k=>k+' '+wfAt(k).name).join('、')||'由总控建立本轮目录'),
 '## 落地缺口','读取 GAP_MAP.md，核对 '+(j.id==='00'?xpPlan.gap_stages[0].gaps:[...new Set(xpFor(j.id).flatMap(x=>x.gap_ids))]).map(gpName).join('、')+'。只补本轮所选组需要的部分，按实验登记复用范围和证据。','## 关联实验与交接',xpFlowText(j),
 '## 开工前排查',pfFlowText(j),'## 分阶段检测',mtFlowText(j),
 '## 输入与检查',wfBullet(j.inputs),
 '## 原任务与研究依据',wfBullet([...j.tasks.map(k=>k+'　'+wfTasks[k].title),...j.sourceNodes.map(k=>k+'　'+opItems[k].name),...j.sources.map(k=>{const r=wfRef(k);return k+'　['+r.title+']('+r.url+')'+(r.code&&r.code!==r.url?' · [代码]('+r.code+')':'')})]),
 '## 对照设置',wfBullet(j.arms),'## 执行步骤',wfNumList(j.steps.map((s,i)=>review?.at===i+1?'【先停在 '+review.id+' 人工检查】'+s:s)),
 '## 人工复核',review?review.id+'　'+review.when+'。先提交证据，由人确认范围和结论，AI 不代签。已有有效记录可引用。\n\n'+wfBullet(review.checks)+'\n\n未通过时，'+review.reject:'本流程无常规人工停点。上游证据无效、超预算或盲测被污染时停下并回报总控。',
 '## 指标',wfBullet(j.metrics),'## 验收标准',wfBullet(j.acceptance),'## 失败处理',j.recovery,
 '## 证据交付',wfBullet(j.outputs.map(k=>'artifacts/'+j.id+'/'+k)),
 '填写 results/'+j.id+'.json。记录真实命令、版本、种子、预算、对照、分数与不确定性、开销、结论、回退点和下一步。缺失项标为待验证。不要将盲题或密钥写入共享产物。',
 '## 交给下一条流程',wfBullet(j.next.map(x=>x.to+' '+wfAt(x.to).name+'　'+x.when)),
 '## 跨流程规则',wfNumList(wfPlan.rules),
 '[本流程]('+wfPlan.site+'/#flow/'+j.id+') · [对应实验页]('+j.routeURL+')'
 ];
 return out.join('\n\n')+'\n'
}
function wfPill(j){
 return j.review?`<span class="wf-gate">人工 ${j.review.id}</span>`:''
}
function wfMap(j){
 return `<section class="wf-board" aria-label="十六条实验流程协作树">
 <header><div class="wf-legends">${Object.entries(wfColors).map(([k,n])=>`<span class="wf-${k}"><i></i>${n}</span>`).join('')}</div>
 <div class="gg-ctrl"><button type="button" id="ggExpand" aria-expanded="false" aria-controls="wfGraph">展开缺口</button><button type="button" id="xpExpand" aria-expanded="true" aria-controls="wfGraph">收起实验</button></div></header>
 <p class="xf-key">实线为主路径，虚线按条件调用。<span class="wf-gate">人工 H</span> 标记需人工复核的实验。<a href="#ops/inverse">算子反推与生成</a>　·　<a href="#ops/learn">决策训练</a>　·　点实验看本组准备，或进入 <a href="#flow/gaps">20 项补全树</a>。</p>
 <div class="wf-graph" id="wfGraph">
 <svg id="wfWires" aria-hidden="true"></svg>
 ${wfGroups.flat().map(id=>xpBranch(wfAt(id),j?.id)).join('')}
 <div class="wf-caption wf-sideA"><b>算子线独立启动</b><span>X01 后可做 X33</span></div>
 <div class="wf-caption wf-sideB"><b>先测调用，再训练和复测</b><span>X08 前测 · X09–X10 训练 · X11 后测</span><a href="#flow/path/X08">查看配合逻辑</a></div>
 <div class="wf-caption wf-sideC"><b>固定版合格</b><span>可直接做 X21</span></div>
 </div>
 <div class="wf-return">${ico('loop',18)}<span>12 与 15 分别回到 00。学生、结构、策略与算子单独验收，下一轮从稳定版本开始。</span><a href="#flow/00">查看总控</a></div>
 <details class="wf-text"><summary>查看顺序、并行条件与回退路径</summary>
 <p>首轮按 01、02、03、07 前测、04 运行，再做 07 后测与 05。只有已经积累不同父版本的记录才启动 06，数据不足时 12 使用固定规则。</p>
 <p>08 需要 05 稳定性和 07 后测。固定容量足够可直接进入 10，复用已解决问题也可跳过 09。独立算子线在 01 后按 13、14、15 运行。共享设备时错开计时。</p>
 <p>数据错误回 03，接入或恢复失败回 02，结构试扩失败回 08，策略失败保持旧策略。点击任一节点查看详细条件。</p></details></section>`
}
let wfObserver=null;
function wfDisconnect(){wfObserver?.disconnect();wfObserver=null}
function wfWire(){
 const root=el('wfGraph'),svg=el('wfWires');
 if(!root||state.view!=='flow'||!svg)return;
 const box=root.getBoundingClientRect(),m=matchMedia('(max-width:760px)').matches;
 if(!box.width)return;
 const nodes={};
 root.querySelectorAll('[data-wf-node]').forEach(n=>{
  const r=n.getBoundingClientRect(),l=r.left-box.left,t=r.top-box.top;
  nodes[n.dataset.wfNode]={l,t,x:l+r.width/2,y:t+r.height/2,b:t+r.height,r:l+r.width}
 });
 const arr=(p,q)=>{
  if(p.y===q.y)return p.x<q.x?`M${p.r} ${p.y}H${q.l-3}`:`M${p.l} ${p.y}H${q.r+3}`;
  return `M${p.x} ${p.b}V${(p.b+q.t)/2}H${q.x}V${q.t-3}`
 };
 let lines=[];
 for(const [a,b,,mode] of wfEdges){
  let p=nodes[a],q=nodes[b],d=arr(p,q),arrow=true;
  if(m){
   if(a==='05'&&b==='08'){
    const spare=(nodes['15'].r+p.l)/2;
    d=`M${p.l} ${p.y}H${spare}V${(nodes['05'].b+q.t)/2}H${q.x}V${q.t-3}`
   }
   if(a==='05'&&b==='10'){
    const spare=(nodes['09'].r+nodes['06'].l)/2;
    d=`M${p.r} ${p.y}H${spare}V${(nodes['09'].b+q.t)/2}H${q.x}V${q.t-3}`
   }
   if(a==='09'&&b==='10'){d=`M${p.x} ${p.b}V${(p.b+q.t)/2}`;arrow=false}
   if(a==='08'&&b==='10'){d=`M${p.x} ${p.b}V${(p.b+q.t)/2}`;arrow=false}
  }else{
   if((a==='08'||a==='09')&&b==='10'){d=`M${p.x} ${p.b}V${(p.b+q.t)/2}H${q.x}`;arrow=false}
  }
  const col=['13','14','15'].includes(b)?'op':mode?'opt':'main';
  lines.push(`<path d="${d}" stroke="var(--wf-${col})" ${mode?'stroke-dasharray="4 4"':''} ${arrow?'marker-end="url(#wf-m-'+col+')"':''}/>`)
 }
 svg.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);
 svg.innerHTML=`<defs>${['op','main','opt'].map(k=>`<marker id="wf-m-${k}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path fill="var(--wf-${k})" d="M0 0 L8 4 L0 8 Z"/></marker>`).join('')}</defs><g stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round">${lines.join('')}</g>`
}
function wfLines(list){
 return `<ul>${list.map(s=>`<li>${s}</li>`).join('')}</ul>`
}
function wfStop(j){
 const h=j.review;
 return `<section class="wf-stop"><h3>${ico('scan',17)}${h.id} 人工检查 · 第 ${h.at} 步前</h3><p>${h.when}。向复核者提交下列证据。</p>${wfLines(h.checks)}<p><b>未通过</b>　${h.reject}</p></section>`
}
function wfDetail(j){
 const h=j.review;
 return `<article id="wfDetail" class="wf-detail wf-${j.area}" tabindex="-1"><header><div><div class="wf-pretitle">${wfColors[j.area]}　/　${j.phases.join(' · ')}　/　${j.owner}</div><h2>${j.id}　${j.name}</h2></div>
 <div class="wf-tools"><button type="button" data-wf-copy="${j.id}">${ico('paper',16)}复制执行指令</button><button type="button" data-wf-file="${j.id}">下载本条</button><a href="#flow">返回树图</a></div></header>
 <div class="wf-msg" role="status"></div><p class="wf-goal">${j.goal}</p>
 ${xpChildren(j)}
 ${mtFlowLinks(j)}
 ${j.area==="ops"?ivBridge("trace"):""}
 ${j.area==='ops'?cxNotice(''):cxBook.gates[h?.id]?cxNotice():''}
 <div class="wf-detail-grid"><div class="wf-body">
 <h3>启动条件</h3><p>${j.start}</p>
 <div class="wf-links">${j.requires.map(id=>wfAnchor(id,id+' '+wfAt(id).label,'')).join('')}</div>
 <h3>输入材料</h3>${wfLines(j.inputs)}
 <h3>实验组与对照组</h3>${wfLines(j.arms)}
 <h3>执行步骤</h3>
 <div class="wf-steps">${j.steps.map((line,i)=>(h&&h.at===i+1?wfStop(j):'')+`<div class="wf-step"><b>${i+1}</b><p>${line}</p></div>`).join('')}</div>
 <h3>记录指标</h3>${wfLines(j.metrics)}
 <h3>验收标准</h3>${wfLines(j.acceptance)}
 <h3>失败与回滚</h3><p>${j.recovery}</p></div>
 <aside><section><h3>检查安排</h3><p>${h?`<a href="#flow/review">${h.id} 人工复核</a> · 第 ${h.at} 步前暂停。${h.when}。`:'无常规人工停点。上游证据缺失、超限或盲题暴露时，暂停并回报 00。'}</p></section>
 <section><h3>下一条流程</h3>${j.next.map(r=>`<a href="#flow/${r.to}" class="wf-next"><b>${r.to}　${wfAt(r.to).label}</b><span>${r.when}</span></a>`).join('')}</section>
 <section><h3>交付证据</h3><p>运行目录下的 artifacts/${j.id}/</p>${j.outputs.map(o=>`<code>${o}</code>`).join('')}<p>另填 results/${j.id}.json，记录指标和去向。</p></section>
 <section><h3>对应任务</h3><div class="wf-tasks">${j.tasks.map(t=>`<a href="#lab/${t.split('.')[0]}">${t}　${wfTasks[t].title}</a>`).join('')}${j.sourceNodes.map(t=>`<a href="#ops/${t}">${opItems[t].label} · ${opItems[t].name}</a>`).join('')}</div><a class="wf-sublink" href="${j.route}">查看原实验设计</a></section>
 <section><h3>优先复用的资料</h3><div class="links">${papers(j.sources)}</div></section></aside></div>
 <footer class="wf-tools"><a href="#flow">返回树图</a><a href="#flow/kit">交接说明</a>${wfZip()}</footer></article>`
}
function wfChecks(){
 return `<section class="wf-checks"><div class="wf-band"><div><h2>需要人判断的八个位置</h2><p>其余流程按已核准的范围运行。已有记录仍覆盖本次范围时直接引用。更换基座、题单、预算或候选范围后，复查受影响的项目。</p></div><button data-wf-print>打印清单</button></div>
 ${cxNotice()}<div class="wf-review-grid">${wfHuman.map(j=>`<article><a class="wf-review-name" href="#flow/${j.id}"><span>${j.review.id}</span>${j.id}　${j.name}</a><a class="xf-review-link" href="${xpHref(xpGate(j))}">${xpGate(j).id}　${xpGate(j).title}</a><a class="mt-checkLink" href="#flow/methods/${xpGate(j).id}">查看检测方法</a>${wfStop(j)}<div class="gg-xlinks">${gpAtGate(j.review.id).map(g=>`<a href="${gpHref(g)}">${gpName(g.id)}${g.id==="G13"?"（X19 复查）":""}</a>`).join("")}</div><p class="wf-sign">记录　reviews/${j.review.id}.json　·　需附审核人、范围、时间和证据</p></article>`).join('')}</div></section>`
}
function wfKit(){
 return `<section class="wf-kit"><h2>把本轮交给执行 AI</h2><div class="aiCall"><a href="#ai">AI 训练索引</a>　按现象查原因、对照和停止条件。解压后先看 AI_INDEX.md 和 START_HERE.md。</div><p>JEPA-WF-3.6 包含开工排查清单、阶段检测手册、16 份流程任务书、46 份实验任务书、20 份缺口任务书、8 项人工复核、算子决策训练、反推工具包和离线记录检查工具。先读 START_HERE.md。</p>${pfIntro()}${mtKit()}${ivBridge("trace")}${cxNotice("")}${cxNotice()}
 <div class="wf-tools">${gpFile()}${gpCSV()}${xpMd()}${xpExcel()}<button data-wf-file="json">下载完整 JSON</button><a href="#flow/path/X01">从 X01 开始</a></div>
 <p>先读 GAP_MAP.md。V21 的 46 组以任务书和缺口对照表为准，历史 Excel 保留 V14 数据，X14 四组归因须先有 X10 候选。X04 只用独立工程小样。以本版任务书和 JSON 为准。</p><div class="wf-msg" role="status"></div><blockquote>${wfPlan.starter}</blockquote>
 <div class="wf-kit-cols"><section><h3>从独立目录开始</h3><pre>python handoff.py init runs/first
python handoff.py status runs/first
python handoff.py prep runs/first X01
python handoff.py check runs/first X01
python handoff.py check runs/first 01</pre>
 <p>默认首批为 X01–X12。按本组所需部分填 gaps/G编号.json，核对复用范围与证据。按 run.json 的范围填写 experiments/X01.json，汇总到 results/01.json。反推全线用 <code>python handoff.py init runs/inverse --track inverse</code>。X41–X46 按需选择，采用的分支在 X40 前锁定。仅做原算子线和基座验证时，运行 <code>python handoff.py init runs/ops --track ops</code>。检查命令在交付文件缺失时返回待补项。它只核对文件、依赖和人工记录，不能替代人判断，也不会运行训练。</p></section>
 <section><h3>每次交回什么</h3>${wfLines(['原始日志、可复现命令、配置和各对照实测。','每条流程的结论、未解决问题、回滚版本与下一条去向。','触发人工复核时，单独提交证据。不得替人填写同意。'])}</section></div>
 <h3>所有执行者共用的约定</h3>${wfLines(wfPlan.rules)}
 <div class="wf-links">${wfAnchor('00','总控任务书','')}${wfAnchor('01','准备环境','')}${wfAnchor('review','检查清单','')}</div></section>`
}
function wfSave(name,content,type){
 const url=URL.createObjectURL(new Blob([content],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
// Use the same in-page downloads as the individual experiment exports.
// Some mobile browsers open or drop an HTML link on a redirect, ignoring download.
async function wfHandbookFile(link){
 const path=new URL(link.href);
 const ext=path.pathname.split('.').pop();
 if(ext==='json'){
  wfSave(link.download,JSON.stringify(mtPlan,null,2)+'\n','application/json;charset=utf-8');
  return
 }
 if(link.getAttribute('aria-busy')==='true')return;
 link.setAttribute('aria-busy','true');
 try{
  const response=await fetch(link.href,{mode:'same-origin'});
  if(!response.ok)throw Error('missing handbook');
  const body=await response.text();
  if(!body.includes('Growing JEPA')||!body.includes(mtPlan.basis)||
     (ext==='html'?!body.includes('id="viewer"'):!body.startsWith('# '+mtPlan.title)))throw Error('wrong handbook');
  wfSave(link.download,body,ext==='html'?'text/html;charset=utf-8':'text/markdown;charset=utf-8');
 }catch{
  // Keep access to the original even when fetch is unavailable.
  if(link.isConnected)location.assign(link.href)
 }finally{link.removeAttribute('aria-busy')}
}
function wfView(which,sub){
 if(which==='preflight'){pfView(el('flow'),sub);return}
 const x=xpBy(sub)||xpBy(which)||xpAll[0];
 const g=gpBy(sub);
 const root=el('flow'),mode=which==='methods'?'methods':which==='gaps'?'gaps':(xpBy(which)||xpBy(sub))?'path':['path','review','kit'].includes(which)?which:'map',j=wfAt(which)||wfAt('00');
 root.innerHTML=`<div class="wrap wf-wrap"><div class="pageHead"><div><div class="kicker">${ico('tree',17)}Growing JEPA　·　AI 执行手册</div>
 <h1>${mode==='methods'?'阶段检测手册':'实验流程与人工检查'}</h1><p class="intro">${mode==='methods'?'6 个研究阶段 · 46 组实验 · 8 处人工复核。选择实验查看对照、测量及判定条件。':'16 条流程 · 46 组实验 · 20 项落地缺口。按实验查看准备工作、检测方法和复核条件。'}</p></div>
 <div class="wf-tools">${wfZip()}${mode==='methods'?mtDownloads():`<button data-wf-copy="starter">复制总指令</button>`}</div></div><div class="wf-msg" role="status"></div>
 <div class="wf-tabs"><div>${[['map','流程树'],['path','实验树'],['preflight','开工排查'],['methods','检测手册'],['gaps','补全树'],['review','人工检查'],['kit','AI 交接']].map(([k,n])=>`<a href="#flow${k==='map'?'':'/'+k}" ${mode===k?'aria-current="page"':''}>${n}</a>`).join('')}</div>
 <span>首批 X01–X12　·　实验计划，待实测</span></div>
 ${mode==='methods'?mtPage(sub):mode==='gaps'?(g?gpCard(g):gpMap()):mode==='review'?wfChecks():mode==='kit'?wfKit():mode==='path'?xpBrowser(x):wfMap(wfAt(which))+wfDetail(j)}</div>`;
 if(mode==='path')xpBind(x);
 if(mode==='methods')mtMount(root,sub);
 if(mode==='gaps')gpMounted(g);
 root.onclick=async event=>{
  const book=event.target.closest('a[download][href^="detection."]');
  if(book&&!event.defaultPrevented&&event.button===0&&!event.ctrlKey&&!event.shiftKey&&!event.metaKey&&!event.altKey){
   event.preventDefault();await wfHandbookFile(book);return
  }
  const b=event.target.closest('button');if(!b)return;
  if(b.dataset.mtOne){mtExport(b.dataset.mtOne);return}
  if(b.dataset.gFilter){gpFilter(b.dataset.gFilter);return}
  if(b.id==='ggExpand'){
   const graph=el('wfGraph');
   if(graph.classList.contains('xf-compact'))el('xpExpand').click();
   const expanded=graph.classList.toggle('gg-show');
   b.setAttribute('aria-expanded',String(expanded));b.textContent=expanded?'收起缺口':'展开缺口';wfWire();return
  }
  if(b.id==='xpExpand'){if(el('wfGraph').classList.contains('gg-show'))el('ggExpand').click();const compact=el('wfGraph').classList.toggle('xf-compact');b.textContent=compact?'展开 46 组实验':'收起实验';b.setAttribute('aria-expanded',String(!compact));wfWire();return}
  const key=b.dataset.wfCopy,file=b.dataset.wfFile;
  if(b.hasAttribute('data-wf-print')){window.print();return}
  if(file){if(file==='json')wfSave('workflows.json',JSON.stringify(wfManifest(),null,2),'application/json');else if(gpBy(file))wfSave('JEPA_'+file+'_'+gpBy(file).short+'.md',gpPrompt(gpBy(file)),'text/markdown;charset=utf-8');else if(xpBy(file))wfSave('JEPA_'+file+'_'+xpBy(file).label+'.md',xpPrompt(xpBy(file)),'text/markdown;charset=utf-8');else wfSave('JEPA_'+file+'_'+wfAt(file).label+'.md',wfPrompt(wfAt(file)),'text/markdown;charset=utf-8');return}
  if(key){
   const content=key==='starter'?wfPlan.starter:gpBy(key)?gpPrompt(gpBy(key)):xpBy(key)?xpPrompt(xpBy(key)):wfPrompt(wfAt(key)),msg=b.closest('.xf-card,.wf-detail,.wf-kit,.wf-wrap').querySelector('.wf-msg');
   msg.replaceChildren();
   try{await navigator.clipboard.writeText(content);msg.textContent=key==='starter'?'总指令已复制，连同交接包一起交给执行 AI。':'已复制 '+key+' 的完整任务书，包含验收和回滚条件。'}
   catch{msg.textContent='浏览器无法自动复制。可在下方全选复制。';const input=document.createElement('textarea');input.value=content;input.setAttribute('aria-label','可复制的交接内容');msg.append(input);input.focus();input.select()}
  }
 };
 if(mode==='path'&&(sub||xpBy(which))){
  const card=el('xpCard');requestAnimationFrame(()=>{if(card?.isConnected){card.focus({preventScroll:true});root.querySelector('.wf-tabs').scrollIntoView({block:'start'})}})
 }
 if(mode==='map'){
  wfWire();wfObserver=new ResizeObserver(wfWire);wfObserver.observe(el('wfGraph'));
  requestAnimationFrame(()=>{if(state.view!=='flow'||!el('wfGraph'))return;wfWire();if(wfAt(which))el('wfDetail')?.scrollIntoView({block:'start'})})
 }
}
function wfStageLinks(s){
 const rows=wfList.filter(j=>j.phases.includes(s.id));
 return `<div class="wf-stage"><b>对应执行流程</b><div>${rows.map(j=>wfAnchor(j.id,j.id+' '+j.label+(j.review?' · '+j.review.id:''),'')).join('')}</div></div>`
}
