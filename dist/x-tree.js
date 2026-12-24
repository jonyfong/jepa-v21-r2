'use strict';
// The two views, individual handoff files and offline bundle use the same plan.
const xpAll=xpPlan.experiments,xpEdges=xpPlan.experiment_edges;
const xpNames=[...new Set(xpAll.map(x=>x.batch))];
const xpBy=id=>xpAll.find(x=>x.id===id);
const xpFor=id=>xpAll.filter(x=>x.flow===id);
const xpGate=j=>xpFor(j.id).find(x=>x.gate);
const xpHref=x=>'#flow/path/'+x.id;
const xpGateBadge=x=>x.gate?`<span class="wf-gate" title="${x.gate_label}" aria-label="人工检查 ${x.gate}">${x.gate}</span>`:'';
const xpType={need:'前置',option:'可选',any:'至少一项',retry:'回测'};
const xpIn=x=>xpEdges.filter(e=>e.target===x.id);
const xpOut=x=>xpEdges.filter(e=>e.source===x.id);
function xpEdgeText(e,incoming=false){
 const y=xpBy(incoming?e.source:e.target);
 return y.id+' '+y.title+'　'+(e.kind==='need'&&!incoming?(y.conditional?'按需':'后续'):xpType[e.kind])+'　'+e.condition
}
function xpFlowText(j){
 const tests=xpFor(j.id);
 if(!tests.length)return '00 只负责建档、定预算、分派、回收和停止。先读取 EXPERIMENT_MAP.md。首批 X01–X12，按需诊断 X13–X20，持续学习 X21–X26，策略选优 X27–X32，独立算子 X33–X40，按需加入 X41–X46 并在 X40 验收。H1 前只读盘点，X01 通过后可分出 X33。按本轮范围验收，收到 X32 或 X40 的结果后再开新一轮。';
 return '按启动条件选择执行。实验编号用于区分证据，编号顺序不代表本流程需要一次连续跑完。\n\n'+tests.map(x=>[
 '### '+x.id+'　'+x.title+(x.gate?'　【'+x.gate_label+'】':''),
 '- 启动　'+x.trigger,'- 补全　'+x.gap_ids.map(gpName).join('、'),'- 本组准备　'+x.preparation.need,'- 核实　'+x.preparation.proof,'- 对照　'+x.action,'- 指标　'+x.metrics,'- 判断　'+x.decision,
 '- 证据　artifacts/'+j.id+'/'+x.evidence+'，分组记录 experiments/'+x.id+'.json',
 cxBook.plans[x.id]?'- [Cactus 迁移方案]('+cxBook.page+'/'+x.id+')　·　'+cxPairLine(cxBook.plans[x.id])+'，参阅 CACTUS.md 与 EVIDENCE.md。当前无目标机性能标签。':'',
 x.id>='X41'?'- [反推实验台]('+ivData.url+'/'+x.id+')　·　读 INVERSE.md。':'',
 dlBrief(x),
 x.note?'- 补充　'+x.note:'',
 '- [实验详情]('+wfPlan.site+'/'+xpHref(x)+')　·　离线任务 experiments/'+x.id+'.md'
 ].filter(Boolean).join('\n')).join('\n\n')
}
function xpPrompt(x){
 const j=wfAt(x.flow),g=x.gate?j.review:null,prev=xpIn(x),next=xpOut(x);
 return ['# '+x.id+'　'+x.title,
 '所属流程 '+j.id+' '+j.name+'　·　'+x.batch+'　·　'+j.owner,
 '先读 START_HERE.md、AI_INDEX.md、ai/'+x.id+'.json、flows/'+j.id+'.md 和本轮 run.json。限已授权范围执行。只使用真实结果，缺件或超出预算时停下并报告。',
 '## 启动条件',x.trigger,
 prev.length?wfBullet(prev.map(e=>xpEdgeText(e,true))):'先完成 00 建档和 01 只读盘点。',
 g?'## '+x.gate+' 人工检查　'+x.gate_label.slice(3)+'\n\n'+g.when+'。在流程 '+j.id+' 的第 '+g.at+' 步之前暂停，提交以下证据。AI 不得代签。\n\n'+wfBullet(g.checks)+'\n\n复核记录为 reviews/'+g.id+'.json。未通过时，'+g.reject:'本组没有新增的人工停点。若基座、冻结范围、题单或代码越出原批准范围，先复查相关节点。',
 '## 开工前排查',pfTaskText(x.id),'## 本组落地缺口',gpTextFor(x),cxText(x),dlBrief(x),x.id>='X41'?'## 反推分支交接\n\n先读 INVERSE.md。记录真实证据后填写 metrics.target_evidence，X42 核实 family_split_checked，X45 填 initial_failures、verified_recoveries。采用本分支必须在 X40 登记。\n\n[实验台]('+ivData.url+'/'+x.id+')':'','## 实验与对照',x.action,'## 检测方法',mtText(x.id),'## 记录指标',x.metrics,'## 验收与去向',x.decision,x.note,
 '## 证据交付','在运行目录填写 experiments/'+x.id+'.json，将原始证据写入 artifacts/'+j.id+'/'+x.evidence+'，按运行编号与实验编号分组，不能覆盖同流程已有材料。流程总结写入 results/'+j.id+'.json。',
 '检查本组记录可执行 python handoff.py check runs/first '+x.id+'。将 runs/first 改成本轮路径。检查只验证记录结构。',
 '## 交给下一组',wfBullet(next.map(e=>xpEdgeText(e))),
 '## 共同约定',wfBullet(wfPlan.rules),
 '[查看实验树]('+wfPlan.site+'/'+xpHref(x)+')　·　[所属流程]('+wfPlan.site+'/#flow/'+j.id+')'].filter(Boolean).join('\n\n')+'\n'
}
const xpExcel=()=>'<a href="jepa-experiments.xlsx?v=14" download="Growing_JEPA_40组实验执行表.xlsx">历史 Excel · V14 原始 40 组</a>';
const xpMd=()=>'<a href="experiments-v21.md?v=21" download="Growing_JEPA_46组实验与补全项.md">46 组任务书与补全项</a>';
function xpBranch(j,active){
 const [x,y,u,v]=wfPlacement[j.id],rows=xpFor(j.id);
 return `<div class="xf-box wf-${j.area}${active===j.id?' current':''}" data-wf-node="${j.id}" style="--cx:${x};--cy:${y};--sx:${u};--sy:${v}">
 <a class="xf-top" href="#flow/${j.id}" aria-label="${j.id} ${j.name}${j.review?'，人工检查 '+j.review.id:''}" ${active===j.id?'aria-current="step"':''}><b>${j.id}</b><strong>${j.id==='07'?'调用前后测':j.label}</strong>${wfPill(j)}</a>
 ${rows.length?`<ul class="xf-leaves" aria-label="${j.label}下的实验">${rows.map(z=>`<li><a href="${xpHref(z)}" title="${z.id}　${z.title}" aria-label="${z.id} ${z.title} ${z.gate_label}"><b>${z.id}</b><span class="xf-label">${z.label}</span>${xpGateBadge(z)}</a>${gpInline(z)}</li>`).join('')}</ul>`:
 `<div class="xf-root"><span>建档与分派</span><span>复核与回流</span><a href="#flow/gaps">补全树</a><a href="#flow/kit">AI 交接</a></div>`}</div>`
}
function xpChildren(j){
 const items=xpFor(j.id);
 return `<section class="xf-attached"><div class="xf-heading"><h3>${items.length?'下属实验 · '+items.length+' 组':'总控分派 · 6 个批次'}</h3><a href="#flow/path">查看实验树</a></div>
 <div class="xf-list">${items.length?items.map(x=>`<a href="${xpHref(x)}"><b>${x.id}</b><span><strong>${x.title}</strong><small>${x.trigger}</small><small class="gg-sub">${x.gap_ids.join(" · ")}</small></span>${xpGateBadge(x)}</a>`).join(''):
 xpNames.map((n,i)=>{const rows=xpAll.filter(x=>x.batch===n);return `<a href="${xpHref(rows[0])}"><span><strong>${n}</strong><small>${rows[0].id}–${rows.at(-1).id}</small></span></a>`}).join('')}</div></section>`
}
function xpTreeLink(e,prev){
 const y=xpBy(prev?e.source:e.target),type=e.kind==='need'?(prev?'前置':y.conditional?'按需':'后续'):xpType[e.kind];
 return `<li class="xf-${e.kind}"><a href="${xpHref(y)}"><span><b>${y.id}</b> ${y.label} ${xpGateBadge(y)}</span><small>${type} · ${e.condition}</small></a></li>`
}
function xpLocal(x){
 const j=wfAt(x.flow),prev=xpIn(x),next=xpOut(x);
 return `<div class="xf-local wf-${j.area}" aria-label="实验依赖树">
 <section><h3>从哪里来</h3><ul>${prev.length?prev.map(e=>xpTreeLink(e,true)).join(''):'<li><a href="#flow/00"><span>00　总控建档</span><small>登记父版、设备和预算</small></a></li>'}</ul></section>
 <div class="xf-center"><b>${x.id}　${x.label}</b><span>流程 ${j.id} · ${j.label}</span>${x.gate?`<span class="wf-gate">人工 ${x.gate_label}</span>`:''}</div>
 <section><h3>接着做什么</h3><ul>${next.map(e=>xpTreeLink(e,false)).join('')}</ul></section></div>`
}
function xpCard(x){
 const j=wfAt(x.flow);
 return `<article class="xf-card wf-${j.area}" id="xpCard" tabindex="-1">
 <header><div><a href="#flow/${j.id}" class="xf-parent">流程 ${j.id}　${j.name}</a><h2>${x.id}　${x.title}</h2></div>
 <div class="wf-tools"><a href="#ai/${x.id}">AI 排查与交接</a><a href="#flow/methods/${x.id}">检测手册</a><button data-wf-copy="${x.id}">复制实验指令</button><button data-wf-file="${x.id}">下载本组</button></div></header>
 <div class="wf-msg" role="status"></div>
 <p class="xf-trigger"><b>启动条件</b>　${x.trigger}　<span>${x.batch} · ${j.owner}</span></p>
 ${pfInline(x.id)}${mtInline(x.id)}
 ${xpLocal(x)}
 ${cxXPanel(x)}
 ${x.id>='X41'?`<div class="ivBridge"><b>反推与生成　·　${x.id}</b><div class="ivRow">${dlLink(dlTicket[x.id]||'','决策训练')}${ivLink(x.id,'六组实验的配合')}${ivLink('','反推公式','ivSolid')}</div></div>`:['X35','X38','X39','X40','X16','X31','X32'].includes(x.id)?ivBridge():''}
 ${gpUnder(x)}
 ${x.gate?wfStop(j):''}
 <div class="xf-facts">${[['实验与对照',x.action],['记录指标',x.metrics],['验收与分流',x.decision],['执行提示',x.note]].filter(z=>z[1]).map(([k,v])=>`<div><h3>${k}</h3><p>${v}</p></div>`).join('')}</div>
 <section class="xf-proof"><h3>交回证据</h3><p>运行目录中按组保存原始记录。相同文件内按编号分组，保留旧记录。</p><code>artifacts/${j.id}/${x.evidence}</code><code>experiments/${x.id}.json</code><code>results/${j.id}.json</code></section>
 <footer class="wf-tools"><a href="#flow/${j.id}">打开流程 ${j.id}</a><a href="#flow">返回协作树</a><a href="#flow/review">人工复核</a>${wfZip()}</footer></article>`
}
function xpBrowser(x){
 return `<div class="xf-browser">
 <aside class="xf-index" aria-label="按批次选择实验"><div class="xf-lookup"><label for="xpSearch">${ico('search',16)}<input id="xpSearch" placeholder="查编号或实验名" aria-label="查编号或实验名" type="search"></label>
 <select aria-label="切换实验" id="xpSelect">${xpNames.map(n=>`<optgroup label="${n}">${xpAll.filter(z=>z.batch===n).map(z=>`<option value="${z.id}" ${z.id===x.id?'selected':''}>${z.id}　${z.title}${z.gate?' · '+z.gate:''}</option>`).join('')}</optgroup>`).join('')}</select></div>
 <div id="xpMenu">${xpNames.map(n=>{const rows=xpAll.filter(z=>z.batch===n);return `<details ${x.batch===n?'open':''}><summary>${n}<span>${rows[0].id}–${rows.at(-1).id}</span></summary><ul>${rows.map(y=>`<li><a data-x-id="${y.id}" href="${xpHref(y)}" ${x.id===y.id?'aria-current="step"':''}><b>${y.id}</b> ${y.label} ${xpGateBadge(y)}</a></li>`).join('')}</ul></details>`}).join('')}<p id="xpEmpty" hidden>没有匹配实验</p></div></aside>
 ${xpCard(x)}</div>`
}
function xpBind(x){
 const s=el('xpSearch'),sel=el('xpSelect');if(!s||!sel)return;
 sel.onchange=()=>{location.hash=xpHref(xpBy(sel.value))};
 s.oninput=()=>{
  const term=s.value.trim().toLowerCase(),menu=el('xpMenu');let total=0;
  menu.classList.toggle('searching',!!term);
  menu.querySelectorAll('details').forEach(box=>{
   let count=0;
   box.querySelectorAll('a').forEach(a=>{
    const y=xpBy(a.dataset.xId),match=[y.id,y.title,y.label,mtIndex(y.id),y.gate_label,y.batch,wfAt(y.flow).label,...gpFor(y).map(g=>g.id+" "+g.name)].join(' ').toLowerCase().includes(term);
    a.parentElement.hidden=!match;if(match)count++
   });box.hidden=!count;box.open=term?!!count:!!box.querySelector('a[aria-current]');total+=count;
  });el('xpEmpty').hidden=!!total;
 }
}
