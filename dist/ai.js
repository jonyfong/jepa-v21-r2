'use strict';
// The same issue IDs, prerequisites and review records are used by the original pages.
const boardBase = new URL('./', location.href).href;
const originalSite = aiPlan.site;
function boardLink(url) {
 return url.replace(originalSite, boardBase);
}
for (const field of ['site', 'start', 'dashboard', 'download']) {
 aiPlan[field] = boardLink(aiPlan[field]);
}
for (const item of Object.values(aiPlan.items)) {
 if (item.evidence_url) item.evidence_url = boardLink(item.evidence_url);
 if (item.task_url) item.task_url = boardLink(item.task_url);
}
pfPlan.site = boardLink(pfPlan.site);
const aiItem=aiPlan.items, aiRoutes=aiPlan.routes, aiGroups=[...new Set(aiRoutes.map(r=>r.group))];
const aiRoute=k=>aiRoutes.find(r=>r.id===k);
const aiCode=v=>String(v).normalize('NFKC').trim().toUpperCase().replace(/[→–]/g,'-').replace(/^([SXGD]?)(\d)$/,'$1'+'0$2');
const aiKey=v=>v.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const aiLink=(k,txt='',cls='')=>`<a class="${cls}" href="#ai/${k}">${mtEsc(txt||k+' '+aiItem[k].title)}</a>`;
const aiPills=(keys,short=false)=>`<div class="aiChips">${keys.map(k=>aiLink(k,short?k+' '+(xpBy(k)?.label||gpBy(k)?.short||aiItem[k].title):'')).join('')}</div>`;
const aiList=(keys)=>`<div class="aiList">${keys.map(k=>{
 const row=aiItem[k],t=row.type==='实验'?'流程 '+row.flow:row.evidence_status?'公开'+row.evidence_status:row.type==='诊断'?'首查 '+aiRoute(k).start:row.type;
 return `<a href="#ai/${k}"><b>${k}</b><span>${mtEsc(row.title)}</span><small>${t}</small>${ico('right',15)}</a>`
}).join('')}</div>`;
const aiMenu=[['route','按现象','诊断'],['method','实验','实验'],['stage','阶段','阶段'],['flow','流程','流程'],['gap','准备项','准备'],['human','人工','人工'],['issue','问题','验证点'],['edge','交接','交接']];
const aiGroupKeys=t=>Object.keys(aiItem).filter(k=>aiItem[k].type===t||t==='验证点'&&['阶段前','全程共用'].includes(aiItem[k].type));
const aiSlugs=['setup','learn','growth','rsi','ops'];
function aiSearch(query){
 const ident=aiCode(query);
 if(Object.hasOwn(aiItem,ident))return [ident];
 const s=aiKey(ident);if(!s)return [];
 const scored=[];
 for(const r of aiRoutes){
  const hits=r.aliases.map(aiKey).filter(a=>s.includes(a));
  let score=Math.max(0,...hits.map(a=>a.length));
  if(aiKey(r.title).includes(s))score+=7;
  if(score)scored.push([r.id,score])
 }
 const ids=scored.sort((a,b)=>b[1]-a[1]).map(a=>a[0]);
 for(const [k,v] of Object.entries(aiItem))if(!ids.includes(k)&&(aiKey(v.title).includes(s)||aiKey(v.keywords||"").includes(s)||(s.length>1&&k.startsWith(ident))))ids.push(k);
 return ids
}
const aiAddress=k=>aiPlan.dashboard+(k?'/'+k:'');
function aiInstruction(k){
 const row=aiItem[k],r=aiRoute(k),x=row?.type==='实验'?k:r?.start,m=mtRows.get(x),q=pfRows.find(a=>a.id===k);
 const h=mtPlan.reviews.find(a=>a.id===k);
 return [`请用 Growing JEPA ${aiPlan.revision} 编辑副本（${aiPlan.basis}）协助排查 ${aiPlan.model} 的训练或算子问题。先读 ${aiPlan.start} 或交接包 AI_INDEX.md。${row?'本次定位 '+k+' '+row.title+'。':'先依据我提供的现象，在 ai-index.json 的 routes 和 items 中查编号。'}`,
  '入口 '+aiAddress(k)+'\n机器索引 '+aiPlan.site+'ai-index.json\n交接包 '+aiPlan.download,
  r?`先排查 ${r.start}。${r.inspect}\n${r.change}\n${r.decision}`:'',
  q?`${q.location}　${q.condition}。公开${q.public_status}，本地${q.local_status}。${q.approach}。${q.verify}。\n${aiItem[k].evidence_url}`:'',
  h?`人工复核 ${h.at}，${h.when}。${h.verify}。不通过时，${h.if_declined}`:'',
  row&&!x?'关联实验 '+(row.experiments.join('、')||'见全程共用或阶段清单')+'。离线只读查询 python -B guide.py '+k+' --json。':'',
  '续跑时可在交接包执行 python -B guide.py '+(x||'X01')+' --run runs/first --json，路径与编号按实际替换。先核 run_check.run_fields 和 first_attention，避免盲目重跑。',
  '先核对已有 run.json、父版、版本、预算、停止条件和批准范围。首次从流程 00 建档、X01 只读盘点开始，真实加载前停在 H1，正式训练前核 H2，题单放行核 H3。诊断首查不改变执行依赖。缺材料时列出缺项与下一项可做的检查。',
  m?`先读 ${aiItem[x].task_url} 或 ai/${x}.json。启动条件　${xpBy(x).trigger}。先核 S00、S${m.stage}、${m.preparation_gaps.join('、')}。${m.review?m.review+' 人工复核 '+m.review_timing+'。':''}${m.recheck||''}\n只读查询 python -B guide.py ${x} --json\n对照　${m.prepare}\n检测　${m.procedure}\n度量　${m.measurement}\n判据　${m.decision}\n原始证据　${m.primary_evidence}，结果　${m.record}。`:'',
  '先列出可复用来源及适用边界，给出两种可能原因和能区分它们的最小对照。已有授权内按任务书执行，其余只做诊断。固定同一父版与题族，锁定预算、种子、指标、容限及回退点。变更一个因素，按设计做配对或交叉对照。证据不足不升级，不代签。超限就停，保留负例。公开做法和仿真不可填作目标机结果。',
  '回传目标、编号、原因与反证、复用依据、唯一改动、实测指标及分母、旧能力和成本、原件路径、缺件、人工时点、决定、回滚点与下一组。无实测就写待验证。摘要用 ai-report.json 副本，私有证据留本地。'
 ].filter(Boolean).join('\n\n')
}
function aiResume(){
 return `<section class="aiBox"><h2>先核对已有记录</h2><p>下面用 X10 演示。把 runs/first 换成实际目录，编号换成这次要解决的实验。保留父版，不在已有目录再次执行 init。</p>
 <pre>python -B handoff.py status runs/first
python -B guide.py X10 --run runs/first
python -B guide.py X10 --run runs/first --json</pre>
 ${aiSteps([['对齐范围','对照 run.json 的 plan_version、scope 与 experiment_scope，核对版本、证据、预算和停止条件。旧版记录用原包检查，先保留原件。'],['找首个缺件','看 run_check.run_fields 和 first_attention。前者列本轮缺项，后者沿必需与实际选用的前置查最早待核对记录。若 X10 前面均为空，会先提示 X01 和 H1。先找已有证据，再决定是否需要重跑。'],['复核执行条件','核对 preparation、review 和 recheck。X38 的 X36 与 X37 至少选一个，按实际采纳填写 used_inputs。没有缺项仍需核对科学判据和人工结论。'],['交还原始证据','在当前轮分别记录原件、实验、流程和人工结论。保留无增益与失败样本，更新 RUN_REPORT.md。下一轮新建目录并引用父版。']])}
 <div class="aiChips">${aiLink('X10','查看 X10 对照')}${aiLink('X38','查看任选前置')}<a href="#flow/kit">运行范围说明</a></div></section>`
}
function aiHow(){
 return `<section class="aiBox"><h2>从接手到回传</h2><div class="aiSteps">${aiPlan.usage.map(([a,b],i)=>`<div><i>${i+1}</i><section><h3>${a}</h3><p>${b}</p></section></div>`).join('')}</div>
 <div class="aiChips"><a href="#flow/00">00 总控任务书</a>${aiLink('X01') }<a href="#flow/kit">交接包说明</a></div></section>
 <section class="aiBox"><h2>其他 AI 怎样读取</h2><p>能访问网页就读 <a href="llms.txt">llms.txt</a>，再查 <a href="ai-index.json">ai-index.json</a> 的 routes 或 items。直接读取 task_url，例如 <a href="ai/X07.json">ai/X07.json</a>。离线解压后先读 AI_INDEX.md 与 START_HERE.md。未获授权时只排查。</p>
 <h3>第一次接手</h3><pre>python -B guide.py "loss 不降"
python -B guide.py X04 --json
python -B preflight.py X04</pre><p>以上命令只读。确需新建首轮目录再运行 <code>python -B handoff.py init runs/first</code>。默认只含 X01–X12。学生、算子、反推用相应范围，另选分支先核对 run.json 的两份范围清单。</p>
 <h3>已有记录，继续排查</h3><pre>python -B handoff.py status runs/first
python -B guide.py X04 --run runs/first
python -B handoff.py prep runs/first X04
python -B handoff.py check runs/first X04</pre><p>把示例路径换成本轮目录。保留原版本，勿覆盖旧记录。guide 仅列缺项，prep 检查准备，check 检查交付结构，退出码 2 提示待补。通过结构检查仍需独立验收。</p>
 <h3>交回本轮</h3><p>将 <a href="ai-report.json">ai-report.json</a> 复制为本轮摘要。同步填写 experiments、results 和 RUN_REPORT.md。原始记录独立保存，reviews 由人复核。不能把摘要或空表当成已执行。</p></section>
 <section class="aiBox"><h2>编号对照</h2>${Object.entries(aiPlan.legend).map(([k,t])=>`<p><strong>${k}</strong>　${t}</p>`).join('')}</section>`
}
function aiBrowse(sub){
 const idx=aiSlugs.indexOf(sub);
 const [current,,kind]=aiMenu.find(a=>a[0]===sub)||aiMenu[0];
 const keys=aiGroupKeys(kind);
 const menu=`<nav class="aiMenu" aria-label="索引分类">${aiMenu.map(([id,t,type])=>`<a href="#ai/index/${id}" ${current===id?'aria-current="page"':''}>${t}<small>${aiGroupKeys(type).length}</small></a>`).join('')}</nav>`;
 if(current!=='route')return menu+`<p class="aiNote">${({stage:'全程 S00 与六个研究阶段。选阶段可查共用问题和所属实验。',flow:'00 负责开轮与回收。流程编号与阶段编号相互独立。',gap:'优先检查已可复用的资产，再补本组缺件。',human:'人工检查按时点触发。改变适用范围时重新核对。',edge:'按接收端查交接条件。可选和回测不新增硬前置。',issue:'阶段前和验证点问题。公开方案状态与本地实测分开记录。',method:'按实验查对照、检测和交付。编号顺序不代表执行顺序。'})[current]}</p>`+aiList(keys);
 return menu+`<div class="aiFilters">${['全部',...aiGroups].map((g,i)=>`<a href="#ai/index/${i?aiSlugs[i-1]:'route'}" ${idx===i-1?'aria-current="true"':''}>${g}</a>`).join('')}</div>
 <div class="aiGrid">${aiRoutes.filter(r=>idx<0||r.group===aiGroups[idx]).map(r=>`<a class="aiCard c${aiGroups.indexOf(r.group)}" href="#ai/${r.id}"><small><b>${r.id}</b> ${r.group}</small><h3>${r.title}</h3><span>首查 ${r.start} · ${xpBy(r.start).label}${ico('right',17)}</span></a>`).join('')}</div>`
}
const aiSteps=lines=>`<div class="aiSteps">${lines.map(([a,b],i)=>`<div><i>${i+1}</i><section><h3>${a}</h3><p>${mtEsc(b)}</p></section></div>`).join('')}</div>`;
function aiRouteView(r){
 const x=xpBy(r.start),k=x.id;
 return `<section class="aiBox"><div class="aiLead"><span>首查 ${k}</span>${x.title}</div>
 ${aiSteps([['先区分原因',r.inspect],['做最小对照',r.change],['验收、退回或停止',r.decision]])}
 <div class="wf-tools">${aiLink(k,'查看 '+k+' 的前置与检测','wf-download')}<a href="#flow/preflight/${k}">公开方案与交接</a><a href="ai/${k}.json">首查任务 JSON</a></div></section>
 <section class="aiBox"><h2>关联实验</h2><p>首查用来定位原因。实际执行先核对已有结果与前置条件，按证据选择分支。</p>${aiList(r.experiments)}</section>`
}
function aiTask(k){
 const m=mtRows.get(k),x=xpBy(k),review=m.review||m.recheck?.split(' ')[0],h=mtPlan.reviews.find(v=>v.id===review),st='S'+m.stage;
 const issueKeys=pfRows.filter(t=>t.target===k&&!t.source).map(t=>t.id),to=xpOut(x),from=xpIn(x);
 const edges=(list,inbound)=>list.map(e=>`<div class="aiEdge"><b>${xpType[e.kind]}</b>${aiLink(inbound?e.source:e.target)}<span>${mtEsc(e.condition)}</span> ${aiLink('B'+e.source.slice(1)+'-'+e.target.slice(1),'交接详情')}</div>`).join('');
 return `<section class="aiBox"><div class="aiLead"><span>启动条件</span>${mtEsc(x.trigger)}</div>
 <p>${aiLink('S00','S00 共用')}　/　${aiLink(st)}　/　${aiLink(m.flow,'流程 '+m.flow+' '+m.flow_title)}</p>
 ${m.requires_all.length?'<h3>必需前置</h3>'+aiPills(m.requires_all,true):''}
 ${m.requires_any.length?'<h3>前置至少选一项</h3>'+aiPills(m.requires_any,true):''}
 ${h?`<div class="aiWarn">${aiLink(h.id,h.id+' 人工检查')}　${m.recheck||h.when}。${h.verify} 若未通过，${h.if_declined}</div>`:'<p>本组无新增人工节点。须核对上游批准范围和触发条件。</p>'}
 <h3>开工准备</h3><p>${mtEsc(x.preparation.need)}</p>${aiPills(m.preparation_gaps,true)}
 <div class="wf-tools"><a class="wf-download" href="#flow/path/${k}">完整实验任务书</a><a href="#flow/methods/${k}">检测手册</a><a href="ai/${k}.json">直接读 JSON</a><button data-ai-file="ai/${k}.json">下载本组 JSON</button></div></section>
 <section class="aiBox"><h2>先查已有方案</h2><p>下列问题对应本组。点进单项查看来源、适用范围和本地复测方法。</p>${aiList(issueKeys)}<div class="aiChips"><a href="#flow/preflight/${k}">查看全部关联排查</a>${aiLink(st,'本阶段共用问题')}</div></section>
 <section class="aiBox"><h2>${mtEsc(m.question)}</h2>${aiSteps([['准备对照',m.prepare],['执行检测',m.procedure],['记录指标',m.measurement],['判定去向',m.decision]])}
 <h3>交付证据</h3><p>${mtEsc(x.preparation.proof)}</p><pre>${m.primary_evidence}\n${m.record}\nresults/${m.flow}.json</pre>
 <h3>解压后只读查询</h3><pre>python -B guide.py ${k} --json\npython -B preflight.py ${k}\npython -B handoff.py method ${k}</pre></section>
 <section class="aiBox"><h2>交接关系</h2><p>按需与回测不计为启动前置。改变范围时重查相应人工节点。</p>${from.length?'<h3>从哪里接收</h3>'+edges(from,true):''}${to.length?'<h3>交给谁</h3>'+edges(to,false):''}<h3>相关训练问题</h3>${aiList(aiRoutes.filter(r=>r.experiments.includes(k)).map(r=>r.id))}</section>`
}
function aiItemView(k){
 const obj=aiItem[k],q=pfRows.find(v=>v.id===k);
 if(aiRoute(k))return aiRouteView(aiRoute(k));
 if(obj.type==='实验')return aiTask(k);
 let content='',action='',extra='';
 if(q){
  content=`<div class="aiLead"><span>公开${q.public_status}</span>本地${q.local_status} · ${mtEsc(q.location)}</div>
  ${q.source?`<p>${q.relation}　${mtEsc(q.condition)}。${aiLink(q.source,'来源 '+q.source)}　→　${aiLink(q.target,'接收 '+q.target)}</p>`:'<p>'+aiLink(q.stage)+'</p>'}
  <h3>${pfIsOpen(q)?'最接近的已有方案':'优先复用的做法'}</h3><p>${mtEsc(q.approach)}</p><h3>如何复核</h3><p>${mtEsc(q.verify)}</p>
  <h3>原始来源与适用范围</h3>${pfRefs(q).map(a=>`<p><a target="_blank" rel="noopener noreferrer" href="${mtEsc(a.url)}">${mtEsc(a.name)} ↗</a>　${mtEsc(a.scope)}</p>`).join('')}
  ${q.reviews.length?'<h3>关联人工检查</h3>'+aiPills(q.reviews):''}${q.gap_topics.length?'<h3>相关准备</h3>'+aiPills(q.gap_topics,true):''}`;
  action=pfDoc(k,'原排查记录')
 }else if(obj.type==='准备'){
  const g=gpBy(k);
  content=`<div class="aiLead"><span>${g.tags.join(' · ')}</span>${mtEsc(g.owner)}</div>${aiSteps([['复用资产',g.asset],['本轮补齐',g.action],['如何验收',g.done]])}
  ${g.requires.length?'<h3>前置准备</h3>'+aiPills(g.requires,true):''}${g.reviews.length?'<h3>关联人工检查</h3>'+aiPills(g.reviews):''}`;
  action=`<a href="#flow/gaps/${k}">缺口任务书</a>${pfDoc(k,'关联排查')}`
 }else if(obj.type==='人工'){
  const h=mtPlan.reviews.find(h=>h.id===k);
  content=`<div class="aiWarn">由人决定 · 主节点 ${aiLink(h.at)}。核对版本和适用范围，AI 不代签。</div><h3>人工核实</h3><p>${h.verify}</p><h3>未通过</h3><p>${h.if_declined}</p><pre>${h.record}</pre>`;
  action=`<a href="#flow/review">人工检查清单</a>${pfDoc(k,'关联排查')}`
 }else if(obj.type==='阶段'){
  content=`<h2>阶段共用问题</h2>${aiList(pfRows.filter(q=>q.stage===k&&!q.target).map(q=>q.id))}`;
  action=pfDoc(k,'全部阶段问题')+(k==='S00'?aiLink('00','00 实验总控') : aiLink('S00','S00 全程共用'))
 }else{
  const f=wfAt(k);
  content=`<div class="aiLead"><span>流程 ${k}</span>${mtEsc(f.owner)}</div><p>${mtEsc(f.goal)}</p><h3>启动条件</h3><p>${mtEsc(f.start)}</p>${f.requires.length?aiPills(f.requires):''}${f.review?'<h3>人工复核</h3>'+aiPills([f.review.id]):''}`;
  action=`<a href="#flow/${k}">完整流程任务书</a>`+(k==='00'?aiLink('X01','从 X01 盘点'):'')
 }
 if(obj.experiments.length)extra=`<section class="aiBox"><h2>${q?.source?'关联实验 · 接收端在前':'关联实验'}</h2>${aiList(obj.experiments)}</section>`;
 return `<section class="aiBox">${content}<div class="wf-tools">${action}</div><pre>python -B guide.py ${k} --json</pre></section>${extra}`
}
function aiFiles(){
 return `<section class="aiBox aiFiles"><h2>${ico('code',18)} 给执行 AI 的文件</h2><p>支持网页读取的 AI 先读文字说明，再按编号取一组任务。离线操作先解压交接包。</p>
 <div class="aiFileList"><a href="skill.html">看板编辑技能 <small>SKILL.md</small></a><a href="skills/edit-growing-jepa-board/SKILL.md" download="SKILL.md">下载完整技能 <small>.md</small></a><a href="llms.txt">使用说明 <small>llms.txt</small></a><a href="ai-index.json">完整索引 <small>ai-index.json</small></a><a href="ai-report.json">回传模板 <small>ai-report.json</small></a></div>
 <div class="wf-tools"><button data-ai-file="ai-index.json">下载索引</button><button data-ai-file="ai-report.json">下载模板</button></div></section>`
}
function aiView(id,sub){
 const root=el('ai'),k=aiCode(id||''),known=Object.hasOwn(aiItem,k),row=known?aiItem[k]:null,how=id==='help',resume=id==='resume',home=!how&&!resume&&!known,unknown=!!id&&id!=='index'&&home;
 const title=resume?'接手已有实验':how?'怎样用看板解决训练问题':row?k+'　'+row.title:'AI 训练索引';
 const top=`<div class="aiTop"><div><div class="aiCrumb">${home?`${ico('book',16)} ${aiPlan.model}　·　${aiPlan.version}`:`<a href="#ai">${ico('left',16)}AI 训练索引</a>　/　${row?.type||'使用说明'}`}</div>
 <h1>${mtEsc(title)}</h1>${home?'<p>从训练现象找到原因、可复用方案和下一项验证。</p>':''}</div>
 <div class="wf-tools"><button data-ai-copy>${ico('paper',16)}${row?'复制本项指令':'复制 AI 接手指令'}</button>${wfZip()}</div></div>
 <div id="aiMessage" role="status"></div>
 <div class="aiSearch"><form role="search" id="aiSearchForm">${ico('search',21)}<input type="search" id="aiQuery" aria-label="搜索训练问题或编号" placeholder="现象或编号，如 loss 不降" maxlength="160" autocomplete="off"><button type="submit">查找</button></form>
 <div class="aiExamples"><span>试试</span>${[['D02','显存不足'],['D05','闭卷没提升'],['X07','X07'],['H4','H4'],['B11-13','B11-13']].map(([a,b])=>aiLink(a,b)).join('')}</div></div>`;
 const lead=`<div class="aiEntry"><a href="#ai/help">${ico('book',20)}<span><b>第一次使用看板</b><small>读懂编号和交接顺序</small></span>${ico('right',16)}</a>
 <a href="#ai/X01">${ico('boxes',20)}<span><b>开始首轮验证</b><small>只读盘点，H1 前不加载</small></span>${ico('right',16)}</a>
 <a href="#ai/resume">${ico('loop',20)}<span><b>接手已有实验</b><small>查父版、范围和上轮记录</small></span>${ico('right',16)}</a><a href="skill.html">${ico('code',20)}<span><b>看板编辑技能</b><small>读取、复制或下载 SKILL.md</small></span>${ico('right',16)}</a></div>`;
 const main=home?`${unknown?'<p class="aiWarn">未找到这个编号，请重新输入或按分类查找。</p>':''}${!id||unknown?lead:''}${aiBrowse(sub)}`:how?aiHow():resume?aiResume():aiItemView(k);
 const info=`<section class="aiBox aiSide"><h2>使用顺序</h2>
 ${aiPlan.usage.map(([a,b],i)=>`<details><summary><b>0${i+1}</b> ${a}</summary><p>${b}</p></details>`).join('')}
 <a href="#ai/help">查看完整说明 ${ico('right',15)}</a></section>`;
 const quick=`<section class="aiBox aiSide"><h2>看板其他入口</h2><div class="aiChips">${Object.entries(aiPlan.related).map(([name,url])=>`<a href="${url}">${name}</a>`).join('')}</div></section>`;
 root.innerHTML=`<div class="wrap wf-wrap aiWrap">${top}<div class="aiLayout"><div><section id="aiResults" hidden></section><div id="aiContent">${main}</div></div>
 <aside>${how?'':info}${aiFiles()}${quick}<p class="aiNote">公开方案与本机验收分开记录。索引按关键词匹配，无法读取本机训练状态。私有证据只保存在运行目录。</p></aside></div>
 <details class="aiBox aiPrompt" id="aiPrompt"><summary>预览可复制的 AI 指令</summary><textarea aria-label="AI 指令文本" readonly rows="12">${mtEsc(aiInstruction(row?k:''))}</textarea></details></div>`;
 const field=el('aiQuery'),output=el('aiResults'),content=el('aiContent'),msg=el('aiMessage');
 let matches=[];
 field.oninput=()=>{
  const q=field.value.trim();
  output.hidden=!q;content.hidden=!!q;
  const copyButton=root.querySelector('[data-ai-copy]');
  const updateCopy=()=>{const picked=matches[0]||(row?k:'');copyButton.innerHTML=ico('paper',16)+(q&&matches.length?'复制 '+picked+' 指令':row?'复制本项指令':'复制 AI 接手指令');el('aiPrompt').querySelector('textarea').value=aiInstruction(picked)};
  if(!q){output.innerHTML='';matches=[];updateCopy();return}
  matches=aiSearch(q);updateCopy();
  output.innerHTML=`<div class="aiResultHead"><b role="status">${matches.length?matches.length+' 项匹配':'没有可靠匹配'}</b><button data-ai-clear>清空搜索</button></div>`+(matches.length?aiList(matches):'<div class="aiBox"><p>请换一个关键词或输入完整编号。还不确定出错位置时，先记录输入、预期、实际输出与第一个异常点。</p><div class="aiChips"><a href="#ai/X01">检查基线</a><a href="#ai/help">查使用说明</a></div></div>')
 };
 el('aiSearchForm').onsubmit=e=>{e.preventDefault();field.oninput();if(matches.length){const hash='#ai/'+matches[0];if(hash===location.hash)aiView(matches[0]);else location.hash=hash}else field.focus()};
 root.onclick=async e=>{
  const btn=e.target.closest('button');if(!btn)return;
  if(btn.hasAttribute('data-ai-clear')){field.value='';field.oninput();field.focus();return}
  if(btn.hasAttribute('data-ai-copy')){
   const chosen=matches[0]||(row?k:'');
   const area=el('aiPrompt').querySelector('textarea');area.value=aiInstruction(chosen);
   try{await navigator.clipboard.writeText(area.value);msg.textContent='已复制'+(chosen?' '+chosen:'')+' 接手指令。可与交接包一起交给执行 AI。'}
   catch{el('aiPrompt').open=true;area.focus();area.select();msg.textContent='请复制下方已选中的指令。'}
  }
  if(btn.dataset.aiFile){
   const path=btn.dataset.aiFile;
   try{
    const body=path==='ai-index.json'?aiPlan:path==='ai-report.json'?aiPlan.report:await (await fetch(path,{mode:'same-origin'})).json();
    if(!body||path.startsWith('ai/')&&(body.id!==k||body.basis!==aiPlan.basis))throw Error();
    wfSave(path.split('/').pop(),JSON.stringify(body,null,2)+'\n','application/json;charset=utf-8');
    msg.textContent='已请求下载 '+path.split('/').pop()
   }catch{msg.textContent='读取失败，可从 AI 交接包内读取 '+path}
  }
 };
}

