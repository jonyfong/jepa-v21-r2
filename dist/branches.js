// Each research item has a single position in the tree. References may span items.
'use strict';
const branchPlan=groups.map(g=>({
 ...g,
 twigs:[...new Set(topics.filter(t=>t.g===g.id).map(t=>t.twig))].map((name,index)=>({name,key:g.id+'-'+index}))
}));
const useLabels=['可复用','需适配','待研究'];
const closedExcept=id=>new Set(groups.filter(g=>g.id!==id).map(g=>g.id));
function selectedCode(t){return state.lens==='adopt'?t.adopt:t.s}
function labelBadge(s,labels){
 return `<span class="badge s${s}">${ico(statusIcons[s],15)}${labels[s]}</span>`
}
function branchBadge(t){return state.lens==='adopt'?labelBadge(t.adopt,useLabels):badge(t.s)}
function matchedTopics(){
 return topics.filter(t=>(!state.branch||t.g===state.branch)&&matches(t))
}
function available(){return matchedTopics().filter(t=>state.filter<0||selectedCode(t)===state.filter)}
function visibleGroups(ts=available()){
 return branchPlan.map(g=>{
  const nodes=ts.filter(t=>t.g===g.id);
  const twigs=g.twigs.map(b=>({...b,nodes:nodes.filter(t=>t.twig===b.name)})).filter(b=>b.nodes.length);
  return {...g,nodes,twigs}
 }).filter(g=>g.nodes.length)
}
function visibleTopics(){
 return visibleGroups().filter(g=>!state.fold.has(g.id)).flatMap(g=>g.twigs.filter(b=>!state.fold.has(b.key)).flatMap(b=>b.nodes))
}
function foldIDs(gs){return gs.flatMap(g=>[g.id,...g.twigs.map(b=>b.key)])}
function setFilters(){
 const vis=matchedTopics(),gs=visibleGroups(),closed=foldIDs(gs).some(id=>state.fold.has(id));
 const labels=state.lens==='adopt'?useLabels:statusNames;
 el('filters').innerHTML=[-1,0,1,2].map(s=>`<button class="filter s${s}" data-filter="${s}" aria-pressed="${s===state.filter}">${s<0?'全部':ico(statusIcons[s],17)+labels[s]}<b>${s===-1?vis.length:vis.filter(t=>selectedCode(t)===s).length}</b></button>`).join('');
 const b=el('fold');b.innerHTML=ico(closed?'expand':'collapse');b.title=closed?'展开全部分支':'收起全部分支';b.setAttribute('aria-label',b.title);b.disabled=!gs.length;
 document.querySelectorAll('[data-lens]').forEach(v=>v.setAttribute('aria-pressed',String(v.dataset.lens===state.lens)));
 const picker=el('branchPick');
 if(!picker.options?.length)picker.innerHTML='<option value="">全部主枝</option>'+groups.map(g=>`<option value="${g.id}">${g.name}</option>`).join('');
 picker.value=state.branch;
 const count=gs.reduce((n,g)=>n+g.twigs.length,0);
 el('branchSummary').textContent=`${gs.length} 条主枝 · ${count} 条子枝`;
 el('speak').textContent=`${el('branchSummary').textContent} · ${available().length} 个方向`
}
function clearMap(){
 resetFilters();state.branch='';state.lens='evidence';state.fold=closedExcept('roles');state.selected='twoHop'
}
function chooseBranch(key){
 state.branch=key;state.filter=-1;state.query='';state.zoom=1;
 el('q').value='';$('.bar').classList.remove('searching');
 const prior=findTopic(state.selected),g=key||prior?.g||'res';
 state.fold=closedExcept(g);
 if(!prior||g!==prior.g)state.selected=g==='improve'?'rsi':topics.find(t=>t.g===g).id;
 update();
 const c=el('canvas');c.scrollTop=0;c.scrollLeft=0;
 if(!key)el('plot').querySelector(`[data-group="${g}"]`)?.scrollIntoView({block:'nearest'})
}
function toggleBranch(id,focus){
 const c=el('canvas'),p=el('plot'),sel=`[data-group="${id}"]`,target=p.querySelector(sel);
 const before=target?.getBoundingClientRect().top;
 const opening=state.fold.has(id),g=visibleGroups().find(g=>g.id===id);
 if(opening){
  state.fold.delete(id);
  if(g)g.twigs.forEach(b=>state.fold.delete(b.key));
  const list=g?g.nodes:visibleGroups().flatMap(v=>v.twigs).find(v=>v.key===id)?.nodes;
  if(list?.length)state.selected=list.find(t=>t.id==='rsi')?.id||list[0].id
 }else state.fold.add(id);
 update();
 const btn=p.querySelector(sel);
 if(!btn)return;
 if(before!=null)c.scrollTop+=btn.getBoundingClientRect().top-before;
 if(opening&&!mobile()){
  const active=p.querySelector('[data-node][aria-pressed="true"]');
  if(active)active.scrollIntoView({block:'nearest',inline:'nearest'})
 }
 if(focus)btn.focus({preventScroll:true})
}
function twigBox(g,b,on,style=''){
 const closed=state.fold.has(b.key);
 return `<button class="twig ${on?'current':''}" data-group="${b.key}" aria-expanded="${!closed}" style="--gcolor:${g.color};--gtint:${g.tint};${style}" title="${closed?'展开':'收起'}${b.name}"><span>${b.name}</span><b>${b.nodes.length}</b>${ico(closed?'plus':'minus',14)}</button>`
}
function branchTree(gs,c,p){
 const marked=list=>list.some(t=>t.id===state.selected);
 const open=k=>!state.fold.has(k);
 if(mobile()){
  p.innerHTML=rootBox()+`<div class="mTree">${gs.map(g=>`<div class="mGroup">${groupBox(g,marked(g.nodes))}${open(g.id)?g.twigs.map(b=>`<div class="mTwig">${twigBox(g,b,marked(b.nodes))}${open(b.key)?`<div class="mList">${b.nodes.map(t=>leafBox(t)).join('')}</div>`:''}</div>`).join(''):''}</div>`).join('')}</div>`;
  return
 }
 // Size each subtree from its visible descendants, then draw connections through their centres.
 const w=c.clientWidth,h=c.clientHeight,z=state.zoom,shown=gs.flatMap(g=>open(g.id)?g.twigs:[]).filter(b=>open(b.key)).reduce((v,b)=>v+b.nodes.length,0);
 const span=clamp(676,w-2*clamp(15,w*.033,48),1350);
 const rw=clamp(88,span*.137,187),gw=clamp(142,span*.191,219),bw=clamp(108,span*.155,186),lw=clamp(246,span*.335,388);
 const dx=(span-rw-gw-bw-lw)/3;
 const hasTwigs=gs.some(g=>open(g.id)),used=shown?span:hasTwigs?rw+gw+bw+2*dx:rw+gw+dx;
 const W=Math.max(w,Math.ceil((used+28)*z)),left=(W/z-used)/2;
 const x=[left,left+rw+dx,left+rw+gw+2*dx,left+rw+gw+bw+3*dx];
 const folded=gs.filter(g=>!open(g.id)).length;
 const openBranches=gs.filter(g=>open(g.id)).flatMap(g=>g.twigs);
 const leafClusters=openBranches.filter(b=>open(b.key));
 const midOnly=openBranches.length-leafClusters.length;
 const minimum=38+40*folded+34*midOnly+38*shown-6*leafClusters.length+10*(openBranches.length-gs.length+folded)+8*(gs.length-1);
 const rate=clamp(0,(h-minimum-14)/(Math.max(1,gs.length+shown+midOnly)*20),1);
 const gh=40+Math.round(14*rate),bh=34+Math.round(12*rate),lh=32+Math.round(12*rate),rh=clamp(80,rw*.81,138);
 const rowGap=6+Math.round(rate*3),twigGap=10+Math.round(rate*6),groupGap=8+Math.round(rate*9);
 let height=0;
 gs.forEach(g=>{
  g.height=gh;
  if(open(g.id)){
   let size=-twigGap;
   g.twigs.forEach(b=>{
    b.height=open(b.key)?Math.max(bh,b.nodes.length*(lh+rowGap)-rowGap):bh;
    size+=b.height+twigGap
   });
   g.height=Math.max(gh,size)
  }
  height+=g.height+groupGap
 });
 height-=groupGap;
 const H=Math.max(h,Math.ceil((Math.max(rh,height)+38)*z)),cy=H/z/2;
 p.style.width=W+'px';p.style.height=H+'px';
 p.classList.toggle('compactMap',span<872);
 let y=cy-height/2,html='',base=[],active=[];
 const pos=(col,m,width,hh)=>`left:${x[col]*z}px;top:${(m-hh/2)*z}px;width:${width}px;height:${hh}px;transform:scale(${z});transform-origin:0 0`;
 function edge(col,sy,ey,on){
  const a=x[col]+[rw,gw,bw][col]-1,dest=x[col+1]+1;
  const mid=(a+dest)/2+(col===1?4:0),r=Math.min(11,Math.abs(ey-sy)/2,dx*.24);
  const s=Math.sign(ey-sy);
  const d=r<.2?`M${a} ${sy} H${dest}`:`M${a} ${sy} H${mid-r} Q${mid} ${sy} ${mid} ${sy+s*r} V${ey-s*r} Q${mid} ${ey} ${mid+r} ${ey} H${dest}`;
  (on?active:base).push(`<path d="${d}" class="${on?'activeLine':''}"/>`)
 }
 html+=rootBox(pos(0,cy,rw,rh));
 gs.forEach(g=>{
  const gy=y+g.height/2,on=marked(g.nodes);
  html+=groupBox(g,on,pos(1,gy,gw,gh));edge(0,cy,gy,on);
  if(open(g.id)){
   const used=g.twigs.reduce((v,b)=>v+b.height+twigGap,-twigGap);
   let top=gy-used/2;
   g.twigs.forEach(b=>{
    const by=top+b.height/2,chosen=marked(b.nodes);
    html+=twigBox(g,b,chosen,pos(2,by,bw,bh));edge(1,gy,by,chosen);
    if(open(b.key))b.nodes.forEach((t,i)=>{
     const my=by+(i-(b.nodes.length-1)/2)*(lh+rowGap);
     html+=leafBox(t,pos(3,my,lw,lh));edge(2,by,my,t.id===state.selected)
    });
    top+=b.height+twigGap
   })
  }
  y+=g.height+groupGap
 });
 p.innerHTML=`<svg class="lines" width="${W}" height="${H}" viewBox="0 0 ${W/z} ${H/z}" aria-hidden="true">${[...base,...active].join('')}</svg>`+html
}
function adoptionView(t){
 return `<section class="adoption"><div><strong>${t.g==='ops'?'算子复用方案':'350M 方案'}</strong>${labelBadge(t.adopt,useLabels)}</div><p>${t.method}</p></section>`
}
function topicLinks(t){
 const extra={rsi:['expand','repair','blind'],repair:['rsi','pairtest'],expand:['detect','rsi','resume','blind'],capacity:['openbook','retrieval','plasticity'],assist:['prompts','trialfit'],stable:['plasticity','drift'],retrieval:['reverse','curriculum'],rollback:['resume','repair'],pairtest:['repair','blind'],resume:['rollback','lineage'],composition:['chain','combine'],book:['origins','openbook'],rsplan:['rsi']};
 const list=[...new Set([...topics.filter(o=>o.g===t.g&&o.twig===t.twig&&o!==t).map(o=>o.id),...(extra[t.id]||[]),...(t.resRelated||[]),...topics.filter(o=>o.resRelated?.includes(t.id)).map(o=>o.id)])];
 return `<section class="detailSection"><h3 class="subhead">${ico('tree',17)}${t.twig} · 关联方向</h3><div class="links">${list.map(id=>`<a href="#tree/${id}">${findTopic(id).short||findTopic(id).name}</a>`).join('')}<a class="allTwig" href="#tree/group/${t.g}">${ico('tree',15)}整条主枝</a></div></section>`
}
