"""倪柝聲、李常受文集的書目，和依信息的講時講地補上的行程。先跑 build_lives.py，再跑這一支。
來源：scripts/library/catalog.json（書名、篇題、年月日、地點、語言，都是目錄上的事實；信息的內文不收，全文連到官方閱讀網站）。
輸出：site/data/lives.json（軌跡加上逐次的行程和全部書目）、site/data/books.json（書目）、site/data/bk/*.json（各年的篇題）。"""
import json, os, re, datetime
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); J = lambda p: json.load(open(f'{R}/{p}')); C, L = J('scripts/library/catalog.json'), J('scripts/library/lives_base.json')
MON = 'January February March April May June July August September October November December'.split()
PL = {k: {'zh': z, 'en': e, 'x': x, 'y': y} for k, z, e, x, y in [tuple(int(0) if 0 else v for v in (a[0], a[1], a[2], float(a[3]), float(a[4]))) for a in (l.split('|') for l in '''kaohsiung|高雄|Kaohsiung|120.31|22.62
tainan|臺南|Tainan|120.21|22.99
chiayi|嘉義|Chiayi|120.45|23.48
hualien|花蓮|Hualien|121.60|23.98
baguio|碧瑤|Baguio|120.59|16.41
kualalumpur|吉隆坡|Kuala Lumpur|101.69|3.14
jakarta|雅加達|Jakarta|106.85|-6.21
irvine|爾灣|Irvine|-117.83|33.68
berkeley|柏克萊|Berkeley|-122.27|37.87
sandiego|聖地牙哥|San Diego|-117.16|32.72
dallas|達拉斯|Dallas|-96.80|32.78
houston|休士頓|Houston|-95.37|29.76
vancouver|溫哥華|Vancouver|-123.12|49.28
sanjose|聖荷西|San Jose|-121.89|37.34
boston|波士頓|Boston|-71.06|42.36
newton|牛頓市|Newton, Massachusetts|-71.21|42.34
cerritos|喜瑞都|Cerritos|-118.06|33.86
denver|丹佛|Denver|-104.99|39.74
tyler|泰勒|Tyler, Texas|-95.30|32.35
longbeach|長堤|Long Beach|-118.19|33.77
huntingtonbeach|杭庭頓灘|Huntington Beach|-118.00|33.66
albuquerque|阿布奎克|Albuquerque|-106.65|35.08
austin|奧斯汀|Austin|-97.74|30.27
philadelphia|費城|Philadelphia|-75.17|39.95
highpoint|高點市|High Point, North Carolina|-80.01|35.96
akron|亞克朗|Akron|-81.52|41.08
spokane|斯波堪|Spokane|-117.43|47.66
costamesa|科斯塔梅薩|Costa Mesa|-117.92|33.64
pittsburgh|匹茲堡|Pittsburgh|-79.996|40.44
erie|伊利|Erie, Pennsylvania|-80.09|42.13
oklahomacity|奧克拉荷馬市|Oklahoma City|-97.52|35.47
sangabriel|聖蓋博|San Gabriel|-118.11|34.10
reston|瑞士頓|Reston, Virginia|-77.36|38.96
reseda|瑞西達|Reseda|-118.54|34.20
eugene|尤金|Eugene, Oregon|-123.09|44.05
salem|賽倫|Salem, Oregon|-123.04|44.94
portland|波特蘭|Portland, Oregon|-122.68|45.52
bigbear|大熊湖|Big Bear Lake|-116.91|34.24
plainview|普萊恩維尤|Plainview, Texas|-101.71|34.18
warren|瓦倫|Warren, Ohio|-80.82|41.24
dinuba|迪紐巴|Dinuba|-119.39|36.54
waco|維口|Waco|-97.15|31.55
mesa|梅薩|Mesa, Arizona|-111.83|33.42
yorbalinda|約伯林達|Yorba Linda|-117.81|33.89
neworleans|紐奧良|New Orleans|-90.07|29.95
blackpool|黑池|Blackpool|-3.05|53.82
fullerton|富樂頓|Fullerton|-117.92|33.87
washingtondc|華府|Washington, D.C.|-77.04|38.91
tulare|圖萊里|Tulare|-119.35|36.21
bellevue|貝爾優|Bellevue, Washington|-122.20|47.61
losaltos|洛斯阿爾託斯|Los Altos|-122.11|37.39
alhambra|阿罕布拉|Alhambra|-118.13|34.10
montereypark|蒙特利公園|Monterey Park|-118.12|34.06
sanbernardino|聖伯納迪諾|San Bernardino|-117.29|34.11
toledo|託利多|Toledo, Ohio|-83.54|41.65'''.split('\n'))]}
for k, v in PL.items(): L['places'].setdefault(k, v)
P = L['places']; miss = {p for q in C['lee'] for p in q['p']} - set(P); print('沒有座標', miss)
for q in C['lee']: q['p'] = [p for p in q['p'] if p in P]

