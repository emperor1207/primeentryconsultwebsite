import sys, json, time, warnings; warnings.filterwarnings('ignore')
sys.path.insert(0,'.'); import engine3
m=json.load(open('./manifest.json')); a,b=int(sys.argv[1]),int(sys.argv[2]); t0=time.time(); res={}
for it in m[a:b]:
    if time.time()-t0>235: print('time budget; stopped before',it['sid']); break
    if __import__('os').path.exists(f"./out/{it['sid']}/cover.webp") and __import__('os').path.exists(f"./out/{it['sid']}/redacted.txt"): continue
    r=engine3.process(it,'./out'); res[it['sid']]=r; print(r,round(time.time()-t0),flush=True)
json.dump(res,open(f'./res_{a}.json','w'))
