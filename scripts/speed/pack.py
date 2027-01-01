"""把海岸線、河流、疆域的座標改成「和上一點差多少」的整數，檔案小一半，瀏覽器也解析得快。
site/data/{base,world,polities}.json 是原檔（別的腳本還在用）；網頁讀 site/data/p/*.json，由 unpack() 還原，數值不變。改了原檔要重跑。"""
import json, os
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../site/data/'); os.makedirs(S + 'p', exist_ok=True)
num = lambda v: isinstance(v, (int, float)) and not isinstance(v, bool)
def line(c): return len(c) > 1 and all(isinstance(q, list) and len(q) == 2 and num(q[0]) and num(q[1]) for q in c)
def pack(o, p):
    if isinstance(o, dict): return {k: pack(v, p) for k, v in o.items()}
    if isinstance(o, list):
        if line(o):
            r, x, y = [], 0, 0
            for a, b in o: X, Y = round(a * p), round(b * p); r += [X - x, Y - y]; x, y = X, Y
            return {'~': r}
        return [pack(v, p) for v in o]
    return o
def unpack(o, p):
    if isinstance(o, dict):
        if '~' in o:
            r, x, y = [], 0, 0
            for i in range(0, len(o['~']), 2): x += o['~'][i]; y += o['~'][i + 1]; r.append([x / p, y / p])
            return r
        return {k: unpack(v, p) for k, v in o.items()}
    return [unpack(v, p) for v in o] if isinstance(o, list) else o
for n in ('base', 'world', 'polities'):
    d = json.load(open(S + n + '.json')); p = next(p for p in (100, 1000, 10000) if unpack(pack(d, p), p) == d); t = json.dumps({'p': p, 'd': pack(d, p)}, ensure_ascii=False, separators=(',', ':')); open(f'{S}p/{n}.json', 'w').write(t); print(n, p, os.path.getsize(S + n + '.json') // 1024, '->', len(t.encode()) // 1024, 'KB')
