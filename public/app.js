const paper = {
  "id": "004",
  "code": "T",
  "folder": "bayesian-inference",
  "field": "Bayesian statistics · Decision theory",
  "title": "Tail decisions",
  "question": "Can a Gaussian approximation change whether a small production batch is sent for review?",
  "dataset": "Logistic regression",
  "sample": "21 count outcomes",
  "method": "Decision disagreement",
  "map": [
    [
      "references",
      "Evidence",
      "Two production lines"
    ],
    [
      "knowledge",
      "Method",
      "Independent quadrature"
    ],
    [
      "poc",
      "Experiment",
      "Vary the review threshold"
    ],
    [
      "idea",
      "Decision",
      "Review or hold"
    ],
    [
      "thesis",
      "Test",
      "Probability of disagreement"
    ],
    [
      "future",
      "Remaining gap",
      "Calibrate actual costs"
    ]
  ],
  "idea": [
    [
      "Why a tail matters",
      "A quality analyst observes one defect in 20. A hypothetical policy requests review when the probability that the defect rate exceeds 5% reaches 70%. The probability, not the posterior mean, drives the decision."
    ],
    [
      "What changes",
      "The reference tail is about 67.3%. The numerically optimized mean-field family gives 76.8% and full rank 65.6%. The mean-field policy flips the action. These are synthetic, illustrative cutoffs chosen to expose a boundary."
    ],
    [
      "Research question",
      "Gaussian shape error is established [T1, T2]. How often does it change a chosen action across all possible batches? Distinguish approximation error, optimizer instability and sampling uncertainty. Agreement with a posterior decision does not by itself demonstrate lower real-world cost."
    ]
  ],
  "thesis": [
    [
      "MSc · Escalate only ambiguous batches",
      "Compare a mean-field-only policy with a prespecified fallback to quadrature or checked sampling near the review boundary. Target at least a 50% reduction in reference disagreements with no more than 25% of cases escalated. Lock thresholds using independent planning data."
    ],
    [
      "Design",
      "Enumerate counts for the two-line control and expand to multiple batch sizes, true rates and prior widths. Analyze independent simulated factories as clusters. Compare full rank, posterior mean plug-in, mean field and the hybrid. Report missed reviews, excess reviews, wall time and loss using owner-specified costs."
    ],
    [
      "Evaluation",
      "The two-line conditional experiment has exact binomial weights. For larger models, set simulation size to reach at most one point Monte Carlo SE and use paired uncertainty intervals. Escalate when the numerical reference is ambiguous. Separate parameter recovery from decision quality."
    ],
    [
      "PhD · Selective inference under asymmetric losses",
      "Develop decision-specific diagnostics for skewed posteriors and costly actions. Compare skew-aware methods [T2] on unseen model families and derive conditions under which a margin around a probability threshold controls excess loss."
    ]
  ],
  "knowledge": [
    [
      "Useful special case",
      "Take two groups of 20 with predictors −1 and +1. Independent intercept and slope priors each have variance 2. The two group logits are therefore independent N(0,4). Holding B at 10 events, A’s posterior is proportional to exp(kη − 20 log(1+exp η) − η²/8). Quadrature on [−24,24] normalizes it. Skewness is measured on the logit scale."
    ],
    [
      "Why mean field couples the groups",
      "In intercept–slope coordinates diagonal covariance implies equal logit variances. For fixed marginal variances, zero logit covariance maximizes entropy without changing expected log density. Thus ideal mean field shares one logit variance, while ideal full rank can choose a different variance for each group. This conclusion depends on the chosen coordinates."
    ],
    [
      "Numerical reference",
      "Use 100-node Gauss–Hermite integration and BFGS on means and log scales to approximate each family optimum. Compare with independent adaptive quadrature and PyMC fits at 0, 1, 4 and 10 A events. The projected NUTS probability is an empirical exceedance count. Zero observed tail draws cannot prove zero tail mass."
    ],
    [
      "Sampling interpretation",
      "Sum the disagreement indicator for each k weighted by the Binomial(20, true rate) mass. This is conditional on B remaining fixed and concerns the ideal approximations. Changing true rate does not change a posterior given the same count."
    ],
    [
      "Shared PyMC protocol",
      "Two independent stochastic seeds per VI family. Each gets 15,000 Adam steps at 0.006 with four objective samples per step. Initial and final loss windows contain 500 steps. A fixed budget does not certify convergence. NUTS uses four sequential chains with 700 warmup and 1,000 retained draws each. The display thins traces only. Timings include possible compilation and exclude downstream summaries."
    ],
    [
      "Screening rule",
      "Flag any divergence, depth 10 hit, BFMI below 0.3, rank R-hat at least 1.01 or bulk or tail ESS below 400. Report the maximum coefficient mean MCSE. These diagnostics cannot rule out every failure or certify precision of a specific tail."
    ]
  ],
  "future": [
    [
      "01 · Parameterization test",
      "Refit with independent group logits. If the shared variance constraint is responsible for disagreement, changing coordinates should reduce that discrepancy."
    ],
    [
      "02 · Validate thresholds",
      "Measure sensitivity over every prespecified threshold and cost combination. Add tail-specific Monte Carlo precision checks before using a sample-based policy."
    ],
    [
      "03 · Field study",
      "Use approved non-sensitive production logs from a new plant and a locked split by factory and date. Avoid claiming operational utility until the cost model is measured."
    ]
  ],
  "refs": [
    [
      "Katsevich & Rigollet · arXiv",
      "On the Approximation Accuracy of Gaussian Variational Inference",
      "https://arxiv.org/abs/2301.02168",
      "Gaussian approximation theory, not a guarantee for threshold decisions."
    ],
    [
      "Durante, Pozza & Szabó · arXiv",
      "Skewed Bernstein–von Mises theorem and skew-modal approximations",
      "https://arxiv.org/abs/2301.03038",
      "Skew-aware alternative to benchmark."
    ],
    [
      "Yao et al. · ICML 2018",
      "Yes, but Did It Work? Evaluating Variational Inference",
      "https://proceedings.mlr.press/v80/yao18a.html",
      "Diagnostic alternatives to inspecting a stable loss alone."
    ],
    [
      "Kucukelbir et al. · JMLR 2017",
      "Automatic Differentiation Variational Inference",
      "https://jmlr.org/papers/v18/16-107.html",
      "Gaussian ADVI and unconstrained parameterizations."
    ],
    [
      "Hoffman & Gelman · JMLR 2014",
      "The No-U-Turn Sampler",
      "https://jmlr.org/papers/v15/hoffman14a.html",
      "How Hamiltonian trajectory lengths adapt."
    ],
    [
      "Vehtari et al. · Bayesian Analysis 2021",
      "Rank-normalization, folding, and localization",
      "https://doi.org/10.1214/20-BA1221",
      "Rank R-hat, ESS and practical convergence checks."
    ]
  ]
}
const main=document.querySelector('main')
const id = 'tails'
const page = location.pathname.split('/')[2] || 'idea'
const tabs={idea:'Idea',poc:'Working POC',thesis:'Thesis proposal',references:'References',knowledge:'Knowledge',future:'Future work'}
const pct=(n,d=1)=>(n*100).toFixed(d)+'%', num=n=>Math.round(n).toLocaleString('en-US')
const link=(slug,key,text)=>`<a href="/${slug}/${key}">${text}</a>`

