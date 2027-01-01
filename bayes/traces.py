"""Thin for display only. Inference summaries use all retained draws."""
from pathlib import Path
import numpy as np
import json

base=Path(__file__).resolve().parent
out={}
for file in sorted((base/'raw').glob('*.npz')):
    d=np.load(file)
    trace=d['chains'][:,:,0]
    assert trace.shape==(4,1000)
    out[file.stem]=dict(chains=trace[:,::5].round(6).tolist())
    for k in ('advi0','advi1','fullrank_advi0','fullrank_advi1'):
        out[file.stem][k]=d[k].reshape(150,100).mean(axis=1).round(6).tolist()
assert len(out)==4
(base.parent/'data/traces.json').write_text(json.dumps(out,allow_nan=False))
