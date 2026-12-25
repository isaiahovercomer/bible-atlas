"""名稱沿革：site/data/names.json。人工選定，建置時核對：
- b：聖經裏的別名，附經節；名稱必須真的出現在該節的恢復本經文裏（只在本機核對，不輸出經文）。
- h：歷代名稱；名稱要在 Pleiades（CC BY 3.0）該地的名稱表裏找得到，找不到的列出來人工確認（OK）。
- m：今名。
用法：python3 -I scripts/names_hist.py <pleiades names.csv> <pleiades places.csv>；在 build_data.py 之後跑。"""
import collections, csv, glob, json, math, os, re, sys, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import OUT, RCV, SRC, jdump, jl

AS, EG, AM, GK, RO, AR, OT, PE = [('亞述', 'Assyrian'), ('埃及', 'Egyptian'), ('亞瑪拿書信（約主前 14 世紀）', 'Amarna letters, c. 14th century BC'), ('希臘化時期', 'Hellenistic'), ('羅馬時期', 'Roman'), ('阿拉伯文', 'Arabic'), ('鄂圖曼時期', 'Ottoman'), ('波斯', 'Persian')]
GR, BA, LA, BY = ('希臘文', 'Greek'), ('巴比倫', 'Babylonian'), ('拉丁文', 'Latin'), ('拜占庭時期', 'Byzantine')
# 地名: (b=[(別名, 英文, 經節)], h=[(名稱, 時期)], m=(今名中文, 英文))
H = {
 '耶路撒冷': ([('撒冷', 'Salem', 'Gen.14.18'), ('耶布斯', 'Jebus', 'Judg.19.10'), ('錫安', 'Zion', '2Sam.5.7'), ('大衛城', 'City of David', '2Sam.5.7'), ('亞利伊勒', 'Ariel', 'Isa.29.1')], [('Urusalim', AM), ('Ursalimmu', AS), ('Hierosolyma', GR), ('Aelia Capitolina', RO), ('Bait al-Maqdis', AR)], ('耶路撒冷', 'Jerusalem')),
 '伯特利': ([('路斯', 'Luz', 'Gen.28.19')], [('Bethela', GR)], ('拜廷', 'Beitin')),
 '希伯崙': ([('基列亞巴', 'Kiriath-arba', 'Josh.14.15'), ('幔利', 'Mamre', 'Gen.23.19')], [], ('希伯崙', 'Hebron / al-Khalil')),
 '伯利恆': ([('以法他', 'Ephrath', 'Gen.35.19')], [], ('伯利恆', 'Bethlehem')),
 '底璧': ([('基列西弗', 'Kiriath-sepher', 'Josh.15.15'), ('基列薩拿', 'Kiriath-sannah', 'Josh.15.49')], [], None),
 '基列耶琳': ([('基列巴力', 'Kiriath-baal', 'Josh.15.60'), ('巴拉', 'Baalah', 'Josh.15.9')], [], ('阿布高什附近', 'near Abu Ghosh')),
 '但': ([('拉億', 'Laish', 'Judg.18.29'), ('利善', 'Leshem', 'Josh.19.47')], [], ('但丘', 'Tel Dan')),
 '耶利哥': ([('棕樹城', 'city of palm trees', 'Deut.34.3')], [('Hierichō', GR), ('ar-Riḥā', AR)], ('耶利哥', 'Jericho / Ariha')),
 '黑門山': ([('西連', 'Sirion', 'Deut.3.9'), ('示尼珥', 'Senir', 'Deut.3.9')], [], ('謝赫山', 'Jabal al-Shaykh')),
 '瑣珥': ([('比拉', 'Bela', 'Gen.14.2')], [], None),
 '加低斯': ([('安密巴', 'En-mishpat', 'Gen.14.7'), ('加低斯巴尼亞', 'Kadesh-barnea', 'Num.32.8')], [], None),
 '隱基底': ([('哈洗遜他瑪', 'Hazazon-tamar', '2Chr.20.2')], [], ('恩戈地', 'Ein Gedi')),
 '加利利海': ([('基尼烈湖', 'Sea of Chinnereth', 'Num.34.11'), ('革尼撒勒湖', 'Lake of Gennesaret', 'Luke.5.1'), ('提比哩亞海', 'Sea of Tiberias', 'John.6.1')], [], ('加利利海', 'Sea of Galilee / Kinneret')),
 '鹽海': ([('亞拉巴海', 'Sea of the Arabah', 'Deut.3.17'), ('東海', 'eastern sea', 'Ezek.47.18')], [('Asphaltitis Limne', GR)], ('死海', 'Dead Sea')),
 '西乃山': ([('何烈山', 'Mount Horeb', 'Exod.33.6')], [], None),
 '巴比倫': ([('巴別', 'Babel', 'Gen.11.9')], [('Bābili', BA), ('Babylon', LA)], ('希拉附近（伊拉克）', 'near Hillah, Iraq')),
 '埃及': ([('含地', 'land of Ham', 'Ps.105.23')], [], ('埃及', 'Egypt')),
 '歌珊': ([('蘭塞', 'Rameses', 'Gen.47.11')], [], None),
 '拉巴': ([], [('Bīt-Ammāna', AS), ('Philadelpheia', GK)], ('安曼', 'Amman')),
 '示劍': ([], [], ('納布盧斯', 'Nablus')),
 '撒瑪利亞': ([], [('Sebaste', RO)], ('塞巴斯蒂亞', 'Sebastia')),
 '該撒利亞': ([], [('Stratonos Pyrgos', GK), ('Kaisareia', RO)], ('凱撒利亞', 'Caesarea')),
 '多利買': ([('亞柯', 'Acco', 'Judg.1.31')], [('Akka', AM), ('Ptolemais', GK)], ('阿卡', 'Acre / Akko')),
 '伯善': ([], [('Skythopolis', GK)], ('貝特謝安', 'Beit She’an')),
 '該撒利亞腓立比': ([], [('Paneas', GK)], ('巴尼亞斯', 'Banias')),
 '安提阿': ([], [('Antiocheia epi Daphnē', GK), ('Theoupolis', BY), ('Anṭākiya', AR)], ('安塔基亞（土耳其）', 'Antakya, Turkey')),
 '以弗所': ([], [('Arsinoeia', GK), ('Ephesus', RO), ('Aya Soluḳ', OT)], ('塞爾丘克（土耳其）', 'Selçuk, Turkey')),
 '大馬色': ([], [('Dimašqa', AS), ('Demetrias', GK)], ('大馬士革', 'Damascus')),
 '哈馬': ([], [('Hammatti', AS), ('Epiphaneia', GK)], ('哈馬（敘利亞）', 'Hama, Syria')),
 '書珊': ([], [('Šušan', BA), ('Çušā', PE), ('Sousa', GR), ('Seleukeia', GK)], ('舒什（伊朗）', 'Shush, Iran')),
 '尼尼微': ([], [('Ninuwā', AS), ('Nȋnos', GR)], ('摩蘇爾（伊拉克）', 'Mosul, Iraq')),
 '推羅': ([], [('Ṣurru', AS), ('Tyros', GR)], ('蘇爾（黎巴嫩）', 'Tyre / Sour, Lebanon')),
 '西頓': ([], [('Ṣidūnu', AS), ('Ṣaidā', AR)], ('賽達（黎巴嫩）', 'Sidon / Saida, Lebanon')),
 '迦薩': ([], [('Hazzatu', AS), ('Gaza', GR)], ('加薩', 'Gaza')),
 '亞實突': ([('亞鎖都', 'Azotus', 'Acts.8.40')], [('Asdūdu', AS), ('Azotos', GK)], ('阿什杜德', 'Ashdod')),
 '亞實基倫': ([], [('Ašqalūna', AS), ('Askalon', GR)], ('阿什克隆', 'Ashkelon')),
 '約帕': ([], [('Yapu', AS), ('Ioppe', GR)], ('雅法', 'Jaffa')),
 '羅德': ([('呂大', 'Lydda', 'Acts.9.32')], [('Diospolis', RO)], ('洛德', 'Lod')),
 '挪弗': ([('摩弗', 'Memphis', 'Hos.9.6')], [('Memphis', GR)], ('米特拉希納（埃及）', 'Mit Rahina, Egypt')),
 '挪': ([('挪亞們', 'No-amon', 'Nah.3.8')], [('Thebai', GR), ('Diospolis Megale', GK)], ('路克索（埃及）', 'Luxor, Egypt')),
 '安城': ([], [('Heliopolis', GR)], ('開羅東北', 'north-eastern Cairo')),
 '瑣安': ([], [('Tanis', GR)], ('桑哈傑爾（埃及）', 'San el-Hagar, Egypt')),
 '哈蘭': ([], [('Harrānu', AS), ('Carrhae', RO)], ('哈蘭（土耳其）', 'Harran, Turkey')),
 '迦基米施': ([], [('Europos', GK)], ('傑拉布魯斯（敘利亞邊界）', 'Jarabulus, Syrian border')),
 '達莫': ([], [('Palmyra', RO)], ('帕米拉（敘利亞）', 'Palmyra, Syria')),
 '迦百農': ([], [('Kefar Nahum', RO)], ('塔勒胡姆', 'Tell Hum')),
 '以馬忤斯': ([], [('Nikopolis', RO)], None),
 '伯拉河': ([('大河', 'the River', 'Josh.24.2')], [('Purattu', BA), ('Euphrates', GR), ('al-Furāt', AR)], ('幼發拉底河', 'Euphrates')),
 '希底結': ([], [('Idiqlat', BA), ('Tigris', GR)], ('底格里斯河', 'Tigris')),
 '士每拿': ([], [('Smyrna', GR)], ('伊茲密爾（土耳其）', 'İzmir, Turkey')),
 '別迦摩': ([], [('Pergamon', GR)], ('貝爾加馬（土耳其）', 'Bergama, Turkey')),
 '推雅推喇': ([], [('Thyateira', GR)], ('阿克希薩爾（土耳其）', 'Akhisar, Turkey')),
 '撒狄': ([], [('Sardeis', GR)], ('薩爾特（土耳其）', 'Sart, Turkey')),
 '非拉鐵非': ([], [('Philadelpheia', GR)], ('阿拉謝希爾（土耳其）', 'Alaşehir, Turkey')),
 '老底嘉': ([], [('Diospolis', GK), ('Laodikeia', GK)], ('代尼茲利附近（土耳其）', 'near Denizli, Turkey')),
 '帖撒羅尼迦': ([], [('Therme', GR), ('Thessalonike', GK)], ('塞薩洛尼基（希臘）', 'Thessaloniki, Greece')),
 '腓立比': ([], [('Krenides', GR), ('Philippi', RO)], ('腓立比遺址（希臘）', 'Philippi, Greece')),
 '庇哩亞': ([], [('Beroia', GR)], ('韋里亞（希臘）', 'Veria, Greece')),
 '尼亞波利': ([], [('Neapolis', GR)], ('卡瓦拉（希臘）', 'Kavala, Greece')),
 '以哥念': ([], [('Ikonion', GR)], ('科尼亞（土耳其）', 'Konya, Turkey')),
 '大數': ([], [('Tarsos', GR)], ('塔爾蘇斯（土耳其）', 'Tarsus, Turkey')),
 '居比路': ([], [('Kypros', GR)], ('塞浦路斯', 'Cyprus')),
 '革哩底': ([], [('Krete', GR)], ('克里特島（希臘）', 'Crete, Greece')),
 '羅馬': ([], [('Roma', LA)], ('羅馬（義大利）', 'Rome, Italy')),
}
OK = {'該撒利亞': {'Kaisareia'}, '哈蘭': {'Harrānu'}, '伯拉河': {'Purattu', 'Euphrates', 'al-Furāt'}, '希底結': {'Idiqlat', 'Tigris'}, '老底嘉': {'Laodikeia'}, '帖撒羅尼迦': {'Thessalonike'}, '居比路': {'Kypros'}, '革哩底': {'Krete'}}                        # 地名: {名稱} 已人工確認、Pleiades 拼法不同或沒有收的