# 目錄上篇題裏有「說明」二字的，整理時當成說明頁略過了；照來源目錄（107.149.135.93/books）補回。書 | 接在哪一篇後（空的放最前）| 篇題（* 開頭是分段標題）
for l in '''63201-3|第十六章　聖靈在信徒身上的工作㈡|第十七章　幾句慰問和說明的話
63201-3|第二十二章　基督家譜的拾遺|第二十三章　幾句說明
63203-2||原書說明
66402-3|第八章　使徒行傳的真實意義|*卷二說明
66402-3|第二十三章　提多書和腓利門書中召會生活的實行|*卷三說明
66402-3|第三十一章　約翰書信中神聖的交通以及猶大書中為信仰的爭辯|*卷四說明
66601-12||第一章　祭司體系的意義與說明
60002-1|第五章　工作中的四個重點|第六章　在遠東之恢復的說明—一九四五年至一九五五年'''.split('\n'):
    i, a, t = l.split('|'); ch = next(q['ch'] for q in C['lee'] if q['id'] == i); assert t.lstrip('*') not in [c if isinstance(c, str) else c[1] for c in ch], t
    ch.insert(ch.index(a) + 1 if a else 0, ['', t[1:]] if t[0] == '*' else t)
# ---------- 書 ----------
B = []; CH = {}; URL = {}                                                     # URL：來源目錄上那一冊的目錄頁
YC = 'http://107.149.135.93/books/'
def yr(g): m = re.match(r'(\d{4})(?:-(\d{4}))?', g); return (int(m[1]), int(m[2] or m[1])) if m else None
def when(a, b, zh):
    if not a: return ''
    f = lambda d, y=1: (f'{d[0]} 年' if y else '') + (f' {d[1]} 月' if d[1] else '') + (f' {d[2]} 日' if d[2] else '') if zh else ' '.join(x for x in [(MON[d[1] - 1] if d[1] else ''), (str(d[2]) + (',' if y else '') if d[2] else ''), str(d[0]) if y else ''] if x)
    if not b or b == a: return f(a).strip()
    if zh: return (f(a) + '至 ' + (f(b).strip() if b[0] != a[0] else (f'{b[1]} 月 {b[2]} 日' if b[1] != a[1] and b[2] else f'{b[1]} 月' if b[1] != a[1] and b[1] else f'{b[2]} 日' if b[2] else f(b).strip()))).strip()
    return f(a, b[0] != a[0]) + ' to ' + f(b)
for q in C['lee']:
    y = yr(q['g']); ds = [tuple(d) for d in q.get('ds', [])]; ds = [d for d in ds if not y or y[0] - 1 <= d[0] <= y[1] + 1]
    if len(ds) > 1 and tuple(k or 0 for k in ds[-1]) < tuple(k or 0 for k in ds[0]): ds = ds[:1]
    a = ds[0] if ds else (y[0], None, None) if y and y[0] == y[1] else None; b = ds[-1] if len(ds) > 1 else None
    g = q['g'] if y else {'聖經筆記與詩歌': '1998', '信函與拾遺': '1999'}[q['g']]
    B.append({'id': q['id'], 'w': 'lee', 'g': g, 'v': q['v'], 'zh': q['zh'], 'en': q['en'], 'a': a, 'b': b, 'p': q['p'], 'l': q.get('lang', ''), 'n': sum(isinstance(c, str) for c in q['ch']), **({'q': 1} if q.get('vague') or not ds else {})}); CH.setdefault(g, {})[q['id']] = q['ch']
    URL[q['id']] = YC + 'menu.php?id=%s&sub=%s' % tuple(q['id'].split('-'))
