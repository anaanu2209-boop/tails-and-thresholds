"""Independent numerical checks for the bundled pilot."""
from pathlib import Path
import json
import numpy as np
from scipy.integrate import quad
from scipy.optimize import minimize
from scipy.special import expit,logit,roots_hermitenorm
from scipy.stats import norm,binom

BASE=Path(__file__).resolve().parent
DATA=BASE.parent/'data'
nodes,weights=roots_hermitenorm(100)
weights/=weights.sum()

def logpost(t,k):
    return k*t-20*np.logaddexp(0,t)-t*t/8

def reference(k):
    # Evaluate two tails separately and normalize. ±24 is 12 prior SDs.
    Z=quad(lambda t:np.exp(logpost(t,k)),-24,24,epsabs=1e-19)[0]
    def moment(a,p):
        return quad(lambda t:np.exp(logpost(t,k))/Z*(t-a)**p,-24,24,epsabs=1e-12)[0]
    m=moment(0,1)
    sd=np.sqrt(moment(m,2))
    return Z,m,sd,moment(m,3)/sd**3

def gaussian(k,shared):
    # Orthogonal logit coordinates: full Gaussian optimum has diagonal covariance.
    # For independent original coefficients the two logit variances must be equal.
    def fn(v):
        m=v[:2]
        s=np.exp(v[2:])*np.ones(2)
        x=m[:,None]+s[:,None]*nodes
        scores=(np.array([k,10])[:,None]-20*expit(x)-x/4)
        loss=-np.sum(logpost(x,np.array([k,10])[:,None])@weights+np.log(s))
        g=-1-s*((scores*nodes)@weights)
        return loss,np.r_[-scores@weights,g.sum() if shared else g]
    fit=minimize(fn,np.zeros(3 if shared else 4),jac=True,method='BFGS',tol=1e-9)
    assert np.linalg.norm(fit.jac)<2e-6,fit
    return (fit.x[0],np.exp(fit.x[2]))

def audit_counts():
    records=[]
    for k in range(21):
        Z,m,sd,skew=reference(k)
        mf=gaussian(k,True)
        fr=gaussian(k,False)
        rec=dict(count=k,Z=Z,mean=m,sd=sd,skew=skew,mf=mf,full=fr,tails={})
        for cut in [1,5,10,20,30,50]:
            t=logit(cut/100)
            ref=quad(lambda u:np.exp(logpost(u,k))/Z,t,24,epsabs=1e-13)[0]
            rec['tails'][cut]=[ref,norm.sf(t,*mf),norm.sf(t,*fr)]
        records.append(rec)
    assert abs(records[10]['skew'])<1e-8
    for a,b in zip(records,reversed(records)):
        assert abs(a['mean']+b['mean'])<1e-8
        assert abs(a['tails'][50][0]+b['tails'][50][0]-1)<1e-8
    (DATA/'logits.json').write_text(json.dumps(records,allow_nan=False))
    for k in (0,1,4,10):
        r=records[k]
        print('Count, skewness, 5% exceedance (quadrature, MF, full)',k,r['skew'],r['tails'][5])
    return records

if __name__=='__main__':
    audit_counts()
