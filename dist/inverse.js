'use strict';
// Pure, closed-form evaluators for small 2D probes. Never execute supplied code.
const ivSilu=v=>v/(1+Math.exp(-v)),ivGelu=v=>v*.5*(1+Math.tanh(Math.sqrt(2/Math.PI)*(v+.044715*v*v*v)));
const ivSum=a=>a.reduce((s,v)=>s+v,0);
function ivCode(x,peak){
 if(!peak)return 0;
 const u=Math.abs(x)/peak*127,n=Math.floor(u);
 return Math.sign(x)*(u-n===.5?n+(n%2):Math.round(u))
}
function ivPredict(op,{x,w}){
 const f=ivData.ops[op][0],peaks=f==='quant'?x.map(r=>Math.max(...r.map(Math.abs))):null;
 return x.map((r,i)=>{
  if(f==='down')return w.map(b=>{
   const y=ivSum(r.map((v,j)=>v*b[j]));
   return op==='linear'?y:op==='relu'?Math.max(0,y):ivSilu(y)
  });
  if(f==='norm'){
   const m=op==='layer'?ivSum(r)/r.length:0,d=Math.sqrt(ivSum(r.map(v=>(v-m)**2))/r.length+1e-6);
   return r.map((v,j)=>(v-m)*w[0][j]/d)
  }
  if(f==='quant')return r.map((v,j)=>ivCode(v,op==='global'?Math.max(...peaks):op==='row'?peaks[i]:Math.max(...r.slice(j-j%2,j-j%2+2).map(Math.abs))));
  return r.map((v,j)=>{
   const b=w[i][j];
   switch(op){case 'add':return v+b;case 'mul':return v*b;case 'reglu':return Math.max(v,0)*b;case 'geglu':return ivGelu(v)*b;case 'swap':return v*ivSilu(b);default:return ivSilu(v)*b}
  })
 })
}
function ivSolve(f,rows){
 if(!Object.hasOwn(ivData.families,f)||!Array.isArray(rows)||!rows.length||rows.length>12)throw Error('请填 1–12 组观测，每组放入数组。');
 function dims(m,k){
  if(!Array.isArray(m)||!m.length||m.length>64||!Array.isArray(m[0])||!m[0].length||m[0].length>128||m.some(r=>!Array.isArray(r)||r.length!==m[0].length||r.some(v=>!Number.isFinite(v)||Math.abs(v)>1e9)))throw Error(k+' 需要等宽二维数字数组，最多 64 行 × 128 列，数值绝对值不超过 10⁹。');
  return [m.length,m[0].length]
 }
 for(const e of rows){
  if(!e||typeof e!=='object')throw Error('每项应是含有 x、y 的观测对象。');
  const [m,k]=dims(e.x,'x'),[ym,yn]=dims(e.y,'y');
  let n=k;
  if(f!=='quant'){
   const [r,c]=dims(e.w,'w');
   if(c!==k||(f==='gate'&&r!==m)||(f==='norm'&&r!==1))throw Error('w 的形状不匹配。'+ivHints[f]);
   if(f==='down')n=r
  }else if(e.w!=null)throw Error('量化只接收 x 与整数码 y，请删掉 w。');
  if(m!==ym||n!==yn)throw Error('y 应有 '+m+' 行、'+n+' 列。');
  if(f==='quant'&&e.y.flat().some(x=>!Number.isInteger(x)||Math.abs(x)>127))throw Error('请提供 −127 至 127 之间的整数码。')
 }
 return Object.keys(ivData.ops).filter(k=>ivData.ops[k][0]===f).map(k=>{
  let err=0,ok=true;
  for(const e of rows)ivPredict(k,e).forEach((r,i)=>r.forEach((v,j)=>{
   const y=e.y[i][j],d=Math.abs(v-y);
   err=Math.max(err,d); if(d>(f==='quant'?0:1e-5+1e-5*Math.abs(y)))ok=false
  }));
  return {k,err,ok}
 }).sort((a,b)=>Number(b.ok)-Number(a.ok)||a.err-b.err)
}
const ivHints={
 gate:'x 与 w 为同形的两路输入，y 与它们同形。加入负数能区分门控函数。',
 down:'x 为 M×K，w 为 N×K 的权重行，y 为 M×N。加入产生负点积的向量。',
 norm:'x 为 M×K，w 为 1×K，y 与 x 同形。逐行统计，ε = 10⁻⁶，使用非零均值行。',
 quant:'x 与 y 同形，y 为有符号 INT8 码。设各行峰值不同，用每两列一组的向量检验尺度。'
};
const ivPick={gate:'swiglu',down:'linear',norm:'rms',quant:'row'};
const ivLink=(slug,t,cl='')=>`<a class="ivBtn ${cl}" href="#ops/inverse${slug?'/'+slug:''}">${t}</a>`;
const ivX=k=>`<a class="ivX" href="${xpHref(xpBy(k))}">${k}　${xpBy(k).label}</a>`;
const ivZip=()=>'<a class="ivBtn" download="Operator_Lab_V18.zip" href="operator-lab.zip?v=18">下载原型工具包</a>';
const ivOpts=(obj,key)=>Object.entries(obj).map(([k,t])=>`<option value="${k}" ${k===key?'selected':''}>${t}</option>`).join('');
const ivSpec=m=>Object.entries(ivData.ops).filter(([k,r])=>r[0]===m).map(([k])=>k);
const ivJson=r=>'[\n'+r.map(e=>'  '+JSON.stringify(e)).join(',\n')+'\n]';
const ivButton=(k,t,cls='')=>`<button class="ivBtn ${cls}" type="button" id="iv${k}">${t}</button>`;
const ivBatch=(k,post,route)=>({op:k,post,schedule:route,math_id:k+'_'+post,implementation:[k,post,route].join('_'),contract:post==='keep'?'preserve':'new_reference_required',target_measurement:null,approval:null});
const ivCodeFile=(k,p,s)=>ivSource.replace(/^ACTIVE=.*$/m,()=>`ACTIVE=("${k}","${p}","${s}")`);
const ivBridge=(mode='')=>`<aside class="ivBridge"><div><b>算子反推与生成</b><span>用输入输出筛公式，从改动轨迹提炼可复用的方法。</span></div><div class="ivRow">${dlLink('','决策训练','ivSolid')}${ivLink('','反推算子')}${ivLink(mode==='trace'?'trace':'plan',mode==='trace'?'改写轨迹':'X41–X46')}</div></aside>`;
const ivHeadline=(k,h)=>`<div class="ivSmall">${k}</div><h2>${h}</h2>`;
let ivMemory=null;
function ivBuilder(){
 return `<div class="ivGrid">
 <section class="ivPanel">${ivHeadline('输入与输出','给一组已知结果')}
 <div class="ivForm"><label>算子族<select id="ivFamily">${ivOpts(ivData.families,'gate')}</select></label><label>载入示例<select id="ivExample"></select></label></div>
 <p class="ivHint" id="ivGuide"></p>
 <label class="ivLab" for="ivObs">观测数据 <span id="ivKind"></span></label><textarea id="ivObs" rows="8" autocapitalize="off" autocomplete="off" spellcheck="false" aria-describedby="ivGuide"></textarea>
 <div class="ivRow">${ivButton('Solve','重新反推','ivSolid')}${ivButton('Reset','恢复示例')}${ivButton('Save','导出观测')}</div>
 <details><summary>如何使用自己的数据</summary><p>选择算子族，直接替换框内的 x、w、y，支持 1–12 组。浮点按绝对与相对容限各 10⁻⁵ 筛选，量化码要求完全一致。小矩阵在浏览器本地计算。请用独立参考提供真实 y。</p></details>
 </section>
 <div id="ivResult" aria-live="polite"></div></div>
 <div class="ivFootnote"><b>生成范围</b>　14 个基础公式，含后处理共 47 种数学规格、165 种实现配置。块宽变化只计作实现变体。所有示例是合成探针，当前没有 RTX 3060 实测。${ivLink('evidence','查看依据')}</div>`
}
function ivBind(root,sub){
 const id=k=>root.querySelector('#iv'+k),fam=id('Family'),input=id('Obs'),pick=id('Example'),result=id('Result');
 let rows=null,base='',post='keep',route='dense';
 function read(){
  if(input.value.length>180000)throw Error('网页仅支持小型探针。大矩阵请改用离线工具。');
  let obs;
  try{obs=JSON.parse(input.value)}catch{throw Error('JSON 解析失败，请检查逗号、双引号和数组括号。')}
  return Array.isArray(obs)?obs:obs?.observations||[obs]
 }
 function prep(){
  const f=fam.value;
  pick.innerHTML=ivOpts(Object.fromEntries(ivSpec(f).map(k=>[k,ivData.ops[k][1]]).concat(f==='gate'?[['ambiguous','多解 · 全零输入']]:[]).concat([['custom','自填观测']])),'');
  id('Guide').textContent=ivHints[f];
 }
 function init(k){
  const d=ivData.samples[k];fam.value=d.family;prep();pick.value=k;
  input.value=JSON.stringify(d.observations,null,1).replace(/\[\s+(-?[\d.e+-]+(?:,\s+-?[\d.e+-]+)*)\s+\]/gi,(_,v)=>'['+v.replace(/\s+/g,' ')+']');
  id('Kind').textContent='合成示例';solve()
 }
 function dirty(){
  pick.value='custom';id('Kind').textContent='自填 · 未核验';rows=null;id('Save').disabled=true;
  result.innerHTML='<section class="ivPanel"><h2>等待反推</h2><p>观测已修改，请重新反推以更新候选。</p></section>';
  ivMemory={family:fam.value,input:input.value,pending:true}
 }
 function solve(){
  id('Save').disabled=true;rows=null;
  try{
   const obs=read(),f=fam.value,ranked=ivSolve(f,obs),hits=ranked.filter(x=>x.ok);
   rows=obs;id('Save').disabled=false;
   ivMemory={family:f,input:input.value,pick:pick.value};base=hits[0]?.k;
   const top=hits.length===1,formatted=v=>v===0?'0':v.toExponential(2);
   let next='';
   if(!top&&hits.length){
    const {y,...probe}=ivData.samples[ivPick[f]].observations[0];
    next=`<p>这些公式都解释得通。换用下方输入，向原算子查询 y，再把补齐的观测加入数组。</p>
    <pre>${cxEsc(JSON.stringify(probe))}</pre>${ivButton('Probe','加入区分探针')}`
   }else if(!hits.length)next='<p>当前候选都不符合观测。检查偏置、输入布局、精度、广播和舍入。不要直接采用误差最低项。</p>';
   result.innerHTML=`<section class="ivPanel">
   <div class="ivSmall">对照 ${ranked.length} 个公式　·　${obs.length} 组观测</div>
   <h2>${top?'匹配 '+ivData.ops[base][1]:hits.length?hits.length+' 个可行解释':'没有匹配的公式'}</h2>
   ${top?`<div class="ivFormula">${ivData.ops[base][2]}</div><p class="ivHint">在当前公式库中唯一匹配。最大绝对误差 ${formatted(hits[0].err)}。仅凭输出无法还原线程安排和原始代码。</p>`:next}
   <details ${!top?'open':''}><summary>查看各公式的误差</summary>${ranked.map(a=>`<div class="ivErrorLine"><span>${ivData.ops[a.k][1]}</span><b>${a.ok?'符合':'排除'}</b><code>${formatted(a.err)}</code></div>`).join('')}</details>
   </section><div id="ivMake"></div>`;
   if(id('Probe'))id('Probe').onclick=()=>{
      const {y,...p}=ivData.samples[ivPick[f]].observations[0];input.value=ivJson([...obs,{...p,y:null}]);dirty();input.focus();id('Guide').textContent='最后一组的 null 需要换成独立参考的输出矩阵。'
   };
   if(top){
    post=sub==='quantize'&&f==='gate'?'q8':'keep';route=sub==='linear'&&f==='down'?'tile32':'dense';maker()
   }
  }catch(e){
   result.innerHTML=`<section class="ivPanel"><h2>检查观测数据</h2><p role="alert">${cxEsc(e.message)}</p></section>`
  }
 }
 function maker(){
  const f=fam.value,posts=f==='quant'?{keep:ivData.post.keep}:ivData.post;
  const methods=Object.fromEntries(Object.entries(ivData.schedule).filter(([k])=>f==='down'||!k.startsWith('split')));
  const count=Object.keys(posts).length*Object.keys(methods).length;
  id('Make').innerHTML=`<section class="ivPanel ivSynthesis">${ivHeadline('衍生与实现','用匹配的公式生成算子')}
  <div class="ivForm"><label>功能组合<select id="ivPost">${ivOpts(posts,post)}</select></label><label>实现方式<select id="ivMethod">${ivOpts(methods,route)}</select></label></div>
  <div class="ivSpec" id="ivSpec"></div>
  <div class="ivRow">${ivButton('Code','下载当前 Python','ivSolid')}${ivButton('List','导出 '+count+' 个配置')}</div>
  <details><summary>如何批量生成源码</summary><p>下载工具包与左侧观测，解压后执行以下命令。使用新目录，输出本次匹配公式对应的 ${count} 份可运行文件。</p><pre>python inverse/operators.py --infer observations.json --emit candidates</pre><p>Python 3.10+ 与 NumPy。打开文件可查看 ACTIVE 参数，直接运行文件可执行 5 组 CPU 数学自测。</p>${ivZip()}</details></section>`;
  const refresh=()=>{
    post=id('Post').value;route=id('Method').value;
    const spec=ivBatch(base,post,route);
    let desc=route.startsWith('split')?'先归并所有 K 分片，再做激活或后处理。':route.startsWith('tile')?({gate:'同列的两路输入一起计算，尾列单独处理。',norm:'先按整行算统计量，再分块写回。',down:'独占输出列，每一列使用完整 K。',quant:'每块沿用原量化范围，不因分块改变尺度。'})[f]:'使用整张量作为对照。';
    const expr={keep:'Y = F(X)',residual:'Y = F(X) + R',renorm:'Y = RMSNormalize(F(X))',q8:'Y = Q₈(F(X), 每行尺度)'}[post];
    id('Spec').innerHTML=`<b>${post==='keep'?'同一功能 · 实现对照':'新功能 · 另设参考'}</b><code>${expr.replace('F(X)',ivData.ops[base][2].replace(/^(.+)$/,'($1)'))}</code><p>${desc} ${post==='residual'?'R 须与输出同形。':post==='q8'||f==='quant'?'只输出整数码，接入模型时需配套尺度。':''}</p><small>${spec.implementation}.py · NumPy 原型</small>`
  };
  id('Post').onchange=id('Method').onchange=refresh;refresh();
  id('Code').onclick=()=>wfSave(ivBatch(base,post,route).implementation+'.py',ivCodeFile(base,post,route),'text/x-python;charset=utf-8');
  id('List').onclick=()=>wfSave(base+'_candidates.jsonl',Object.keys(posts).flatMap(p=>Object.keys(methods).map(m=>JSON.stringify(ivBatch(base,p,m)))).join('\n')+'\n','application/x-ndjson')
 }
 id('Reset').onclick=()=>init(ivPick[fam.value]);
 fam.onchange=()=>init(ivPick[fam.value]);
 pick.onchange=()=>pick.value==='custom'?dirty():init(pick.value);
 input.oninput=dirty;id('Solve').onclick=solve;
 id('Save').onclick=()=>{if(rows)wfSave('observations.json',JSON.stringify({family:fam.value,observations:rows,origin:pick.value==='custom'?'user_unverified':'synthetic_probe'},null,2),'application/json')};
 if(['linear','row','quantize'].includes(sub))init(sub==='quantize'?'swiglu':sub);
 else if(ivMemory){
  fam.value=ivMemory.family;prep();input.value=ivMemory.input;pick.value=ivMemory.pick||'custom';
  id('Kind').textContent=pick.value==='custom'?'自填 · 未核验':'合成示例';
  if(ivMemory.pending)dirty();else solve()
 }else init('swiglu')
}
function ivTraces(sub){
 const active={trace:0,scale:1,inline:2}[sub]||0,c=ivData.lessons[active];
 const tabs=ivData.lessons.map((r,i)=>ivLink(['trace','scale','inline'][i],r.title,i===active?'ivChosen':'')).join('');
 return `${ivTraceForm()}<section class="ivPanel ivTrace">${ivHeadline('Cactus · 源码与提交记录','从改写前后找出可复用的动作')}
 <div class="ivRow">${tabs}</div>
 <div class="ivPair"><div><b>改写前</b><p>${c.before}</p></div><div><b>改写后</b><p>${c.after}</p></div></div>
 <div class="ivFinding"><b>可能的改写</b><p>${c.action}</p><b>如何区分</b><p>${c.test}</p></div>
 <p class="ivHint">${c.stage}　·　${c.limit}</p>
 <div class="ivRow">${ivLink(['linear','row','quantize'][active],'用对应的合成输入试做','ivSolid')}<a class="ivBtn" href="#ops/cactus">原始案例</a>${ivX('X42')}</div>
 </section>
 <section class="ivPanel">${ivHeadline('轨迹复用 · 三种训练任务','一次改写怎样教会模型三件事')}
 <div class="ivTriple">${[['正向预测','改前状态和动作',c.after],['逆向反推','改前与改后状态',c.action],['目标提案','改前状态和事先登记的目标',c.next]].map(([t,d,s])=>`<div><h3>${t}</h3><small>输入　${d}</small><p>${s}</p></div>`).join('')}</div>
 <p><b>本例目标</b>　${c.goal}</p><p class="ivHint">这里按公开提交整理训练练习。真实采集时要在操作前锁定目标，不允许部署分支读取改后观测。3 个案例共用同一来源，9 条样本仅供开发，不能拆作独立测试或速度标签。</p>
 <div class="ivRow">${ivButton('Train','导出 9 条 JSONL','ivSolid')}${ivLink('plan','实验分工')}${ivZip()}</div></section>`
}
function ivPlan(sub){
 const sel=/^X4[1-6]$/.test(sub)?sub:'X43',x=xpBy(sel);
 const node=k=>`<a href="#ops/inverse/${k}" ${sel===k?'aria-current="step"':''}><b>${k}</b> ${xpBy(k).label}</a>`;
 return `<div class="ivGrid ivTreeGrid"><section class="ivPanel">
 ${ivHeadline('反推实验树　·　计划中','从 X38 的真实轨迹出发')}
 <div class="ivTree"><div class="ivStage">${ivX('X38')}<small>先经 H7 编译审查与数值检查</small></div>
 <div class="ivDuo"><div>${node('X41')}<small>可选的仿真预习</small></div><div>${node('X42')}<small>与 X39 排序基线汇合</small></div></div>
 <div class="ivStage">${node('X43')}<small>每个新实现重过 X35、X38</small></div>
 <div class="ivDuo"><div>${node('X44')}<span class="ivStem"></span>${node('X45')}</div><div>${node('X46')}<small>可独立比较多任务共享</small></div></div>
 <div class="ivStage">${ivX('X40')}<strong>H8　人工确认默认范围</strong></div></div>
 <p class="ivHint">点选 X41–X46 看任务书。X41 的结果可用于 X42。按需选择恢复或共享分支，X40 只验收实际采用的方案。</p>
 </section><section class="ivPanel ivTask">${ivHeadline(sel+'　/　流程 '+x.flow+' · '+wfAt(x.flow).label,x.title)}
 ${[['何时做',x.trigger],['执行与对照',x.action],['记录',x.metrics],['如何决定',x.decision]].map(([k,t])=>`<h3>${k}</h3><p>${t}</p>`).join('')}
 <div class="ivGate">${x.note}</div>
 <div class="ivRow">${dlLink(dlTicket[sel]||"","决策训练")}<a class="ivBtn ivSolid" href="${xpHref(x)}">查看依赖与落地缺口</a>${ivButton('Brief','下载任务书')}</div></section></div>
 <section class="ivPanel">${ivHeadline('三条循环一起工作','让失败记录改变下一次提案')}
 <div class="ivTriple"><div><h3>知识循环</h3><p>比较预测和实际变化。若切块后输出错误，用同一输入逐步比对中间量、尺度和部分和。</p>${ivX('X42')}</div>
 <div><h3>RSI 决策循环</h3><p>先锁定目标和预算，再决定是否重测或回退。把失败和重试成本一并计入，按留出任务选策略。</p>${ivX('X44')}</div>
 <div><h3>结构循环</h3><p>针对已经定位的偏差修正一个因素，重过数值与整模复测。先看能否共享，再决定是否需试扩。</p>${ivX('X45')} ${ivX('X46')}</div></div>
 <p>通过复核的记录回到知识循环。恢复率的分母为初次失败数，无初次失败记不可判，切回旧版单列。</p>
 <div class="ivRow">${dlLink("","优先实现的六项功能","ivSolid")}${ivX('X35')}${ivX('X39')}<a class="ivBtn" href="#flow/review">人工检查清单</a><a class="ivBtn" href="#flow/kit">AI 交接说明</a></div></section>`
}
function ivProof(){
 return `<div class="ivGrid">
 <section class="ivPanel">${ivHeadline('官方演示　/　S04','INTACT-Zero 展示了什么')}
 <p>官方项目页报告约 <b>1800 万个参数</b>，每项任务使用 <b>500–1000 条仿真轨迹</b>，没有用真实数据微调。单策略演示连续完成转魔方、插笔和排列字母。另有受扰跟踪、自主重抓和多步纠错片段。</p>
 <p>本项目把这三类现象转成仿真迁移、失败恢复与跨算子共享对照。演示没有给出完整试次分母，不能据此推断成功率、在线更新或算子提速。</p>
 <div class="ivRow"><a class="ivBtn" href="https://roboparty.github.io/INTACT-Zero/" target="_blank" rel="noopener">官方演示页</a><a class="ivBtn" href="https://github.com/Roboparty/INTACT-Zero/blob/fe1ee9573e324a710b997a5e193bb4ac4febc4ec/index.html" target="_blank" rel="noopener">固定版本记录</a></div>
 </section>
 <section class="ivPanel">${ivHeadline('原论文　/　S02','为什么让同一模块学两种反推')}
 <p>INTACT v2 让共享模块同时学习从局部变化恢复动作，以及从未来目标选择动作。PushT 同预算对照中的完全共享模块成功率 87.56%，等规模独立模块 85.00%，双容量独立模块 84.56%。</p>
 <p>因此 X42 比较不同监督组合，X46 复测试错成本与负迁移。这里保留固定库和独立策略作为对照，不预设共享胜出。</p>
 <div class="ivRow"><a class="ivBtn" href="https://arxiv.org/html/2607.26056v2" target="_blank" rel="noopener">INTACT v2 论文</a>${ivX('X46')}</div>
 </section></div>
 <section class="ivPanel">${ivHeadline('本项目设计　/　迁移假设','什么证据能回答什么问题')}
 <div class="ivTriple"><div><h3>输入与输出</h3><p>排除不符合观测的公式。一个或多个公式都可能合理。只有新增区分探针才能进一步缩小范围。</p></div><div><h3>实现与执行轨迹</h3><p>源码、映射表、张量读写与归约轨迹可用于推断切分和融合。单个吞吐值无法唯一说明改动。</p></div><div><h3>独立的设备实测</h3><p>在同一精度、输入和预算下重测候选及基线。通过 H7、X35、X38 后再交 X40 与 H8，由人决定可用范围。</p></div></div>
 <div class="ivRow">${dlLink("audit","反向泛化复核")}${ivLink('','开始反推','ivSolid')}<a class="ivBtn" href="#ops/cactus/audit">复核实验记录</a><a class="ivBtn" href="#refs/sun">孙俊涵相关资料</a></div>
 </section>`
}
function ivView(root,sub=''){
 const view=['trace','scale','inline'].includes(sub)?'trace':sub==='plan'||/^X4[1-6]$/.test(sub)?'plan':sub==='evidence'?'evidence':'';
 root.innerHTML=`<div class="wrap iv"><header class="ivHead"><div><div class="ivBread"><a href="#ops">算子循环优化</a> / INTACT-Zero 迁移实验</div>
 <h1>算子反推与生成</h1><p>从输入输出推测公式，沿着已知改写生成可复测的新实现。</p></div><div class="ivRow">${dlLink("","算子决策训练")}${ivZip()}<a class="ivBtn ivSolid" download="Growing_JEPA_V21.zip" href="jepa-workflows.zip?v=21">下载 AI 交接包</a></div></header>
 <nav class="ivTabs" aria-label="反推实验台">${[['','反推公式'],['trace','反推改写'],['plan','六组实验'],['evidence','研究依据']].map(([k,t])=>`<a href="#ops/inverse${k?'/'+k:''}" ${view===k?'aria-current="page"':''}>${t}</a>`).join('')}</nav>
 ${view==='plan'?ivPlan(sub):view==='trace'?ivTraces(sub):view==='evidence'?ivProof():ivBuilder()}
 <footer class="ivRow"><a href="#ops">算子主线</a><a href="#ops/cactus">Cactus 案例</a><a href="#flow/path/X42">实验树</a><a href="#flow/kit">交接说明</a></footer></div>`;
 if(!view)ivBind(root,sub);
 if(view==='trace')ivTraceBind(root);
 if(view==='trace')root.querySelector('#ivTrain').onclick=()=>wfSave('cactus_training_views.jsonl',ivData.views.map(z=>JSON.stringify(z)).join('\n')+'\n','application/x-ndjson');
 if(view==='plan')root.querySelector('#ivBrief').onclick=()=>{const x=xpBy(sub)||xpBy('X43');wfSave(x.id+'_'+x.label+'.md',xpPrompt(x),'text/markdown;charset=utf-8')};
 root.scrollTop=0
}
// Implementation evidence is separate from black-box output. Only compare fields that were observed twice.
const ivFields={
 split_k:['K 分片数','固定量化和形状，比较部分和归并次数、临时区和误差。','linear'],
 tile_n:['输出列块宽','在同一 K 分片下测非整除 N，检查尾部写回及并行度。','linear'],
 scale_scope:['量化范围','按行对齐尺度、零行、峰值和整数码。尺度改变可能改变数学结果。','row'],
 gate_up_fused:['门控融合','检查两路输入读写、额外中间量与依赖。相同输出不能确认核是否物理融合。','quantize'],
 activation:['激活函数','先确认模型数学契约。不同激活函数需独立质量验证，不能只比速度。','quantize'],
 streams:['并发流数','锁定内核和算子序列，回查流间等待、依赖屏障与竞争。',''],
 launches:['启动次数','核对实际内核名称、调用边界、图捕获和调度记录。启动减少无法唯一确定原因。','']
};
const ivDefaultTrace={before:{split_k:2,tile_n:32,scale_scope:'block',launches:5},after:{split_k:1,tile_n:128,scale_scope:'row',launches:4}};
function ivDiff(t){
 if(!t||!['before','after'].every(k=>t[k]&&typeof t[k]==='object'&&!Array.isArray(t[k])))throw Error('需要 before 和 after 两个对象。');
 const out=[],missing=[],ignored=[...new Set([...Object.keys(t.before),...Object.keys(t.after)])].filter(k=>!Object.hasOwn(ivFields,k));
 for(const [key,[title,probe,link]] of Object.entries(ivFields)){
  const a=t.before[key],b=t.after[key];
  if(a==null&&b==null)continue;
  if(a==null||b==null){missing.push(title);continue}
  const accepts=v=>key==='gate_up_fused'?typeof v==='boolean':key==='scale_scope'?['row','global','block'].includes(v):key==='activation'?['silu','gelu','relu','none'].includes(v):Number.isSafeInteger(v)&&v>0;
  if(!accepts(a)||!accepts(b))throw Error('请按字段约定检查 '+key);
  let change=title+'从 '+a+' 变为 '+b;
  if(a===b)continue;
  if(key==='split_k'&&b===1)change='撤销 K 轴多路归约，检查是否改为单路累加';
  if(key==='split_k'&&a===1)change='引入 '+b+' 路 K 分片，检查归约与同步';
  if(key==='gate_up_fused')change=b?'合并门控路径':'拆开门控路径';
  out.push({key,change,probe,link,before:a,after:b})
 }
 return {observed_changes:out,missing,ignored,origin:'unverified_trace',measured_gain:null,approval:null}
}
function ivTraceForm(){
 return `<section class="ivPanel"><div class="ivGrid">
 <div>${ivHeadline('执行记录　/　本地比对','用自己的前后轨迹反推')}
 <p class="ivHint">填入同一算子改写前后的配置与观测，可删掉未知字段。预填内容为合成示例。</p>
 <textarea id="ivTraceInput" aria-label="改写前后记录" spellcheck="false">${JSON.stringify(ivDefaultTrace,null,2)}</textarea>
 <div class="ivRow">${ivButton('Diff','比对改写','ivSolid')}${ivButton('ClearTrace','恢复示例')}</div>
 <details><summary>字段与取值</summary><p>split_k、tile_n、streams、launches 分别为 K 分片数、输出列块宽、流数和启动次数，均填正整数。gate_up_fused 填 true 或 false。scale_scope 填 row、block 或 global。activation 填 silu、gelu、relu 或 none。</p></details>
 </div><div id="ivDiffOut" aria-live="polite"></div></div></section>`
}
function ivTraceBind(root){
 const input=root.querySelector('#ivTraceInput'),out=root.querySelector('#ivDiffOut');
 let draft=false;
 function show(){
  try{
   if(input.value.length>12000)throw Error('请仅保留关键字段。');
   const d=ivDiff(JSON.parse(input.value)),items=d.observed_changes;
   d.origin=draft?'user_unverified':'synthetic_probe';
   out.innerHTML=`${ivHeadline('改写假设　/　'+(draft?'自填待核实':'合成示例'),items.length?'发现 '+items.length+' 项可见变化':'缺少可区分的实现证据')}
   <p class="ivHint">${items.length?'每次仅复测其中一个因素，联合变化不能分摊加速收益。':'仅凭时间或最终输出无法确定实现。请补充相同字段的前后记录。'}</p>
   ${items.map(z=>`<div class="ivTraceItem"><b>${cxEsc(z.change)}</b><p>${z.probe}</p></div>`).join('')}
   ${d.missing.length?`<p>缺少一侧观测　${d.missing.join('、')}</p>`:''}
   ${d.ignored.length?`<p>未参与比对　${cxEsc(d.ignored.join('、'))}</p>`:''}
   <div class="ivRow">${[...new Set(items.map(z=>z.link).filter(Boolean))].map(k=>ivLink(k,{linear:'试做投影',row:'试做量化',quantize:'试做门控'}[k])).join('')}${items.length?ivButton('Report','导出核查单'):''}</div>`;
   if(items.length)root.querySelector('#ivReport').onclick=()=>wfSave('change_review.json',JSON.stringify(d,null,2),'application/json')
  }catch(e){out.innerHTML='<p role="alert">'+cxEsc(e instanceof SyntaxError?'请检查 JSON 语法。':e.message)+'</p>'}
 }
 input.oninput=()=>{draft=true;out.textContent='记录已修改，点击“比对改写”重新分析。'};
 root.querySelector('#ivDiff').onclick=show;root.querySelector('#ivClearTrace').onclick=()=>{draft=false;input.value=JSON.stringify(ivDefaultTrace,null,2);show()};show()
}
