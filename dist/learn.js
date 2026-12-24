'use strict';
const dlLink=(key,t,c='')=>`<a class="ivBtn ${c}" href="#ops/learn${key?'/'+key:''}">${t}</a>`;
const dlKit=()=>'<a class="ivBtn" href="strategy-lab.zip?v=18" download>下载实验工具包</a>';
const dlTicket={X35:'verify',X38:'both',X39:'verify',X40:'verify',X42:'change',X43:'head',X44:'verify',X45:'repair',X46:'cross'};
const dlFields={X42:'family_split_checked、proposal_inputs_clean、direction_coverage_checked',X43:'proposal_inputs_clean、proposal_frozen_before_test',X44:'all_failures_counted、equal_budget_checked、simple_control_checked，另报 paired_starts = goal_hits + kept_parent + fallbacks',X45:'initial_failures、verified_recoveries'};
const dlBrief=x=>dlTicket[x.id]?'[算子决策训练]('+dlInfo.url+'/'+dlTicket[x.id]+')　·　先读 LEARN.md 与 learn/priority.json。只把演练用于检查流程。X42–X45 按本组任务核实目标机结果，X40 由人验收。'+(dlFields[x.id]?' 通过时检查 metrics 中的 '+dlFields[x.id]+'。':''):'';
const dlRepo='https://github.com/vanwayplus/open_solved_jepa';
const dlExternal=(url,t)=>`<a class="ivBtn" href="${url}" target="_blank" rel="noopener">${t}</a>`;
function dlPlan(key){
 const fs=dlInfo.features,f=fs.find(f=>f.key===key)||fs[0];
 const n=i=>`<a href="#ops/learn/${fs[i].key}" ${fs[i]===f?'aria-current="step"':''}><small>${fs[i].priority}</small>${fs[i].label}</a>`;
 return `<div class="ivGrid dlFlow">
 <section class="ivPanel"><div class="ivSmall">实施顺序　/　4 项优先 · 2 项扩展</div><h2>先学会选择，再验证是否值得改</h2>
 <div class="ivTree dlTree">
 <div class="ivStage"><a href="#flow/path/X38">X38　配对记录</a></div>
 <div class="ivDuo"><div>${n(0)}<small>知识循环</small></div><div>${n(1)}<small>两种改法独立测</small></div></div>
 <div class="ivStage">${n(2)}<small>X43 · 结构循环提出改写</small><span class="ivStem"></span>${n(3)}<small>X44 · RSI 选优或回退</small></div>
 <div class="ivDuo"><div>${n(4)}<small>按需试更复杂的头</small></div><div>${n(5)}<small>遇到失败才触发</small></div></div>
 <div class="ivStage"><a href="#flow/path/X40">X40　独立盲测</a><strong>H8 人工复核后才能改默认</strong></div></div></section>
 <section class="ivPanel dlFocus">${ivHeadline(f.priority+'　/　'+f.task+' · '+f.label,f.title)}
 <p>${f.how}</p><h3>验收方法</h3><p>${f.test}</p>
 <div class="ivGate"><b>实施边界</b><br>${f.limit}</div>
 <div class="ivRow">${dlLink(f.route,f.cta,'ivSolid')}${ivX(f.task)}${ivButton('DlTask','下载任务书')}</div>
 <div class="dlSeparator"></div><h3>先做 Down 投影</h3>
 <p>保持相同的数学功能，输出列与精度不变。用两类起点检查同一条降延迟指令能否得到相反建议。</p>
 <div class="dlMini"><span>归并耗时高</span><b>2 分片改为 1</b></div><div class="dlMini"><span>并行度不足</span><b>2 分片改为 4</b></div>
 <p class="ivHint">以上是假设。原样保留也是有效选项。硬件与形状决定实际方向。</p>
 <div class="ivRow">${dlLink('lab','运行配对演练')}${dlLink('audit','查 75% 的判分')}</div></section></div>
 <section class="ivPanel">${ivHeadline('接入路线　/　LFM2.5-350M','把三种练习连到同一条改写记录')}
 <div class="ivTriple"><div><h3>正向预测</h3><p>给出改前状态和动作，估算延迟变化。前向损失只在训练时帮助编码器学会区分状态。</p></div><div><h3>逆向恢复</h3><p>给出训练期的真实变化，恢复可能的动作。多个改法效果相近时，不强迫模型记住唯一答案。</p></div><div><h3>目标提案</h3><p>将真实变化换为事先给定的目标。使用同一动作头挑选合法候选，提案时看不到执行结果。</p></div></div>
 <p>先冻结主干，观察 H 与 Z 的有效秩及未见任务收益。若表征趋同，比较 SIGReg 与加入 SADL 的结果。完整潜状态差 Δz、参数写回和扩容都需单独验证。</p>
 <div class="ivRow"><a href="#tree/stable" class="ivBtn">表征稳定性</a>${ivX('X46')}${ivLink('plan','六组实验树')}${dlExternal(dlRepo+'/issues/4','前向损失讨论')}</div></section>`
}
function dlProof(){
 const rows=[['仓库双线性模型',48,8],['仓库线性模型',48,0],['词袋岭回归',64,0],['删除重合句且动作缩为 1%',64,0],['打乱标签',0,0]];
 return `<div class="ivGrid"><section class="ivPanel">${ivHeadline('判分复核　/　方向与结果','只移动一点，也能拿满分')}
 <p>4 对指令分别用 16 个起点。只按机械爪两次位移和目标的夹角判分，两次余弦均大于 0.35 就通过。物体按指令位移的 85% 跟随，未要求真正抓取或放到目标位置。</p>
 <div class="dlChart" aria-label="种子 2026 的方向判分"><div><span>方法</span><b>前四组</b><b>升降组</b></div>
 ${rows.map(([name,n,h],i)=>`<div><span>${name}</span><div><b>${n}/64</b><div class="dlBar"><i class="${i<2?'primary':''}" style="width:${100*n/64}%"></i></div></div><b>${h}/16</b></div>`).join('')}</div>
 <p class="ivHint">前两行来自作者归档，其他行由 CPU 复算。默认种子 2026。删除重合句并缩小动作后，前四组平均净位移只有 1.24–1.66 毫米。第五组另列。</p>
 <div class="ivFinding">再换 20 个种子，联合对照仍为 100%，打乱标签平均为 5%。句子保持不变。没有复训原网络。</div>
 <div class="ivRow">${dlExternal(dlRepo+'/issues/6','原始反例 #6')}${dlExternal(dlRepo+'/blob/83d3af6bd679f65f5573591074dbd1e550533523/src/bidirectional_emergent_reversal.py#L845-L886','判分源码')}${dlKit()}</div></section>
 <section class="ivPanel">${ivHeadline('独立指标　/　LIBERO','对齐更好，任务却完成得更少')}
 <p>每版 40 项任务，每项 3 次。归档中，去掉手写词汇模板等改动后，表征对齐指标 CKA 从 0.723 升至 0.742。两版同时改了多个因素。</p>
 <div class="dlChart"><div><span>任务</span><b>3a7036d</b><b>83d3af6</b></div>
 ${[['空间',19,9],['物体',22,20],['目标',16,20],['长任务',5,7],['成功次数',62,56]].map(([s,a,b])=>`<div><span>${s}</span><b>${a}/${a===62?120:30}</b><b>${b}/${a===62?120:30}</b></div>`).join('')}</div>
 <p class="ivHint">逐任务看，新版 8 胜、21 平、11 负。该组数据来自仓库的闭环记录，与方向测试分开统计。未重跑仿真或实机。</p>
 <h3>对算子验收的影响</h3><p>方向命中、局部核提速、表征对齐都只作诊断。X44 先跟简单方法同预算对照，X40 看精度、整模增益、尾延迟与失败代价。</p>
 <div class="ivRow">${dlLink('lab','查看算子对照','ivSolid')}${dlExternal(dlRepo+'/commit/83d3af6bd679f65f5573591074dbd1e550533523','版本差异')}</div></section></div>
 <section class="ivPanel">${ivHeadline('来源与复用范围','沿用公开机制，单独验证算子迁移')}
 <p>孙俊涵团队的 INTACT 共享局部变化和目标两种输入下的动作预测。vanwayplus 的 open_solved_jepa 是基于既有代码的独立复现。没有证据证明它与孙俊涵未公开的方案实现一致。</p><div class="ivRow">${dlExternal('https://github.com/zju3dv/INTACT-JEPA/blob/main/docs/METHOD.md','INTACT 原方法')}${dlExternal(dlRepo,'第三方仓库')}${dlExternal(dlRepo+'/issues/4','作者回应 #4')}${ivLink('evidence','INTACT-Zero 演示')}</div></section>`
}
function dlLab(){
 return `<div class="dlBanner"><div><b id="dlOrigin"></b><div id="dlScope"></div></div><div class="ivRow"><label class="ivBtn dlUpload">导入本地 JSON<input id="dlFile" type="file" accept=".json,application/json"></label>${ivButton('DlDemo','恢复演练')}</div></div>
 <p id="dlError" role="alert"></p>
 <div class="ivGrid"><section class="ivPanel">${ivHeadline('第一步　/　只看动作前信息','给出一个 Split-K 提案')}
 <div class="ivForm"><label>开发留出起点<select id="dlGroup"></select></label><label>提案方法<select id="dlMethod">${ivOpts(DeltaLab.methods,'shared')}</select></label></div>
 <div id="dlPick" aria-live="polite"></div>
 <div class="ivRow">${ivButton('DlReveal','揭晓配对结果','ivSolid')}${ivButton('DlCode','下载候选 Python')}</div>
 <p class="ivHint">导出为 NumPy 浮点参考。仅改变归约方式，不包含 CUDA 或 INT4 权重解包。<a href="#ops/inverse/linear">试做其他实现</a></p>
 </section><section class="ivPanel" id="dlAfter" aria-live="polite"></section></div>
 <section class="ivPanel">${ivHeadline('第三步　/　每个起点只提一次','同一候选集，七种决策方法')}
 <div id="dlCompare"></div><p class="ivHint">保持和回退按零收益计。平均降幅分母为全部留出起点。这里只复算时间，独立盲测还应计入搜索、重试、显存与尾延迟。</p>
 <div class="ivRow">${ivButton('DlReport','导出对照报告')}${ivButton('DlSamples','导出训练组 JSONL')}${ivButton('DlJson','下载输入 JSON')}</div>
 <details><summary>查看三种练习的实际字段</summary><p class="ivHint">只展示训练组。导出文件包含审核标记，不含留出组。目标提案的输入不含改后结果。</p><pre id="dlSamples"></pre></details>
 <details><summary>本地导入和真实计时要求</summary><p>浏览器只在本页内存处理输入，离开本页后清空。用工具包中的 learn/bridge.py 核对 X38 记录并转为 paired.json，或下载示例查看字段。保留父版本、形状和轨迹族隔离，所有改写从 2 分片起步，独立记录 1 和 4 分片及失败。缺少测量时不允许反向取负。页面只作开发对照，不校验原始文件真实性。</p>
 <p>固定规则在归并占比大于 35% 选 1，小于 10% 选 4，其他选 2。只读目标取训练标签多数，平票保留原版。共享头接收当前状态与意图，前向辅助回归变化。以同 token 整模延迟降幅作为可观测代理。原版 JEPA 潜变量与 LFM 训练另测。</p>
 <div class="ivRow">${dlKit()}${ivX('X38')}${ivX('X42')}</div></details></section>`
}

