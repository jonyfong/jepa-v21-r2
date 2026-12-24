'use strict';
// The same screen and payload power the Site, the downloadable handbook and AI tasks.
const mtCards=mtPlan.experiments,mtRows=new Map(mtCards.map(x=>[x.id,x]));
const mtEsc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const mtStage=k=>mtPlan.stages.find(s=>s.id===k);
const mtGate=c=>mtPlan.reviews.find(h=>h.id===c.review);
const mtProbes=k=>mtPlan.probes.filter(p=>p.experiments.includes(k));
const mtUrl=k=>'#flow/methods/'+k;
const mtBase=(off=false)=>off?mtPlan.links.board.split('#')[0]:'';
const mtJump=(k,label,cls='')=>`<a href="${mtUrl(k)}" class="${cls}">${mtEsc(label)}</a>`;
const mtPageList=[['rules','检测规则'],['loop','闭环复测'],['probes','补充检测'],['examples','判读示例'],['guide','工具与留证']];
const mtDownloads=()=>`<a href="detection.html?v=21" download="Growing_JEPA_V21_阶段检测手册.html">离线手册</a><a href="detection.md?v=21" download="Growing_JEPA_V21_阶段检测手册.md">全文 MD</a><a href="detection.json?v=21" download="Growing_JEPA_V21_检测任务.json">检测 JSON</a>`;
const mtKit=()=>`<div class="mt-kit"><h3>交给执行者的检测方法</h3><p>先按 X 编号找方法，再按流程核对前置条件。DETECTION.html 可离线查询，detection.json 保留全部条件与待测状态。</p><div class="wf-tools">${mtJump('X01','检测手册')}${mtDownloads()}</div></div>`;
function mtText(id,detail=true){
 const c=mtRows.get(id),gate=mtGate(c);
 return [
  ...mtPlan.steps.map(([k,t])=>'- '+t+'　'+c[k]),
  gate?'- '+gate.id+'　'+gate.when+'。'+gate.verify+' 未通过则按以下方式处理。'+gate.if_declined:'',
  c.recheck?'- 重新复核　'+c.recheck:'',
  c.special_metrics.length?'- 核实 metrics 字段　'+c.special_metrics.join('、')+'。只填实测结果。':'',
  ...mtProbes(id).map(p=>detail?'- 补充检测 · '+p.name+'　'+p.method+' '+p.criterion:'- 补充检测　'+p.name+'，见 DETECTION.md。'),
  '- [在线检测方法]('+c.method_url+')　·　离线查看用 `python -B handoff.py method '+id+'`。'
 ].filter(Boolean).join('\n');
}
function mtFlowText(j){
 if(j.id==='00')return Object.entries(mtPlan.loop).map(([k,v])=>'- '+k+'　'+v).join('\n');
 return mtCards.filter(c=>c.flow===j.id).map(c=>'### '+c.id+'　'+c.title+'\n\n'+mtText(c.id,false)).join('\n\n');
}
function mtFlowLinks(j){
 const links=j.id==='00'?mtJump('loop','开轮与回收')+mtJump('rules','检测门槛')+mtJump('X01','X01 基座'):mtCards.filter(c=>c.flow===j.id).map(c=>mtJump(c.id,c.id+' '+xpBy(c.id).label)).join('');
 return `<div class="mt-flowLinks"><b>检测方法</b>${links}</div>`;
}
function mtExport(k){
 const c=mtRows.get(k); if(!c)return;
 const out={basis:mtPlan.basis,board_version:mtPlan.board_version,model:mtPlan.model,note:mtPlan.note,stage:mtStage(c.stage),experiment:c,
  required_checks:mtPlan.global_protocol,review:mtGate(c)||null,probes:mtProbes(c.id),links:mtPlan.links};
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)+'\n'],{type:'application/json;charset=utf-8'}));
 a.href=url;a.download=k+'_检测任务_V21.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2200)
}
function mtSteps(c){
 return `<dl class="mt-steps">${mtPlan.steps.map(([k,t],i)=>`<div class="mt-${k}"><dt><span>${i+1}</span>${t}</dt><dd>${mtEsc(c[k])}</dd></div>`).join('')}</dl>`;
}
function mtInline(id){
 const c=mtRows.get(id),g=mtGate(c);
 return `<details class="mt-inline"><summary>怎样检测<span>${mtEsc(c.title)}</span></summary>
 ${g?`<p class="mt-warning"><b>${g.id} · ${g.when}</b>　${mtEsc(g.verify)}</p>`:''}
 ${mtSteps(c)}
 <div class="wf-tools">${mtJump(id,'完整检测与留证')}<button data-mt-one="${id}">下载检测 JSON</button></div></details>`;
}
function mtIndex(k){
 const c=mtRows.get(k);
 return [c.id,c.title,c.question,'流程'+c.flow,c.flow_title,'阶段'+c.stage,mtStage(c.stage).title,c.review_timing,c.recheck,c.preparation_gaps.join(' '),...mtPlan.steps.map(([key])=>c[key]),...mtProbes(k).map(p=>p.name),c.primary_evidence].join(' ').toLowerCase()
}
function mtLookup(q){
 const t=q.trim().toLowerCase();
 if(/^x\d{2}$/.test(t))return mtCards.filter(c=>c.id.toLowerCase()===t);
 return mtCards.filter(c=>t.split(/\s+/).every(piece=>mtIndex(c.id).includes(piece)));
}
function mtNav(c,id){
 const nav=mtPlan.stages.map(s=>`<a href="${mtUrl(s.experiments[0])}" ${s.id===c?.stage?'aria-current="true"':''}><span>${s.id}</span><b>${s.title}</b><small>${s.experiments.length} 组</small></a>`).join('');
 return `<aside class="mt-nav" aria-label="按研究阶段查找"><div class="mt-find"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6.1"/><path d="m13 13 5 5"/></svg><input id="mtFind" aria-label="搜索检测方法" type="search" placeholder="搜 X38、回退、H7…"></div>
 <div class="mt-mobile"><select id="mtPick" aria-label="切换阶段或检测参考">${mtPlan.stages.map(s=>`<option value="${s.experiments[0]}" ${s.id===c?.stage?'selected':''}>${s.id}　${s.title}　·　${s.experiments.length} 组</option>`).join('')}${mtPageList.map(([key,t])=>`<option value="${key}" ${key===id?'selected':''}>${t}</option>`).join('')}</select></div>
 <nav aria-label="六个阶段">${nav}</nav><nav aria-label="判定工具">${mtPageList.map(([key,t])=>`<a href="${mtUrl(key)}" ${key===id?'aria-current="page"':''}>${t}</a>`).join('')}</nav></aside>`;
}
function mtSheet(c,off){
 const s=mtStage(c.stage),i=mtCards.indexOf(c),g=mtGate(c),ps=mtProbes(c.id);
 const pre=c.id==='X01'?mtJump('loop','00 建档'):mtEsc(c.prerequisite).replace(/X\d\d/g,k=>mtJump(k,k));
 const heading=`<div class="mt-stage"><div class="mt-k">阶段 ${s.id}　/　${s.title}</div><h2>${mtEsc(s.purpose)}</h2><p>${mtEsc(s.route)}</p>
 <nav class="mt-pick" aria-label="选择本阶段实验">${s.experiments.map(k=>`<a title="${mtEsc(mtRows.get(k).title)}" href="${mtUrl(k)}" ${k===c.id?'aria-current="step"':''}>${k}</a>`).join('')}</nav></div>`;
 const prompts=`<div class="mt-flags"><span class="mt-id">${c.id}</span><a href="${mtBase(off)}#ai/${c.id}">AI 排查</a><a href="${mtBase(off)}#flow/${c.flow}">流程 ${c.flow} · ${c.flow_title}</a>${c.conditional?'<span class="mt-opt">按需检测</span>':''}${g?`<a class="mt-human" href="${mtBase(off)}#flow/review">${c.review_timing}</a>`:''}</div>`;
 const evidence=`<section class="mt-proof"><h3>交回证据</h3><div>原始记录　<code>${c.primary_evidence}</code></div><div>本组结果　<code>${c.record}</code></div>${c.special_metrics.length?`<div>核实字段　<code>${c.special_metrics.join('、')}</code></div>`:''}
 <div class="mt-gaps">准备项　${c.preparation_gaps.map(k=>`<a href="${mtBase(off)}#flow/gaps/${k}">${k}</a>`).join('')}</div></section>`;
 const probe=ps.length?`<section class="mt-probes"><h3>关联补测</h3>${ps.map(p=>`<details><summary>${p.name}</summary><p>${mtEsc(p.method)}</p><p><b>判读　</b>${mtEsc(p.criterion)}</p></details>`).join('')}</section>`:'';
 const actions=`<div class="wf-tools"><a href="${mtBase(off)}#flow/path/${c.id}">查看实验树</a>${off?'':`<button data-wf-file="${c.id}">完整任务书</button>`}<button data-mt-one="${c.id}">导出本组 JSON</button></div>`;
 return heading+`<article class="mt-sheet" aria-label="${c.id} 检测方法">
 <div class="mt-inner">${prompts}<h2>${mtEsc(c.question)}</h2><div class="mt-pre"><a href="${mtBase(off)}#flow/preflight/${c.id}">开工排查</a>　·　前置　${pre}　·　${mtJump('rules','统一判据')}　·　${mtJump('guide','留证说明')}</div>
 ${g?`<div class="mt-warning"><strong>${g.id} 人工复核 · ${g.when}</strong><p>${mtEsc(g.verify)} 未通过时，${mtEsc(g.if_declined)}</p></div>`:''}
 ${c.recheck?`<p class="mt-warning">${mtEsc(c.recheck)}</p>`:''}
 ${mtSteps(c)}${probe}${evidence}${actions}</div></article>
 <nav aria-label="阅读顺序" class="mt-pager">${i?mtJump(mtCards[i-1].id,'上一项 '+mtCards[i-1].id):mtJump('loop','开轮准备') }${mtJump('probes','四项补充检测')}${mtCards[i+1]?mtJump(mtCards[i+1].id,'下一项 '+mtCards[i+1].id):mtJump('loop','轮末复测')}</nav>`
}
function mtRefs(id,off){
 let rows=({rules:mtPlan.global_protocol,loop:mtPlan.loop,guide:mtPlan.instructions,examples:mtPlan.examples})[id];
 const section=mtPageList.find(a=>a[0]===id)[1];
 const content=id==='probes'?mtPlan.probes.map(p=>`<section><h3>${p.name}</h3><p>${mtEsc(p.method)}</p><p><b>判读　</b>${mtEsc(p.criterion)}</p><div class="mt-flowLinks">${p.experiments.map(k=>mtJump(k,k)).join('')}</div></section>`).join(''):Object.entries(rows).map(([title,t])=>`<section><h3>${mtEsc(title)}</h3><p>${mtEsc(t)}</p></section>`).join('');
 const extra=id==='guide'?`<section><h3>建档与检查</h3><p>在原包解压根目录运行。首次缺件会提示待补项。</p><pre>${mtEsc(['python -B handoff.py method X01',...mtPlan.preparation_commands].join('\n'))}</pre><h3>工具自测</h3><pre>${mtEsc(mtPlan.offline_commands.join('\n'))}</pre><a href="${mtPlan.links.package}" download>下载 AI 交接包</a></section>`:'';
 return `<div class="mt-stage"><div class="mt-k">阶段检测手册　/　V21</div><h2>${section}</h2><p>${mtPlan.stage_note}</p><div class="mt-flowLinks">${mtJump('X01','X01 基座复现')}${mtJump('X33','X33 性能基线')}<a href="${mtBase(off)}#flow/review">人工检查</a></div></div><div class="mt-sheet mt-refs">${content+extra}</div>`;
}
function mtPage(key,off=false){
 const id=mtRows.has(key)||mtPageList.some(a=>a[0]===key)?key:'X01',c=mtRows.get(id);
 return `<div class="mt-layout">${mtNav(c,id)}<div id="mtDetail" tabindex="-1"><div id="mtMatches" aria-live="polite" hidden></div><div id="mtFocus">${c?mtSheet(c,off):mtRefs(id,off)}</div><p class="mt-foot">V21 · 检测方案，待实测。示例与工具自测不作为模型或真机验收成绩。</p></div></div>`;
}
function mtMount(root,key){
 const find=root.querySelector('#mtFind'),pick=root.querySelector('#mtPick'),focus=root.querySelector('#mtFocus'),found=root.querySelector('#mtMatches');
 pick.onchange=()=>{location.hash=mtUrl(pick.value)};
 find.oninput=()=>{
  const q=find.value.trim();
  found.hidden=!q;focus.hidden=!!q;
  if(!q){found.replaceChildren();return}
  const rows=mtLookup(q);
  found.innerHTML=`<div class="mt-stage"><h2>匹配到 ${rows.length} 组实验</h2><button type="button" id="mtReset">清空搜索</button></div><div class="mt-sheet mt-matches">${rows.map(v=>`<a href="${mtUrl(v.id)}"><b>${v.id}</b><span>${mtEsc(v.title)}<small>${mtEsc(v.question)}</small></span></a>`).join('')||'<p>请换一个关键词，如“回放”或“量化”。</p>'}</div>`;
  found.querySelector('#mtReset').onclick=()=>{find.value='';find.oninput();find.focus()}
 };
 if(key&&matchMedia('(max-width: 880px)').matches)requestAnimationFrame(()=>{if(pick.isConnected)root.querySelector('.mt-layout')?.scrollIntoView({block:'start'})})
}
