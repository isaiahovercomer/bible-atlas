#!/usr/bin/env python3
"""只由公開目錄建立不含內文的閱讀索引。"""
import json, re
from pathlib import Path
from opencc import OpenCC
ROOT = Path(__file__).resolve().parents[1]
CC = OpenCC('s2tw')
def directional_li(s):
    s = re.sub(r'三一里', '三一裏', s)
    s = re.sub(r'在([^，。；：！？、\s]{1,12}?)里(?!路|程|外)', lambda m: m.group(0) if re.search(r'[千百萬亿億十數数公里]', m.group(1)) else '在' + m.group(1) + '裏', s)
    return s
def trad(s):
    s = CC.convert(s or '').replace('裡','裏').replace('什麼','甚麼').replace('吃','喫').replace('藉着','藉著').replace('因著','因着').replace('為著','為着')
    s = directional_li(s)
    return s.replace('甚麼是新約','什麼是新約').replace('基督徒的信仰是甚麼','基督徒的信仰是什麼')
def article(url):
    m = re.search(r'/books/(\d+-\d+(?:_\d+)?-\d+)$', url or '')
    return m.group(1) if m else None

def main():
    catalog=json.loads(Path('/workspace/nee-lee-catalog/catalog.json').read_text())
    books=json.loads((ROOT/'site/data/books.json').read_text())['books']
    entries={b['id']: {'id':b['id'], 'collection':b['w'], 'title':directional_li(b['zh']), 'chapters':[]} for b in books}
    for volume in catalog['nee']:
        ids=volume['site_ids'] or (['n302*'] if volume['key'] in ('3-3','3-4') else ['nee-3-16'])
        for i, part in enumerate(volume['parts']):
            # 權柄與順服上下編同屬一本；附錄歸前一本。
            target=ids[min(i, len(ids)-1)]
            if target not in entries: entries[target]={'id':target,'collection':'nee','title':trad(volume['label']),'chapters':[]}
            for ch in part['chapters']:
                aid=article(ch.get('url'))
                entries[target]['chapters'].append({'id':aid,'title':trad(ch.get('title_trad') or ch['title']), 'has_content':bool(aid)})
    for book in catalog['lee']:
        ent=entries.setdefault(book['id'],{'id':book['id'],'collection':'lee','title':trad(book.get('title_trad') or book['title']),'chapters':[]})
        for row in book['rows']:
            aid=article(row.get('url')) if row.get('kind')=='內容' else None
            ent['chapters'].append({'id':aid,'title':trad(row.get('title_trad') or row['title']), 'has_content':bool(aid)})
    for collection in ('nee', 'lee'):
        data = {'collection': collection, 'books': {bid: ent for bid, ent in entries.items() if ent['collection'] == collection}}
        (ROOT / f'site/data/reader-{collection}.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n')
    print('書目',len(entries),'篇目',sum(len(e['chapters']) for e in entries.values()),'文章',sum(c['has_content'] for e in entries.values() for c in e['chapters']))
if __name__=='__main__': main()