function dlView(root,sub){
 const mode=['lab','fail'].includes(sub)?'lab':sub==='audit'?'audit':'plan';
 const title={lab:'Split-K 配对试验',audit:'反向泛化复核',plan:'算子决策训练'}[mode];
 const line={lab:'选择起点和方法，先看提案，再检查整模是否真的变快。',audit:'把方向命中与任务成功分开，防止错把局部改善当成整体能力。',plan:'让同一个动作头从改写结果反推做法，再根据目标选择下一步。'}[mode];
 root.innerHTML=`<div class="wrap iv dl"><header class="ivHead"><div><div class="ivBread"><a href="#ops">算子循环优化</a> / <a href="#ops/inverse">反推与生成</a></div>
 <h1>${title}</h1><p>${line}</p></div><div class="ivRow">${dlKit()}<a class="ivBtn ivSolid" href="jepa-workflows.zip?v=21" download>下载 AI 交接包</a></div></header>
 <nav class="ivTabs" aria-label="算子决策训练">${[['plan','重点功能'],['lab','配对试验'],['audit','证据复核']].map(([k,t])=>`<a href="#ops/learn/${k}" ${mode===k?'aria-current="page"':''}>${t}</a>`).join('')}</nav>
 ${mode==='plan'?dlPlan(sub):mode==='lab'?dlLab():dlProof()}
 <footer class="ivRow"><a href="#ops/inverse/trace">Cactus 改写记录</a><a href="#flow/path/X42">实验依赖树</a><a href="#flow/kit">AI 交接说明</a><a href="#refs/ops">算子资料</a></footer></div>`;
 if(mode==='lab')dlBind(root,sub==='fail');
 if(mode==='plan'){
    const f=dlInfo.features.find(v=>v.key===sub)||dlInfo.features[0];
    root.querySelector('#ivDlTask').onclick=()=>wfSave(f.task+'.md',xpPrompt(xpBy(f.task)),'text/markdown;charset=utf-8')
 }
 root.scrollTop=0;
 if(mode==="plan"&&dlInfo.features.some(f=>f.key===sub)&&matchMedia("(max-width:890px)").matches)root.querySelector(".dlFocus").scrollIntoView({block:"start"})
}
function dlBind(root,failed){
 const $=id=>root.querySelector('#'+id),group=$('dlGroup'),method=$('dlMethod');
 let data,ans,caseRow,pick,shown=false;
 const showPct=n=>(n>0?'+':'')+n.toFixed(2)+'%';
 const next=a=>a===2?'保持 2 分片':a===1?'减为 1 分片':'增至 4 分片';
 function render(){
   caseRow=ans.details[Number(group.value)];
   const s=caseRow.s;
   pick=caseRow.choices[method.value];
   $('dlPick').innerHTML=`<div class="dlMini"><span>固定目标</span><b>整模延迟降低 ≥ ${ans.goal_pct}%</b></div>
   <div class="dlMini"><span>M × N × K</span><b>${s.M} × ${s.N} × ${s.K}</b></div>
   <div class="dlMini"><span>整模 / 算子</span><b>${s.end_ms} / ${s.kernel_ms} ms</b></div>
   <div class="dlMini"><span>归并占算子时间</span><b>${(100*s.reduce_ms/s.kernel_ms).toFixed(1)}%</b></div>
   <div class="ivFinding"><span>起点 2 分片　·　${DeltaLab.methods[method.value]}</span><b>${next(pick.to)}</b>
   ${method.value==='shared'?`<small>前向分支估计整模降幅　1 分片 ${showPct(caseRow.forecast[0])}　4 分片 ${showPct(caseRow.forecast[1])}</small>`:''}</div>`;
   $('ivDlReveal').textContent=shown?'收起配对结果':'揭晓配对结果';
   $('dlAfter').innerHTML=ivHeadline('第二步　/　检查结果',shown?pick.reason:'怎样才算目标达成？')+(shown?
   `<div class="dlStatus ${pick.pass?'good':pick.fallback?'stop':''}">${pick.pass?'候选达标，仍需独立验收':pick.fallback?'回退至 2 分片，保留失败记录':pick.correct_choice?'保留父版，未计为提速':'保持原样，错过了可用改写'}</div>
   ${caseRow.options.map(o=>`<div class="dlResult"><strong>${o.to} 分片${o.to===pick.to?' · 当前提案':''}</strong>
   <b>${o.gain==null?'未测速':showPct(o.gain)}</b>
   <span>${!o.valid?o.reason:!o.steady?'有计时未越过噪声':o.gain<ans.goal_pct?'整模收益不足':'满足目标'}</span>
   <span>${o.kernel_ms?'算子降幅 '+showPct(100*(1-o.kernel_ms/s.kernel_ms)):'禁止计时'}</span></div>`).join('')}
   <p class="ivHint">右上数值为整模降幅。正值代表更快。${pick.fallback?'回退不计修复。保存失败原因，单项改写后重走数值和整模检查。':'本组达到条件的选择为 '+caseRow.target.join(' 或 ')+' 分片。'}</p>
   <div class="ivRow">${ivX(pick.fallback?'X45':'X44')}${ivX('X40')}</div>`:
   `<p>先封存提案。揭晓后，系统读取独立的 1 分片、4 分片结果，与各自父版配对。</p>
   <ol><li>数值检查通过，整模质量未退步。</li><li>每对降幅均大于 ${ans.noise_pct}% 的噪声上限。</li><li>整模降幅的中位数达到 ${ans.goal_pct}%。</li></ol>
   <p class="ivGate">保持原样或回退到旧版单独计数。只让局部算子变快不能通过。</p>`);
 }
 function refresh(raw,fail=false){
   const result=DeltaLab.evaluate(raw);
   ans=result;data=raw;
   const sim=raw.origin==='synthetic';
   $('dlOrigin').textContent=sim?'合成演练 · 无真机成绩':'本地导入 · 尚未人工复核';
   $('dlScope').textContent=ans.training_groups+' 个训练起点 · '+ans.holdout_groups+' 个开发留出起点 · '+ans.views.length+' 条待审样本';
   $('dlError').textContent=ans.warnings.join('。');
   const titles=['归并占比高','归并占比低','归并占比中等','尾块检查','质量检查'];
   group.innerHTML=ans.details.map((r,i)=>`<option value="${i}">${cxEsc(r.id)}${sim&&raw.scope===DeltaLab.demo().scope&&titles[i]?' · '+titles[i]:''}</option>`).join('');
   group.value=fail?'3':'0';method.value='shared';shown=fail;render();
   const vals=ans.stats,me=vals[0],best=vals.slice(1,4).sort((a,b)=>b.mean_drop_pct-a.mean_drop_pct)[0];
   const verdict=me.mean_drop_pct<=best.mean_drop_pct?'共享动作头尚未超过最强简单基线，优先保留简单方案。':'共享动作头在本批领先，仍需独立盲测，并计入全部搜索与失败成本。';
   $('dlCompare').innerHTML=`<div class="dlTable"><table><thead><tr><th>方法</th><th>达标</th><th>保持</th><th>回退</th><th>平均降幅</th></tr></thead><tbody>
   ${vals.map(m=>`<tr><th scope="row">${m.method}</th><td>${m.hits}/${m.total}</td><td>${m.keep}</td><td>${m.fallbacks}</td><td>${m.mean_drop_pct.toFixed(2)}%</td></tr>`).join('')}</tbody></table></div>
   <p class="ivFinding">${verdict}${sim?' 合成数据只能检验程序。':''}</p>`;
   $('dlSamples').textContent=['forward','inverse','goal'].map(v=>ans.views.find(u=>u.view===v)).filter(Boolean).map(x=>JSON.stringify(x,null,2)).join('\n')
 }
 group.onchange=method.onchange=()=>{shown=false;render()};
 $('ivDlReveal').onclick=()=>{shown=!shown;render()};
 $('ivDlDemo').onclick=()=>refresh(DeltaLab.demo());
 $('ivDlReport').onclick=()=>{const {views,model,...r}=ans;wfSave('split-review.json',JSON.stringify(r,null,2),'application/json')};
 $('ivDlJson').onclick=()=>wfSave('split-input.json',JSON.stringify(data,null,2),'application/json');
 $('ivDlSamples').onclick=()=>wfSave('samples.review.jsonl',ans.views.map(v=>JSON.stringify(v)).join('\n')+'\n','application/x-ndjson');
 $('ivDlCode').onclick=()=>{const schedule={1:'dense',2:'split2',4:'split4'}[pick.to];wfSave('linear_keep_'+schedule+'.py',ivCodeFile('linear','keep',schedule),'text/plain;charset=utf-8')};
 $('dlFile').onchange=async e=>{
   const input=e.target,file=input.files[0];if(!file)return;
   try{
     if(file.size>8*1024*1024)throw Error('输入文件不能超过 8 MiB');
     const obj=JSON.parse((await file.text()).replace(/^\uFEFF/,''));
     if(root.contains(input))refresh(obj)
   }catch(err){if(root.contains(input))$('dlError').textContent='未导入，仍显示上一批。'+err.message}
   finally{input.value=''}
 };
 refresh(DeltaLab.demo(),failed)
}
