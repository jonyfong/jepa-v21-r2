'use strict';
const $=s=>document.querySelector(s), el=s=>document.getElementById(s);
const paths={
 tune:'<path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h5m4 0h9"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
 loop:'<path d="M3 11a9 9 0 0 1 15-6l3 3M21 3v5h-5m5 5a9 9 0 0 1-15 6l-3-3M3 21v-5h5"/>',
 tree:'<rect x="2" y="9" width="6" height="6" rx="1.4"/><rect x="16" y="3" width="6" height="6" rx="1.4"/><rect x="16" y="15" width="6" height="6" rx="1.4"/><path d="M8 12h4m4-6h-2q-2 0-2 2v8q0 2 2 2h2"/>',
 cpu:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3M9 19v3m6-3v3"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
 library:'<path d="M4 4v16M8 4v16m4-14v14m3.5-15 5 14M3 8h6M3 17h6"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h1m3 0h1m3 0h1m-9 3h1m3 0h1"/>',
 help:'<circle cx="12" cy="12" r="9.2"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6.4c0 2.3-2.8 2.4-2.8 4.1M12 17v-.4"/>',
 search:'<circle cx="10.6" cy="10.6" r="7.2"/><path d="m16 16 5 5"/>',
 collapse:'<path d="M5 3h14M5 21h14M8 7l4 4 4-4M8 17l4-4 4 4"/>',
 expand:'<path d="M5 3h14M5 21h14M8 10l4-4 4 4M8 14l4 4 4-4"/>',
 minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>',
 focus:'<path d="M3 9V5a2 2 0 0 1 2-2h4m6 0h4a2 2 0 0 1 2 2v4m0 6v4a2 2 0 0 1-2 2h-4m-6 0H5a2 2 0 0 1-2-2v-4"/>',
 unwide:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',
 scan:'<path d="M3 9V5a2 2 0 0 1 2-2h4m6 0h4a2 2 0 0 1 2 2v4m0 6v4a2 2 0 0 1-2 2h-4m-6 0H5a2 2 0 0 1-2-2v-4"/><path d="M4.8 12s3-4.4 7.2-4.4 7.2 4.4 7.2 4.4-3 4.4-7.2 4.4S4.8 12 4.8 12Z"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
 code:'<path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16"/>',
 boxes:'<path d="m3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
 book:'<path d="M12 6c-2.5-2-6-2.4-10-1v14c4-1.4 7.5-1 10 1 2.5-2 6-2.4 10-1V5c-4-1.4-7.5-1-10 1Zm0 0v14"/>',
 sprout:'<path d="M12 21c1-5-1-8-4-10M12 17c-6 0-9-3-9-9 5 0 9 2 9 9Zm0-3c0-7 3-10 9-11 0 6-3 10-9 11ZM6 21h12"/>',
 left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 paper:'<path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10l-7-7Zm0 0v7h7M8 13.5h8M8 17h6"/>',
 gap:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5V13m0 3v.5"/>',
 test:'<path d="M9 3h6m-5 0v7L4 19a1.5 1.5 0 0 0 1.5 2h13a1.5 1.5 0 0 0 1.5-2l-6-9V3M7.5 14.5h9"/>',
 check:'<circle cx="12" cy="12" r="9.2" fill="currentColor" stroke="none"/><path d="m7.9 12.3 2.8 2.7 5.6-6" stroke="white" stroke-width="2.1"/>',
 half:'<circle cx="12" cy="12" r="8.6" stroke-width="2.1"/><path d="M12 3.4V20.6A8.6 8.6 0 0 1 12 3.4Z" fill="currentColor" stroke="none"/>',
 open:'<circle cx="12" cy="12" r="8.4" stroke-width="2.4" stroke-dasharray="3.6 3"/>',
 lens:'<circle cx="12" cy="12" r="9.3"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r=".7" fill="currentColor"/>',
 verify:'<path d="m4 12 5 5L20 6"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>'
};
function ico(name,size=18){return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||''}</svg>`}
document.querySelectorAll('[data-ico]').forEach(node=>node.innerHTML=ico(node.dataset.ico));
const statusNames=['已验证','部分验证','待攻克'];
const statusIcons=['check','half','open'];
const state={filter:-1,query:'',selected:'twoHop',zoom:1,fold:closedExcept('roles'),branch:'',lens:'evidence',wide:false,stage:0,refSearch:'',view:'tree',refType:'all'};
const mobile=()=>window.matchMedia('(max-width: 720px)').matches;
const drawer=()=>window.matchMedia('(max-width: 1059px)').matches||state.wide;
const badge=s=>`<span class="badge s${s}">${ico(statusIcons[s],15)}${statusNames[s]}</span>`;
const clamp=(lo,x,hi)=>Math.min(hi,Math.max(lo,x));
const urlOf=k=>refs[k][4].startsWith('https:')?refs[k][4]:'https://arxiv.org/abs/'+refs[k][4];
const link=(url,text,icon='paper',cls='')=>`<a href="${url}" class="${cls}" target="_blank" rel="noopener noreferrer" title="在新标签页打开">${icon?ico(icon,16):''}${text}</a>`;
const papers=list=>list.map(k=>link(urlOf(k),shortSource(k))).join('');
const findTopic=id=>topics.find(t=>t.id===id);
function matches(t){
 const g=groups.find(i=>i.id===t.g);
 if(!state.query)return true;
 return [g.name,t.twig,t.method,t.name,t.model,t.stage,({robot:"机械臂 抓取",audio:"语音 音频",image:"图像 视觉",book:"读书 书本 先修 知识结构",scale:"scaling",synergy:"协同 促进",code:"代码运行 程序运行",continual:"灾难性遗忘",math:"算术 数学推理",transfer:"旧知识 新知识 抽象学习"})[t.id],...t.sources.map(sourceText),t.id,t.short,t.finding,t.limit,t.trial].join(' ').toLowerCase().includes(state.query)
}
function waves(){
 return `<svg class="waves" viewBox="0 0 200 72" preserveAspectRatio="none" aria-hidden="true">${Array.from({length:19},(_,i)=>`<path d="M -12 ${13+i*3.6} C 38 ${82+i*2.2} 72 ${11+i*2.4} 114 ${33+i*1.6} S 180 ${54-i*2.2} 220 ${5+i*2.6}" stroke="${i%4===0?'#c2fdff':'#b4c1ff'}" opacity="${.5-i*.012}" stroke-width=".8" fill="none"/>`).join('')}</svg>`
}
function rootBox(style=''){
 return `<button class="root ${state.selected==='root'?'on':''}" data-node="root" aria-label="JEPA，查看研究结论" style="${style}">${waves()}<strong>JEPA</strong><small>联合嵌入预测架构</small><span class="mRoot">研究概览</span></button>`
}
function groupBox(g,on,style=''){
 const closed=state.fold.has(g.id);
 return `<button class="group ${on?'current':''}" style="--gcolor:${g.color};--gtint:${g.tint};${style}" data-group="${g.id}" aria-expanded="${!closed}" title="${closed?'展开':'收起'}${g.name}"><span class="catIcon">${ico(g.icon,21)}</span>${g.name}<span class="cc">${g.nodes.length}</span><span class="toggle">${ico(closed?'plus':'minus',14)}</span></button>`
}
function leafBox(t,style=''){
 const on=t.id===state.selected;
 return `<button data-node="${t.id}" class="leaf ${on?'on':''}" aria-pressed="${on}" style="${style}"><span>${t.short||t.name}</span>${branchBadge(t)}</button>`
}
function empty(){return `<div class="empty">${ico('search',30)}<strong>没有符合条件的内容</strong><button class="clear" data-action="clear">清除筛选</button></div>`}
function draw(){
 if(state.view!=='tree')return;
 const c=el('canvas'),p=el('plot'),w=c.clientWidth,h=c.clientHeight,gs=visibleGroups();
 if(!w)return;
 p.style.cssText='';
 el('pct').textContent=Math.round(state.zoom*100)+'%';
 $('[data-action="minus"]').disabled=state.zoom<=.7;
 $('[data-action="plus"]').disabled=state.zoom>=1.6;
 if(!gs.length){p.innerHTML=empty();return}
 branchTree(gs,c,p)
}
function chartView(t){
 if(!t.chart){const [main,label,note]=t.stat;return `<div class="fact"><strong>${main}</strong><h3>${label}</h3><div class="caption">${note}</div>${keyDetails[t.id]?link(urlOf(t.sources[0]),keyDetails[t.id],'paper','keySource'):''}</div>`}
 const c=t.chart;
 return `<figure class="chart"><h3>${c.title}</h3><div class="legend">${c.legend.map(s=>`<span>${s}</span>`).join('')}</div><div class="bars">${c.rows.map(([label,...values])=>`<div class="mLabel">${label}</div><div class="bRow">${values.map((v,j)=>`<div class="lineBar"><div class="barFill" style="width:${v}%"></div><b><span class="sr">${c.legend[j]}</span>${v}%</b></div>`).join('')}</div>`).join('')}</div><figcaption class="caption">${c.note}</figcaption></figure>`
}
const closeBtn=`<button class="closer" data-action="close" aria-label="关闭">${ico('close',17)}</button>`;
function showSheet(html){el('sheet').innerHTML=html;const d=el('card');if(!d.open)d.showModal();d.scrollTop=0}
function detail(pop=false){
 const t=findTopic(state.selected),g=t?groups.find(g=>g.id===t.g):null,nav=visibleTopics(),index=nav.indexOf(t);
 const header=`<div class="detailHead"><div class="crumb"><button data-node="root">公开研究</button>${g?ico('right',14)+g.name:''}</div><div class="steppers">${index!==-1?`<span>${index+1} / ${nav.length}</span><button data-action="prev" aria-label="上一项" ${index<=0?'disabled':''}>${ico('left',16)}</button><button data-action="next" aria-label="下一项" ${index===nav.length-1?'disabled':''}>${ico('right',16)}</button>`:''}${pop?closeBtn:''}</div></div>`;
 const content=t?`<div class="title ${t.id==='expand'?'featured':''}"><h2>${t.name}</h2>${badge(t.s)}</div><p>${t.finding}</p>${adoptionView(t)}${callout(t)}${loopLinkForTopic(t)}
 ${chartView(t)}
 <section class="detailSection"><h3 class="subhead">${ico('gap',18)}${t.s===2?'关键卡点':'验证边界'}</h3><p>${t.limit}</p></section>
 <section class="detailSection"><h3 class="subhead">${ico('test',19)}${t.g==='ops'?'<span>算子验证建议</span><a class="stageLink" href="#ops/judge">独立验收</a>':`350M 验证建议<a class="stageLink" href="#lab/${t.stage}" title="查看对应阶段">${t.stage} 实验</a>`}</h3><p>${t.trial}</p>${trainingTopic(t)}</section>
 <section class="detailSection paperSection"><h3 class="subhead">${ico('library',18)}${t.s===2?'相关研究与评测':'研究依据'}</h3><div class="links">${t.sources.some(k=>sunProjects[k])?`<a class="authorGroup" href="#refs/sun">${ico('library',16)}孙俊涵的研究</a>`:''}${papers(t.sources)}</div></section>${topicLinks(t)}`:nextResearch();
 const html=`<div class="details">${header}${content}</div>`;
 if(pop)showSheet(html);else{el('side').innerHTML=html;el('side').scrollTop=0}
}
function update(refresh=true){
 const vis=visibleTopics();
 if(!vis.some(t=>t.id===state.selected)&&(state.selected!=='root'||state.query||state.filter!==-1))state.selected=vis[0]?.id||'root';
 if(refresh)setFilters();draw();detail()
}
function selectNode(id,open=drawer(),scroll=false){
 state.selected=id;
 const c=el('canvas');
 const before=c.scrollTop;
 draw();detail(open);
 if(scroll)el('plot').querySelector(`[data-node="${id}"]`)?.scrollIntoView({block:'nearest',inline:'nearest'});
 else if(!mobile())c.scrollTop=before;
}
function resetFilters(){
 state.filter=-1;state.query='';state.fold.clear();el('q').value='';state.zoom=1;
 $('.bar').classList.remove('searching');
}
function help(){
 showSheet(`<div class="modal"><h2>判定标准 ${closeBtn}</h2>
 <p>这张树按任务划分。默认标签表示公开证据对一项具体能力的支持程度。数量只统计本看板选取的方向。</p>
 ${badge(0)}<p>原研究在特定任务上展示了该能力，或官方工具文档已明确支持所列操作。适用范围以节点中的条件为准。</p>
 ${badge(1)}<p>已有部分正面结果，但换任务、模型或测试条件后，优势可能减弱或反转。</p>
 ${badge(2)}<p>所列证据仍不足以支持这个更大的目标。相关论文、可用组件或测试资源可能已存在。</p>
 <h3>350M 复用</h3><p>切换到“350M 复用”可按接入方式筛选。这里给出工程建议，不能代替本项目验收。</p>
 ${labelBadge(0,useLabels)}<p>可直接采用的接口、题集或评测步骤。节点详情写明可复用的范围。</p>
 ${labelBadge(1,useLabels)}<p>有相关实现或方法，需要适配模型、教材或目标任务。</p>
 ${labelBadge(2,useLabels)}<p>完整能力仍需要研究与独立验证，现有部件可以先用。</p>
 <h3>项目验收另行判断</h3><p>部分资料为预印本。公开证据按原研究评级。两跳结果来自本项目的 NumPy 合成实验，另列历史记录。350M 候选计划仍待实测。</p>
 <h3>如何阅读</h3><p>默认展开知识复用。主枝和子枝可以分别收起。用右侧菜单聚焦一条主枝，再搜索或按证据、复用方式筛选。数字包含已收起的方向。点开具体方向可查看依据、卡点、验收和关联节点。点 JEPA 根节点可回到概览。按 / 搜索，按 Esc 退出搜索或关闭详情。</p></div>`)
}

function labView(){
 const s=stages[state.stage],a=stageNotes[state.stage],tlist=topics.filter(t=>t.stage===s.id);
 el('lab').innerHTML=`<div class="wrap"><div class="pageHead"><div><h1>LFM2.5-350M 实验进度</h1><p class="intro">Growing JEPA · 依据历史记录与候选计划整理，尚未连接训练进程。</p></div>
 <button class="action" data-action="history">${ico('paper',17)}查看记录依据</button></div>
 <div class="projectFacts">
 <article class="projectFact"><div class="subhead">${ico('check')}已完成的前期测试</div><h2>运动预测 · 22 组已完成</h2><p>使用合成数据、CPU 和一个随机种子。此次测试未使用 350M 基座。</p></article>
 <article class="projectFact"><div class="subhead">${ico('half')}旧实验卡点</div><h2>两条基线未达标</h2><p>视觉和符号预测未来状态的 R² 分别为 −1.193 和 −0.140，无法判断双向增益。</p></article>
 <article class="projectFact"><div class="subhead">${ico('lens')}当前建议</div><h2>先诊断调用，再决定补训</h2><p>先测第二步能否用上已学事实。固定容量下比较共享和传递方式，再让 RSI 选方案。</p>${roleLink("diagnose","查看两跳实验","growthLink")}</article>
 </div>
 ${wfAnchor('','46 组实验 · 20 项缺口与 AI 交接','growthLink')}
 ${roleStrip()}
 <div class="progressBody">
 <section class="phaseList"><div class="stagebar"><h2>实验路线</h2><span>候选计划</span></div>
 <div class="timeline">${stages.map((e,i)=>`<a href="#lab/${e.id}" class="phase ${state.stage===i?'chosen':''}" ${state.stage===i?'aria-current="step"':''}><b>${e.id}</b><span>${stageNotes[i][0]}</span><small>${e.tasks.length} 项</small></a>`).join('')}</div></section>
 <article class="labPanel">
 <div class="stagebar"><h2><span>${s.id}</span>${s.title}</h2><span class="tag">${a[1]}</span></div>
 <p>${a[2]}</p>
 ${wfStageLinks(s)}
 ${roleStepLink(s.id)}
 ${resPhases[s.id]?resLink(resPhases[s.id][3],'Res-JEPA · '+resPhases[s.id][0],'growthLink'):''}
 ${trainingStage(s.id)}
 ${useStageLink(s.id)}
 ${['P3','P6'].includes(s.id)?`<a class="growthLink" href="#growth/${s.id==='P3'?'capacity':'detect'}">${ico('sprout')}查看自主生长的判断依据</a>`:''}
 ${['P0','P1','P2','P3','P6'].includes(s.id)?`<div class="mentorBanner labAssist">${s.id==='P6'?rsiLink('RSI 方案与策略对照')+mentorLink('diagnose','教师提示词与错因复查'):mentorLink('checks','接入检查与梯度示例')}</div>`:''}
 ${['P4','P5','P6'].includes(s.id)?`<div class="mentorBanner labAssist">${loopAction('test','JEPA × 回放对照')}${loopAction('replay','逐轮验收演示')}</div>`:''}
 <div class="suggestion"><h3 class="subhead">${ico('test')}建议实验</h3><p>${a[3]}</p></div>
 <div class="review"><h3 class="subhead">${ico('scan')}人工检查</h3><p>${a[4]}</p></div>
 <h3 class="subhead">验收清单</h3>${['P1','P3'].includes(s.id)?'<p class="role-listNote">沿用原编号，优先检查的任务列在前面。</p>':''}
 <div class="tasks">${s.tasks.map(t=>`<details><summary><b>${t.id}</b><span>${t.title}</span>${ico('plus',18)}</summary><div class="taskInfo"><p>${t.description}</p><p><strong>验收证据</strong>　${t.acceptance}</p></div></details>`).join('')}</div>
 ${tlist.length?`<section class="detailSection"><h3 class="subhead">对应研究方向</h3><div class="links">${tlist.map(t=>`<a href="#tree/${t.id}">${ico('tree',15)}${t.name}</a>`).join('')}</div></section>`:''}
 <section class="detailSection"><h3 class="subhead">可复用资料</h3><div class="links">${papers(a[5])}</div></section>
 </article></div>
 <p class="bottomNote">路线沿用旧看板的 E0 至 P6 编号，共 ${stages.reduce((a,b)=>a+b.tasks.length,0)} 个候选节点。当前环境复查按 Linux 调整。未取得运行证据的节点均不记作通过。</p></div>`
}
function showProjectHistory(){
 showSheet(`<div class="modal"><h2>项目记录依据 ${closeBtn}</h2>
 <h3>两跳知识复用 · CPU 合成实验</h3><p>32 站、4 条线路。初查、复核与选优分别使用种子 0–9、10–19 和 20–29。试验包提供原始结果与重跑代码。该批不计入运动预测记录或 350M 验收。</p><div class="links">${roleLink("diagnose","两跳实验","")}${roleDownload()}</div>
 <h3>合成运动预测 · report.html</h3><p>v0.3 的 quick 批次使用 CPU 和 1 个训练种子，完成计划中的 22 组。用前 3 帧预测后 3 帧的表征，符号来自模拟状态。报告没有拟合规模定律。</p>
 <h3>双向增益尚未成立</h3><p>独立训练的视觉与符号在同分布未来状态上的 R² 都小于 0，均未达到报告设定的基线门槛。相同总预算下，跨模态训练相对两条基线分别低 0.244 和 0.894。此次结果不能推断真实语言或 350M 的能力。</p>
 <h3>基座与环境</h3><p>2026 年 12 月 15 日的旧环境报告记录了 LFM2.5-350M-Base 权重和一项小型视觉负载试跑。Linux 环境与当前接入状态需要新的日志。</p>
 <h3>实验计划与工具测试</h3><p>JEPA_Experiment_Board_v0.1.zip 的 plan.json 定义候选节点。TEST_REPORT.md 说明用临时任务验证了事件上报与人工检查。INTEGRATE_AGENT.txt 定义了接入方法，未附 350M 验收结果。</p></div>`)
}

const sunProjects={
 S01:{topic:'stable',route:'#growth/capacity',label:'扩容前检查'},
 S02:{topic:'intent'},
 S04:{topic:'intent',route:'#ops/inverse/evidence',label:'反推与迁移实验'},
 S03:{topic:'rollback',route:'#lab/P6',label:'P6 复测'}
};
const sunNote=()=>`<aside class="sunNote" aria-label="孙俊涵的研究动态">
 <div><h2>孙俊涵 · Junhan Sun</h2><div class="links">${link('https://davidsunok.github.io/','作者主页','book')}${link('https://github.com/DavidSunok/DavidSunok','项目清单','code')}</div></div>
 <div><h3><span>待核实</span>12 月 13 日的 JEPA 声明</h3><p><a class="action" href="#ops/inverse/evidence">12 月 23 日 · INTACT-Zero 展示与迁移边界</a> <a class="action" href="#ops/learn/audit">第三方复现与反例</a></p>
 <p>${link('https://x.com/DavidSunok47/status/2132123317746499813','@DavidSunok47','')} 称已解决 JEPA 并计划开源。截至 2026 年 12 月 21 日，尚未找到作者明确关联的新论文、代码或权重。该声明单列，不计入成果数或验证等级。 ${link('https://jepa.fyi/zh/pulse/solved-jepa-tracker/','核查记录','')}</p></div>
 </aside>`;
const refFilters=[['all','全部'],['roles','知识复用'],['methods','新增方法'],['res','残差预测'],['ops','算子优化'],['loop','论文协作'],['mentor','LLM 补全'],['rsi','RSI 迭代'],['sun','孙俊涵'],['growth','生长专题'],['review','知识与训练补查'],['text','语言与逻辑 JEPA'],['code','附代码'],['test','评测资源'],['base','基座']];
const sourceText=k=>[k,...refs[k],...useIndex[k]||[],sunProjects[k]?'孙俊涵 Junhan Sun @DavidSunok47':'',bookInfo[k]?.title,bookInfo[k]?.kind,bookInfo[k]?.authors].join(' ').toLowerCase();
const refTest=(k,type)=>({
  all:true,roles:roleSources.includes(k),methods:/^N0[1-4]$/.test(k),res:resSources.includes(k),ops:operatorSources.has(k),loop:loopSources.has(k),rsi:rsiSources.includes(k),mentor:!!mentorSources[k],sun:!!sunProjects[k],growth:k[0]==='G'||/^W0[1-7]$/.test(k)||['S01','S03'].includes(k),review:/^[A-E]\d\d$/.test(k),text:bookInfo[k]?.kind==='语言与逻辑 JEPA',
  code:!!refs[k][5],test:['K13','R06','R09','W09','W12','S03','crux','book','C04','C01','B01','B02','B03','C13','B14','B15','G02','G03','C10','K08','K09'].includes(k),base:['lfm','config'].includes(k)
})[type];
function refCount(type){return Object.keys(refs).filter(k=>refTest(k,type)).length}
function refsView(){
 const n=refCount('all');
 el('refs').innerHTML=`<div class="wrap"><div class="pageHead"><div><h1>资料索引</h1><p class="intro">共 ${n} 项来源。收录算子优化、RSI、知识与训练等专题。专题可以交叉，合计按来源去重。</p></div><button class="action" data-action="history">${ico('paper',17)}项目记录</button></div>
 ${useRefBar()}
 <div class="refBar"><div class="segment">${refFilters.map(([key,name])=>`<button data-rt="${key}" aria-pressed="${state.refType===key}">${name}<b>${refCount(key)}</b></button>`).join('')}</div><label class="search">${ico('search')}<input type="search" aria-label="检索资料" placeholder="搜索作者、论文、主题或编号" id="rq" autocomplete="off"></label></div>
 <div id="resBanner" class="mentorBanner" hidden>${resLink('evidence','解读 Res-JEPA 消融')}<span>J02 为原始研究，J03 为外部基线。RS-JEPA 研究分层规划，名称相近，方法不同。</span></div>
 <div id="opBanner" class="mentorBanner" hidden>${opLink()}<a class="action" href="#ops/learn/audit">方向复核</a><a class="action" href="#ops/inverse">反推公式</a><span>硬件采集、代价预测、自动搜索与独立验收。各项目的公开成绩不可直接外推到本机。</span></div>
 <div id="loopBanner" class="mentorBanner" hidden>${loopAction()}<span>从资料返回它参与的环节，核对原文、输入与失败条件。</span></div>
 <div id="rsiBanner" class="mentorBanner" hidden>${rsiLink()}<span>9 项 RSI 相关研究，另列试验调度、恢复工具与相邻方法。<a class="topicInline" href="#tree/group/improve">查看 RSI 研究树</a></span></div>
 <div id="mentorBanner" class="mentorBanner" hidden>${mentorLink()}<span>查看六项研究的复用条件、教师提示词与 350M 适配检查。</span></div>
 <div class="resultsRow"><b id="refNum" aria-live="polite"></b><button class="moreInfo" data-action="method">${ico('help',16)}检索范围与证据等级</button></div>
 <div class="referenceList"></div><div id="authorNote" hidden>${sunNote()}</div></div>`;
 el('useStage').onchange=e=>{state.refStage=e.target.value;useRefLocation();drawRefs()};
 el('rq').value=state.refSearch;el('rq').addEventListener('input',e=>{state.refSearch=e.target.value;drawRefs()});drawRefs()
}
function drawRefs(){
 const q=state.refSearch.trim().toLowerCase();
 const priority=k=>state.refType==='res'?resSources.indexOf(k):state.refType==='loop'&&k.startsWith('L')?-2:state.refType==='rsi'&&k.startsWith('R')?-1:mentorSources[k]?0:sunProjects[k]?1:k.startsWith('G')?2:bookInfo[k]?3:4;
 const kv=Object.keys(refs).sort((a,b)=>priority(a)-priority(b))
 .filter(k=>refTest(k,state.refType)&&useStageMatch(k,state.refStage)&&sourceText(k).includes(q));
 el('refNum').textContent=`匹配 ${kv.length} 项`;
 if(state.refStage==='first')kv.sort((a,b)=>useOrder.indexOf(a)-useOrder.indexOf(b));
 el('resBanner').hidden=state.refType!=='res';
 el('opBanner').hidden=state.refType!=='ops';
 el('loopBanner').hidden=state.refType!=='loop';
 el('rsiBanner').hidden=state.refType!=='rsi';
 el('mentorBanner').hidden=state.refType!=='mentor';
 el('authorNote').hidden=!(state.refType==='sun'||(kv.length>0&&kv.every(k=>sunProjects[k])));
 $('.referenceList').innerHTML=kv.map(k=>{
 const r=refs[k],extra=bookInfo[k],sun=sunProjects[k],mentor=mentorSources[k],topicsFor=topics.filter(t=>t.sources.includes(k)),main=mentor?findTopic(mentor[0]):sun?findTopic(sun.topic):(state.refType==='res'||['J02','J03','risk'].includes(k)?topicsFor.find(t=>t.g==='res'):null)||topicsFor.find(t=>t.id!=='expand'&&t.g!=='res')||topicsFor[0];
 return `<article class="reference"><div class="refLine"><span>${extra?`${k} · ${extra.kind}`:r[2]}</span><span>${r[1]}</span></div>
 <h2>${link(urlOf(k),extra?(k.startsWith('G')?extra.name+' · '+extra.topic:extra.topic):r[0],'','refName')}</h2>
 ${extra?`<div class="enTitle" lang="en">${extra.title}</div>`:''}
 ${sun?`<a href="#refs/sun" class="authorLink">孙俊涵等 · Junhan Sun</a>`:''}
 <div class="useTag">${useIndex[k]?.join(" · ")||"等待分类"}</div>
 <p>${r[3]}</p>
 ${k==='K10'||k==='K11'?cxLink(k==='K10'?'':'audit',k==='K10'?'查看算子研发案例':'查看复核规则'):''}
 ${roleSources.includes(k)?`<div class="links">${roleLink(k==='J02'?'select':k==='B03'?'diagnose':'share',({B03:'图 5 · 诊断调用',C14:'附录 E.2 · 跨层共享',S02:'PushT · 对照共享',J02:'表 5 · 选错代价'})[k],'')}</div>`:''}
 ${extra?`<div class="evidenceLevel">${extra.level}</div>`:''}
 <div class="links">${link(urlOf(k),['lfm','config'].includes(k)?'模型页':k==='S04'?'项目演示':k==='S03'?'协议':r[1]==='工具'?'项目说明':r[1]==='源码'?'查看源码':sun||mentor?'论文':'原文')}${r[5]&&r[5]!==urlOf(k)?link(r[5],'代码','code'):k==='W03'?link('https://github.com/Waste-Wood/LaMer','仓库说明','book'):''}${k.startsWith('R')?`<a href="#growth/rsi">${ico('loop',16)}受控迭代</a>`:''}${mentor?`<a href="${mentorPath(mentor[1])}">${ico('layers',16)}${mentorRoutes[mentor[1]]}</a>`:''}${main?`<a href="#tree/${main.id}">${ico('tree',16)}${main.short||main.name}</a>`:''}${sun?.route?`<a href="${sun.route}">${ico('test',16)}${sun.label}</a>`:''}${loopRefLink(k)}${main?.g==='ops'?opLink(main.id,'算子协作树',''):''}</div></article>`}).join('')||'<div class="empty"><strong>当前条件没有匹配的资料</strong><a class="action" href="#refs">清除筛选</a></div>'
}
function reviewMethod(){
 showSheet(`<div class="modal"><h2>检索范围与证据等级 ${closeBtn}</h2>
 <p>文献检索截至 2026 年 12 月 22 日。12 月 23 日将两跳合成实测与四项已有资料关联。按来源条目去重，含论文、预印本、评测集和模型配置。关联论文可能来自同一实验，不应按条目数推断独立复现次数。</p>
 <h3>知识复用 · ${refCount('roles')} 项</h3><p>B03 与 C14 提供两跳和跨层共享对照。INTACT 用于检查重复调用，Res-JEPA 用于比较同一批候选。合成站点实验单列，未增加论文条目。</p><div class="links">${roleLink('diagnose','两跳实验','')}</div>
 <h3>论文复用 · N01 至 N04</h3><p>Skill-it! 用于估计技能迁移，LESS 用于选样，Hyperband 用于分批分配预算，Transfer-Tuning 用于重用算子调度。使用时机是本项目的计划，不能据此认定已经在 350M 上生效。</p>
 <h3>残差预测 · ${refCount('res')} 项</h3><p>表 1 是跨论文比较，表 2 是同文消融，表 3 测表征读出，表 5 测候选选择。350M 与算子应用另设对照。理论反例只覆盖相应假设。</p>
 <h3>算子优化 · ${refCount('ops')} 项</h3><p>核对硬件分析与调优文档、已有搜索系统和基准评测。JEPA 预测改写后的运行状态、RSI 跨算子持续改进仍需独立实验。历史操作次数与假设计时均不计入项目成绩。</p>
 <h3>论文协作 · ${refCount('loop')} 项</h3><p>每步分列文献证据与拟议接口。L01–L04 补充回放选择、逐轮评测、自编辑模板和策略遗忘。演示分数不计入项目进度。</p>
 <h3>RSI 迭代 · ${refCount('rsi')} 项</h3><p>沿着自适应出题、提示词优化、改进过程、版本归档和独立评测补查。核对 GEPA、DGM、Hyperagents 的源码入口。部分论文展示了改进，另有对照研究发现后续提案质量未稳定提升。尚无本项目的训练结论。</p>
 <div class="links">${rsiLink()}</div>
 <h3>LLM 补全 · ${refCount('mentor')} 项</h3><p>核对论文、项目说明和关键训练文件。附代码表示找到对应实现或项目仓库。RKI 和深度充分性研究未核实官方实现，LaMer 仅见说明。各专题可以重叠，来源总数按条目去重。</p>
 <div class="links">${mentorLink()}</div>
 <h3>知识与训练补查 · 65 条</h3><p>9 条直接讨论语言或逻辑 JEPA，17 条为其他 JEPA 应用与理论，39 条为邻近方法或评测。其中 14 条核对了相关正文段落或表格，其余依据摘要或索引。</p>
 <h3>生长专题 · ${refCount('growth')} 条</h3><p>按错误发现、容量诊断、结构选择、试扩恢复与多轮学习检索。SCG 的方法及局限依据论文摘要和学术索引节选。各项均单列查阅范围。</p>
 <h3>孙俊涵等 · ${refCount('sun')} 项</h3><p>收录 SADL、INTACT、CLEAR-LeWM 与 INTACT-Zero 真机演示。生长专题同时列出可供训练诊断和验收参考的 SADL、CLEAR-LeWM。12 月 13 日的声明另列为待核实。</p>
 <div class="links"><a href="#refs/sun">${ico('library',16)}查看三项成果与声明</a></div>
 <h3>待核实的线索</h3><p>Symbolic-JEPA 与 Text-JEPA 的重叠范围待核对，Language-Reasoning JEPA 尚未核验原稿。二者均未计入索引或用于定级。</p>
 <div class="links">${link('https://doi.org/10.1145/3856815','Symbolic-JEPA')}${link('https://openreview.net/forum?id=6RT0D5VDJc','Language-Reasoning JEPA')}</div>
 <h3>局限</h3><p>此次为定向检索，未完成全部前向与后向引文追踪。待攻克表示这里收录的证据尚不充分。项目结论只看 350M 独立实验。</p></div>`)
}
function callout(t){
 if(t.g==='roles')return wfAnchor(({diagnose:'07',share:'08',select:'12'})[t.page],'执行流程 · '+rolePages[t.page],'growthLink')+roleLink(t.page,'两跳实验 · '+rolePages[t.page],'growthLink');
 if(['composition','reuse','resRank'].includes(t.id))return roleLink(({composition:'diagnose',reuse:'share',resRank:'select'})[t.id],'两跳实验 · 查看对照','growthLink')+(t.id==='resRank'?resLink('rank','Res-JEPA · 候选复测','growthLink'):'');
 if(t.g==='res')return resLink(t.page,'Res-JEPA · '+resSections[t.page],'growthLink')+(t.id==='residual'?resLink('evidence','查看两组消融数据','growthLink loopEntry')+useLink('course','论文复用 · 首轮短训','growthLink'):'');
 if(t.id==='intent')return '<a class="growthLink" href="#ops/learn">共享动作头 · 算子决策训练</a><a class="growthLink" href="#ops/learn/audit">第三方复现的判分复核</a>';
 if(t.g==='ops')return opLink(t.id,'算子协作树 · '+t.label,'growthLink')+`<a class="growthLink" href="#ops/learn">训练动作选择 · 对照验收</a><a class="growthLink" href="#ops/inverse">反推与生成算子</a>`;
 if(t.id==='rsi')return `<a class="growthLink" href="#growth/rsi">${ico('loop')}RSI 方案与策略对照</a>`;
 if(t.g==='improve')return `<a class="growthLink" href="${['economy','repair'].includes(t.id)?'#growth/rsi/replay':t.id==='prompts'?'#growth/rsi/protocol':'#growth/rsi'}">${ico('loop')}${['economy','repair'].includes(t.id)?'比较策略收益与代价':t.id==='prompts'?'查看迭代提案模板':'查看 RSI 方案'}</a>`;
 if(t.g==='diagnose'&&t.id!=='assist'&&t.id!=='detect')return `<a class="growthLink" href="#growth/llm/diagnose">${ico('lens')}查看错因诊断与教师提示词</a>`;
 if(t.id==='assist')return `<a class="growthLink" href="#growth/llm">${ico('layers')}查看 LLM 补全方案</a>`;
 if(t.id==='expand')return `<div class="focusLinks"><a class="growthLink" href="#growth">${ico('sprout')}自主生长流程</a><a class="growthLink" href="#growth/llm">${ico('layers')}LLM 补全</a><a class="growthLink rsiWide" href="#growth/rsi">${ico('loop')}RSI 递归自我改进</a></div>`;
 const step={stable:'capacity',preserve:'where',expand:'detect',where:'where',capacity:'capacity',detect:'detect',rollback:'rollback'}[t.id];
 if(!step)return '';
 return `<a href="${t.id==='expand'?'#growth':'#growth/'+step}" class="growthLink">${ico('sprout',18)}${t.id==='expand'?'查看自主生长的五个研究步骤':t.id==='stable'?'扩容前如何排查表征坍塌':'查看生长专题与验收方法'}</a>`
}
function nextResearch(){
 return `<div class="title"><h2>JEPA 的能力边界</h2></div><p>${groups.length} 条主枝，${branchPlan.reduce((n,g)=>n+g.twigs.length,0)} 条子枝，共 ${topics.length} 个方向。提案、归档和复测可先复用，350M 能否自主选择正确的学习动作仍需验证。</p>
 <div class="links treeJump">${groups.map(g=>`<a href="#tree/group/${g.id}">${ico(g.icon,15)}${g.name}</a>`).join('')}</div>
 ${roleLink('diagnose','两跳实验 · 调用、复用与选优','growthLink')}
 ${wfAnchor('','16 条流程 · 46 组实验 · 20 项缺口','growthLink')}
 ${useLink('course','论文复用 · 比较四种练习','growthLink')}
 ${resLink('plan','Res-JEPA · 从预测变化到独立验收','growthLink')}
 ${opLink('root','算子循环优化 · 三循环协作树','growthLink')}
 <a class="growthLink" href="#ops/learn">算子决策训练 · 四项优先功能</a>
 <a class="growthLink" href="#ops/inverse">算子反推与生成 · X41–X46</a>
 <a class="growthLink" href="#training">${ico('layers')}训练原理 · 三个成长循环</a>
 <a class="growthLink" href="#growth">${ico('sprout')}自主发现缺口并持续生长</a>
 ${['教材的先修关系预测、特定条件下保持函数的结构扩展，以及图像和声音识别已有实测。','旧知迁移、少样本训练和预测写回有局部证据。SCG 在合成视觉任务中试过扩容与回滚。','从整本教材中建图并学会应用、自动定位缺口后连续增长，仍需独立验证。'].map((s,i)=>`<div class="overviewBox">${badge(i)}<p>${s}</p></div>`).join('')}
 <section class="detailSection"><h3 class="subhead">${ico('cpu')}350M 的下一步</h3><p>先验收接入，分开测每一步与完整组合。试过改变传递方式和复用模块后，再判断是否需要扩容。</p><a class="nextBtn" href="#lab/P3">查看 350M 容量诊断</a></section>`
}

function handleRoute(){
 const [view,id,sub]=location.hash.replace(/^#/,'').split('/');
 state.view=['tree','ai','flow','training','ops','loop','growth','lab','refs'].includes(view)?view:'tree';
 if(el('card').open)el('card').close();
 stopTrainingObserver();wfDisconnect();
 document.querySelectorAll('[data-tab]').forEach(a=>a.dataset.tab===state.view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.querySelectorAll('.screen').forEach(s=>s.hidden=s.id!==state.view);
 if(state.view==='tree'){
  if(id==='group'&&groups.some(g=>g.id===sub)){
   clearMap();chooseBranch(sub)
  }else if(findTopic(id)){
   clearMap();state.fold=closedExcept(findTopic(id).g);state.selected=id;
   update();requestAnimationFrame(()=>{if(state.view==='tree'&&state.selected===id)selectNode(id,drawer(),true)})
  }else{
   clearMap();update();el('canvas').scrollTop=0;el('canvas').scrollLeft=0
  }
 }else if(state.view==='ai'){
  aiView(id,sub);
 }else if(state.view==='flow'){
  wfView(id,sub);
 }else if(state.view==='training'||state.view==='ops'){
  trainingView(id,sub)
 }else if(state.view==='loop'){
  cycleView(id,sub)
 }else if(state.view==='growth'){
  if(id==='rsi')rsiView(sub);else if(id==='llm')mentorView(sub);else growthView(id);if(id&&!['llm','rsi'].includes(id)&&innerWidth<=850)requestAnimationFrame(()=>el('gPanel')?.scrollIntoView({block:'start'}));
 }else if(state.view==='lab'){
  if(id==='role'){roleView(sub);window.scrollTo(0,0);return}
  if(id==='res'){resView(sub);window.scrollTo(0,0);return}
  state.stage=Math.max(0,stages.findIndex(s=>s.id===id));labView();
  if(id&&window.innerWidth<=840)requestAnimationFrame(()=>{document.querySelector('.progressBody')?.scrollIntoView({block:'start'});document.querySelector('.phase.chosen')?.scrollIntoView({block:'nearest',inline:'center'})});
 }else{
  if(id&&refFilters.some(([k])=>k===id)){state.refType=id;state.refSearch=''}
  else if(!id){state.refType='all';state.refSearch=''}
  state.refStage=Object.hasOwn(useTimes,sub)?sub:'any';refsView();
 }
 if(!(state.view==='lab'&&id&&innerWidth<=840))window.scrollTo(0,0)
}
function revealSearch(){
 $('.bar').classList.add('searching');el('q').focus()
}
function zoom(add){
 const c=el('canvas'),ox=(c.scrollLeft+c.clientWidth/2)/c.scrollWidth,oy=(c.scrollTop+c.clientHeight/2)/c.scrollHeight;
 state.zoom=add===0?1:clamp(.7,Math.round(10*(state.zoom+add))/10,1.6);draw();
 c.scrollLeft=c.scrollWidth*ox-c.clientWidth/2;c.scrollTop=c.scrollHeight*oy-c.clientHeight/2
}
function actions(name){
 switch(name){
 case 'help':help();break;
 case 'method':reviewMethod();break;
 case 'history':showProjectHistory();break;
 case 'clear':if(state.view==='refs'){state.refSearch='';state.refType='all';window.history.replaceState(null,'','#refs');refsView()}else{clearMap();update();el('canvas').scrollTop=0;window.history.replaceState(null,'','#tree')}break;
 case 'search':if($('.bar').classList.contains('searching')){el('q').value='';$('.bar').classList.remove('searching');searchTree('')}else revealSearch();break;
 case 'fold':{const ids=foldIDs(visibleGroups());const closed=ids.some(id=>state.fold.has(id));ids.forEach(id=>closed?state.fold.delete(id):state.fold.add(id));update();el('canvas').scrollTop=0;break}
 case 'close':el('card').close();break;
 case 'prev':case 'next':{let vs=visibleTopics(),i=vs.findIndex(t=>t.id===state.selected)+(name==='prev'?-1:1);if(vs[i])selectNode(vs[i].id,el('card').open,true);break}
 case 'wide':{
   state.wide=!state.wide;el('tree').classList.toggle('wide',state.wide);
   const w=el('wide');w.innerHTML=ico(state.wide?'unwide':'focus');w.title=state.wide?'显示详情面板':'只看树状图';w.setAttribute('aria-label',w.title);zoom(0);detail();break
 }
 case 'fit':zoom(0);break;
 case 'plus':zoom(.1);break;
 case 'minus':zoom(-.1);break;
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 if(!b)return;
 const d=b.dataset,focus=e.detail===0;
 if(d.node){
   selectNode(d.node,drawer(),false);
   if(focus&&!drawer())el('plot').querySelector(`[data-node="${d.node}"]`)?.focus({preventScroll:true});
 }else if(d.group){
   toggleBranch(d.group,focus);
 }else if(d.lens){
   if(state.lens!==d.lens){state.lens=d.lens;state.filter=-1;update()}

 }else if(d.filter!==undefined){
   state.filter=Number(d.filter);
   state.fold=state.filter===-1&&!state.query&&!state.branch?closedExcept(findTopic(state.selected)?.g||'improve'):new Set();
   update();el('canvas').scrollTop=0;
   if(focus)document.querySelector(`[data-filter="${d.filter}"]`)?.focus();
 }else if(d.rt){
   state.refType=d.rt;useRefLocation();document.querySelectorAll('[data-rt]').forEach(btn=>btn.setAttribute('aria-pressed',btn===b));drawRefs()
 }else if(d.action)actions(d.action);
 else if(b.getAttribute('href')===location.hash){e.preventDefault();handleRoute()}
});
el('branchPick').addEventListener('change',e=>{
 chooseBranch(e.target.value);
 window.history.replaceState(null,'',state.branch?'#tree/group/'+state.branch:'#tree')
});
function searchTree(value){
 state.query=value.toLowerCase().trim();
 state.fold=state.query||state.branch||state.filter!==-1?new Set():closedExcept('res');
 el('canvas').scrollTop=0;update()
}
el('q').addEventListener('input',e=>searchTree(e.target.value));
document.addEventListener('keydown',e=>{
 if(el('card').open||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
 const input=e.target.matches('input,textarea,select');
 if(e.key==='/'&&!input&&['tree','refs'].includes(state.view)){e.preventDefault();state.view==='refs'?el('rq').focus():revealSearch()}
 if(e.key==='Escape'&&state.view==='tree'){el('q').value='';el('q').blur();$('.bar').classList.remove('searching');searchTree('')}
 if(input||state.view!=='tree')return;
 if(['ArrowDown','ArrowUp'].includes(e.key)&&e.target.closest('#plot,#side')&&!drawer()){e.preventDefault();actions(e.key==='ArrowDown'?'next':'prev')}
});
el('card').addEventListener('click',e=>{if(e.target===el('card'))el('card').close()});
el('card').addEventListener('close',()=>{if(!drawer())detail()});
window.addEventListener('hashchange',handleRoute);
new ResizeObserver(()=>{if(state.view==='tree')draw()}).observe(el('canvas'));
handleRoute();