# 倪柝聲文集：冊|部分|中文|英文|起年|迄年|地
NEE = '''1-1|0|靈修指微|The Christian Life and Warfare|1922|1927|
1-2|*|十字架的道|The Word of the Cross|1923|1927|
1-3|0|基督徒報（卷一）|The Christian (1)|1925|1926|
1-4|0|基督徒報（卷二）|The Christian (2)|1925|1927|
1-5|0|基督徒報（卷三）|The Christian (3)|1925|1927|
1-6|0|基督徒報（卷四）|The Christian (4)|1925|1927|
1-7|0|基督徒報（卷五）|The Christian (5)|1925|1927|
1-8|0|復興報（卷一）|The Present Testimony (1)|1928|1934|shanghai
1-9|0|復興報（卷二）|The Present Testimony (2)|1928|1934|shanghai
1-10|0|復興報（卷三）|The Present Testimony (3)|1928|1934|shanghai
1-11|0|復興報（卷四）|The Present Testimony (4)|1928|1934|shanghai
1-12|*|屬靈人（上冊）|The Spiritual Man (1)|1928||
1-13|*|屬靈人（中冊）|The Spiritual Man (2)|1928||
1-14|*|屬靈人（下冊）|The Spiritual Man (3)|1928||
1-15|0|馬太福音查經記錄|Study on Matthew|||
1-16|0|啟示錄的研究|Study on Revelation|||
1-17|0|講經記錄（卷一）|Notes on Scriptural Messages (1)|1930|1932|shanghai
1-18|0|講經記錄（卷二）|Notes on Scriptural Messages (2)|1930|1934|shanghai
1-19|0|講經記錄（卷三）|Notes on Scriptural Messages (3)|1930|1934|shanghai
1-20|0|福音問題|Questions on the Gospel|||
2-1|0|復刊基督徒報|The Christian (reissued)|1934|1936|shanghai
2-2|0|聚會的生活|The Assembly Life|1934||
2-2|1|教會禱告的職事|The Prayer Ministry of the Church|||
2-3|0|歌中的歌|The Song of Songs|1935||hangzhou
2-3|1|詩歌|Hymns|||
2-4|0|得勝的生命|The Overcoming Life|1935||shanghai
2-5|0|通問彙刊（卷一）|Collection of Newsletters (1)|1933|1934|shanghai
2-6|0|通問彙刊（卷二）|Collection of Newsletters (2)|1934|1935|shanghai
2-6|1|倪柝聲弟兄三次公開的見證|Watchman Nee’s Testimony|1936||gulangyu
2-7|*|正常的基督徒信仰|The Normal Christian Faith|1936||
2-8|0|神的福音（卷一）|The Gospel of God (1)|1937||shanghai
2-9|0|神的福音（卷二）|The Gospel of God (2)|1937||shanghai
2-10|0|工作的再思|The Normal Christian Church Life|1937||shanghai,hankou
2-11|0|敞開的門（卷一）|The Open Door (1)|1937|1938|hankou
2-12|0|敞開的門（卷二）|The Open Door (2)|1938|1939|
2-13|0|正常的基督徒生活|The Normal Christian Life|1938|1939|europe
2-14|0|榮耀的教會|The Glorious Church|1939|1942|shanghai
2-15|0|亞伯拉罕以撒雅各的神|The God of Abraham, Isaac, and Jacob|1940||shanghai
2-16|*|中心的信息|The Central Messages|||
2-17|0|一般的信息（卷一）|General Messages (1)|||
2-18|0|一般的信息（卷二）|General Messages (2)|||
2-19|0|坐行站|Sit, Walk, Stand|1938|1939|europe
2-19|1|不要愛世界|Love Not the World|1938|1939|
2-20|0|這人將來如何|What Shall This Man Do?|1938|1939|
2-21|0|福州信息及談話記錄|Messages and Fellowship in Foochow|1934||fuzhou
2-21|1|泉州得勝聚會及談話記錄|The Overcomer Conference in Chuenchow|1935||quanzhou
2-21|2|談話記錄|Records of Fellowship|||
2-22|0|廈門聚會及談話記錄|The Conference in Amoy|1936||xiamen
2-22|1|福州聚會及談話記錄|The Conference in Foochow|1936||fuzhou
2-23|0|廣州信息記錄|Messages in Canton|1937||guangzhou
2-23|1|新加坡信息記錄|Messages in Singapore|1937||singapore
2-23|2|檳城信息記錄|Messages in Penang|1938||penang
2-23|3|上海信息記錄（一九三八年）|Messages in Shanghai, 1938|1938||shanghai
2-24|0|神永遠的計劃|God’s Eternal Plan|||
2-24|1|基督的奧秘特會|The Conference on the Mystery of Christ|1939||shanghai
2-24|2|中週聚會信息記錄|Midweek Messages, 1939|1939||shanghai
2-24+2-25|3+0|一九四〇年聚會信息及談話記錄|Messages and Fellowship, 1940|1940||shanghai
2-25|1|一九四一年聚會信息及談話記錄|Messages and Fellowship, 1941|1941||shanghai
2-26|0|一九三八至一九四二年其他信息記錄|Other Messages, 1938–1942|1938|1942|
3-1|0|教會的正統|The Orthodoxy of the Church|1945||chongqing
3-1|1+2|權柄與順服|Authority and Submission|1948||guling
3-2+3-3+3-4|*+0+0|初信造就|Messages for Building Up New Believers|1948||guling
3-5|0|教會的事務|Church Affairs|1948||guling
3-6|0|主工人的性格|The Character of the Lord’s Worker|1948||guling
3-7|0|神話語的職事|The Ministry of God’s Word|1948||guling
3-8|0|讀經之路|How to Study the Bible|||
3-8|1|人的破碎與靈的出來|The Breaking of the Outer Man and the Release of the Spirit|1948||guling
3-9|0|執事報|The Ministers|1948||
3-9+3-10|1+0|復刊敞開的門|The Open Door (reissued)|||
3-10|1|復刊復興報|The Present Testimony (reissued)|||
3-11|0|倪柝聲恢復職事過程中信息記錄|The Resumption of Watchman Nee’s Ministry|1948||shanghai
3-12|0|屬靈的判定與判定的實例|Spiritual Judgment and Examples of Judgment|1948||guling
3-13|0|鼓嶺訓練記錄（卷一）|Miscellaneous Records of the Kuling Training (1)|1948||guling
3-14|0|鼓嶺訓練記錄（卷二）|Miscellaneous Records of the Kuling Training (2)|1948|1949|guling
3-15|0|港穗同工談話記錄|Fellowship with the Co-workers in Canton and Hong Kong|1949||guangzhou,hongkong
3-15+3-16|1+0|香港聚會及談話記錄|Meetings and Fellowship in Hong Kong|1950||hongkong'''
SETS = {'1': '1922-1934', '2': '1934-1942', '3': '1942-1951'}; OFFV = {'1': 0, '2': 20, '3': 46}
for l in NEE.split('\n'):
    v, part, zh, en, a, b, p = l.split('|'); ch = []
    for vv, pp in zip(v.split('+'), part.split('+') if '+' in v else [part]):
        T = C['nee'][vv]; ks = range(len(T)) if pp == '*' else [int(k) for k in pp.split('+')]
        for k in ks: ch += ([['', T[k][0]]] if pp == '*' and T[k][0] else []) + T[k][1]
    s, n = v.split('+')[0].split('-'); i = f'n{s}{int(n):02d}' + ('' if part in '0*' else part[0]); g = SETS[s]; assert i not in CH.setdefault(g, {}), i; assert all(k in P for k in p.split(',') if k), p
    B.append({'id': i, 'w': 'nee', 'g': g, 'v': int(n) + OFFV[s], 'zh': zh, 'en': en, 'a': (int(a), None, None) if a else None, 'b': (int(b), None, None) if b else None, 'p': [k for k in p.split(',') if k], 'l': '', 'n': sum(isinstance(c, str) for c in ch), **({} if a else {'q': 1})}); CH[g][i] = [c if isinstance(c, str) else c for c in ch]; URL[i] = YC + f'menu.php?id=5068{s}&sub={int(n)}'

