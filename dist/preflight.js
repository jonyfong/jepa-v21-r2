'use strict';
// Each register entry belongs to one position. Links can appear at both ends.
const pfRows=pfPlan.issues,pfStats=pfPlan.statistics,pfNames=pfPlan.stages;
const pfIsOpen=r=>r.public_status==='没解决';
const pfN=a=>a.filter(pfIsOpen).length;
const pfAddr=k=>'#flow/preflight'+(k?'/'+k:'');
const pfShort=k=>xpBy(k)?.label||k;
const pfDoc=(k,t)=>`<a href="${pfAddr(k)}">${mtEsc(t)}</a>`;
const pfAt=(k,r)=>!k||r.id===k||r.target===k||r.source===k||r.stage===k||r.reviews.includes(k)||r.gap_topics.includes(k);
const pfFor=k=>pfRows.filter(r=>pfAt(k,r));
const pfScope=r=>r.relation?((r.cross_stage?'跨阶段 · ':'')+r.relation):r.scope;
const pfRefs=r=>r.references.map(k=>pfPlan.sources[k]);
function pfFlowText(j){
 const xs=j.id==='00'?['S00']:xpFor(j.id).map(x=>x.id);
 return '先读 PRECHECK.md 与 PRECHECK_TOOLS.md。公开方法可复用，本地结果须另交凭据。按接收端核对交接条件，回流与可选项不新增硬依赖。\n\n'+xs.map(k=>'- ['+k+'　开工和交接问题]('+pfPlan.site+'/'+k+')　`python -B preflight.py '+k+'`').join('\n');
}
function pfTaskText(k){
 const rows=pfFor(k),stage='S'+mtRows.get(k).stage;
 return ['[查看排查与交接]('+pfPlan.site+'/'+k+')　·　`python -B preflight.py '+k+'`。先查全程 S00 与阶段 '+stage+'。已解决指公开方法可用，本地均待验证。下游交接不作为本组开工条件。',...rows.map(r=>'### '+r.id+'　'+r.public_status+' · '+r.problem+'\n\n'+(r.source?r.location+'　'+pfScope(r)+'，'+r.condition+'。\n\n':'')+r.approach+'。\n\n检查　'+r.verify+'。\n\n'+pfRefs(r).map(v=>'['+v.name+']('+v.url+')').join('　'))].join('\n\n');
}
function pfIntro(){
 return `<div class="pf-mini"><strong>先看开工排查</strong>　${pfDoc('','查全部问题')}　${pfDoc('cross','阶段间交接')}<p>PRECHECK.md 收录排查方法与来源。运行 <code>python -B preflight.py X07</code> 查一组。PRECHECK_TOOLS.md 含只读配置、分区与提案检查。</p></div>`
}
function pfGap(k){
 const a=pfFor(k);return `<div class="pf-mini">${pfDoc(k,'排查本项关联问题 · '+a.length+' 项')}　已解决 ${a.length-pfN(a)}　没解决 ${pfN(a)}<p>公开做法按主题关联，实际依赖以本组的准备清单为准。</p></div>`
}
function pfInline(k){
 const rows=pfFor(k),own=rows.filter(r=>!r.source),cnt=pfN(own);
 return `<details class="pf-mini"><summary>开工前排查　<span>已解决 ${own.length-cnt} · 没解决 ${cnt}</span></summary>
 ${own.map(r=>`<p><span class="pf-flag ${pfIsOpen(r)?'amber':''}">${r.public_status}</span> ${pfDoc(r.id,r.problem)}</p>`).join('')}
 <p>${pfDoc(k,'本组做法与 '+(rows.length-own.length)+' 条交接')}　${pfDoc('S'+mtRows.get(k).stage,'本阶段准备')}</p>
 <p>只标公开方案覆盖情况，本地待验证。</p></details>`
}
function pfSearch(r){
 const fields=[r.revision,r.change,r.priority,r.id,r.location,r.stage,r.stage_name,r.scope,r.relation,r.problem,r.approach,r.verify,r.condition,...r.gap_topics,...r.reviews,...pfRefs(r).map(s=>s.name)];
 if(r.source)fields.push(pfShort(r.source),pfShort(r.target));
 return fields.join(' ').toLowerCase()
}
function pfMatch(r,filter){
 const t=filter.type;
 if(!pfAt(filter.focus,r)||filter.stage&&r.stage!==filter.stage||filter.status&&r.public_status!==filter.status)return false;
 if(t==='跨阶段'?!r.cross_stage:t==='回流'?r.edge_type!=='retry':t==='开工'?!!r.target:t&&t!==r.scope)return false;
 if(!filter.q)return true;
 const value=pfSearch(r);
 return filter.q.toLowerCase().split(/\s+/).every(w=>/^([XG]\d\d|H[1-8])$/i.test(w)?pfAt(w.toUpperCase(),r):value.includes(w))
}
function pfRow(r,expanded=false){
 const esc=mtEsc;
 const pair=r.source?`${pfDoc(r.source,r.source+' '+pfShort(r.source))} <span>→</span> ${pfDoc(r.target,r.target+' '+pfShort(r.target))}`:'';
 const links=r.target?`${pfDoc(r.target,r.target+' 全部排查')}<a href="#flow/path/${r.target}">实验树</a><a href="#flow/methods/${r.target}">怎样检测</a>`:pfDoc(r.stage,'本阶段全部问题');
 return `<details class="pf-question" ${expanded?'open':''}><summary>
 <span class="pf-flag ${pfIsOpen(r)?'amber':''}">${r.public_status}</span>
 <span class="pf-subject"><span class="pf-tag">${r.change?r.change+' · '+r.priority+'　':''}${r.id}　${esc(r.source?r.location+' · '+pfScope(r):r.target?pfShort(r.target):r.scope)}</span>${esc(r.problem)}</span>
 <span class="pf-mark" aria-hidden="true">+</span></summary>
 <div class="pf-body">${r.source?`<div class="pf-pair">${pair}<p>采用条件　${esc(r.condition)}</p></div>`:''}
 <div class="pf-line"><strong>${r.source?'交接做法':pfIsOpen(r)?'已有基础与缺口':'可复用做法'}</strong><p>${esc(r.approach)}。</p></div>
 <div class="pf-line"><strong>${pfIsOpen(r)?'最小验证':'验收检查'}</strong><p>${esc(r.verify)}</p></div>
 ${r.reviews.length?`<div class="pf-human">${r.reviews.map(k=>{const h=mtPlan.reviews.find(v=>v.id===k);return `<a href="#flow/review">${k} · ${h.at} ${h.when}</a>`}).join('　')}<span>按原审批范围复核</span></div>`:''}
 <div class="pf-links"><strong>${pfIsOpen(r)?'最接近的公开工作':'方案依据'}</strong>
 ${pfRefs(r).map(s=>`<div><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)}</a><span>${esc(s.scope)}</span></div>`).join('')}</div>
 <div class="pf-end"><span>本地待验证</span>${links}${r.gap_topics.map(g=>`<a href="#flow/gaps/${g}">${g} ${gpBy(g).short}</a>`).join('')}${pfDoc(r.id,'单项链接')}</div></div></details>`;
}
function pfDownload(rows,fmt){
 const fname='Growing_JEPA_V21_排查_'+rows.length+'项.';
 if(fmt==='json'){
  const refs=[...new Set(rows.flatMap(r=>r.references))],stats={total:rows.length,open:pfN(rows),solved:rows.length-pfN(rows),transitions:rows.filter(r=>r.source).length,cross:rows.filter(r=>r.cross_stage).length,sources:refs.length,local_pass:0};
  wfSave(fname+'json',JSON.stringify({...pfPlan,issues:rows,sources:Object.fromEntries(refs.map(k=>[k,pfPlan.sources[k]])),statistics:stats},null,2)+'\n','application/json;charset=utf-8');return
 }
 const table=[['编号','阶段','类型','位置','来自','去向','跨阶段','关系','采用条件','问题','公开方案','可复用做法及边界','验收与下一步','本地状态','关联复核','关联补全主题','出处','链接'],...rows.map(r=>[r.id,r.stage_name,r.scope,r.location,r.source,r.target,r.cross_stage?'是':'否',r.relation,r.condition,r.problem,r.public_status,r.approach,r.verify,r.local_status,r.reviews.join(','),r.gap_topics.join(','),pfRefs(r).map(s=>s.name).join(' · '),pfRefs(r).map(s=>s.url).join(' ')])];
 wfSave(fname+'csv','\ufeff'+table.map(row=>row.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n','text/csv;charset=utf-8')
}
function pfView(root,sub){
 const [part,subset]=(sub||'').split('~');
 const setStage=Object.hasOwn(pfNames,part),n=pfStats;
 const key=!setStage&&sub&&pfFor(sub).length?sub:'';
 const isX=/^X\d\d$/.test(key),cd=mtRows.get(key),gp=gpAll.find(g=>g.id===key);
 let state={focus:key,stage:setStage?part:'',status:sub==='open'||subset==='open'?'没解决':subset==='solved'?'已解决':'',type:sub==='cross'?'跨阶段':sub==='edges'?'交接':sub==='before'?'开工':'',q:({changes:'V21-R1',added:'V21-R1 新增',extended:'V21-R1 补判据'})[sub]||''};
 const title=key?(isX?cd.title:gp?gp.name:key.startsWith('H')?'关联人工复核':'单项排查'):'';
 const stageNav=Object.entries({'':'全部阶段',...pfNames}).map(([id,t])=>{
  const arr=id?pfFor(id):pfRows;
  return `<button type="button" data-pf-stage="${id}"><span><b>${id?id.slice(-2):''}</b> ${t}</span><span title="已解决 ${arr.length-pfN(arr)}，没解决 ${pfN(arr)}">${arr.length}</span></button>`
 }).join('');
 root.innerHTML=`<div class="wrap wf-wrap pf"><div class="pageHead"><div><div class="kicker">${ico('tree',17)}Growing JEPA　·　V21-R2 编辑副本</div><h1>开工前排查</h1><p class="intro">6 个研究阶段 · 46 组实验 · 71 条交接 · ${n.sources} 个来源</p></div>
 <div class="wf-tools">${wfZip()}<a href="preflight.md?v=21" download="Growing_JEPA_V21_开工排查.md" data-pf-md>完整清单 MD</a></div></div>
 <div class="wf-tabs"><div>${[['map','流程树'],['path','实验树'],['preflight','开工排查'],['methods','检测手册'],['gaps','补全树'],['review','人工检查'],['kit','AI 交接']].map(([id,v])=>`<a href="#flow${id==='map'?'':'/'+id}" ${id==='preflight'?'aria-current="page"':''}>${v}</a>`).join('')}</div><span>公开方案按问题标记 · 本地全部待验证</span></div>
 <div class="pf-overview">${[['all',n.total,'全部问题','按验证点和交接查找'],['yes',n.solved,'已解决','已有做法可复用'],['no',n.open,'没解决','需试验或补证据'],['cross',n.cross,'跨阶段交接','含分支与回流']].map(([k,v,t,c])=>`<button type="button" data-pf-preset="${k}"><strong>${v}</strong><span>${t}<small>${c}</small></span></button>`).join('')}</div>
 <div class="pf-key"><p><b><a href="R2.html">R2 的 45 项检查与处理方法</a></b>　·　R1 历史记录　${pfDoc('changes','查看全部 28 项')}　·　${pfDoc('added','新增 15 项')}　·　${pfDoc('extended','补判据 13 项')}　·　${pfDoc('','全部问题')}</p><p>原条目公开状态仅指原问题，补充判据均待验证。<b>已解决</b> 有公开做法可复用，仍需本地验收。　<b>没解决</b> 暂未找到覆盖全部条件的公开证据。</p>
 <details><summary>判定范围与优先顺序</summary>${pfPlan.rules.map(s=>`<p>${mtEsc(s)}</p>`).join('')}
 <p>截至 ${pfPlan.as_of}，收录官方文档、开源仓库、原始论文、预印本及项目演示。讨论仅用于反例，Cactus 按原提交复核档案引用。资料持续更新，查到的范围有限。源页面若有变化，使用前请核对版本和许可。</p>
 <ol>${pfPlan.priorities.map(([x,t,how])=>`<li>${pfDoc(x,x+' '+t)}　${mtEsc(how)}</li>`).join('')}</ol></details></div>
 <div class="pf-split"><aside class="pf-side"><nav aria-label="按接收阶段筛选">${stageNav}</nav>
 <div class="pf-map"><p>${pfDoc("before","阶段前与共用")}　${pfDoc("edges","全部交接")}</p><b>三条常用路径</b><p>知识　${pfDoc('X07','缺口')} → ${pfDoc('X08','前测')} → ${pfDoc('X11','写回')}</p><p>生长　${pfDoc('X17','排障')} → ${pfDoc('X18','诊断')} → ${pfDoc('X20','撤销')}</p><p>算子　${pfDoc('X35','验算')} → ${pfDoc('X38','整模')} → ${pfDoc('X40','盲测')}</p><small>只列关键点，执行顺序见实验树。</small></div></aside>
 <div class="pf-main">${key?`<div class="pf-pivot"><h2>${key}　${mtEsc(title)}</h2>${isX?`<p>${mtEsc(xpBy(key).preparation.need)}</p><div>${pfDoc('S'+cd.stage,'本阶段准备')} <a href="#flow/path/${key}">查看实验树</a> <a href="#flow/methods/${key}">检测与判据</a></div>`:''}<p>${isX?'含本组和出入交接。向下游交付不属于本组启动条件。':'关联问题按主题归集，依赖以任务书为准。'}　${pfDoc('','返回全部问题')}</p></div>`:''}
 <div class="pf-filters"><label>${ico('search',18)}<input type="search" placeholder="搜 X07、容量、回滚、INT4、H7…" aria-label="检索开工问题" id="pf-query"></label>
 <select id="pf-status" aria-label="公开方案状态"><option value="">全部状态</option><option>已解决</option><option>没解决</option></select>
 <select id="pf-type" aria-label="排查位置"><option value="">全部位置</option><option value="开工">阶段前与共用</option><option>验证点</option><option value="交接">全部交接</option><option>跨阶段</option><option value="回流">复测与回流</option></select></div>
 <div class="pf-actions"><div aria-live="polite" id="pf-count"></div><div><button id="pf-clear">重置</button><button id="pf-toggle">展开结果</button><button data-format="csv">导出 CSV</button><button data-format="json">导出 JSON</button></div></div>
 <div id="pf-results"></div></div></div></div>`;
 const find=s=>root.querySelector(s),findAll=s=>[...root.querySelectorAll(s)];
 const query=find('#pf-query'),status=find('#pf-status'),type=find('#pf-type'),res=find('#pf-results'),exp=find('#pf-toggle');
 let list=[],unfold=false;
 function draw(){
  list=pfRows.filter(r=>pfMatch(r,state));
  const missing=pfN(list);
  find('#pf-count').textContent='共 '+list.length+' 项　已解决 '+(list.length-missing)+'　没解决 '+missing;
  findAll('[data-pf-stage]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pfStage===state.stage)));
  findAll('[data-pf-preset]').forEach(b=>{const v=state.type==='跨阶段'?'cross':state.status==='没解决'?'no':state.status==='已解决'?'yes':'all';b.setAttribute('aria-pressed',String(!state.focus&&!state.stage&&!state.q&&(!state.type||state.type==='跨阶段')&&b.dataset.pfPreset===v))});
  findAll('[data-format],#pf-toggle').forEach(b=>b.disabled=!list.length);
  exp.textContent=unfold?'收起结果':'展开结果';
  const groups=new Map();
  for(const r of list){const title=(state.focus&&isX)?(r.source?(r.target===key?'交给本组':'本组交出'):'本组开工前'):r.stage+'　'+r.stage_name;if(!groups.has(title))groups.set(title,[]);groups.get(title).push(r)}
  const ordered=[...groups].sort((a,b)=>isX?['本组开工前','交给本组','本组交出'].indexOf(a[0])-['本组开工前','交给本组','本组交出'].indexOf(b[0]):0);
  res.innerHTML=ordered.map(([title,rows],index)=>`<section class="pf-group"><h3>${title}<small>${rows.length} 项 · 没解决 ${pfN(rows)}</small></h3>${rows.map((r,i)=>pfRow(r,unfold||!index&&!i)).join('')}</section>`).join('')||'<div class="pf-none">当前组合没有匹配结果。可重置条件，或搜索实验编号。</div>';
 }
 const filter=()=>{state.q=query.value.trim();state.status=status.value;state.type=type.value;unfold=false;draw()};
 query.value=state.q;status.value=state.status;type.value=state.type;query.oninput=filter;status.onchange=type.onchange=filter;
 root.onclick=async e=>{
  const md=e.target.closest('[data-pf-md]');
  if(md&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   e.preventDefault();
   try{const r=await fetch(md.href,{mode:'same-origin'});const s=await r.text();if(!r.ok||!s.startsWith('# Growing JEPA · 开工前排查'))throw Error();wfSave(md.download,s,'text/markdown;charset=utf-8')}catch{location.assign(md.href)}
   return
  }
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.format){pfDownload(list,b.dataset.format);return}
  if(b.id==='pf-toggle'){unfold=!unfold;findAll('.pf-question').forEach(d=>d.open=unfold);exp.textContent=unfold?'收起结果':'展开结果';return}
  if(b.dataset.pfStage!==undefined||b.dataset.pfPreset||b.id==='pf-clear'){
   let dest=b.dataset.pfStage??({no:'open',yes:'solved',cross:'cross'}[b.dataset.pfPreset]||'');
   if(b.dataset.pfStage!==undefined&&state.status){
    const statusKey=state.status==='没解决'?'open':'solved';
    dest=dest?dest+'~'+statusKey:statusKey;
   }
   const addr=pfAddr(dest);
   if(location.hash!==addr)location.hash=addr;
   else {pfView(root,dest);window.scrollTo(0,0)}
  }
 };
 if(sub==='solved')state.status=status.value='已解决';
 draw();
 if(sub&&matchMedia('(max-width:800px)').matches)requestAnimationFrame(()=>{if(res.isConnected)find('.pf-main').scrollIntoView({block:'start'})})
}
