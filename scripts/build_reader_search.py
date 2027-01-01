#!/usr/bin/env python3
"""產生僅供本機 D1 匯入的搜尋索引 SQL。"""
import argparse, gzip, json, unicodedata
from pathlib import Path
from build_reader_index import trad
ROOT=Path(__file__).resolve().parents[1]
BASE=Path('/tmp/cod33-reader-tmp').resolve()
def quote(s): return "'"+str(s).replace("'","''")+"'"
def main():
 p=argparse.ArgumentParser();p.add_argument('--output',default=str(BASE/'reader-search.sql'));p.add_argument('--limit',type=int);a=p.parse_args();dest=Path(a.output).resolve()
 if not dest.is_relative_to(BASE): p.error('輸出必須位於 /tmp/cod33-reader-tmp')
 dest.parent.mkdir(parents=True,exist_ok=True); mapping={}
 for c in ('nee','lee'):
  data=json.loads((ROOT/'site/data'/f'reader-{c}.json').read_text())
  for b in data['books'].values():
   for ch in b['chapters']:
    if ch['id']: mapping.setdefault(ch['id'],[]).append((b['id'],b['title'],ch['title']))
 rank={aid:i for i,aid in enumerate(mapping)}
 count=rows=chars=0
 with dest.open('w',encoding='utf8') as out:
  out.write('DELETE FROM reader_search_fts;\nDELETE FROM reader_search_paragraphs;\n')
  for c in ('nee','lee'):
   for src in sorted((Path('/workspace/nee-lee-content')/c).glob('*.json.gz'), key=lambda path: (rank.get(path.name[:-8], len(rank)), path.name)):
    if a.limit is not None and count>=a.limit: break
    try:
     with gzip.open(src,'rt',encoding='utf8') as f: article=json.load(f)
     aid=article['id']; books=mapping.get(aid,[])
     if not books: continue
     count+=1
     for i,para in enumerate(article.get('paragraphs',[])):
      text=trad(para.get('text') or '');chars+=len(text)
      if not text: continue
      norm=unicodedata.normalize('NFKC',text).lower(); tokens=' '.join(sorted({'u'+format(ord(ch),'x') for ch in norm if ch.isalnum()}))
      for bid,bt,at in books:
       rows+=1; vals=','.join([str(rows),quote(aid),quote(bid),quote(bt),quote(at),str(i),quote(text),quote(norm)])
       out.write('INSERT INTO reader_search_paragraphs VALUES('+vals+');\n')
       out.write('INSERT INTO reader_search_fts(rowid,tokens) VALUES('+str(rows)+','+quote(tokens)+');\n')
    except (OSError,ValueError,KeyError,TypeError): print('略過',src.name)
 print(f'文章 {count} 篇，段落 {rows} 筆，字數 {chars}，平均每篇 {chars/max(count,1):.0f} 字；SQL：{dest}')
if __name__=='__main__':main()