P = [p for p in json.load(open(os.path.join(OUT, 'places.json'), encoding='utf-8')) if not p.get('h')]
A = {x['id']: x for x in jl(os.path.join(SRC, 'openbible-geocoding', 'data', 'ancient.jsonl'))}
norm = lambda s: re.sub('[^a-z]', '', unicodedata.normalize('NFD', (s or '').lower().replace('ph', 'f').replace('k', 'c').replace('ou', 'u')).encode('ascii', 'ignore').decode())
rd = lambda f: csv.DictReader(open(f, encoding='utf-8-sig'))
N = collections.defaultdict(list)
for r in rd(sys.argv[1]):
    N[r['place_id']].append(r)
XY = []
for r in rd(sys.argv[2]):
    try:
        XY.append((float(r['representative_latitude']), float(r['representative_longitude']), r['id'], r['title']))
    except ValueError:
        pass


def verse(ref):
    b, c, v = ref.split('.')
    d = json.load(open(os.path.join(RCV, 'rcv-zh', b, c + '.json'), encoding='utf-8'))
    return next(x['text'] for x in d['verses'] if x['n'] == int(v))


if __name__ == '__main__':
    out, bad = {}, []
    for zh, (b, h, m) in H.items():
        c = [p for p in P if p.get('zh') == zh]
        if not c:
            bad.append(('no place', zh)); continue
        c.sort(key=lambda p: -p['n']); p = c[0]
        names = {}
        for la, lo, pid, title in XY:
            if abs(la - p['y']) < .3 and abs(lo - p['x']) < .35 or p['t'] in 'wr' and abs(la - p['y']) < 5 and abs(lo - p['x']) < 6:
                for x in N[pid]:
                    names.setdefault(norm(x['romanized_form_1'] or x['title']), pid)
                for t in re.split('[/,]', title):
                    names.setdefault(norm(t), pid)
        for n, _ in h:
            if norm(n) not in names and n not in OK.get(zh, ()):
                bad.append(('pleiades?', zh, n, [k for k in names if k[:3] == norm(n)[:3]][:6]))
        for a, _, ref in b:
            if a not in verse(ref):
                bad.append(('verse?', zh, a, ref, verse(ref)))
        e = {'b': b, 'h': [[n, *t] for n, t in h], 'm': m}
        out[p['id']] = e
        for a, en, ref in b:                       # the other name is often a place of its own on the map
            for q in P:
                i = (A[q['id']]['identifications'] or [{}])[0]
                if q.get('zh') == a and 'another name for' in i.get('description', '') and i['id'] == p['id'] and q['id'] not in out:
                    out[q['id']] = p['id']
    print('\n'.join(map(str, bad)))
    print('places', len(out), 'own', sum(isinstance(v, dict) for v in out.values()), jdump(out, os.path.join(OUT, 'names.json')))
