import sys, os, re, json, math, collections
sys.path.insert(0,'.')
import pymupdf, engine
from PIL import Image, ImageDraw, ImageFont

def fnt(sz):
    for p in ['/usr/share/fonts/opentype/inter/Inter-SemiBold.otf','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        if os.path.exists(p): return ImageFont.truetype(p, sz)
    return ImageFont.load_default()

def watermark(img):
    """one simple diagonal line: PrimeEntry"""
    W,H=img.size; img=img.convert('RGBA')
    f=fnt(int(min(W,H)*0.17)); tw=int(f.getlength('PrimeEntry'))
    t=Image.new('RGBA',(tw+80,int(f.size*1.8)),(0,0,0,0)); ImageDraw.Draw(t).text((40,int(f.size*0.35)),'PrimeEntry',font=f,fill=(16,29,49,46))
    ang=math.degrees(math.atan2(H,W))*0.85
    t=t.rotate(ang,expand=True,resample=Image.BICUBIC)
    img.alpha_composite(t,((W-t.width)//2,(H-t.height)//2))
    return img.convert('RGB')

VISA=[('EB-2 NIW',r'EB-?2|national interest waiver|NIW'),('EB-1A',r'EB-?1A?|extraordinary ability'),('O-1A',r'O-?1A'),('O-1B',r'O-?1B'),('E-2',r'\bE-?2\b|treaty investor'),('L-1A',r'L-?1A'),('H-1B',r'H-?1B'),('TN',r'\bTN\b'),('F-1',r'\bF-?1\b')]
def visa_tag(text):
    sc={k:len(re.findall(p,text,re.I)) for k,p in VISA}; k=max(sc,key=sc.get)
    return k if sc[k]>=2 else None

EXTRA_PHRASES={'Kubus LLC Business Plan.pdf':[('red','sage')],'L1 Visa Excavation Business Plan.pdf':[('west','stone'),('west','stone','properties')]}

def process(item, outdir, dpi=110):
    sid=item['sid']; d=pymupdf.open(f'./pdf/{sid}.pdf')
    full='\n'.join(p.get_text() for p in d)
    tag=visa_tag(full[:60000])
    keep = 'L1 Visa Excavation' in item['rel']          # "Company XYZ" plan: still redact names/addresses, but its images are stock art
    nred=0; terms=None
    if True:
        tokens,phrases,cases=engine.doc_terms(sid,item['rel'],full)
        phrases |= {tuple(p) for p in EXTRA_PHRASES.get(item['rel'].split('/')[-1],[])}
        terms=dict(tokens=sorted(tokens),phrases=[' '.join(p) for p in phrases])
        for pg in d: nred+=engine.redact_page(pg,tokens,phrases,blackout_images=not keep,all_images=True)
    os.makedirs(f'{outdir}/{sid}',exist_ok=True); files=[]
    for k,pg in enumerate(d,start=1):
        pix=pg.get_pixmap(dpi=dpi,alpha=False); im=Image.frombytes('RGB',(pix.width,pix.height),pix.samples); im=watermark(im)
        im.save(f'{outdir}/{sid}/page-{k:03d}.webp','webp',quality=58,method=5); files.append(f'page-{k:03d}.webp')
        if k==1:
            c=im.copy(); c.thumbnail((520,720)); c.save(f'{outdir}/{sid}/cover.webp','webp',quality=66,method=5)
    if terms: json.dump(terms,open(f'{outdir}/{sid}/terms.json','w'))
    open(f'{outdir}/{sid}/redacted.txt','w').write('\n\f\n'.join(p.get_text() for p in d))   # post-redaction text layer, for leak checks
    return dict(sid=sid,pages=len(files),nred=nred,tag=tag)