# 幾本常讀的書，用自己的話寫一句它講甚麼
NOTE = {k: (a, b) for k, a, b in (l.split('|') for l in '''靈修指微|講信徒怎樣跟隨主：認識十字架，分辨靈與魂，學習屬靈的爭戰。|On following the Lord: knowing the cross, telling spirit from soul, and learning spiritual warfare.
屬靈人（上冊）|從聖經分辨人的靈、魂、體，再論肉體和魂怎樣受對付。|Distinguishes spirit, soul, and body from the Scriptures, then treats the dealing with the flesh and the soul.
屬靈人（中冊）|專論人的靈：靈的感覺、直覺、交通與良心，並怎樣隨從靈而行。|On the human spirit: its sense, intuition, fellowship, and conscience, and how to walk by it.
屬靈人（下冊）|論心思、意志和身體怎樣得更新、受管治，為主所用。|On how the mind, the will, and the body are renewed, governed, and used by the Lord.
聚會的生活|論基督徒的聚集：權柄、交通、執事，以及怎樣一同聚會。|On the assembling of Christians: authority, fellowship, ministry, and how to meet.
歌中的歌|把雅歌讀作信徒追求主、與主聯合的歷程。|Reads the Song of Songs as the course of a believer’s seeking after the Lord and union with Him.
得勝的生命|講得勝不是靠自己努力，乃是基督作人的生命。|Victory is not one’s own effort but Christ as one’s life.
工作的再思|從使徒行傳看工作與地方召會的分別，和同工的原則。|From Acts: the difference between the work and the local churches, and the principles for the workers.
神的福音（卷一）|從罪、恩典、神的義講起，說明人怎樣得救。|Begins from sin, grace, and God’s righteousness to show how man is saved.
正常的基督徒生活|以羅馬書為主，講血、十字架、復活和那靈裏的生活。|Mainly from Romans: the blood, the cross, resurrection, and life in the Spirit.
榮耀的教會|用聖經裏的四個女人，看召會在神計劃中的地位和得勝者。|Uses four women in the Bible to show the church in God’s plan, and the overcomers.
亞伯拉罕以撒雅各的神|從三位列祖的經歷，看神怎樣得着祂的子民。|From the experience of the three patriarchs, how God gains His people.
坐行站|以弗所書的三個字：坐在基督裏、行事配得過、站住抵擋。|Three words from Ephesians: sit in Christ, walk worthily, stand against the enemy.
教會的正統|從啟示錄二、三章的七封書信，看召會歷代的情形。|From the seven epistles in Revelation 2 and 3, the condition of the church through the ages.
權柄與順服|講神的權柄、怎樣順服，以及代表權柄的人該有的功課。|On God’s authority, submission, and the lessons of those who represent authority.
初信造就|為初信的人安排的一套課程，立基督徒生活的根基。|A course of lessons for new believers, laying the foundation of the Christian life.
主工人的性格|論作主工的人該有的性格：會聽、愛人、受苦的心志、殷勤等。|The character needed in the Lord’s worker: listening, loving, a mind to suffer, diligence, and more.
神話語的職事|論人怎樣成為神話語的執事：話語、啟示、思想與靈的用處。|How a man becomes a minister of God’s word: speech, revelation, thought, and the use of the spirit.
讀經之路|講讀經的人該有的豫備，和實用的讀經方法。|The preparation of the reader and practical ways to study the Bible.
人的破碎與靈的出來|講外面的人被破碎，裏面的靈才能出來供應人。|The outer man must be broken for the spirit within to be released to supply others.
生命的認識|分題說明甚麼是生命，生命的感覺、律和長大。|Explains topic by topic what life is, its sense, its law, and its growth.
生命的經歷|把屬靈生命的經歷分成幾個階段，一課一課講怎樣操練。|Sets out the experience of spiritual life in stages, lesson by lesson.
神的經綸|從提摩太前書看神的經綸：三一神分賜到人的靈裏。|From 1 Timothy: God’s economy, the Triune God dispensed into man’s spirit.
包羅萬有的基督|以美地豫表基督，看祂各方面的豐富和怎樣得着祂。|The good land as a type of Christ: His riches and how to possess Him.'''.split('\n'))}

