'use strict';
// Gap IDs are shared. Each X step uses only the part it needs.
const gpAll=xpPlan.gaps;
const gpBy=k=>gpAll.find(g=>g.id===k);
const gpFor=x=>x.gap_ids.map(gpBy);
const gpHref=g=>'#flow/gaps/'+g.id;
const gpName=k=>k+' '+gpBy(k).short;
const gpLabel=g=>g.tags.join(' · ');
const gpChecks=h=>wfHuman.find(f=>f.review.id===h);
const gpGateX=h=>xpGate(gpChecks(h));
const gpAtGate=h=>gpAll.filter(g=>g.reviews.includes(h));
const gpBadges=(g,mini=false)=>g.tags.map(t=>`<span class="gg-label gg-${t==='直接复用'?'use':t==='核实后复用'?'verify':t==='需要开发'?'build':'other'}">${mini?({'直接复用':'复用','核实后复用':'核实','需要开发':'开发'}[t]||t):t}</span>`).join('');
function gpDepends(g){
 const list=ids=>ids.map(gpName).join('、');
 return (g.scope?g.scope+'　':'')+(list(g.requires)||'可先准备')+(g.optional.length?'。按需采用 '+list(g.optional):'')+(g.alternative?'\n- '+g.alternative.scope+'　'+list(g.alternative.requires)+'。'+g.alternative.note:'')
}
function gpGateText(g){
 return g.reviews.map(h=>g.id==='G13'&&h==='H2'?'X19 改接入时复查 H2':h+' '+gpGateX(h).id+' '+gpGateX(h).gate_label.slice(3)).join('、')||'此项不新增人工节点'
}
function gpPrompt(g){
 const use=g.experiment_ids.map(k=>{const x=xpBy(k);return k+' '+x.title+'　'+x.preparation.need+'　[查看实验]('+wfPlan.site+'/'+xpHref(x)+')'});
 return ['# '+g.id+'　'+g.name,gpLabel(g)+'　·　'+g.owner,'先读 START_HERE.md 和 GAP_MAP.md。以本轮选中的实验为准，按组补齐。只处理本组需要的部分，不提前执行后续训练或升级。',
 '## 排查关联问题','[查公开方案与证据]('+wfPlan.site+'/#flow/preflight/'+g.id+')。在交接包中运行 `python -B preflight.py '+g.id+'`。关联主题只做索引，依赖以下表为准。','## 补全顺序','- '+gpDepends(g),'## 可用基础',g.asset,'## 要做的工作',g.action,'## 完成证据',g.done,
 '## 关联人工检查',gpGateText(g)+'。按实际 X 任务的时点提交范围与依据，不代签，不提前要求下游批准。',
 '## 关联实验',wfBullet(use),'## 交回','把每组的准备记录分别填入本轮 gaps/'+g.id+'.json 的 uses 下。复用、开发、核实、准备数据或确定参数均需写清证据位置与适用范围。缺件记录 blocked 和原因。运行 python handoff.py prep runs/first '+g.id+'，按需替换运行目录。该命令只检查准备记录。','[查看补全树]('+wfPlan.site+'/'+gpHref(g)+')'].join('\n\n')+'\n'
}
function gpActionFor(x,g){
 if(g.id==='G16')return x.id>='X39'?'速度判断只使用 X38 的实测候选和成本。独立评测排序收益，启用前交 H8。':'H5 后只检验训练策略。按 X 任务选择对照，在 X32 交 H6。';
 if(x.id==='X01'&&g.id==='G08')return '本组只备隔离的旧题锚点，记录版本与保管者。';
 if(x.id==='X04'&&g.id==='G08')return '本组只用独立工程小样，不动用 X06 正式题单。';
 if(x.id==='X01'&&g.id==='G18')return '记录本轮命令、日志、超时停止与安全退出。恢复训练状态留给 X05。';
 return g.action
}
function gpTextFor(x,brief=false){
 const p=x.preparation;
 return ['本组准备　'+p.need,'核实依据　'+p.proof,x.review_again?'复核范围　'+x.review_again:'',
 wfBullet(gpFor(x).map(g=>g.id+' '+g.name+' 【'+gpLabel(g)+'】'+(brief?'':'　'+g.asset+'　'+gpActionFor(x,g))+'　gaps/'+g.id+'.md')),
 '本组仅补齐上述范围内的部分。按 G 编号记录本组证据，再检查 python handoff.py prep runs/first '+x.id+'。按需替换路径，准备记录不能代替 H 复核。'].filter(Boolean).join('\n\n')
}
const gpInline=x=>`<div class="gg-mini">${gpFor(x).map(g=>`<a href="${gpHref(g)}" title="${g.name} · ${gpLabel(g)}">${g.id} ${g.short}</a>`).join('')}</div>`;
const gpCheck=h=>`<a class="gg-gate" href="${xpHref(gpGateX(h))}" title="${gpGateX(h).gate_label} · ${gpChecks(h).review.when}">人工 ${h}</a>`;
function gpUnder(x){
 const prep=x.preparation;
 return `<section class="gg-under"><div class="xf-heading"><h3>落地缺口 · ${x.gap_ids.length} 项</h3><a href="#flow/gaps">看全部补全顺序</a></div>
 <p>${prep.need}</p><div class="gg-leaves">${gpFor(x).map(g=>`<a class="gg-leaf" href="${gpHref(g)}"><span><b>${g.id}</b> ${g.short}</span><span>${gpBadges(g)}</span></a>`).join('')}</div>
 <p class="gg-accept"><b>本组核实</b>　${prep.proof}</p>
 ${x.review_again?`<p class="gg-again">人工复查　${x.review_again}</p>`:''}</section>`
}
const gpCSV=()=>'<a href="gap-matrix.csv?v=21" download="JEPA_46组实验_缺口对照表.csv">下载缺口对照表</a>';
const gpFile=()=>'<a href="gap-map.md?v=21" download="JEPA_20项落地缺口.md">下载补全清单</a>';
const gpTypes=[['all','全部'],['direct','直接复用'],['verify','核实后复用'],['build','需要开发'],['review','人工检查']];
const gpMatch=(g,k)=>k==='all'||k===g.reuse||k==='build'&&g.work==='开发'||k==='review'&&g.reviews.length;
function gpTile(g){
 return `<a class="gg-node" data-gg-id="${g.id}" href="${gpHref(g)}" title="${g.id} ${g.name} · ${gpLabel(g)}" aria-label="${g.id} ${g.name}，${gpLabel(g)}"><span><b>${g.id}</b> ${g.short}</span><span>${gpBadges(g,true)}</span></a>`
}
function gpStage(t){
 const [a,b,c,d]=t.grid;
 return `<section class="gg-stage wf-${t.area}" data-group="${t.id}" style="--gx:${a};--gy:${b};--mx:${c};--my:${d}">
 <div class="gg-head"><strong>${t.title}</strong><a href="${t.entry==='00'?'#flow/00':xpHref(xpBy(t.entry))}">${t.span}</a></div>
 <div class="gg-stack">${t.gaps.map(k=>gpTile(gpBy(k))).join('')}</div>
 <div class="gg-foot">${t.checks.map(gpCheck).join('')}<span>${t.note}</span></div></section>`
}
function gpMap(){
 return `<section class="gg-board wf-board" aria-label="20 项落地缺口补全树">
 <header><div><h2>缺口补全顺序</h2><p>点击 G 编号查看依赖与证据。实线为主路径，虚线按需选用。</p></div>
 <div class="gg-filters" role="group" aria-label="突出显示缺口类别">${gpTypes.map(([k,n])=>`<button data-g-filter="${k}" aria-pressed="${k==='all'}">${n} <b>${k==='review'?wfHuman.length:gpAll.filter(g=>gpMatch(g,k)).length}</b></button>`).join('')}</div></header>
 <div id="ggTip" role="status">同一项可复用现成工具，同时补开发工作。每项按主要阶段展示一次，相关实验共享同一份任务书。</div>
 <div class="gg-map" id="ggMap"><svg id="ggWires" aria-hidden="true"></svg>${xpPlan.gap_stages.map(gpStage).join('')}</div>
 <div class="gg-tail"><div><b>算子选优与反推 X39–X46</b>　G17 经 X38 实测后可用 G16 的排序部分，可按需做 X41–X46，采用的策略回到 X40 与 H8。</div><a href="#flow/path/X39">看算子选优</a></div>
 <details class="wf-text"><summary>查看所有分支条件</summary>${wfLines(xpPlan.gap_stage_edges.map(e=>{const label=id=>xpPlan.gap_stages.find(t=>t.id===id).title;return label(e.source)+' 到 '+label(e.target)+'　'+(e.optional?'按需 · ':'')+e.when}))}</details>
 <div class="wf-tools gg-actions">${gpCSV()}${gpFile()}<a href="#flow/kit">交给执行 AI</a></div></section>`
}
function gpRelated(g,prior){
 const choices=prior?[...g.requires,...g.optional,...(g.alternative?.requires||[])].map(gpBy):
 gpAll.filter(h=>h.requires.includes(g.id)||h.optional.includes(g.id)||h.alternative?.requires.includes(g.id));
 return choices.length?choices.map(t=>{
 const [from,to]=prior?[t,g]:[g,t],opt=to.optional.includes(from.id),ops=to.alternative?.requires.includes(from.id);
 return `<li class="${opt?'xf-option':''}"><a href="${gpHref(t)}"><span><b>${t.id}</b> ${t.short}</span><small>${opt?'可选输入':ops?'仅算子排序':to.alternative?'仅训练策略':gpLabel(t)}</small></a></li>`
 }).join(''):`<li><a href="${prior?'#flow/00':xpHref(xpBy(g.experiment_ids.at(-1)))}"><span>${prior?'00 总控建档':'交回实验结果'}</span><small>${prior?'可从只读准备开始':'验收后按证据分流'}</small></a></li>`
}
function gpCard(g){
 const xs=g.experiment_ids.map(xpBy);
 return `<article class="wf-detail gg-detail wf-${xpPlan.gap_stages.find(s=>s.gaps.includes(g.id)).area}" id="ggCard" tabindex="-1">
 <header><div><a class="xf-parent" href="#flow/gaps">返回补全树</a><h2>${g.id}　${g.name}</h2></div>
 <div class="wf-tools"><button data-wf-copy="${g.id}">复制缺口指令</button><button data-wf-file="${g.id}">下载本项</button></div></header><div class="wf-msg" role="status"></div>
 <div class="gg-meta">${gpBadges(g)}<span>建议分工　${g.owner}</span></div>
 ${g.id==='G17'?ivBridge()+cxNotice(''):['G10','G16','G19'].includes(g.id)?cxNotice():''}
 <div class="xf-local" aria-label="本项依赖树"><section><h3>先准备</h3><ul>${gpRelated(g,true)}</ul></section>
 <div class="xf-center"><b>${g.id}　${g.short}</b><span>${g.scope||'按本组需要补齐'}</span></div>
 <section><h3>供哪些缺口使用</h3><ul>${gpRelated(g,false)}</ul></section></div>
 ${g.alternative?`<p class="gg-again">${g.alternative.scope}　${g.alternative.note}</p>`:''}
 <div class="xf-facts">${[[g.reuse==='direct'?'直接复用':g.reuse==='verify'?'核实后复用':'可用基础',g.asset],['要补什么',g.action],['验收依据',g.done]].map(([label,s])=>`<div><h3>${label}</h3><p>${s}</p></div>`).join('')}</div>
 ${g.reviews.length?`<section class="gg-review"><h3>人工检查</h3><p>到对应实验的检查点再暂停。只复核本次涉及的范围。</p><div>${g.reviews.map(h=>`<a href="${g.id==='G13'&&h==='H2'?'#flow/path/X19':xpHref(gpGateX(h))}">${g.id==='G13'&&h==='H2'?'H2 · X19 改动后复查':h+' · '+gpGateX(h).id+' '+gpGateX(h).gate_label.slice(3)}</a>`).join('')}</div></section>`:'<p>本项没有新增人工停点，沿用所选实验的复核范围。</p>'}
 ${pfGap(g.id)}<h3>关联实验 · ${xs.length} 组</h3><div class="gg-xlinks">${xs.map(x=>`<a href="${xpHref(x)}"><b>${x.id}</b> ${x.label} ${xpGateBadge(x)}</a>`).join('')}</div>
 <p class="gg-hint">本轮只核对已选实验。每组证据填入 gaps/${g.id}.json 的 uses 下，保留各自的范围和来源。</p>
 <footer class="wf-tools"><a href="#flow/gaps">全部缺口</a><a href="#flow/review">复核标准</a>${wfZip()}</footer></article>`
}

