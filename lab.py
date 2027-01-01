"""Tail decisions · local analysis of the bundled research snapshot."""
import json
import math
from functools import lru_cache
from pathlib import Path
from statistics import NormalDist, mean

ROOT = Path(__file__).resolve().parent

METHODS=('advi','fullrank_advi','nuts')
N=NormalDist()

@lru_cache(maxsize=18)
def read(name):
    return json.loads((Path(__file__).parent/'data'/(name+'.json')).read_text())

def choose(rec,restart):
    return {k:rec[k] if k=='nuts' else rec[k][restart-1] for k in METHODS}

def diagnostics(rec,restart):
    return {k:{s:v for s,v in model.items() if s not in ('mean','cov')}
            for k,model in choose(rec,restart).items()}

def project(report,v):
    loc=sum(x*y for x,y in zip(v,report['mean']))
    variance=sum(v[i]*v[j]*c for i,row in enumerate(report['cov']) for j,c in enumerate(row))
    return loc,math.sqrt(variance)

def tails(count,cut,gate,truth,restart):
    x=math.log(cut/(100-cut))
    rows=[]
    for rec in read('logits'):
        k=rec['count']
        ref,mf,full=rec['tails'][str(cut)]
        wt=math.comb(20,k)*(truth/100)**k*(1-truth/100)**(20-k)
        row=dict(count=k,mass=wt,reference=ref,mf=mf,full=full,skew=rec['skew'],
                 mean=rec['mean'],sd=rec['sd'],mf_flip=int((mf>=gate/100)!=(ref>=gate/100)),
                 full_flip=int((full>=gate/100)!=(ref>=gate/100)))
        for key in METHODS:
            row[key]=None
        if k in (0,1,4,10):
            fitted=read('s'+str(k))
            for key,f in choose(fitted,restart).items():
                loc,sd=project(f,[1,-1])
                row[key]=sum(t>x for t in fitted['eta'])/len(fitted['eta']) if key=='nuts' else N.cdf((loc-x)/sd)
        rows.append(row)
    fitted=read('s'+str(count))
    checks=diagnostics(fitted,restart)
    p=fitted['projected_checks']
    checks['nuts']['passed'] &= p['rhat']<1.01 and min(p['bulk'],p['tail'])>=400
    return dict(current=rows[count],rows=rows,checks=checks,projected=p,
                traces=read('traces')['s'+str(count)],density=read('logits')[count],
                flips={k:sum(r['mass']*r[k+'_flip'] for r in rows) for k in ('mf','full')},
                source='Beyond Approximation §10. Two synthetic groups. Decision weights condition on group B.')


OPTIONS = {
    "tails": {
        "count": [
            1,
            0,
            4,
            10
        ],
        "cut": [
            5,
            1,
            10,
            20,
            30,
            50
        ],
        "gate": [
            70,
            25,
            30,
            50,
            80,
            90,
            95
        ],
        "truth": [
            5,
            1,
            10,
            20,
            50
        ],
        "restart": [
            1,
            2
        ]
    }
}
RUNNERS = {"tails": tails}

@lru_cache(maxsize=24)
def run(project,query=()):
    opts = OPTIONS[project]
    if len(dict(query))!=len(query) or set(dict(query))-set(opts):
        raise ValueError('Unexpected or repeated control')
    values = {}
    for key,choices in opts.items():
        raw = dict(query).get(key,str(choices[0]))
        matches = [v for v in choices if str(v)==raw]
        if not matches:
            raise ValueError('Invalid value for '+key)
        values[key] = matches[0]
    result = RUNNERS[project](**values)
    return dict(result,project=project,parameters=values,version='2.0')
