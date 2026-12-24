
const growthSteps=[
 {id:'detect',short:'发现能力缺口',question:'哪些错误反复出现？',lead:'从反复出错的概念中找线索',basis:'SEA 从已知错误继续找错，ACD 自动出题。RKI 提醒我们，同一个错题的原因可能在训练后改变。可让强模型依据原文出题，再用识别、闭卷回忆和组合运用分别检查学生。',caution:'自动出题也可能把题目写错。发现集内找到更多错例，不能直接算作模型的总体错误率。',action:'用同一概念的开卷、闭卷、改写和组合题分组复测。依据 LaMer 排先修顺序，有可信概念图后再试 SENATOR。每次补训后重新诊断。',check:'人工抽查每类样本，剔除错标和重复题。提交可复现的概念清单与独立复测结果。',metrics:['概念查准率','概念召回率','每个缺口的查询成本'],src:['W01','W02','W03','W07','G02','G03','B03','C13'],stage:'P6'},
 {id:'capacity',short:'判断是否缺容量',question:'修复训练后还需要扩容吗？',lead:'先检查模型还能否区分不同输入',basis:'孙俊涵等人的 SADL 研究发现，编码器可能把不同输入变成近乎相同的表征，投影器的输出却看似正常。遇到学习停滞，先检查这一点，再结合 LACE 的损失变化和 TINY 的梯度信号判断是否值得试扩。',caution:'SADL 在部分视觉控制实验中缓解了表征坍塌。已经接近坍塌的模型有些仍未恢复。它没有验证 350M 需要多少参数。',action:'从同一快照分组。先分别纠正数据、补足先修、延长训练、检查写回，并在固定容量下比较加与不加 SADL。再查第二步覆盖、改传模型自己的答案、轮流学单步及共享小块。固定容量仍停滞才试扩。',check:'隐藏真实故障原因。若固定容量修复已足够、试扩无额外收益，仍选择扩容就计为误判。若试扩仍有额外收益，检查旧题保持、重复试验和总成本。',metrics:['错误扩容率','有效机会漏检率','额外试验成本'],src:['S01','G04','G05','G12','B12','E03'],stage:'P3'},
 {id:'where',short:'选择生长位置',question:'复用、增宽，还是加深？',lead:'保留复用旧块的选项',basis:'MixLoRA-DSI 根据各层的分布变化增加专家。FiUni 通过新旧子空间的关系选择复用或扩展。ADEPT 给出了按通用能力重要性选择层的思路。',caution:'局部表征变化大，可能只是数据风格变了。扩展某一层能提高检索成绩，也不保证跨章节推理变好。',action:'冻结 350M 基座，在已确认可读写的接口上比较复用、增宽预测器、增加残差块。对照固定选层、随机选层和信号选层。',check:'核对结构差异和可训练参数清单。插入时输出、逐词缓存应在基座复测误差内，再确认门控与新增单元按预期先后得到梯度。',metrics:['选层相对收益','新增参数','初始输出偏差'],src:['W05','W06','G10','G11','G08','D01','D02','G06'],stage:'P3'},
 {id:'rollback',short:'试扩与回滚',question:'改动无效能恢复吗？',lead:'SCG 已有可逆试扩原型',basis:'SCG 在合成视觉任务中监测预测损失。进入平台期后先试增宽，未通过则恢复再试加深。每次试训两轮，损失下降超过 2% 才保留，否则恢复模型和优化器。',caution:'2% 是原论文的试验设置。其有效训练轮数不含试跑，且没有验证读书、答题或旧知识保持。',action:'先保存结构、权重、优化器、学习率进度、随机状态和数据位置。对照固定容量继续训练，计入失败试跑。借鉴 CLEAR-LeWM 预先固定题单、判分规则及基准结果。',check:'安排一次必定失败的候选改动。还原后检查下一批样本、输出以及继续训练一步的结果是否与未改动分支一致。',metrics:['新题净增益','总训练时间','回滚后偏差'],src:['G01','S03','D04','G07','G06'],stage:'P3'},
 {id:'expand',short:'多轮保持与复测',question:'下一轮还能学得更好吗？',lead:'每一轮都要经得起新旧题复测',basis:'CLIF 分开衡量学新任务和保留旧任务的表现。CKL 区分稳定、过时和新事实。MQuAKE 还能检查某一事实变更后，相关推论是否随之更新。',caution:'本次未找到在冻结的 LFM2.5-350M 上连续完成发现缺口、归因、扩容与回滚，并稳定超过等预算基线的公开证据。',action:'按章节连续学习，每轮允许不扩容。借鉴 CLEAR-LeWM 的固定清单和起点检查，分开报告原来会答、学后答对和学后遗忘的题。用独立新题复测迁移，另查知识修订后的推论。',check:'预先确定可接受的旧能力退化幅度和资源上限。复核多次运行能否重复出现收益，未达标则恢复上一版。',metrics:['样本效率','旧知识保持','事实更新准确率'],src:['W04','W12','S03','B01','B02','B14','B15','D08'],stage:'P6'}
];
const keyDetails={
  stable:'SADL · 表 13 与表 16',intent:'INTACT · 视觉控制',expand:'SCG · 自主生长原型',rsi:'Waiting for Gödel · 评测方法',pair:'CD-VGAE · 先修关系',transfer:'CLIF · 新旧能力分开测',sample:'STP · 样本效率',write:'JART · 单点写回',combine:'新旧知识组合',logic:'Text-JEPA · 逻辑转换'
};
const sourceLabels={G01:'SCG',G02:'SEA',G03:'ACD',G04:'LACE',G05:'TINY',G06:'GradMax',G07:'DEN',G08:'Learn to Grow',G09:'CN-DPM',G10:'MixLoRA-DSI',G11:'FiUni',G12:'可塑性研究',G13:'CLARE',A04:'Text-JEPA 与 Z3',A08:'片段遮挡',B02:'CKL',B03:'两跳推理',B13:'STOC 回放',B06:'知识运用',B07:'知识容量',C08:'层次结构与样本量',C12:'反转诅咒',D04:'函数保持式扩展',E03:'Drive vs. Decay',E04:'高斯正则反例',E06:'各向同性研究',E13:'LeVJEPA'};
const shortSource=id=>sourceLabels[id]||refs[id][0];
const labLink=s=>`<a class="stageLink" href="#lab/${s}">${s} 实验</a>`;
function growthView(step){
 const a=growthSteps.find(d=>d.id===step)||growthSteps[0], i=growthSteps.indexOf(a);
 const panel=el('growth'),open=a.id==='rollback';
 panel.innerHTML=`<div class="wrap">
 <div class="pageHead growthHead"><div><div class="kicker">${ico('sprout',18)}后续研究重点 · Growing JEPA</div><h1>自主发现缺口并持续生长</h1>
 <p class="intro">模型能否自己找出薄弱知识，判断何时需要扩容，并在学会新知识后保留旧能力？</p></div>
 <div class="growthActions">${wfAnchor("09","试扩任务书")}${roleLink('diagnose','两跳调用')}${trainingLink('capacity','训练原理 · 结构成长')}${loopAction()}${mentorLink()}${rsiLink()}<a class="action" href="#refs/growth">${ico('library',17)}生长专题资料 · ${refCount('growth')}</a></div></div>
 <div class="growthGrid">
 <aside class="steps"><h2>从发现到复测</h2>${growthSteps.map((d,j)=>`<a href="#growth/${d.id}" class="gStep" ${a===d?'aria-current="step"':''}><span class="marker">${ico(['search','lens','layers','test','sprout'][j],19)}</span><span class="stepWords"><b>${d.short}</b><small>${d.question}</small></span>${ico('right',15)}</a>`).join('')}<div class="stepFoot"><span>研究阶段</span><span>350M 待验证</span></div></aside>
 <article class="growthPanel" id="gPanel">
 <div class="gMeta">研究问题 ${i+1} / ${growthSteps.length} ${badge(findTopic(a.id).s)}</div>
 <h2>${a.lead}</h2><p>${a.basis}</p>
 ${a.id==='detect'?`<div class="diagnostic"><h3 class="subhead">${ico('book')}先让大模型出题</h3><p>给教师一段开发材料，请它标明证据、写题并配反例。用另一份材料或独立题单验收，撤掉原文和教师后复测 350M。</p><div class="links">${resLink('gap','检查预测偏差与真实失败')}${mentorLink('diagnose','错因诊断与出题提示词')}${mentorLink()}</div></div>`:''}
 ${a.id==='expand'?`<div class="diagnostic"><h3 class="subhead">${ico('loop')}把误判变成下一轮的对照实验</h3><p>记录上次为什么选错方案。只改一条判断规则，在另一组起点相同的任务上与原规则比较。学生和策略的收益分开记。</p><div class="links">${resLink('gnb','预测试扩收益')}${rsiLink()}<a href="#growth/rsi/replay">比较两版策略</a></div></div>`:''}
 ${a.id==='where'?`<div class="diagnostic"><h3 class="subhead">${ico('cpu')}先验证新块能学习</h3><p>用激活梯度挑选试验位置。候选分支初始等价后，分开检查零门控和零输出投影是否能得到梯度。</p><div class="links">${mentorLink('checks','查看数值实验')}</div></div>`:''}
 ${open?`<div class="trialFlow"><b>检测到损失平台</b><span>保存训练状态</span><div><span>试增宽</span><i>未通过，恢复后</i><span>试加深</span></div><span>有效则保留，两次失败则恢复原结构</span></div>`:''}
 ${a.id==='capacity'?`<div class="diagnostic"><h3 class="subhead">${ico('lens')}SADL 训练检查${labLink('P1')}</h3><p>固定一组输入，同时看编码器输出 H 和投影输出 Z。若 H 的样本差异变小而 Z 变化不大，先检查可训练分支的梯度。修复后要用新题验证，不能只看有效秩。</p><div class="links"><a href="#tree/stable">${ico('tree',16)}查看十个随机种子的结果</a><a href="#refs/sun">${ico('library',16)}孙俊涵的研究</a></div></div>`:''}
 <div class="caution"><h3 class="subhead">${ico('gap',17)}证据边界</h3><p>${a.caution}</p></div>
 <h3 class="subhead">${ico('test')}350M 验证方案${labLink(a.stage)}</h3><p>${a.action}</p><div class="metrics">${a.metrics.map(x=>`<span>${x}</span>`).join('')}</div>
 <h3 class="subhead">${ico('scan')}人工检查</h3><p>${a.check}</p>
 <div class="detailSection paperSection"><div class="links">${roleLink(a.id==='capacity'||a.id==='where'?'share':a.id==='expand'?'select':'diagnose','两跳实验','')}${papers(a.src)}<a href="#tree/${a.id}">${ico('tree',16)}在树中查看</a></div></div>
 </article></div>
 <div class="testCase">
 <div><div class="kicker">${ico('lens')}优先实验 · 方案待验证</div><h2>系统会把哪些问题误判为容量不足？</h2>
 <p>将七类问题混在同一批任务中，隐藏每组的改动原因。让检测器选择处理方式，并允许它做出“不扩容”的决定。</p></div>
 <div class="caseTable"><div class="caseRow headRow"><b>注入的条件</b><b>优先对照</b><b>要查的误判</b></div>
 ${[['先修事实缺失','补足同等长度的材料','能靠补知识恢复，却选择扩容'],['训练轮数不足','固定结构继续训练','把正常学习阶段当成瓶颈'],['标签错误或重复','纠正标注并去重','把错误监督当成缺少单元'],['降低编码器的样本差异','固定容量，对照有无 SADL','表征修复后已学会，仍增加参数'],['第二步缺少单步覆盖','两模块轮流学或共享一块','把知识调用位置当作容量问题'],['中间输入格式错配','冻结权重后改变传递方式','接口修复能恢复仍增加参数'],['限制预测器宽度','并行试增宽及固定容量','未对照就断定必须扩容']].map(row=>`<div class="caseRow">${row.map(t=>`<span>${t}</span>`).join('')}</div>`).join('')}</div>
 <p class="caseNote">发现集用于找错，验证集用于选方案，封存的盲测题只验收最终结果。所有试跑统一计时，使用多个随机种子复测。即使人为限制了宽度，也要看扩容能否稳定超过同预算固定模型。</p>
 </div>
 <div class="protocol"><div><h2>SCG 做到了哪一步</h2><p>在合成多物体动力学任务中，SCG 的平均预测损失比固定小模型低 20.3%。固定大模型在该任务中仍然更好。在 Push-T 中模型未扩容也有差异，不能把全部降幅归给新增参数。尚需单独验证语言能力。</p></div>
 <figure class="loss"><h3>SCG 的预测损失降幅 <span>相对固定小模型</span></h3>${[['双房间导航',49],['多物体运动',20.3],['Push-T',6.4]].map(([x,y],j)=>`<div class="lossLine"><span>${x}</span><div><i style="width:${y}%" class="${j===1?'strongBar':''}"></i></div><b>${y.toFixed(1)}%</b></div>`).join('')}<figcaption>${link(urlOf('G01'),'SCG 原文','paper')} · 3 个合成任务，表 1–2 索引节选</figcaption></figure></div>
 </div>`;
}