// Optional browser agent interface. Only public planning data is exposed.
function aiToolResult(id){
 if(!Object.hasOwn(aiItem,id))return {error:'未知编号。先按问题或编号检索。'};
 const row=aiItem[id],q=pfRows.find(a=>a.id===id);
 const out={id,...row,link:aiAddress(id),notice:aiPlan.notice,local_status:'待验证'};
 if(aiRoute(id)){const r=aiRoute(id);return {...out,guide:r,task_url:aiItem[r.start].task_url}}
 if(q)return {...out,problem:q,source_links:pfRefs(q)};
 if(row.type==='实验'){
  const m=mtRows.get(id),x=xpBy(id);
  return {...out,trigger:x.trigger,method:m,prepare:x.preparation,issues:pfFor(id).map(t=>t.id),next:xpOut(x),reviews:mtPlan.reviews.filter(t=>t.id===m.review||m.recheck?.startsWith(t.id+' '))};
 }
 if(row.type==='人工')out.review=mtPlan.reviews.find(t=>t.id===id);
 if(row.type==='准备')out.preparation=gpBy(id);
 if(row.type==='流程')out.start=wfAt(id).start;
 if(row.type==='阶段')out.shared=pfRows.filter(q=>q.stage===id&&!q.target).map(a=>a.id);
 return out
}
if(typeof document!=='undefined'&&typeof window!=='undefined'){
 let aiLifetime;
 const aiRegister=()=>{
  const ctx=document.modelContext??globalThis.navigator?.modelContext;
  if(typeof ctx?.registerTool!=='function'||aiLifetime)return;
  aiLifetime=new AbortController();
  function expose(name,description,arg,maxLength,run){
   const tool={name,description,inputSchema:{type:'object',properties:{[arg]:{type:'string',minLength:1,maxLength}},required:[arg],additionalProperties:false},annotations:{readOnlyHint:true},
    async execute(obj){
     if(!obj||Array.isArray(obj)||typeof obj!=='object'||Object.keys(obj).length!==1||!Object.hasOwn(obj,arg)||typeof obj[arg]!=='string'||!obj[arg].trim()||obj[arg].length>maxLength)return {error:'请只提供一个有效的 '+arg+' 字符串'};
     return run(obj[arg].trim())
    }};
   try{void Promise.resolve(ctx.registerTool(tool,{signal:aiLifetime.signal})).catch(()=>{})}catch{}
  }
  expose('search_training_index','按训练现象或编号查询 Growing JEPA 看板。先定位诊断建议或具体工作，再读编号详情。不会加载本地状态。','query',160,q=>{
   const found=aiSearch(q);return {count:found.length,results:found.slice(0,10).map(k=>({id:k,type:aiItem[k].type,title:aiItem[k].title,start:aiRoute(k)?.start||null,url:aiAddress(k)})),guide:aiPlan.start}
  });
  expose('read_training_entry','按看板编号只读获取实验、诊断、准备项、交接或人工时点及检测方法。如 D05、X07、G13、H4、B11-13。','id',24,v=>aiToolResult(aiCode(v)));
 };
 window.addEventListener('pagehide',()=>{aiLifetime?.abort();aiLifetime=null});
 window.addEventListener('pageshow',aiRegister);
 aiRegister()
}