# ---------- 接到軌跡的書目 ----------
nz = lambda s: re.sub(r'[^\u4e00-\u9fffA-Za-z]', '', s); ne = lambda s: re.sub(r'[^a-z0-9]', '', s.lower().replace('the ', '')); used = set()
HAND = {'福州的信息與談話': ['n2210', 'n221'], '泉州得勝聚會': ['n2211'], '廈門特會': ['n222'], '福州特會': ['n2221'], '屬靈人': ['n112', 'n113', 'n114'], '講經記錄': ['n117', 'n118', 'n119'], '講經記錄（單篇）': ['n117'], '神的福音': ['n208', 'n209'], '廣州的信息': ['n223'], '新加坡特會': ['n2231'], '檳城的信息': ['n2232'], '敞開的門': ['n211', 'n212'], '基督奧祕的特會': ['n2241'], '聖潔沒有瑕疵': ['n214'], '一九三九年上海的信息': ['n2242'], '一九四〇年上海的信息': ['n2243'], '恢復職事的上海特會': ['n311'], '鼓嶺訓練記錄（第一期）': ['n313', 'n314'], 'Concerning Our Missions（《工作的再思》英文本）': ['n210'], '福州的談話': ['n311']}
ids = {q['id'] for q in B}
for w in L['works']:
    c = [q for q in B if q['w'] == w['w'] and (nz(q['zh']) == nz(w['zh']) or (w.get('en') and ne(q['en']) == ne(w['en'])))]; c = [q for q in c if q['a'] and abs(q['a'][0] - w['y']) <= 2] or c; k = [q['id'] for q in c] or [i for i in HAND.get(w['zh'], []) if i in ids]
    if k: w['b'] = k; used |= set(k)
