#!/usr/bin/env python3
"""統計語意搜尋切塊；預設不呼叫任何服務。"""
import argparse, gzip, json, os, hashlib, urllib.request, re
from pathlib import Path
from build_reader_index import trad

def chunks(paragraphs, target=400):
 current=[];size=0;start=0
 for i,p in enumerate(paragraphs):
  text=trad(p.get('text') or '')
  if not text: continue
  if current and size+len(text)>target:
   yield start,i-1,' '.join(current);current=[];size=0
  if not current:start=i
  current.append(text);size+=len(text)
 if current:yield start,len(paragraphs)-1,' '.join(current)
def main():
 p=argparse.ArgumentParser();p.add_argument('--limit',type=int);p.add_argument('--upload',action='store_true',help='明確啟用遠端嵌入與上傳');p.add_argument('--index');a=p.parse_args()
 mapping={}
 if a.upload:
  account=os.environ.get('CLOUDFLARE_ACCOUNT_ID','');secret=os.environ.get('CLOUDFLARE_API_TOKEN','')
  if not re.fullmatch(r'[a-fA-F0-9]{32}',account) or not re.fullmatch(r'[a-z0-9-]{1,63}',a.index or '') or not secret:p.error('需設定帳號、權杖及 --index')
  for collection in ('nee','lee'):
   data=json.loads((Path(__file__).resolve().parents[1]/'site/data'/f'reader-{collection}.json').read_text())
   for book in data['books'].values():
    for ch in book['chapters']:
     if ch['id']:mapping.setdefault(ch['id'],[]).append((book['id'],book['title'],ch['title']))
  base=f'https://api.cloudflare.com/client/v4/accounts/{account}'
  def post(path,body,ctype):
   req=urllib.request.Request(base+path,data=body,headers={'Authorization':'Bearer '+secret,'Content-Type':ctype},method='POST')
   with urllib.request.urlopen(req,timeout=60) as response: result=json.load(response)
   if not result.get('success'):raise RuntimeError('遠端請求失敗')
   return result['result']
 n=blocks=chars=0
 for collection in ('nee','lee'):
  for src in sorted((Path('/workspace/nee-lee-content')/collection).glob('*.json.gz')):
   if a.limit is not None and n>=a.limit: break
   try:
    with gzip.open(src,'rt',encoding='utf8') as f:data=json.load(f)
    cs=list(chunks(data.get('paragraphs',[])));n+=1;blocks+=len(cs);chars+=sum(len(t) for _,_,t in cs)
    if a.upload:
     aid=data['id']
     for start,end,text in cs:
      books=mapping.get(aid,[])
      if not books:continue
      response=post('/ai/run/@cf/baai/bge-m3',json.dumps({'text':[text]}).encode(),'application/json');vector=response['data'][0]
      if len(vector)!=1024:raise RuntimeError('嵌入維度不正確')
      vectors=[]
      for bid,bt,at in books:
       ident=hashlib.sha256(f'{aid}:{bid}:{start}:{end}'.encode()).hexdigest()
       vectors.append(json.dumps({'id':ident,'values':vector,'metadata':{'article_id':aid,'book_id':bid,'book_title':bt,'article_title':at,'start':start,'end':end}},ensure_ascii=False))
      post('/vectorize/v2/indexes/'+a.index+'/upsert',('\n'.join(vectors)+'\n').encode(),'application/x-ndjson')
   except (OSError,ValueError,TypeError):print('略過',src.name)
 print(f'文章 {n} 篇，字數 {chars}，每篇平均 {chars/max(n,1):.0f} 字，切塊 {blocks}，每篇平均 {blocks/max(n,1):.2f} 塊；'+('已送出遠端服務。' if a.upload else '僅統計，沒有呼叫遠端服務。'))
if __name__=='__main__':main()
