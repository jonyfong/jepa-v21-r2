'use strict';
// Standalone numerical control for a restricted Split-K choice. No GPU code or default changes.
const DeltaLab=(()=>{
 const A=[1,2,4], methods={shared:'共享动作头',plain:'只读目标',rule:'固定规则',linear:'状态线性分类',noFwd:'去掉前向损失',goalOnly:'去掉逆向监督',cross:'加入状态交互'};
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),zero=n=>Array(n).fill(0);
 const med=a=>{const v=a.slice().sort((x,y)=>x-y);return (v[Math.floor((v.length-1)/2)]+v[Math.floor(v.length/2)])/2};
 const mean=a=>a.reduce((s,t)=>s+t,0)/a.length;
 const bounded=x=>Math.max(-3,Math.min(3,x));
 const ok=(x,msg)=>{if(!x)throw Error(msg)};
 const num=x=>Number.isFinite(x)&&x>0&&x<1e12;
 const word=x=>typeof x==='string'&&x.trim().length>0&&x.length<=150;
 const pct=n=>Math.round(n*1000)/1000;
 function demo(){
   const examples=[];
   for(let i=0;i<17;i++){
     const type=i<12?i%3:[0,1,2,0,1][i-12],size=i+2;
     const end=20+i*.25,kernel=5+i*.05;
     const reduce=kernel*([.48,.04,.205][type]+(.004*(i%4)));
     const state={M:1,N:[4096,768,2048][type],K:256*size,split_k:2,
       end_ms:pct(end),kernel_ms:pct(kernel),reduce_ms:pct(reduce)};
     const options=[1,4].map((to,a)=>{
       const gain=[[8,-5],[-7,9],[1,2]][type][a] + (i%4)*.21;
       const run={to,correct:true,quality:true,ref:'sim-'+i+'-'+to,
         pairs:[-.18,0,.22].map((v,j)=>[pct(end+j*.05),pct((end+j*.05)*(1-(gain+v)/100))]),
         kernel_ms:pct(kernel*(1-(type===2?.23:gain/40)))};
       if(i===15&&a===0)Object.assign(run,{correct:false,quality:false,pairs:[],kernel_ms:null});
       if(i===16&&a===1)run.quality=false;
       return run;
     });
     examples.push({id:'D'+String(i+1).padStart(2,'0'),parent:'P'+i,family:'F'+i,split:i<12?'train':'holdout',before:state,options});
   }
   return {format:'down-paired-v1',origin:'synthetic',scope:'CPU 演练 · 无设备测量',goal_pct:5,noise_pct:1,examples}
 }
 // The policy sees reference features and the pre-registered intent only.
 function before(r){
    const {M,N,K,split_k,end_ms,kernel_ms,reduce_ms}=r||{};
    ok([M,N,K].every(x=>Number.isSafeInteger(x)&&x>0&&x<1e8)&&K%4===0&&split_k===2,'需要 M、N、K 正整数，K 可四等分，起点 split_k=2');
    ok([end_ms,kernel_ms].every(num)&&Number.isFinite(reduce_ms)&&reduce_ms>=0&&reduce_ms<=kernel_ms&&kernel_ms<=end_ms,'基线计时应为 0 ≤ 归并 ≤ 算子 ≤ 整模，整模与算子必须大于 0');
    return {M,N,K,split_k,end_ms,kernel_ms,reduce_ms}
 }
 function features(s){
    return [1,bounded(Math.log2(s.M)/5),bounded(Math.log2(s.N/2048)),bounded(Math.log2(s.K/2048)),s.kernel_ms/s.end_ms,4*s.reduce_ms/s.kernel_ms-.8]
 }
 function movement(o,noise,refs){
    ok(o&&[1,4].includes(o.to)&&word(o.ref)&&!refs.has(o.ref.trim()),'两方向必须有独立记录编号，候选只能是 1 或 4 分片');
    refs.add(o.ref.trim());
    ok(typeof o.correct==='boolean'&&typeof o.quality==='boolean'&&Array.isArray(o.pairs),'候选缺少布尔检查结果或配对计时');
    if(!o.correct){
      ok(!o.quality&&!o.pairs.length&&o.kernel_ms==null,'数值失败不得计时，请清空 pairs 与 kernel_ms');
      return {to:o.to,reason:'数值失败',gain:null,valid:false};
    }
    if(!o.quality&&!o.pairs.length)return {to:o.to,reason:'整模质量未通过',gain:null,valid:false};
    ok(num(o.kernel_ms)&&o.pairs.length>=3&&o.pairs.length<=200&&o.pairs.every(p=>Array.isArray(p)&&p.length===2&&p.every(num)&&p[1]>=o.kernel_ms&&p[1]/p[0]<10000),'每个可测速候选需要 3–200 对整模毫秒数与有效的算子计时');
    const d=o.pairs.map(([r,t])=>100*(1-t/r));
    return {to:o.to,gain:med(d),kernel_ms:o.kernel_ms,count:d.length,valid:o.quality,steady:d.every(v=>v>noise),reason:o.quality?'':'整模质量未通过'}
 }
 function parse(raw){
    ok(raw&&raw.format==='down-paired-v1'&&['synthetic','paired_review'].includes(raw.origin)&&word(raw.scope),'请使用 down-paired-v1 格式，标明来源与设备范围');
    const {goal_pct:g,noise_pct:n,examples}=raw;
    ok(num(g)&&g<100&&Number.isFinite(n)&&n>=0&&n<g,'目标降幅须高于非负噪声上限且小于 100，5 代表 5%');
    ok(Array.isArray(examples)&&examples.length>=2&&examples.length<=400,'每批需 2–400 个起点，含训练组与留出组');
    const ids=new Set(),groups=new Map(),refs=new Set();
    let rows=examples.map((r,i)=>{
      const id=r?.id;
      ok(word(id)&&!ids.has(id.trim())&&word(r.parent)&&word(r.family)&&['train','holdout'].includes(r.split),'第 '+(i+1)+' 条的编号、父版本、轨迹族或切分不合法');
      ids.add(id.trim());
      const s=before(r.before);
      for(const key of ['p:'+r.parent.trim(),'f:'+r.family.trim(),'s:'+[s.M,s.N,s.K].join('.')]){
        ok(!groups.has(key)||groups.get(key)===r.split,'发现跨集泄漏。父版本、轨迹族和相同形状必须留在同一集合');groups.set(key,r.split)
      }
      ok(r.options?.length===2&&Array.isArray(r.options),'每个起点须各自记录一次 2→1 与 2→4，包括失败');
      const ops=r.options.map(o=>movement(o,n,refs)).sort((a,b)=>a.to-b.to);
      ok(ops[0].to===1&&ops[1].to===4,'缺少实录方向，不能用动作取负补造');
      const eligible=ops.filter(o=>o.valid&&o.gain>=g&&o.steady).map(o=>o.to);
      return {id,split:r.split,s,x:features(s),options:ops,target:eligible.length?eligible:[2],g,n}
    });
    ok(rows.some(r=>r.split==='train')&&rows.some(r=>r.split==='holdout'),'训练组和留出组都不能缺少');
    return rows
 }
 const inv=(r,o)=>r.options.filter(v=>v.valid&&Math.abs(v.gain-o.gain)<=r.n).map(v=>v.to);
 function samples(rows,origin){
    const out=[];
    for(const r of rows.filter(r=>r.split==='train')){
      const add=(view,input,answer)=>out.push({view,input,answer,meta:{group:r.id,split:r.split,origin,usage:'review_only',approved:false}});
      for(const o of r.options){
        if(!o.valid){add('failure',{before:r.s,try_split:o.to},{reason:o.reason,next:'回到 2 分片，诊断后单因素重测'});continue}
        add('forward',{before:r.s,try_split:o.to},{end_drop_pct:pct(o.gain)});
        add('inverse',{before:r.s,observed_drop_pct:pct(o.gain)},{possible_split:inv(r,o),need_probe:inv(r,o).length>1});
      }
      add('goal',{before:r.s,goal_pct:r.g,noise_pct:r.n,legal:A},{acceptable_split:r.target})
    }
    return out
 }
 // One trainable state encoder, two views of the same 3-way softmax, an auxiliary change predictor.
 function fit(train,kind){
   const acc=zero(3);
   for(const r of train)for(const a of r.target)acc[A.indexOf(a)]+=1/r.target.length;
   const choose=scores=>{
     let high=Math.max(...scores),k=scores.findIndex(v=>v===high);
     return scores.filter(v=>high-v<1e-8).length>1?2:A[k]
   };
   if(kind==='plain')return {predict:()=>choose(acc)};
   if(kind==='rule')return {predict:s=>s.reduce_ms/s.kernel_ms>.35?1:s.reduce_ms/s.kernel_ms<.10?4:2};
   const linear=kind==='linear',cross=kind==='cross',dim=6;
   const enc=Array.from({length:dim},(_,i)=>zero(dim).map((_,j)=>.13*Math.cos(3*i+j*7)+Number(i===j)*.48));
   const len=linear?dim:dim+2+(cross?dim:0);
   const W=A.map(()=>zero(len)),F=A.map(()=>zero(dim+1));
   const hidden=x=>linear?x:enc.map(w=>Math.tanh(dot(w,x)));
   const ctx=(h,d)=>linear?h:[1,...h,d,...(cross?h.map(v=>v*d):[])];
   const logits=(x,d)=>W.map(w=>dot(w,ctx(hidden(x),bounded(d/10))));
   for(let ep=0;ep<110;ep++){
     const lr=.15/(1+ep/50)/Math.max(1,train.length/5);
     for(const r of train){
        const h=hidden(r.x),dh=zero(dim);
        function backward(d,answers,weight){
          const v=ctx(h,bounded(d/10)),l=W.map(w=>dot(w,v)),u=l.map(t=>Math.exp(t-Math.max(...l))),sum=u.reduce((a,b)=>a+b);
          W.forEach((w,k)=>{
             const e=weight*(u[k]/sum-(answers.includes(A[k])?1/answers.length:0));
             if(!linear)for(let j=0;j<dim;j++)dh[j]+=e*(w[j+1]+(cross?bounded(d/10)*w[dim+2+j]:0));
             for(let j=0;j<len;j++)w[j]-=lr*e*v[j]
          })
        }
        backward(r.g,r.target,1);
        if(linear)continue;
        for(const o of r.options.filter(v=>v.valid)){
           if(kind!=='goalOnly')backward(o.gain,inv(r,o),.32);
           if(kind==='noFwd')continue;
           const f=F[A.indexOf(o.to)],a=[1,...h],e=.23*bounded(dot(f,a)-bounded(o.gain/10));
           for(let j=0;j<dim;j++)dh[j]+=e*f[j+1];
           for(let j=0;j<a.length;j++)f[j]-=lr*e*a[j]
        }
        for(let j=0;j<dim;j++)for(let k=0;k<dim;k++)enc[j][k]-=lr*bounded(dh[j])*(1-h[j]**2)*r.x[k]
     }
   }
   return {predict:(s,g)=>choose(logits(features(s),g)),forecast:(s,a)=>10*dot(F[A.indexOf(a)],[1,...hidden(features(s))]),weights:{enc,W,F}}
 }
 function score(r,to){
   const o=r.options.find(z=>z.to===to),keep=to===2;
   const best=Math.max(0,...r.options.filter(v=>r.target.includes(v.to)).map(v=>v.gain));
   const pass=r.target.includes(to)&&!keep;
   const reason=keep?'保持原样':!o.valid?o.reason:o.gain<r.g?'整模降幅不足':!o.steady?'重复计时未越过噪声':'达到预设目标';
   return {to,reason,pass,correct_choice:r.target.includes(to),fallback:!keep&&!pass,
     regret_pp:pct(best-(pass?o.gain:0)),retained_drop_pct:pass?pct(o.gain):0}
 }
 function evaluate(raw,query){
    const rows=parse(raw),tr=rows.filter(r=>r.split==='train'),test=rows.filter(r=>r.split==='holdout');
    const predictors=Object.fromEntries(Object.keys(methods).map(m=>[m,fit(tr,m)]));
    const details=test.map(r=>{
       const choices=Object.fromEntries(Object.entries(predictors).map(([key,m])=>[key,score(r,m.predict(r.s,r.g))]));
       return {...r,choices,forecast:[1,4].map(a=>pct(predictors.shared.forecast(r.s,a)))}
    });
    const stats=Object.keys(methods).map(k=>{
       const scores=details.map(r=>r.choices[k]);
       return {key:k,method:methods[k],total:test.length,hits:scores.filter(c=>c.pass).length,
         choices_ok:scores.filter(c=>c.correct_choice).length,fallbacks:scores.filter(c=>c.fallback).length,
         keep:scores.filter(c=>c.to===2).length,mean_drop_pct:pct(mean(scores.map(c=>c.retained_drop_pct))),
         mean_regret_pp:pct(mean(scores.map(c=>c.regret_pp)))}
    });
    const eligible=tr.flatMap(r=>r.options.filter(o=>o.valid));
    const warn=[1,4].filter(k=>!eligible.some(o=>o.to===k)).map(k=>'训练缺少可用的 '+k+' 分片记录');
    if(![1,4].every(k=>tr.some(r=>r.target.includes(k))))warn.push('训练未覆盖同目标下两方向分别占优的起点');
    const result={format:raw.format,scope:raw.scope,origin:raw.origin,goal_pct:raw.goal_pct,noise_pct:raw.noise_pct,
      training_groups:tr.length,holdout_groups:test.length,warnings:warn,stats,details,
      status:'diagnostic_only',automatic_approval:false,model:predictors.shared.weights,views:samples(rows,raw.origin)};
    if(query){
      const s=before(query);
      result.proposal={before:s,split_k:warn.length?null:predictors.shared.predict(s,raw.goal_pct),requires:['H7','X35','X38','X40','H8'],stage:'unverified'}
    }
    return result
 }
 return {demo,evaluate,methods,before}
})();
if(typeof module!=='undefined'&&module.exports)module.exports=DeltaLab;