SRC = lambda g, w: ('N' if w == 'nee' else 'L') + g
# 原來沒有年分、軌跡上漏掉的書。查得到年分的放進那一年：書 | 起 | 迄 | 約 | 說明 | 英文說明。年月取自來源目錄（各期的日期、標題、或 catalog.json 的 ds）
DATED = {i: (tuple(map(int, a.split('-'))), tuple(map(int, b.split('-'))) if b else None, int(c), z, e) for i, a, b, c, z, e in (l.split('|') for l in '''n3091|1950-6|1951-4|0|各期 1950 年 6 月至 1951 年 4 月|Issues dated June 1950 to April 1951
n3101|1951-1|1951-4|0|各期 1951 年 1 月至 4 月|Issues dated January to April 1951
60104-3|1961||0|標題寫明一九六一年|The title gives 1961
65002-6|1954||1|約 1954 年：目錄所記年分（和這一冊所記的 1950 至 1951 年不合）|c. 1954: the year recorded in the catalog (outside the 1950–1951 span of this volume)
65003-4|1954||1|約 1954 年：目錄所記年分（和這一冊所記的 1950 至 1951 年不合）|c. 1954: the year recorded in the catalog (outside the 1950–1951 span of this volume)
65003-5|1965||1|約 1965 年：目錄所記年分（和這一冊所記的 1950 至 1951 年不合）|c. 1965: the year recorded in the catalog (outside the 1950–1951 span of this volume)'''.split('\n'))}
# 沒有單一年代的，放在軌跡頁另外的「合輯」區
KIND = {**{i: '合輯' for i in 'n2031 n216 n217 n218 n2212 63203-2 63203-3 63203-4 63204-1 63204-2 63204-3 60101-1 60102-1 60103-1 60001-2 60001-3 60003-39'.split()}, **{i: '日期沒有查明' for i in 'n115 n116 n120 n2021 n224 n308 66103-2 67342-1 69475-15 60003-40'.split()}}
BEN = {'60104-3': 'Part Three: Supplement of Eighty-seven Hymns (1961)'}
SETN = {'1922-1934': ('第一輯', 'set 1'), '1934-1942': ('第二輯', 'set 2'), '1942-1951': ('第三輯', 'set 3')}
def vol(q):                                                                   # 所在冊次：李常受文集 1932至1949 年 第 3 冊
    g = {'1998': ('聖經筆記與詩歌', 'Bible Notes and Hymns'), '1999': ('信函與拾遺', 'Letters and Miscellaneous')}.get(q['g'], (q['g'].replace('-', '至') + ' 年', q['g'].replace('-', '–')))
    if q['w'] == 'nee': s = SETN[q['g']]; return f'倪柝聲文集 {s[0]}（{g[0]}）第 {q["v"]} 冊', f'Collected Works of Watchman Nee, {s[1]} ({g[1]}), vol. {q["v"]}'
    return f'李常受文集 {g[0]} 第 {q["v"]} 冊', f'Collected Works of Witness Lee, {g[1]}, vol. {q["v"]}'
for q in B:
    if q['id'] in BEN and not q['en']: q['en'] = BEN[q['id']]
    if q['id'] in DATED or q['id'] in KIND:
        z, e = vol(q); L['src']['Y' + q['id']] = [f'《{z.split(" ", 1)[0]}》{z.split(" ", 1)[1]}目錄（來源目錄）', f'{e}, contents (source catalog)', URL[q['id']]]
    if q['id'] in DATED:
        a, b, c, z, e = DATED[q['id']]; assert not q['a'] and q['id'] not in used, q['id']; q['a'] = a + (None,) * (3 - len(a)); q['b'] = b and b + (None,) * (3 - len(b))
        if c: q['q'] = 1; assert [a[0], None, None] in C['lee'][[k['id'] for k in C['lee']].index(q['id'])]['ds'], q['id']   # 和目錄所記的年分對得上
        else: q.pop('q', None)
