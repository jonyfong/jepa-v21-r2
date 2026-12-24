'use strict';
const cxTopics={fusion:'融合边界',partition:'N / K 分块',quantization:'量化尺度',math:'数学一致性',scheduling:'线程调度',failure_evidence:'失败与证据',lfm_adapter:'LFM 适配',rtx3060:'RTX 迁移',operator_design:'算子设计'};
const cxEsc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const cxPath=s=>'#ops/cactus'+(s?'/'+s:'');
const cxLink=(s,t,cl='')=>`<a class="cxLink ${cl}" href="${cxPath(s)}">${t}</a>`;
const cxExt=(u,t)=>`<a href="${cxEsc(u)}" target="_blank" rel="noopener noreferrer">${cxEsc(t)} ↗</a>`;
const cxFile=(path,title,cls='')=>`<a class="cxLink ${cls}" download href="${path}?v=21">${title} ↓</a>`;
const cxRange=a=>a[0]===a[1]?a[0]:a.join('–');
const cxClip=(k,t,b)=>`<section class="cxBox"><div class="cxOver">${k}</div><h2>${t}</h2>${b}</section>`;
const cxAI=()=>cxFile('jepa-workflows.zip','AI 交接包');
const cxPairLine=p=>p.sft.length+' 条监督 · '+p.preference.length+' 对偏好';
const cxOrigin={author_record:'作者记录',static_analysis:'源码分析',derived_operational_risk:'推导风险',synthetic:'构造反例'};
function cxNotice(sub='audit'){
 const audit=sub==='audit',p=cxBook.plans[sub];
 return `<aside class="cxNote"><div><strong>${audit?'证据复核 · 防止模拟结果回流':p?'Cactus INT4　/　'+p.node+' '+p.task:'Cactus INT4 · 算子研发案例'}</strong><p>${audit?'从原始记录重算指标，抽取成功与失败记录重放。固定种子本身不触发拦截。':p?cxPairLine(p)+'　·　RTX 3060 Laptop 待测':'80 条监督样本、40 对偏好样本和 15 条风险记录已挂接 X33–X40。'}</p></div><div class="cxRow">${cxLink(sub,audit?'查看复核规则':p?'迁移方案':'案例详情','cxLight')}${p?cxLink('data-'+sub,'筛选本组样本'):audit?'':cxLink('data','查看样本')}</div></aside>`
}
function cxXPanel(x){return cxBook.plans[x.id]?cxNotice(x.id):cxBook.gates[x.gate]?cxNotice():''}
function cxText(x){
 const p=cxBook.plans[x.id];
 return p?['## Cactus INT4 迁移练习　·　待实测',p.action,'对照　'+p.control,'判定　'+p.gate,'从 CACTUS.md 核对样本范围。'+cxPairLine(p)+'。按 ID 去重，不能用作真机速度标签。详见 EVIDENCE.md。','[本组样本]('+cxBook.page+'/data-'+x.id+')　·　[迁移卡]('+cxBook.page+'/'+x.id+')'].join('\n\n'):cxBook.gates[x.gate]?'## 复核原始数据\n\n'+cxBook.gates[x.gate]+' 详见 EVIDENCE.md。':''
}
function cxIntro(){
 const pairs=cxBook.timeline.filter(r=>r.benchmark?.unfused_reported_interval);
 return `<div class="cxGrid"><div>
 ${cxClip('01　/　作者报告','四组有开关对照的记录',`<p>Apple M4 Pro · Gemma-4 E2B INT4<br>每窗解码 256 token，速度单位为整模 tok/s。</p>
 <table class="cxBench"><thead><tr><th>段落</th><th>关闭</th><th>开启</th><th>报告增益</th></tr></thead><tbody>
 ${pairs.map(r=>{const b=r.benchmark;return `<tr><th>${r.id}<small>${r.topic}</small></th><td>${cxRange(b.unfused_reported_interval)}</td><td>${cxRange(b.fused_reported_interval)}</td><td><b>+${cxRange(b.gain_pct_reported)}%</b></td></tr>`}).join('')}</tbody></table>
 <p class="cxFine">R04 修正数学后，开启中位数为 44。末段 R10 只报开启 44–45。未提供逐次原始记录，表中百分比沿用作者口径，不能跨段配对。</p>
 <div class="cxRow">${cxExt(cxBook.source,'查看 a53f0ce4 提交')}${cxFile('cactus-report.md','分析报告')}</div>`)}
 </div><div>
 ${cxClip('02　/　可迁移的设计','切分同一维度，结果为何不同？',`<div class="cxChain">
 <div><b>Gate 和 Up 按输出列 N 切块</b><p>各块独立计算对应通道，完成门控激活与乘法，拼成完整的中间向量 h。</p></div>
 <div><b>等完整的 h 就绪，再确定尺度</b><p>局部量化会改变量化语义。按参考算法求全行尺度，检查舍入、饱和与零向量。</p></div>
 <div><b>Down 重新按输出 N 切块</b><p>h 的通道在 Down 变成归约轴 K。切 K 需要合并部分和，切 N 可独立写回。保留两者作对照。</p></div></div>`)}
 <section class="cxBox cxTint"><div class="cxOver">03　/　目标机待验证</div><h2>LFM2.5-350M · RTX 3060 Laptop</h2><p>保留 SiLU。按目标配置推算，隐藏宽度 1024，中间宽度 4608。暂按块宽 128，前后两阶段分别只有 36 和 8 块。先查 GPU 并行度和归并代价。</p>
 <p>单行 4608 还低于原 CPU 路径的 5000 元素门槛。先确认是否真有一次调度可省。</p>
 <div class="cxRow">${cxLink('X33','从 X33 锁定基准','cxPrimary')}${cxLink('X36','比较分块')}</div></section>
 </div></div>
 ${cxClip('04　/　迭代档案','一份提交说明里的十次取舍',`<p>段落编号用于回查同一份提交。展开查看当时的改动、数值边界和回退依据。</p>
 <div class="cxIterations">${cxBook.timeline.map(r=>`<details><summary><span>${r.id}</span>　${r.topic}</summary><p>${r.action}</p><p>${r.caveat}</p><small>说明第 ${r.message_lines.join('–')} 行　·　${r.benchmark?'开启 '+cxRange(r.benchmark.fused_reported_interval)+' tok/s':'未列吞吐数据'}</small></details>`).join('')}</div>`)}`
}
function cxPlan(key){
 const p=cxBook.plans[key]||cxBook.plans.X33;
 const node=k=>`<a href="${cxPath(k)}" ${k===p.node?'aria-current="step"':''}><small>${k}${k==='X35'?' · H7 人审':k==='X40'?' · H8 人审':''}</small>${cxBook.plans[k].task}</a>`;
 return `<section class="cxBox cxPlan"><div class="cxOver">迁移路径　/　8 组待执行</div><h2>先验算，再比较内核与调度</h2><p>从 X01 通过后的独立分支启动。X36 与 X37 可任选其一或分别验证，保留合格候选进入 X38。点节点查看对照与样本。</p>
 <div class="cxRoute"><div>${node('X33')}${node('X34')}${node('X35')}</div><div class="cxFork">${node('X36')}${node('X37')}</div><div>${node('X38')}${node('X39')}${node('X40')}</div></div>
 </section>
 <section class="cxBox cxFocus"><div class="cxOver">${p.node}　/　迁移假设 · 无实测标签</div><h2>${p.task}</h2>
 <dl>${[['执行',p.action],['对照',p.control],['去留',p.gate]].map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
 <div class="cxRow">${cxLink('data-'+p.node,cxPairLine(p),'cxPrimary')}<a class="cxLink" href="${xpHref(xpBy(p.node))}">${p.node} 完整任务与缺口</a>${cxLink('audit','证据复核')}</div></section>
 <div class="cxNote"><div><strong>三条循环如何接力</strong><p>知识循环从轨迹提出瓶颈假设，RSI 按预算选一个改动，结构循环实现并验算。把复核后的实测和失败原因交回下一轮，未测结果保持为空。</p></div><a href="#ops" class="cxLink">返回算子主线</a></div>`
}
function cxRisks(){
 return cxClip('15 条　/　失败与风险','区分发生过的失败和需要验证的风险',`<p>作者记录、源码分析、推导风险和构造反例分别标注。均无 RTX 3060 实测减速值。P 编号指向案例包里的算术探针。</p>
 ${cxBook.failures.map(f=>`<details><summary><span>${f.id}　${cxOrigin[f.provenance]}</span>　${cxEsc(f.issue)}</summary><p><b>处置或测试　</b>${cxEsc(f.decision_or_test)}</p><p><b>证据边界　</b>${cxEsc(f.limits)}</p><div class="cxRow">${f.evidence_refs.map(k=>cxBook.evidence[k]?cxExt(cxBook.evidence[k],k):cxEsc(k)).join(' ')}</div></details>`).join('')}`)
}
function cxAudit(){
 return `<div class="cxGrid"><div>
 ${cxClip('审计案例　/　ETH Zürich · 2026.12.18','一张加速比散点图能证明什么？',`<p>研究者在 ICLR 2027 的 42,705 篇投稿中，经人工核对列出 65 篇显著异常。其中 35 篇涉及随机生成绘图数据。65 篇中有 12 篇录用，不能据此说这 12 篇都属于前述 35 篇。</p>
 <blockquote>在投稿 #18384 的图 2 中，研究者用 NumPy 的种子 42、五组分布参数和同一随机序列，重建了 113 个查询的加速比和横向抖动。换种子 43 就无法重合。</blockquote>
 <p>固定随机种子是正常的复现实验手段。需要追问的是每个点能否追溯到真实查询、基线计时与候选计时。自动告警只触发复核，不能单凭种子或图形认定违规。</p>
 <p class="cxFine">社交媒体上的“用 42 解决 AGI”是讽刺。这项审计不评判 JEPA 的技术路线，也不能用来评价某位研究者。</p>
 ${cxExt(cxBook.eth,'ETH 原文与复现过程')}`)}
 ${cxClip('离线工具　/　X38 → X39','先核对记录，再讨论排名',`<p>交接包内的工具会按配对编号核对模型、输入轨迹、设备、计时口径和原始凭据。按解码 token 数与耗时重算吞吐，缺件时不输出该对增益。</p><code>python tools/evidence_check.py trial.jsonl</code><p class="cxFine">只做一致性筛查。工具无法证明日志真实，不会自动签字或输出胜负标签。详见 EVIDENCE.md。</p><div class="cxRow">${cxFile('evidence-template.json','配对记录模板') }${cxAI()}</div>`)}
 </div><div>${cxClip('实验纪律　/　五处人工复核','拦住进入训练的错误反馈',`<p>演示数据与工程练习走独立目录。图表只能从原始记录生成，核对通过后才考虑将观测写入下一轮。</p><div class="cxChecks">${Object.entries(cxBook.gates).map(([g,desc])=>{const j=wfList.find(z=>z.review?.id===g),x=xpGate(j);return `<a href="${xpHref(x)}"><b>${g}<small>${x.id}</small></b><div><strong>${x.title} ↗</strong><p>${desc}</p></div></a>`}).join('')}</div><div class="cxRow"><a class="cxLink" href="#flow/review">全部人工检查</a>${cxLink('X38','整模验证')}</div>`)}
 <div class="cxBox cxTint"><h2>三种记录，三种用途</h2><p><b>作者报告</b>　保留来源和测试范围，提出复现目标。</p><p><b>构造样本</b>　练习设计、纠错和拒答，不计性能。</p><p><b>本机实测</b>　通过数值和证据复核，才可用于同协议下的性能判断。未通过的记录也保留。</p></div>
 </div></div>`
}
function cxSample(c,refs){
 const m=c.meta, q=(c.messages||c.prompt)[0].content.replace(/^【[^】]+】\s*/,''),line=(title,v,cl='')=>`<div class="cxAnswer ${cl}"><b>${title}</b><p>${cxEsc(v)}</p></div>`;
 return `<details><summary><span>${c.id}　${c.messages?'监督':'偏好'} · ${cxTopics[m.topic]}</span>　${cxEsc(q)}</summary>
 ${c.messages?line('参考回答',c.messages.at(-1).content):line('建议回答',c.chosen[0].content)+line('构造反例 · 不采纳',c.rejected[0].content,'cxReject')+line('选择依据',m.criterion)}
 <div class="cxRow">${m.workflow_nodes.map(k=>cxLink(k,k)).join('')}</div>
 <ul>${m.evidence_refs.map(k=>`<li>${refs[k]?.url?cxExt(refs[k].url,k):cxEsc(k)}　${cxEsc(refs[k]?.finding)}</li>`).join('')}</ul></details>`
}
let cxCache;
async function cxLoad(host,node){
 try{
  if(!cxCache){
   const r=await fetch('cactus-samples.json?v=21');if(!r.ok)throw Error('http');cxCache=await r.json();
  }
  if(!host.isConnected)return;
  const {cases,refs}=cxCache;
  const select=(k,title,opts)=>`<label>${title}<select id="cx${k}"><option value="">全部</option>${Object.entries(opts).map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label>`;
  host.innerHTML=`<div class="cxFilters">${select('Kind','样本类型',{sft:'监督 SFT',preference:'偏好 DPO'})}${select('Topic','主题',cxTopics)}${select('Node','对应实验',Object.fromEntries(Object.entries(cxBook.plans).map(([k,p])=>[k,k+' '+p.task])))}<label>搜索样本<input type="search" id="cxSearch" placeholder="输入编号、关键词或证据编号"></label></div>
   <div class="cxRow cxCounts"><strong id="cxCount" aria-live="polite"></strong><button id="cxExport" class="cxLink">导出筛选结果 ↓</button><button id="cxClear" class="cxLink">重置</button></div><div id="cxMatches"></div><button id="cxMore" class="cxLink">再看 8 条</button>`;
  const id=k=>host.querySelector('#cx'+k),inputs=['Kind','Topic','Node','Search'].map(id);
  if(cxBook.plans[node])id('Node').value=node;
  let filtered=[],limit=8;
  function render(){
   const [type,topic,n,q]=inputs.map(i=>i.value.trim().toLowerCase());
   filtered=cases.filter(c=>(!type||type===(c.messages?'sft':'preference'))&&(!topic||c.meta.topic===topic)&&(!n||c.meta.workflow_nodes.includes(n.toUpperCase()))&&(!q||JSON.stringify(c).toLowerCase().includes(q)));
   const s=filtered.filter(c=>c.messages).length;
   id('Count').textContent=filtered.length+' 条匹配　·　监督 '+s+'　偏好 '+(filtered.length-s);
   id('Matches').innerHTML=filtered.slice(0,limit).map(c=>cxSample(c,refs)).join('')||'<p>未找到样本。请更换关键词或重置筛选。</p>';
   id('More').hidden=limit>=filtered.length;
   id('Export').disabled=!filtered.length;
   id('Export').textContent=s&&s<filtered.length?'导出前选一种类型':'导出筛选结果 ↓';
   id('Export').disabled=!filtered.length||!!(s&&s<filtered.length);
  }
  inputs.forEach(i=>i.oninput=()=>{limit=8;render()});
  id('More').onclick=()=>{limit+=8;render()};
  id('Clear').onclick=()=>{inputs.forEach(i=>i.value='');limit=8;render()};
  id('Export').onclick=()=>wfSave('cactus_'+(filtered[0].messages?'sft':'preference')+'_'+(id('Node').value||'all')+'_'+filtered.length+'.jsonl',filtered.map(c=>JSON.stringify(c)).join('\n')+'\n','application/x-ndjson');
  render()
 }catch{host.innerHTML='<p>样本暂时无法加载。可下载上方完整文件，或刷新重试。</p>'}
}
function cxView(root,sub=''){
 const data=/^data(?:-X\d\d)?$/.test(sub),plan=Object.hasOwn(cxBook.plans,sub),active=data?'data':plan?'X33':sub;
 const tabs=[['','案例拆解'],['X33','迁移实验'],['data','训练样本'],['fail','失败与风险'],['audit','证据复核']];
 root.innerHTML=`<div class="wrap cx"><div class="cxHead"><div><div class="cxOver"><a href="#ops">← 算子循环优化</a>　/　研发案例 01</div><h1>Cactus · INT4 MLP 融合</h1><p>用真实改动训练算子研发判断。目标机实测 <b>0 条</b>，暂不训练速度排序。</p></div>
 <div class="cxRow"><a class="cxLink cxPrimary" href="#ops/inverse/trace">反推改写</a>${cxFile('cactus-int4.zip','案例包')}${cxAI()}</div></div>
 <nav class="cxTabs" aria-label="Cactus 案例目录">${tabs.map(([k,t])=>`<a href="${cxPath(k)}" ${active===k?'aria-current="page"':''}>${t}</a>`).join('')}</nav>
 ${data?cxClip('训练集　/　80 条监督 · 40 对偏好','按实验和主题选取训练样本',`<p>偏好对来自编辑构造，反例用于学习纠错。跨实验复用时按样本编号去重。另有 10 条监督和 5 对偏好留出题，仅随案例包提供，不能混入训练。</p>
 <div class="cxRow">${cxFile('cactus_lfm25_sft.jsonl','监督 JSONL')}${cxFile('cactus_lfm25_preference.jsonl','偏好 JSONL')}</div><div id="cxData"><p>正在读取样本…</p></div>`):plan?cxPlan(sub):sub==='fail'?cxRisks():sub==='audit'?cxAudit():cxIntro()}
 <footer class="cxRow"><a href="#flow/kit">AI 交接说明</a><a href="#flow/path/X33">实验树</a><a href="#refs/ops">算子资料库</a>${cxLink('audit','查看复核规则')}</footer></div>`;
 if(data)cxLoad(root.querySelector('#cxData'),sub.slice(5));
 root.scrollTop=0;
}
