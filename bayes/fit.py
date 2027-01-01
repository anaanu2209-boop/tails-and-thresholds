"""Generate the offline PyMC study bundle. Run in an isolated research environment."""
from pathlib import Path
from time import perf_counter
import platform
import sys
import json
import numpy as np
import pymc as pm
import arviz as az

BASE = Path(__file__).resolve().parent
RAW = BASE/'raw'
RAW.mkdir(exist_ok=True)
DATA = BASE.parent/'data'

def diagnostic(idata,seconds):
    ss = idata.sample_stats
    def worst(fn, how, **kw):
        return float(how(fn(idata, var_names=['b'], **kw).b.values))
    rhat = worst(az.rhat,np.max,method='rank')
    bulk = worst(az.ess,np.min,method='bulk')
    tail = worst(az.ess,np.min,method='tail')
    mcse = worst(az.mcse,np.max,method='mean')
    div = int(ss.diverging.sum())
    depth = int((ss.tree_depth >= 10).sum())
    bfmi = float(np.min(az.bfmi(idata)))
    ok = bool(rhat<1.01 and min(bulk,tail)>=400 and not div and not depth and bfmi>=.3)
    return dict(rhat=rhat,bulk=bulk,tail=tail,mcse=mcse,div=div,depth=depth,bfmi=bfmi,
                ess_per_s=bulk/seconds,passed=ok)

def fit(model,name,index):
    raw={}
    result={}
    with model:
        for method in ('advi','fullrank_advi'):
            fits=[]
            for j in range(2):
                seed=14000+index*10+j
                start=perf_counter()
                q=pm.fit(15000,method=method,random_seed=seed,progressbar=False,
                         obj_optimizer=pm.adam(learning_rate=.006),obj_n_mc=4)
                secs=perf_counter()-start
                loss=np.asarray(q.hist)
                raw[method+str(j)]=loss
                fits.append(dict(seed=seed,seconds=secs,mean=q.mean.eval().tolist(),
                                 cov=q.cov.eval().tolist(),loss_start=float(loss[:500].mean()),
                                 loss_end=float(loss[-500:].mean()),loss_previous=float(loss[-1000:-500].mean())))
            result[method]=fits
        seed=26000+index
        start=perf_counter()
        fitdata=pm.sample(1000,tune=700,chains=4,cores=1,random_seed=seed,target_accept=.92,
                          progressbar=False,compute_convergence_checks=False,return_inferencedata=True)
        secs=perf_counter()-start
        x=fitdata.posterior.b.values
        raw['chains']=x
        for col in ('diverging','energy','tree_depth'):
            raw[col]=fitdata.sample_stats[col].values
        ys=x.reshape(-1,x.shape[-1])
        result['nuts']=dict(seconds=secs,seed=seed,mean=ys.mean(0).tolist(),
                            cov=np.cov(ys.T).tolist(),**diagnostic(fitdata,secs))
    np.savez_compressed(RAW/(name+'.npz'),**raw)
    return result,ys


def study(name):
    count=int(name[1:])
    with pm.Model() as model:
        b=pm.Normal('b',0,np.sqrt(2),shape=2)
        pm.Binomial('obs',n=20,logit_p=b[0]+b[1]*np.array([-1.,1.]),observed=[count,10])
    result,x=fit(model,name,6000+count)
    eta=x[:,0]-x[:,1]
    result['eta']=np.sort(eta).round(9).tolist()
    result['projected_checks']=dict(rhat=float(az.rhat(eta.reshape(4,-1))),
         bulk=float(az.ess(eta.reshape(4,-1))),tail=float(az.ess(eta.reshape(4,-1),method='tail')))
    print(name, result['nuts']['passed'],result['nuts']['rhat'],flush=True)
    (DATA/(name+'.json')).write_text(json.dumps(result,allow_nan=False))

if __name__=='__main__':
    print(platform.platform(),platform.machine(),platform.python_version(),pm.__version__,az.__version__)
    for name in sys.argv[1:] or ["s0","s1","s4","s10"]:
        study(name)