for q in B:
    k = SRC(q['g'], q['w'])
    if k not in L['src']:
        n, e = ('倪柝聲文集', 'The Collected Works of Watchman Nee') if q['w'] == 'nee' else ('李常受文集', 'The Collected Works of Witness Lee'); t = {'1998': ('聖經筆記與詩歌', 'Bible Notes and Hymns'), '1999': ('信函與拾遺', 'Miscellaneous')}.get(q['g'], (q['g'].replace('-', '至') + ' 年', q['g']))
        L['src'][k] = [f'《{n}》{t[0]}（官方目錄）', f'{e}, {t[1]} (official contents)', f'https://www.ministrybooks.org/books/?t={"CWWN" if q["w"] == "nee" else "CWWL"}#{q["g"]}']
    if q['id'] in used or not q['a']: continue
    a, b = q['a'], q['b']; us = {'taipei', 'hongkong', 'manila', 'taichung', 'kaohsiung', 'baguio', 'singapore'}
    w = {'w': q['w'], 'y': a[0], 'm': a[1], 'd': a[2], 'zh': q['zh'], 'en': q['en'], 'p': q['p'], 'l': q['l'] or ('zh' if q['w'] == 'nee' or a[0] < 1960 or set(q['p']) & us else 'en' if q['p'] else ''), 'ls': 1 if q['l'] else 0, 's': [k], 'k': 'b', 'b': [q['id']]}
    if b and b != a: w['n'], w['ne'] = when(a, b, 1), when(a, b, 0)
    if q['id'] in DATED: w['n'], w['ne'] = DATED[q['id']][3:]; w['s'].append('Y' + q['id'])
    L['works'].append({k: v for k, v in w.items() if v not in (None, '', []) or k in ('l', 'ls')})
L['works'].sort(key=lambda q: (q['y'], q.get('m') or 13, q.get('d') or 0))
placed = {i for w in L['works'] for i in w.get('b', [])}; assert not placed & set(KIND), placed & set(KIND)
assert {q['id'] for q in B if q['id'] not in placed} == set(KIND), {q['id'] for q in B if q['id'] not in placed} ^ set(KIND)   # 兩套文集的每一種，不是在某一年，就是在合輯區
L['collections'] = [{'w': q['w'], 'zh': q['zh'], 'en': q['en'], 'b': [q['id']], 's': [SRC(q['g'], q['w']), 'Y' + q['id']], 'kind': KIND[q['id']], 'note': vol(q)[0], 'ne': vol(q)[1]} for q in sorted((q for q in B if q['id'] in KIND), key=lambda q: (q['w'] == 'lee', q['g'], q['v']))]
EN = {'生命的認識': 'The Knowledge of Life', '召會的三方面之三：召會的組織': 'Three Aspects of the Church, Book 3: The Organization of the Church', '保羅書信中的靈': 'The Spirit in the Epistles'}
for w in L['works']:
    if not w.get('en'): w['en'] = EN.get(w['zh'], w['zh'])
for i, w in enumerate(L['works']): w['i'] = i

# ---------- 逐次的行程：有年月日、只有一處的信息，把那些天放進李弟兄的行程 ----------
D0 = datetime.date(1950, 2, 1); D1 = datetime.date(1997, 6, 9); N = (D1 - D0).days + 1; day = [None] * N; FR = lambda d: d.year + (d.month - 1) / 12 + (d.day - 1) / 372
IT = []
for q in B:
    if q['w'] != 'lee' or q.get('q') or len(q['p']) != 1 or not q['a'][2] or (q['b'] and not q['b'][2]): continue
    a = datetime.date(*q['a']); b = datetime.date(*(q['b'] or q['a'])); n = (b - a).days
    if a < D0 or b > D1 or n < 0 or n > 130: continue
    IT.append((n, a, b, q))
for n, a, b, q in sorted(IT, key=lambda k: -k[0]):
    for i in range((a - D0).days, (b - D0).days + 1): day[i] = (q['p'][0], q)
base = [None] * N                                                             # 原來一大段一大段的住處
for q in L['lee']:
    for i in range(N):
        t = FR(D0 + datetime.timedelta(i))
        if q['a'] <= t < q['b'] or (q is L['lee'][-1] and t >= q['a']): base[i] = q