function gpWire(){
 const grid=el('ggMap'),svg=el('ggWires');
 if(!grid||!svg)return;
 const r=grid.getBoundingClientRect(),small=matchMedia('(max-width:940px)').matches,nodes={};
 if(!r.width)return;
 grid.querySelectorAll('[data-group]').forEach(n=>{
 const z=n.getBoundingClientRect(),d=xpPlan.gap_stages.find(t=>t.id===n.dataset.group).grid;
 nodes[n.dataset.group]={l:z.left-r.left,t:z.top-r.top,b:z.bottom-r.top,r:z.right-r.left,x:z.left-r.left+z.width/2,y:z.top-r.top+z.height/2,row:d[small?3:1]}
 });
 const body=xpPlan.gap_stage_edges.map(e=>{
 const a=nodes[e.source],b=nodes[e.target],opt=e.optional,kind=e.target==='ops'?'op':opt?'opt':'main';
 let path;
 if(a.row===b.row)path=a.x<b.x?`M${a.r} ${a.y}H${b.l-3}`:`M${a.l} ${a.y}H${b.r+3}`;
 else{
  const diag=Math.sign(b.x-a.x),x1=a.x+diag*19,x2=b.x-diag*19;
  const lower=Object.values(nodes).filter(t=>t.row===a.row).map(t=>t.b);
  const upper=Object.values(nodes).filter(t=>t.row===b.row).map(t=>t.t);
  path=`M${x1} ${a.b}V${(Math.max(...lower)+Math.min(...upper))/2}H${x2}V${b.t-3}`;
 }
 return `<path d="${path}" stroke="var(--wf-${kind})" ${opt?'stroke-dasharray="4 4"':''} marker-end="url(#gg-end-${kind})"/>`
 }).join('');
 svg.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);
 svg.innerHTML=`<defs>${['main','op','opt'].map(k=>`<marker id="gg-end-${k}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--wf-${k})"/></marker>`).join('')}</defs><g fill="none" stroke-width="1.8" stroke-linejoin="round">${body}</g>`
}
function gpFilter(k){
 const grid=el('ggMap'),tip=el('ggTip');
 document.querySelectorAll('[data-g-filter]').forEach(b=>b.setAttribute('aria-pressed',String(k===b.dataset.gFilter)));
 grid.querySelectorAll('[data-gg-id]').forEach(t=>{
  const matched=gpMatch(gpBy(t.dataset.ggId),k);
  t.classList.toggle('gg-match',k!=='all'&&k!=='review'&&matched);
  t.classList.toggle('gg-faint',k!=='review'&&!matched)
 });
 grid.classList.toggle('gg-high',k==='review');
 tip.innerHTML=k==='review'?`<div class="gg-review-links">${wfHuman.map(j=>`<a href="${xpHref(xpGate(j))}">${j.review.id} · ${xpGate(j).id} ${xpGate(j).gate_label.slice(3)}</a>`).join('')}</div>`:
 ({all:'同一项可复用现成工具，同时补开发工作。每项按主要阶段展示一次，相关实验共享同一份任务书。',direct:'高亮项已有可直接使用的脚本、模板或判据。点开看能复用的范围与缺少的实现。',verify:'先在目标机器确认设备、权重与环境，历史记录不能代替本轮检查。',build:'高亮项需要接入或开发代码。先查已有实现，数据与阈值另行补齐。'})[k];
 gpWire()
}
function gpMounted(g){
 if(g){requestAnimationFrame(()=>{const c=el('ggCard');if(c){c.focus({preventScroll:true});el('flow').querySelector('.wf-tabs').scrollIntoView({block:'start'})}});return}
 gpWire();wfObserver=new ResizeObserver(gpWire);wfObserver.observe(el('ggMap'))
}
