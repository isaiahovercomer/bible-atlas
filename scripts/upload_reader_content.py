#!/usr/bin/env python3
"""將本機來源轉為閱讀格式並上傳至本機 R2。"""
import argparse, gzip, hashlib, json, subprocess
from pathlib import Path
from build_reader_index import trad

def main():
    p=argparse.ArgumentParser(); p.add_argument('--persist-to',default='/tmp/cod33-reader-tmp/persist'); p.add_argument('--temp-dir',default='/tmp/cod33-reader-tmp/content'); p.add_argument('--limit',type=int); p.add_argument('--wrangler',default='/home/box/.npm/_npx/32026684e21afda6/node_modules/.bin/wrangler'); a=p.parse_args()
    tmp=Path(a.temp_dir).resolve(); persist=Path(a.persist_to).resolve()
    if not tmp.is_relative_to('/tmp/cod33-reader-tmp') or not persist.is_relative_to('/tmp/cod33-reader-tmp'): p.error('暫存及持久化目錄必須位於 /tmp/cod33-reader-tmp')
    tmp.mkdir(parents=True,exist_ok=True); persist.mkdir(parents=True,exist_ok=True)
    stamp=tmp/'uploaded.json'; done=json.loads(stamp.read_text()) if stamp.exists() else {}; count=0
    for collection in ('nee','lee'):
        for src in sorted((Path('/workspace/nee-lee-content')/collection).glob('*.json.gz')):
            if a.limit is not None and count>=a.limit: return
            try:
                with gzip.open(src,'rt',encoding='utf8') as f: data=json.load(f)
                aid=data['id']
                if not __import__('re').fullmatch(r'\d+-\d+(?:_\d+)?-\d+',aid): continue
                def convert(x):
                    if isinstance(x,str): return trad(x)
                    if isinstance(x,list): return [convert(v) for v in x]
                    if isinstance(x,dict): return {k:convert(v) if k not in ('id','url','book_id','collection','type') else v for k,v in x.items()}
                    return x
                result=json.dumps(convert(data),ensure_ascii=False,separators=(',',':')).encode(); digest=hashlib.sha256(result).hexdigest(); key=f'content/{collection}/{aid}.json'; marker=str(persist)+':'+key
                if done.get(marker)==digest: continue
                dest=tmp/'article.json'; dest.write_bytes(result)
                subprocess.run([a.wrangler,'r2','object','put','bible-timemap-reader-content/'+key,'--local','--persist-to',str(persist),'--file',str(dest),'--content-type','application/json'],check=True,stdout=subprocess.DEVNULL,cwd='/tmp/wrangler-run-cod33')
                done[marker]=digest; stamp.write_text(json.dumps(done)); count+=1
            except (OSError, ValueError, KeyError) as e: print('略過',src.name,type(e).__name__)
    print('已上傳',count,'篇')
if __name__=='__main__': main()
