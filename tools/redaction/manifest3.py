import os, json, shutil, re
ROOT='./source-folder'
FOLDER_TYPE={'Business plan':'Business Plans','Expert opinion':'Expert Opinions','Personal statement':'Personal Statements','Petition letter':'Petition Letters','Proposes Endeavor Statement':'Proposed Endeavor Statements','RFE response':'RFE Documentation','Recommendation letter':'Recommendation Letters'}
items=[]; n=0
for folder in FOLDER_TYPE:
    for f in sorted(os.listdir(f'{ROOT}/{folder}')):
        ext=os.path.splitext(f)[1].lower()
        if ext not in ('.pdf','.docx'): continue
        n+=1; sid=f'{n:02d}'
        shutil.copy(f'{ROOT}/{folder}/{f}', f'src/{sid}{ext}')
        items.append(dict(sid=sid, rel=f'{folder}/{f}', ext=ext, doctype=FOLDER_TYPE[folder]))
json.dump(items,open('manifest.json','w'),indent=1,ensure_ascii=False); print(len(items),'documents')