# 同一處的兩次相隔不到三週，中間又沒有別處的記載：算同一趟
last = None
for i in range(N):
    if day[i]:
        if last is not None and 1 < i - last <= 21 and day[last][0] == day[i][0] and base[i] and day[i][0] != base[i]['p']:
            for j in range(last + 1, i): day[j] = (day[i][0], None)
        last = i
new = []; i = 0
while i < N:
    b = base[i]; p = day[i][0] if day[i] else None
    if p is None or (b and p == b['p']):                                      # 在住處
        j = i
        while j < N and base[j] is b and not (day[j] and b and day[j][0] != b['p']): j += 1
        if b and (j - i >= 5 or i == 0 or not new or new[-1]['c']): new.append({**b, 'a': FR(D0 + datetime.timedelta(i)), 'b': FR(D0 + datetime.timedelta(j)), 'c': 1})
        i = j; continue
    j = i; qs = []
    while j < N and day[j] and day[j][0] == p:
        q = day[j][1]
        if q and q not in qs: qs.append(q)
        j += 1
    t = qs[0]; more = len(qs) - 1; en = t['en'] or t['zh']
    new.append({'a': FR(D0 + datetime.timedelta(i)), 'b': FR(D0 + datetime.timedelta(j)), 'p': p, 'c': 0, **dict(zip(('n', 'ne'), (lambda A, Z: (when(A, Z, 1), when(A, Z, 0)))(*[(d.year, d.month, d.day) for d in (D0 + datetime.timedelta(i), D0 + datetime.timedelta(j - 1))]))), 'zh': f'到{P[p]["zh"]}釋放《{t["zh"]}》' + (f'等 {more + 1} 個系列' if more else ''), 'en': f'In {P[p]["en"]}: {en}' + (f' and {more} more' if more else ''), 's': sorted({SRC(q['g'], 'lee') for q in qs})}); i = j
cut = FR(D0); keep = []
for q in L['lee']:
    if q['b'] <= cut: keep.append(q)
    elif q['a'] < cut: keep.append({**q, 'b': cut})
seen = {}
for q in new:                                                                 # 回到住處的那幾段，說明寫短一點
    k = q['zh']
    if q['c'] and k in seen: q['zh'], q['en'] = f'回到{P[q["p"]]["zh"]}一帶盡職', f'Back in and around {P[q["p"]]["en"]}'
    seen[k] = 1
L['lee'] = [{**q, 'a': round(q['a'], 4), 'b': round(q['b'], 4)} for q in keep + new if q['b'] - q['a'] > .0005]
near = lambda a, b: a == b
for a, b in zip(L['lee'], L['lee'][1:]): assert a['a'] < a['b'] <= b['a'] + 1e-3, (a, b)
T = lambda q: {k: v for k, v in q.items() if v not in (None, '', [])}
json.dump(L, open(R + '/site/data/lives.json', 'w'), ensure_ascii=False, separators=(',', ':'))
# 單行本在官方網站上的那一頁（有的話）
U = {}
for w in L['works']:
    for k in w.get('s', []):
        u = L['src'][k][2]
        if 'xid=' in u and len(w.get('b', [])) == 1: U.setdefault(w['b'][0], u)
for q in B:
    if q['id'] in U: q['u'] = U[q['id']]
    if q['zh'] in NOTE: q['t'] = list(NOTE[q['zh']])
for q in B:
    q['a'] = [k for k in q['a'] or [] if k]; q['b'] = [k for k in q['b'] or [] if k]
B.sort(key=lambda q: (q['w'] == 'lee', q['g'], q['v'])); json.dump({'places': {k: [v['zh'], v['en']] for k, v in P.items()}, 'books': [T(q) for q in B]}, open(R + '/site/data/books.json', 'w'), ensure_ascii=False, separators=(',', ':'))
os.makedirs(R + '/site/data/bk', exist_ok=True)
for g, d in CH.items(): json.dump(d, open(f'{R}/site/data/bk/{g}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('書', len(B), '李', sum(q['w'] == 'lee' for q in B), '篇題', sum(q['n'] for q in B), '軌跡書目', len(L['works']), '李弟兄行程', len(L['lee']), '段；地點', len(P))
print({f: os.path.getsize(R + '/site/data/' + f) >> 10 for f in ('lives.json', 'books.json')}, 'KB；篇題共', sum(os.path.getsize(f'{R}/site/data/bk/{g}.json') for g in CH) >> 10, 'KB')
