'use strict';
// The ZIP is the source of the local observations. These do not modify project milestones.
const roleNames={first:'单步只教第一块',dual:'两块轮流学单步',shared:'同一块调用两次',dual32:'两个独立窄块'};
const roleMean=(rows,k)=>rows.reduce((v,r)=>v+r[k],0)/rows.length;
const roleNum=v=>v.toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
const rolePct=v=>roleNum(v)+'%';
const roleRoutes=Object.keys(roleNames);
const roleSets={seen32:'普通 32 题',seen96:'普通 96 题',role32:'专测 32 题'};
function roleStrip(){
 return `<section class="role-strip" aria-label="两跳知识复用实验"><div><b>两跳知识复用</b><span>合成实验已完成 · 350M 待测</span></div>
 ${roleNodes.map((n,i)=>`<a href="${roleHref(n.page)}">${ico(['book','layers','loop'][i],18)}<div><b>${rolePages[n.page]}</b><span>${['测第二步能否调用','比较共享与独立','查看选错的代价'][i]}</span></div></a>`).join('')}</section>`
}
function roleSwitch(name,items,label){
 return `<div class="role-switch" role="group" aria-label="${label}">${items.map(([k,title],i)=>`<button type="button" data-role-set="${name}" data-option="${k}" aria-pressed="${i===0}">${title}</button>`).join('')}</div>`
}
function roleBars(rows,label){
 return `<figure class="role-bars" aria-label="${label}">${rows.map(([title,value,style])=>`<div class="role-bar ${style||''}"><span>${title}</span><strong>${rolePct(value)}</strong><div><i style="width:${value}%"></i></div></div>`).join('')}</figure>`
}
function roleTable(cols,rows,caption){
 return `<div class="role-table" tabindex="0" role="region" aria-label="${caption}"><table><caption class="sr">${caption}</caption><thead><tr>${cols.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((v,i)=>i?`<td>${v}</td>`:`<th scope="row">${v}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`
}
function roleStory(title,rows){
 return `<section class="role-card role-path"><h2>${title}</h2><ol>${rows.map(([when,then,url,action])=>`<li><h3>${when}</h3><p>${then}</p>${url?`<a href="${url}">${action}</a>`:''}</li>`).join('')}</ol></section>`
}
function roleGuide(page){
 const data={
  diagnose:['从单步到组合','先查一条已学事实换到第二步还能否用上。', 'B03 图 5 中，额外监督中间实体未改善无显式推理步骤的两跳正确率。站点实验借用了这个问题，由项目另行设计。',['B03','C14','C13']],
  share:['扩容之前，先试复用','共享能否减少重复学习，要和传递方式一起检查。','孙俊涵等的 INTACT 在 PushT 单轮对照中，完全共享为 87.56%，同参数独立为 85.00%，双容量独立为 84.56%。C14 附录 E.2 在合成推理中也测试了跨层共享。两项研究都没有直接验证 350M。',['S02','C14']],
  select:['用什么题选方案','固定候选后只换考题，检查选出的方案在独立任务上损失多少。','Res-JEPA 表 5 让不同模型在同一批动作中选择，并对照实际最优动作。这里把候选换成训练方案，把距离差换成留出题正确率的差值。',['J02','R06','R07']]
 };
 const [title,sub,origin,refsUsed]=data[page];
 return {title,sub,origin,refsUsed}
}
function roleDiagnoseResult(key){
 const rows=key==='new'?roleData.confirm:roleData.routes.filter(r=>r.route===key);
 const avg=k=>roleMean(rows,k);
 const gap=avg('soft')-avg('raw');
 const second=key==='first';
 return `<div class="role-measure"><div><span>改传预测概率后</span><strong>${gap>0?'+':''}${roleNum(gap)} <small>个百分点</small></strong></div><span>种子 ${key==='new'?'10–19':'0–9'} · 300 步</span></div>
 ${roleBars([['原始连续向量',avg('raw'),'base'],['预测概率',avg('soft'),'good'],['自己预测的站号',avg('hard'),''],...(key==='new'?[]:[['给真实中间站 · 仅诊断',avg('oracle'),'check']])],'专测题正确率')}
 <p class="role-note">${second?'第一块会答单步，但第二块即使拿到正确中间站也很少答对。优先让第二块见到这些单步事实，或试同一块调用两次。':'两个模块的单步题均答对。固定权重，改传模型自己给出的概率后，组合题明显恢复。先查传递方式和额外计算。'}</p>
 <p class="role-meta">改传错误站号后，原终点命中率 ${rolePct(avg('wrong'))}，改号对应的新终点命中率 ${rolePct(avg('wrong_tracked'))}。这项检查只覆盖显式传递。</p>`
}
function roleDiagnose(){
 return `<div class="role-layout"><section class="role-card"><div class="role-label">合成结果 · 10 组均值</div><h2>只改传递方式，第二步能恢复吗？</h2><p class="role-meta">条件固定，比较第二步首次用到已学事实时的答题正确率。</p>
 ${roleSwitch('diagnose',[['dual','两块都学'],['new','换 10 组复核'],['first','只教第一块']],'训练条件与复核组')}
 <div id="roleOutput" aria-live="polite"></div></section>
 ${roleStory('根据错因选下一步',[
 ['单步不稳','回到原文和改写题，核对事实、提取和答案格式。','#growth/llm/diagnose','复查知识缺口'],
 ['给正确中间站仍错','检查第二步是否学过该事实，比较单步轮训和共享模块。','#lab/role/share','比较模块复用'],
 ['分开答对，合起来错','传学生自己答出的中间站。若恢复，做等预算草稿、错配、接口与写回对照。','#lab/P2','查看 P2 验收'],
 ['仍未恢复','检查组合推理、反例覆盖和梯度。先在固定容量下修复，复测旧知识。','#lab/res/gap','判断能否试扩']
 ])}</div>
 <section class="role-card"><h2>如何把已学事实放到新位置</h2>
 <div class="role-station"><div><b>06</b><span>起点</span></div><i>红线</i><div><b>00</b><span>中间站</span></div><i>绿线</i><div><b>21</b><span>终点</span></div></div>
 <p>保留「06 沿红线到 00」和「00 沿绿线到 21」两个单步问题。训练时不让后一条事实在任何组合题中当第二步。再问从 06 先红后绿到哪。例题来自中文演练集。</p>
 <p class="role-meta">32 个站点的输入按站号编码，类别与输入天然对齐。单步都正确时，传预测站号全对是构造预期。开放文本还要控制提示和额外计算。延长初查组训练到 900 步，原始向量也能达到 86.88%。</p></section>
 ${roleImportBox()}`
}
function roleShareResult(key){
 const spec=key==='soft'?'soft':'raw';
 const stats=roleRoutes.map(id=>{
  const rows=roleData.routes.filter(r=>r.route===id);
  return {id,params:rows[0].params,score:roleMean(rows,spec),seen:roleMean(rows,'seen')}
 });
 const gain=stats[2].score-stats[1].score;
 return `<div class="role-measure"><div><span>共享相比等宽独立</span><strong>+${roleNum(gain)} <small>个百分点</small></strong></div><span>种子 0–9 · 300 步</span></div>
 ${roleBars([2,1,3,0].map(i=>[roleNames[stats[i].id]+' · '+stats[i].params.toLocaleString('en-US'),stats[i].score,i===2?'good':i===1?'base':'check']),'不同模块的专测正确率和参数量')}
 <p class="role-note">${spec==='soft'?'改传概率后，等宽独立块和共享块都接近满分。不能把共享和改传概率的单项增益相加。':'共享块参数量只有等宽独立块的一半。等参数的两个窄块低于共享块。计算量、接收梯度的次数仍有差别。'}</p>
 <p class="role-meta">同一组原始向量训练的权重，切换时仅改变评测接口。两种传递方式共用同一组测试题。</p>`
}
function roleShare(){
 return `<div class="role-layout"><section class="role-card"><div class="role-label">合成结果 · 10 组均值</div><h2>同一个模块在两步中使用</h2><p class="role-meta">比较第二步专测正确率。各行数字为可训练参数量。</p>
 ${roleSwitch('share',[['raw','传原始向量'],['soft','传预测概率']],'中间信息传递方式')}<div id="roleOutput" aria-live="polite"></div></section>
 ${roleStory('350M 的固定容量对照',[
 ['固定两个位置','冻结主干，保留原路径。比较相同小块调用两次与两个独立块，基座预训练层保持各自权重。','#training/attach','查看 GNB 接入'],
 ['交叉比较传递方式','每种模块配置都试原始与转换接口。分别做等宽和等参数对照，单列训练时间、推理延迟与显存。','#lab/P5','检查四组交互'],
 ['复用有效就停止试扩','若复用不足，先排查标签、梯度、写回与训练时长。固定容量仍停滞，才做隔离试扩和独立回滚测试。','#lab/res/gap','检查试扩条件']
 ])}</div>
 <section class="role-card"><h2>普通组合题可能把两个方案排反</h2>
 ${roleTable(['训练方式','普通组合','第二步专测','改传概率'],roleRoutes.map(id=>{
 const a=roleData.routes.filter(r=>r.route===id);return [roleNames[id],...['seen','raw','soft'].map(k=>rolePct(roleMean(a,k)))]}),'模块复用对照')}
 <p class="role-meta">普通题允许第二条事实在其他组合中当过第二步。前两列传原始向量，最后一列在同一批第二步专测题上改传预测概率。两块轮流学单步时，每步分配的单步样本总量不变。</p>
 <div class="links">${roleLink('select','比较不同考题选出的方案','')}${trainingLink('capacity','容量排查','')}</div></section>`
}
function roleSelections(bank,key){
 const names=bank==='pair'?roleRoutes.slice(0,2):roleRoutes;
 return Array.from({length:10},(_,i)=>{
  const seed=i+20,rows=roleData.bank.filter(r=>r.seed===seed&&names.includes(r.route));
  const choose=k=>names.map(id=>rows.find(r=>r.route===id)).reduce((a,b)=>a[k]>=b[k]?a:b);
  const pick=choose(key),best=choose('target96');
  return {seed,pick:pick.route,best:best.route,hit:pick.target96===best.target96,tie:rows.filter(x=>x[key]===pick[key]).length>1,
   pct:100*pick.target96/96,regret:100*(best.target96-pick.target96)/96}
 })
}
function roleSelectResult(bank){
 const results=Object.entries(roleSets).map(([k,n])=>{
  const a=roleSelections(bank,k);
  return {name:n,hit:a.filter(x=>x.hit).length,score:roleMean(a,'pct'),loss:roleMean(a,'regret'),rows:a}
 });
 return `<div class="role-scores">${results.map(r=>`<div><span>${r.name}</span><strong>${r.hit}<small> / 10</small></strong></div>`).join('')}</div>
 <p class="role-meta">上方为选中留出集最优方案的次数。下表在另外 96 题上核对所选方案。</p>
 ${roleTable(['选方案用题','平均正确率','平均损失'],results.map(r=>[r.name,rolePct(r.score),roleNum(r.loss)+' 点']),'候选选优结果')}
 <p class="role-note">固定选「${roleNames[bank==='pair'?'dual':'shared']}」也能 10 次全中。这里能看出考题的作用，尚无动态 RSI 胜过固定规则的证据。</p>
 <details><summary>逐组核对所选方案与损失</summary>
 ${roleTable(['种子','普通 32','普通 96','专测 32','实际最佳'],results[0].rows.map((r,i)=>[r.seed,...results.map(a=>{const v=a.rows[i];return roleNames[v.pick]+(v.tie?' *':'')+'<br>'+roleNum(v.regret)+' 点'}),roleNames[r.best]]),'种子 20 至 29 的选择差距')}
 <p class="role-meta">点代表百分点。* 表示开发题同分，按只教第一块、两块轮训、共享、两窄块的顺序取首个候选。普通 32 题组有一次并列。</p></details>`
}
function roleSelect(){
 return `<div class="role-layout"><section class="role-card"><div class="role-label">离线合成选优 · 种子 20–29</div><h2>换一组考题，能挑对几次？</h2><p class="role-meta">两个同宽方案分别为只教第一块、两块轮流学单步。四方案再加入共享块和两个独立窄块。</p>
 ${roleSwitch('select',[['pair','两个同宽独立方案'],['all','全部四个方案']],'固定候选范围')}<div id="roleOutput" aria-live="polite"></div></section>
 ${roleStory('RSI 如何进入下一轮',[
 ['冻结候选和选择规则','用相同训练起点、预算和候选。开发时封存各自首选，记录同分顺序。保留不更新与最强固定方案。','#lab/res/rank','试算候选排序'],
 ['只在独立题上揭晓','平均损失取每组最佳正确率减所选正确率，再跨组平均。线上未实测的候选没有真值。','#lab/P6','查看 P6 验收'],
 ['把学生与策略分开保留','换成最优方案会变化的任务。新策略在未见任务上优于固定和旧策略，且旧题、资源达标才能更新。','#growth/rsi/replay','比较策略成本']
 ])}</div>
 <section class="role-card"><h2>算子优化沿用比较方法，单独计分</h2>
 <p>固定设备、语义、精度、输入形状和候选实现。先剔除数值错误项，再算所选实现的整图每词时延减去最快正确实现的时延。编译、失败、搜索、重测耗时单列。未测真机加速。</p>
 <div class="links">${opLink('opPolicy','算子策略复测','')}${resLink('ops','算子候选试算','')}</div></section>`
}
function roleImportBox(){
 return `<details class="role-card role-reader"><summary>读取 350M 开发评分 · 仅在本机分析</summary>
 <p>在模型环境运行包内的评分脚本，将不带 --final 的输出粘贴到这里。只读开发集汇总，不上传、不保存、不计入项目进度。</p>
 <label for="roleJson">开发评分 JSON</label><textarea id="roleJson" maxlength="24000" rows="4" spellcheck="false" placeholder="粘贴 station.py score 的完整开发结果"></textarea>
 <div class="role-actions"><button class="action" id="roleAnalyze">分析开发分数</button><button class="action" id="roleReset">清空</button></div>
 <div id="roleInterpret" aria-live="polite"></div></details>`
}
function roleRead(data){
 if(!data||typeof data!=='object'||Array.isArray(data))return '请粘贴开发评分 JSON 对象。';
 if('target96' in data||'role128' in data)return '这是揭晓后的评分。请去掉 --final 重新导出开发结果，避免用最终成绩选方案。';
 const valid=n=>Number.isFinite(n)&&n>=0&&n<=100;
 if(!Number.isInteger(data.seed)||data.seed<0||!valid(data.atom_recall_pct)||!Number.isInteger(data.invalid_atom_count)||data.invalid_atom_count<0||data.invalid_atom_count>128)return '缺少有效种子、单步复测分或无效输出计数。请检查评分脚本的版本。';
 for(const [k,n] of [['seen32',32],['seen96',96],['role32',32]]){
  const r=data[k];
  if(!r||r.n!==n||!Number.isInteger(r.both_single_correct_n)||r.both_single_correct_n<0||r.both_single_correct_n>n||
   ![r.single_prompt_pct,r.predicted_chain_pct,r.gold_bridge_second_pct].every(valid)||
   (r.both_single_correct_n===0?r.single_prompt_given_both_pct!==null:!valid(r.single_prompt_given_both_pct)))return '开发分组缺失或数值有误，需要 seen32、seen96、role32 的完整评分。';
 }
 const r=data.role32,delta=r.predicted_chain_pct-r.single_prompt_pct;
 const advice=data.invalid_atom_count?'先检查站号格式与解码设置。':r.both_single_correct_n===0?'没有两条单步均正确的样本。先查事实和提取，暂缓归因。':delta>0?'分步有恢复迹象。复测等预算文字草稿和改站反例，再判断收益来源。':r.gold_bridge_second_pct<100?'给定中间站后仍有错题，先按第二步事实分组查错。':'分步没有额外收益。复核两步组合、条件反例和新关系迁移。';
 return '开发组 '+data.seed+' · 专测 32 题。直接回答 '+rolePct(r.single_prompt_pct)+'，自答分步 '+rolePct(r.predicted_chain_pct)+'，相差 '+roleNum(delta)+' 个百分点。两条单步均正确 '+r.both_single_correct_n+' 题'+(r.both_single_correct_n?'，其中直接组合答对 '+rolePct(r.single_prompt_given_both_pct):'')+'。'+advice+' 单组分数不能证明容量不足。'
}
function roleView(sub){
 const page=Object.hasOwn(rolePages,sub)?sub:'diagnose',n=roleNodes.find(t=>t.page===page);
 const {title,sub:lead,origin,refsUsed}=roleGuide(page);
 const hints={diagnose:'分步与组合',share:'共享与独立',select:'选错的代价'};
 const tab={diagnose:roleDiagnose,share:roleShare,select:roleSelect};
 el('lab').innerHTML=`<div class="wrap role-page"><div class="pageHead"><div><div class="kicker">${ico('test',17)}两跳知识复用实验　·　CPU 合成实测</div>
 <h1>${title}</h1><p class="intro">${lead}</p></div>
 <div class="role-actions">${wfAnchor(({diagnose:'07',share:'08',select:'12'})[page],'执行流程')}<a class="action" href="#lab">${ico('cpu',16)}350M 计划</a>${roleDownload()}</div></div>
 <nav aria-label="三项发现" class="role-nav">${Object.entries(rolePages).map(([id,name])=>`<a href="${roleHref(id)}" ${id===page?'aria-current="page"':''}>${ico(id==='select'?'loop':id==='share'?'layers':'book',18)}<b>${name}</b><span>${hints[id]}</span></a>`).join('')}</nav>
 <p class="role-warning">${ico('lens',17)}<span>这里测的是 32 个站点上的小型神经网络。LFM2.5-350M、Growing JEPA 和真实算子均待独立验证。</span></p>
 ${tab[page]()}
 <div class="role-layout role-bottom"><section class="role-card"><h2>训练、选择与验收怎样分开</h2>
 <dl class="role-split"><div><dt>训练 416 题</dt><dd>128 条单步事实和 288 条两步组合。</dd></div><div><dt>评测 352 题</dt><dd>128 条单步记忆复测，96 条普通新组合，128 条第二步专测。</dd></div><div><dt>专测 32 ＋ 96</dt><dd>选方案用 8 条事实的 32 题。锁定后由独立评测者用其余 24 条事实的 96 题验收，每条有 4 条路径。</dd></div></dl>
 <p class="role-meta">初查与复核报告完整 128 题。只有选优实验和后续 350M 计划使用上述专测拆分。正式盲测另换种子，隔离评分器。</p>
 <details><summary>重跑合成实验与中文题评分</summary><p>下载后解压，使用 Python 3.12 和 NumPy 2.3.5。先校验记录，再按顺序复跑。</p>
 <pre>python verify.py
python probe.py
python followup.py
python confirm.py
python routes.py
python selection.py</pre><p>另用模型生成中文题结果。每条应含 id 和两位站号 prediction，保存为 predictions.jsonl。先运行开发评分，锁定后才由独立评测者运行最后一行。</p>
 <pre>python station.py score --pred predictions.jsonl
python station.py score --pred predictions.jsonl --final</pre>
 ${roleDownload('下载代码、原始表与中文题')}</details></section>
 <section class="role-card"><h2>论文依据与适用范围</h2><p>${origin}</p>
 <div class="links">${papers(refsUsed)}<a href="#refs/roles">四项原始资料</a></div>
 <h3>继续查看</h3><div class="links">${trainingLink(({diagnose:'discover',share:'attach',select:'compare'})[page],'三循环训练树','')}<a href="#tree/${n.id}">研究节点</a>${labLink(n.stage)}${useLink('course','短训记录','')}</div>
 </section></div></div>`;
 const render=k=>{el('roleOutput').innerHTML=({diagnose:roleDiagnoseResult,share:roleShareResult,select:roleSelectResult})[page](k)};
 const buttons=el('lab').querySelectorAll('[data-role-set]');
 buttons.forEach(b=>b.onclick=()=>{buttons.forEach(t=>t.setAttribute('aria-pressed',String(b===t)));render(b.dataset.option)});
 render(buttons[0].dataset.option);
 if(page==='diagnose'){
  const msg=el('roleInterpret'),box=el('roleJson');
  box.oninput=()=>msg.textContent='';
  el('roleAnalyze').onclick=()=>{try{msg.textContent=roleRead(JSON.parse(box.value))}catch{msg.textContent='无法解析。请粘贴完整的开发评分 JSON。'}};
  el('roleReset').onclick=()=>{box.value='';msg.textContent='';box.focus()}
 }
}
