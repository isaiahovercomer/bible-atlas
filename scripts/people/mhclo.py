"""把 MakeHuman 社羣的 CC0 衣物（.mhclo＋.obj＋貼圖）轉成 ara3d 讀得懂的 pack，放進烘焙用的 data/。
素材：static.makehumancommunity.org/assets/assetpacks（suits02、bodyparts05、skins01／02，皆 CC0），先解壓到 /tmp/mh/<包名>/。"""
import gzip, json, os, re, struct, sys, glob
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
D = '/tmp/ara/w/data'; SRC = '/tmp/cand/ara3d-data/package/assets'; MH = '/tmp/mh'
cat = json.load(open(f'{SRC}/catalog.json'))
def conv(folder, id, kind, tex=1024, mat=None, scale=1):
    d = glob.glob(f'{MH}/*/clothes/{folder}')[0]; clo = open(glob.glob(d + '/*.mhclo')[0], errors='ignore').read().split('\n'); info = {}; refs = []; wts = []; offs = []; dele = []; sec = None
    for ln in clo:
        t = ln.split()
        if not t or t[0].startswith('#'): continue
        if t[0] == 'verts': sec = 'v'; continue
        if t[0] == 'delete_verts': sec = 'd'; continue
        if sec == 'v' and re.match(r'^-?\d', t[0]):
            if len(t) == 1: refs += [int(t[0])] * 3; wts += [1, 0, 0]; offs += [0, 0, 0]
            else: refs += [int(x) for x in t[:3]]; wts += [float(x) for x in t[3:6]]; offs += [float(x) for x in t[6:9]] if len(t) > 6 else [0, 0, 0]
        elif sec == 'd' and re.match(r'^\d', t[0]):
            i = 0
            while i < len(t):
                if i + 2 < len(t) and t[i + 1] == '-': dele += list(range(int(t[i]), int(t[i + 2]) + 1)); i += 3
                else: dele.append(int(t[i])); i += 1
        else: info.setdefault(t[0], t[1:])
    sizes = []; fv = []; fu = []; uv = []
    for ln in open(d + '/' + ' '.join(info['obj_file'])):
        t = ln.split()
        if not t: continue
        if t[0] == 'vt': uv += [float(t[1]), float(t[2])]
        elif t[0] == 'f':
            q = [x.split('/') for x in t[1:]]
            for tri in ([q] if len(q) <= 4 else [[q[0], q[i], q[i + 1]] for i in range(1, len(q) - 1)]): sizes.append(len(tri)); fv += [int(x[0]) - 1 for x in tri]; fu += [int(x[1]) - 1 for x in tri]
    m = {'name': id, 'color': '#ffffff', 'roughness': .9, 'metalness': 0, 'alpha': 'opaque', 'doubleSided': True}; m.update(mat or {}); mh = open(glob.glob(d + '/*.mhmat')[0]).read()
    df = re.search(r'^diffuseTexture\s+(.+)$', mh, re.M); nm = re.search(r'^normalmapTexture\s+(.+)$', mh, re.M)
    for k, q in (('diffuse', df), ('normal', nm)):
        if not q: continue
        im = Image.open(d + '/' + q.group(1).strip()); al = im.mode in ('RGBA', 'LA', 'P') and im.convert('RGBA').getchannel('A').getextrema()[0] < 250; im = im.convert('RGBA' if al else 'RGB'); im.thumbnail((tex, tex), Image.LANCZOS); f = f'{id}{"_normal" if k == "normal" else ""}.{"png" if al else "jpg"}'; im.save(f'{D}/textures/{f}', quality=92); m[k] = f
    sc = [[int(info[a + '_scale'][0]), int(info[a + '_scale'][1]), float(info[a + '_scale'][2])] for a in 'xyz'] if 'x_scale' in info else None
    arr = [('refs', 'Uint32Array', 'I', refs), ('weights', 'Float32Array', 'f', wts), ('offsets', 'Float32Array', 'f', offs), ('faceSizes', 'Uint8Array', 'B', sizes), ('faceVerts', 'Uint32Array', 'I', fv), ('faceUVs', 'Uint32Array', 'I', fu), ('uvs', 'Float32Array', 'f', uv), ('deleteVerts', 'Uint32Array', 'I', [] if folder == 'donitz_monk_robe' else sorted(set(dele)))      # 長袍的不用：露多少由 dress.js 決定
        ]
    body = b''; al = []
    for n, ty, c, v in arr: body += b'\0' * (-len(body) % 4); al.append({'name': n, 'type': ty, 'offset': len(body), 'length': len(v)}); body += struct.pack(f'<{len(v)}{c}', *v)
    h = json.dumps({'meta': {'id': id, 'kind': kind, 'zDepth': int(info.get('z_depth', ['60'])[0]), 'scale': sc, 'material': m, 'vertexCount': len(refs) // 3}, 'arrays': al}).encode(); h += b' ' * (-(8 + len(h)) % 4)
    open(f'{D}/proxies/{kind}_{id}.pack', 'wb').write(gzip.compress(b'MHP1' + struct.pack('<I', len(h)) + h + body))
    cat[{'outfit': 'outfits', 'hat': 'hats', 'hair': 'hair'}[kind]].append({'id': id, 'name': id, 'tags': [], 'file': f'proxies/{kind}_{id}.pack', 'material': m, 'thumb': ''}); print(id, kind, len(refs) // 3, 'verts', len(sizes), 'faces', sc, m.get('diffuse'), m.get('normal'))
def skin(name, id, pack):
    d = f'{MH}/{pack}/skins/{name}'; mh = open(glob.glob(d + '/*.mhmat')[0]).read(); f = d + '/' + re.search(r'^diffuseTexture\s+(.+)$', mh, re.M).group(1).strip(); im = Image.open(f).convert('RGB'); im.thumbnail((2048, 2048), Image.LANCZOS); im.save(f'{D}/textures/skin_{id}.jpg', quality=93)
    cat['skins'].append({'id': id, 'name': id, 'tags': [], 'material': {'name': id, 'color': '#ffffff', 'roughness': .55, 'metalness': 0, 'alpha': 'opaque', 'doubleSided': False, 'diffuse': f'skin_{id}.jpg', 'bare': f'skin_{id}.jpg'}, 'thumb': ''}); print('skin', id, im.size)
if __name__ == '__main__':
    conv('donitz_monk_robe', 'monk_robe', 'outfit'); hb = {'alpha': 'mask', 'roughness': .7}
    for a, b in (('donitz_monk_robe_hood', 'monk_hood'), ('donitz_monk_robe_hood_down', 'monk_hood_down'), ('donitz_monk_robe_hood_off', 'monk_hood_off')): conv(a, b, 'hat')
    conv('rehmanpolanski_viking_tunic', 'viking_tunic', 'outfit')
    for a, b in (('grinsegold_beard_sigmund_wip', 'beard_sigmund'), ('rehmanpolanski_beard_viking', 'beard_viking'), ('rehmanpolanski_moustache_viking', 'mous_viking'), ('wdg_scruffy_beard', 'beard_scruffy'), ('culturalibre_faun_beard', 'beard_faun')): conv(a, b, 'hat', mat=hb)
    for n, i, p in (('jartur69_old_slavic_male_with_genitals_and_beard', 'x', 0),) if 0 else (): skin(n, i, p)
    json.dump(cat, open(f'{D}/catalog.json', 'w'))
