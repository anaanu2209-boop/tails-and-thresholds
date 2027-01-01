import unittest
from itertools import product
from math import sqrt
from statistics import NormalDist
import json
from lab import run,OPTIONS
from server import app,ROUTES

def case(k,**kw):
    return run(k,tuple((a,str(b)) for a,b in kw.items()))

class ResearchTests(unittest.TestCase):
    def test_tail(self):
        for cut in OPTIONS['tails']['cut']:
            rows=case('tails',cut=cut)['rows']
            self.assertAlmostEqual(sum(x['mass'] for x in rows),1)
            for a,b in zip(rows,rows[1:]):
                self.assertLessEqual(a['reference'],b['reference']+1e-10)
        self.assertEqual(case('tails')['current']['mf_flip'],1)
        self.assertAlmostEqual(case('tails',count=10,cut=50)['current']['reference'],.5)
    def test_grid(self):
        for k in OPTIONS:
            opt=OPTIONS[k]
            for values in product(*opt.values()):
                result=case(k,**dict(zip(opt,values)))
                self.assertTrue(result['rows'])
                json.dumps(result,allow_nan=False)
            for q,code in [('unknown=1',400),('',200)]:
                app(dict(PATH_INFO='/api/'+k,REQUEST_METHOD='GET',QUERY_STRING=q),
                    lambda s,h:self.assertEqual(int(s[:3]),code))

    def test_boundaries(self):
        api = '/api/tails'
        for route in ROUTES:
            self.assertTrue(route in ('/', '/map') or route.startswith('/tails/'))
        for path,query,code in [(api,'',200),(api,'unknown=1',400),
                               (api,'count=bad',400),
                               (api,'count=1&count=1',400),
                               ('/health','',200),('/api/other','',404),
                               ('/other/poc','',404),('/../server.py','',404),
                               ('/app.js','',200),('/style.css','',200)]+[(p,'',200) for p in ROUTES]:
            app(dict(PATH_INFO=path,REQUEST_METHOD='GET',QUERY_STRING=query),
                lambda status,h:self.assertEqual(int(status[:3]),code))