const btn=(href,label)=>`<a class="btn" href="${href}">${label} <span>↗</span></a>`
const title=(kicker,heading,subtitle)=>`<section class="intro"><div class="eyebrow">${kicker}</div><h1>${heading}</h1><p>${subtitle}</p></section>`
const select=(n,vals)=>`<select id="${n}" name="${n}">${vals.map(v=>`<option value="${v[0]}">${v[1]}</option>`).join('')}</select>`
const refs=s=>s.replace(/([FBGTCNS])(\d+)/g,(_,a,b)=>`<a class="cite" href="/${id}/references#${a+b}">${a+b}</a>`)
function map(){
  document.title=paper.title+' · Knowledge map'
  main.className=id
  main.innerHTML=title(paper.title,'Knowledge map',paper.question)+
    '<section class="branches"><article>'+paper.map.map(([route,label,detail])=>
      link(id,route,'<small>'+label+'</small>'+detail+' <span>↗</span>')).join('')+'</article></section>'
 }
function project(){
 document.title=paper.title+' · '+tabs[page]+' | Anushka'
 main.className=id
 main.innerHTML=`<section class="mast"><div><div class="eyebrow"><a href="/">Overview</a> / ${paper.id} &nbsp; · &nbsp; ${paper.field}</div><h1>${paper.title}</h1><p>${paper.question}</p></div>
 ${page==='poc'?'<button id="download" disabled>Download results ↓</button>':btn('/'+id+'/poc','Open experiment')}</section>
 <nav class="tabs" aria-label="Project">${Object.entries(tabs).map(([k,t])=>`<a href="/${id}/${k}" ${k===page?'aria-current="page"':''}>${t}</a>`).join('')}</nav><div id="panel"></div>`
 const panel=document.querySelector('#panel')
 if(page==='poc') return experiment(panel)
 const isRefs=page==='references'
 const sections=isRefs?paper.refs:paper[page]
 panel.innerHTML=`<div class="reading"><aside><div class="eyebrow">${paper.id} / ${tabs[page]}</div>
 <h2>${isRefs?sections.length+' sources':paper.method}</h2><p>${isRefs?'Targeted literature review, 31 Dec 2026. Follow links for the original work.':'Research pilot · '+paper.folder+' · '+paper.sample}</p>
 <button id="print">Print / save PDF</button></aside><div>
 ${sections.map(([a,b,c,d],i)=>isRefs?`<section class="ref" id="${paper.code+(i+1)}"><small>[${paper.code+(i+1)}] &nbsp; ${a}</small><h3><a href="${c}" target="_blank" rel="noopener">${b} ↗</a></h3><p>${d}</p><span class="printurl">${c}</span></section>`:`<section><h3>${a}</h3><p>${refs(b)}</p></section>`).join('')}
 <div class="actions">${btn('/'+id+'/poc','Run the pilot')}${link(id,page==='future'?'idea':Object.keys(tabs)[Object.keys(tabs).indexOf(page)+1],'Continue →')}</div></div></div>`
 document.querySelector('#print').onclick=()=>window.print()
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
const controls={"tails":[["count","A events",[[1,"1 / 20"],[0,"0 / 20"],[4,"4 / 20"],[10,"10 / 20"]]],["cut","Rate limit",[[5,"5%"],[1,"1%"],[10,"10%"],[20,"20%"],[30,"30%"],[50,"50%"]]],["gate","Review if ≥",[[70,"70%"],[25,"25%"],[30,"30%"],[50,"50%"],[80,"80%"],[90,"90%"],[95,"95%"]]],["truth","True A rate",[[5,"5%"],[1,"1%"],[10,"10%"],[20,"20%"],[50,"50%"]]],["restart","VI run",[[1,"Seed A"],[2,"Seed B"]]]]}
async function experiment(panel){
 const search=new URLSearchParams(location.search)
 panel.innerHTML=`<form>${controls[id].map(([n,t,v])=>`<label>${t}${select(n,v)}</label>`).join('')}<button type="reset">Reset</button></form>
 <div id="out" aria-live="polite"></div>`
 const form=panel.querySelector('form'),out=panel.querySelector('#out'),down=document.querySelector('#download')
 for(const el of form.querySelectorAll('select'))if([...el.options].some(o=>o.value===search.get(el.name)))el.value=search.get(el.name)
 let request=0
 async function update(){
  const ticket=++request,q=new URLSearchParams(new FormData(form))
  down.disabled=true
  out.innerHTML='<p>Computing the comparison…</p>'
  try{
   const res=await fetch('/api/'+id+'?'+q)
   if(!res.ok)throw Error('API error')
   const data=await res.json()
   if(ticket!==request)return
   history.replaceState(null,'','?'+q)
   out.innerHTML=bayesPanel(data,{metrics,figure,table,pct})+
   `<div class="actions"><button id="csv">Export rows · CSV ↓</button>${link(id,'knowledge','Methods and assumptions →')}</div>`
   const view=out.querySelector('#view')
   const redraw=()=>bayesChart(data,view.value)
   view.onchange=redraw
   redraw()
   down.disabled=false
   down.onclick=()=>download(JSON.stringify(data,null,2),'json')
   out.querySelector('#csv').onclick=()=>{
    const keys=Object.keys(data.rows[0])
    const csv=v=>typeof v==='string'?'"'+v.replaceAll('"','""')+'"':v??''
    download([keys.join(','),...data.rows.map(r=>keys.map(k=>csv(r[k])).join(','))].join('\n'),'csv')
   }
  }catch(e){if(ticket===request)out.innerHTML='<p role="alert">Could not load this run. Check the local container and retry.</p>';console.error(e)}
 }
 form.onchange=update
 form.onreset=()=>setTimeout(update,0)
 await update()
}
function download(s,ext){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([s],{type:ext==='json'?'application/json':'text/csv'}))
 a.download=paper.folder+'-'+id+'.'+ext
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
const metrics=items=>`<div class="metrics">${items.map(([name,value,sub])=>`<div><small>${name}</small><strong>${value}</strong><span>${sub}</span></div>`).join('')}</div>`
const figure=(heading,options)=>`<section class="figure"><div class="fighead"><h2>${heading}</h2><label>View ${select("view",options)}</label></div><div id="plot"></div></section>`
const table=(summary,cols,rows)=>`<details open><summary>${summary}</summary><div class="scroll"><table><thead><tr>${cols.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div></details>`
const fits=['advi','fullrank_advi','nuts']
const labels=['Mean-field VI','Full-rank VI','NUTS']
const f=(x,n=3)=>x.toFixed(n)
function bayesPanel(d,{metrics,figure,table,pct}){
 const {current:r,checks:c,project:id,parameters:p}=d
 const n=c.nuts
 const views=[['trace','NUTS traces'],['loss','VI loss history']]
 let html=''
  const act=t=>t>=p.gate/100?'Review':'No review'
  html=metrics([['Reference tail',pct(r.reference,2),act(r.reference)],['Ideal mean-field',pct(r.mf,2),act(r.mf)],['Ideal full rank',pct(r.full,2),act(r.full)],['Logit skewness',f(r.skew),'Quadrature estimate']])+
  figure('Group A · defect probability',[['density','Logit density'],['tails','Exceedance vs count'],...views])+
  `<aside class="notice"><b>${r.mf_flip||r.full_flip?'Decision disagreement':'Same action at this count'}</b> Review if the posterior probability of a defect rate above ${p.cut}% reaches ${p.gate}%. Across all possible A counts at a true rate of ${p.truth}%, the ideal mean-field rule disagrees with quadrature in <b>${pct(d.flips.mf,2)}</b> of samples and full rank in <b>${pct(d.flips.full,2)}</b>. B stays fixed at 10/20. Only these frequencies depend on the true rate.</aside>`+
  table('PyMC fits · selected count',['Method','Tail probability','Error (pp)','Decision'],fits.map((k,i)=>[labels[i],pct(r[k],2),f(100*(r[k]-r.reference),2),act(r[k])]))+
  table('Enumerated counts · ideal rules',['Events','Sample probability','Reference','Mean-field','Full rank','MF discordant','Full discordant'],d.rows.map(x=>[x.count,pct(x.mass,2),pct(x.reference,2),pct(x.mf,2),pct(x.full,2),x.mf_flip?'Yes':'No',x.full_flip?'Yes':'No']))
 return html+`<aside class="notice"><b>NUTS · ${n.passed?'screen passed':'flagged, inspect before use'}</b> Max R-hat ${f(n.rhat,4)} · min bulk ESS ${Math.round(n.bulk)} · min tail ESS ${Math.round(n.tail)} · ${n.div} divergences · ${n.depth} depth hits · minimum BFMI ${f(n.bfmi)} · max mean MCSE ${f(n.mcse,4)} · ${Math.round(n.ess_per_s)} min bulk ESS/s.

 ${d.projected?'Projected logit R-hat '+f(d.projected.rhat,4)+' · min of bulk and tail ESS '+Math.round(Math.min(d.projected.bulk,d.projected.tail))+'.':''}</aside>`+
 table('Fit ledger · single-run timing',['Estimator','Seed','Seconds','Initial loss','Previous 500','Final 500'],fits.map((k,i)=>[labels[i],c[k].seed,f(c[k].seconds,2),...['loss_start','loss_previous','loss_end'].map(x=>i===2?'—':f(c[k][x],2))]))+
 `<p class="note">Live calculations use saved PyMC fits. Changing the VI run switches optimizer seeds. Timings include setup and any compilation, so comparisons are exploratory. JSON includes diagnostics and display traces. CSV contains the study rows. <a href="/${id}/references">Sources ↗</a></p>`
}

function density(x,m,s){return Math.exp(-.5*((x-m)/s)**2)/(s*Math.sqrt(2*Math.PI))}
function bayesChart(d,view){
 const box=document.querySelector('#plot'), {parameters:p,current:r}=d
 const colors=['#15594d','#c35221','#4854b9','#9b4273']
 let curves=[],names=[],xname='',label=i=>i+1,band,mark,unit='',tip
 const xs=Array.from({length:151},(_,i)=>i/150)
 if(view==='trace'){
   curves=d.traces.chains
   names=['Chain 1','Chain 2','Chain 3','Chain 4']
   label=i=>5*i+1
   xname='Post-warmup draw · first coefficient, every fifth draw'
 }else if(view==='loss'){
   curves=['advi','fullrank_advi'].map(k=>d.traces[k+(p.restart-1)])
   names=labels.slice(0,2)
   label=i=>100*(i+1)
   xname='Iteration · loss averaged over 100 steps'
 }else if(view==='density'){
   const a=d.density,x=xs.map(v=>a.mean+(v-.5)*9*a.sd)
   curves=[x.map(t=>Math.exp(a.count*t-20*Math.log1p(Math.exp(t))-t*t/8)/a.Z),
      x.map(t=>density(t,...a.mf)),x.map(t=>density(t,...a.full))]
   mark=(.5+(Math.log(p.cut/(100-p.cut))-a.mean)/(9*a.sd))*150
   if(mark<0||mark>150)mark=undefined
   names=['Quadrature','MF optimum','Full optimum']
   label=i=>f(x[i],2)
   xname='Log odds · '+(mark===undefined?'rate limit outside view':'vertical line marks rate limit')
 }else if(view==='tails'){
   curves=['reference','mf','full'].map(k=>d.rows.map(z=>100*z[k]))
   names=['Quadrature','MF optimum','Full optimum','Review gate']
   curves.push(d.rows.map(()=>p.gate))
   label=i=>i
   mark=p.count
   xname='A events out of 20 · probability above limit'
   unit='%'
 }
 const w=box.clientWidth<600?390:1010,h=256,n=curves[0].length
 const x=i=>59+(w-85)*i/(n-1)
 const values=curves.flat().concat(band?.flat()||[])
 const min=Math.min(0,...values),max=Math.max(...values,unit?100:0)
 const y=v=>15+(max-v)/(max-min||1)*(h-56)
 let svg=''
 for(let i=0;i<=4;i++){
   const value=min+(max-min)*i/4,pos=Math.round(i*(n-1)/4)
   svg+='<path stroke="#e2e6e3" d="M59 '+y(value)+'H'+(w-26)+'"/><text text-anchor="end" x="52" y="'+(y(value)+4)+'">'+f(value,max-min>10?0:2)+unit+'</text><text text-anchor="middle" x="'+x(pos)+'" y="240">'+label(pos)+'</text>'
 }
 const pts=arr=>arr.map((a,i)=>x(i).toFixed(2)+','+y(a).toFixed(2))
 if(band)svg+='<polygon fill="#bee1dc" points="'+pts(band[0]).concat(pts(band[1]).reverse()).join(' ')+'"/>'
 curves.forEach((arr,j)=>{svg+='<polyline fill="none" stroke="'+colors[j]+'" stroke-width="'+(n>180?1.3:2.4)+'" points="'+pts(arr).join(' ')+'"/>'})
 if(mark!==undefined)svg+='<path stroke="#253735" stroke-dasharray="4 3" d="M'+x(mark)+' 15V215"/>'
 box.innerHTML='<div class="legend">'+names.map((s,i)=>'<span><svg width="12" height="12"><circle cx="6" cy="6" r="5" fill="'+colors[i]+'"/></svg>'+s+'</span>').join('')+'</div><svg class="chart" role="img" aria-label="'+xname+'" viewBox="0 0 '+w+' '+h+'">'+svg+'<line y1="15" y2="215" stroke="#465960" stroke-dasharray="2 4"/></svg><div class="axis">'+xname+'</div><input type="range" aria-label="Inspect plot" min="0" max="'+(n-1)+'"><output></output>'
 const slider=box.querySelector('input'),graph=box.querySelector('.chart')
 function inspect(i){
  slider.value=i
  for(const key of ['x1','x2'])graph.querySelector('line').setAttribute(key,x(i))
  box.querySelector('output').textContent=tip?tip(i):label(i)+' · '+names.map((k,j)=>k+' '+f(curves[j][i],unit?1:3)+unit).join(' · ')
 }
 inspect(Math.round(mark??(n-1)/2))
 slider.oninput=()=>inspect(+slider.value)
 graph.onpointermove=graph.onclick=e=>{
   const rect=graph.getBoundingClientRect()
   inspect(Math.max(0,Math.min(n-1,Math.round(((e.clientX-rect.left)*w/rect.width-59)/(w-85)*(n-1)))))
 }
}

document.querySelector('header nav a[href="'+(location.pathname==='/map'?'/map':'/')+'"]').setAttribute('aria-current','page')
if(location.pathname==='/map')map()
else project()
