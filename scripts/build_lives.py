"""倪柝聲、李常受的行蹤與釋放的信息 → site/data/lives.json。
行蹤依《倪柝聲—今時代神聖啟示的先見》第二、二十三、三十一至三十三章，和 core.json 已有出處的事件；信息依各書序言、《倪柝聲文集》各冊目錄。
查不到的不猜：年月只知大概的標 ~，中間沒有記載的留白；語言沒有明說、只從地點和時期推的，標「推定」。用法：python3 -I scripts/build_lives.py"""
import json, re, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); core = json.load(open(R + '/site/data/core.json')); PL = {p['id']: p for p in json.load(open(R + '/site/data/places.json'))}
B = 'https://bibleread.online/all-books-by-Watchman-Nee-and-Witness-Lee/'; SEER = B + 'book-watchman-neea-seer-of-the-divine-revelation-in-the-present-age-Witness-Lee-read-online/%d/'
CW = lambda s, v, n: B + f'book-collected-works-of-watchman-nee-the-set-{s}-vol-{v}-{n}-Watchman-Nee-read-online/'
SRC = {f's{n}': [f'《倪柝聲—今時代神聖啟示的先見》第{z}章（英文版）', f'Watchman Nee—A Seer of the Divine Revelation in the Present Age, ch. {n}', SEER % n] for n, z in ((2, '二'), (14, '十四'), (23, '二十三'), (24, '二十四'), (27, '二十七'), (31, '三十一'), (32, '三十二'), (33, '三十三'))}
SRC.update({'v17': ['《倪柝聲文集》第一輯第十七冊目錄（英文版）', 'The Collected Works of Watchman Nee, vol. 17, contents', CW(1, 17, 'notes-on-scriptural-messages-1')],
 **{f'v{v}': [f'《倪柝聲文集》第二輯第{z}冊（英文版）', f'The Collected Works of Watchman Nee, vol. {v}', CW(2, v, f'conferences-messages-and-fellowship-{k}')] for v, z, k in ((41, '四十一', 1), (42, '四十二', 2), (43, '四十三', 3), (44, '四十四', 4))},
 'v30': ['《倪柝聲文集》第二輯第三十冊英文版序（英文版）', 'The Collected Works of Watchman Nee, vol. 30, preface to the English edition', CW(2, 30, 'the-normal-christian-church-life') + '2/'],
 'v57': ['《倪柝聲文集》第三輯第五十七冊（英文版）', 'The Collected Works of Watchman Nee, vol. 57', CW(3, 57, 'the-resumption-of-watchman-nees-ministry')],
 'v59': ['《倪柝聲文集》第三輯第五十九冊（英文版）', 'The Collected Works of Watchman Nee, vol. 59', CW(3, 59, 'miscellaneous-records-of-the-kuling-training-1')], 'v60': ['《倪柝聲文集》第三輯第六十冊（英文版）', 'The Collected Works of Watchman Nee, vol. 60', CW(3, 60, 'miscellaneous-records-of-the-kuling-training-2')],
 'gen1': ['《創世記生命讀經》第一篇（英文版）', 'Life-study of Genesis, msg. 1', B + 'book-life-study-of-genesis-Witness-Lee-read-online/1/'], 'bll': ['Basic Lessons on Life 序言', 'Basic Lessons on Life, preface', B + 'book-basic-lessons-on-life-Witness-Lee-read-online/'], 'bls': ['Basic Lessons on Service 序言', 'Basic Lessons on Service, preface', B + 'book-basic-lessons-on-service-Witness-Lee-read-online/'],
 'test3': ['《倪柝聲弟兄三次公開的見證》', 'Watchman Nee’s Testimony (three testimonies, October 1936)', 'https://logos-rhema.com/books/5/5003']})
X = {'pagoda': ('羅星塔', 'Pagoda Anchorage', 119.46, 25.99), 'pingyang': ('平陽', 'Ping-Yang', 120.57, 27.66), 'guangzhou': ('廣州', 'Canton', 113.26, 23.13), 'northwest': ('綏遠、山西、陝西', 'Suiyuan, Shansi and Shensi', 111.65, 39.2), 'southwest': ('廣西、貴州、雲南', 'Kwangsi, Kweichow and Yunnan', 105.8, 25.6), 'changchun': ('長春', 'Ch’ang-ch’un', 125.32, 43.88), 'kulingjx': ('江西牯嶺', 'Kuling, Kiangsi', 115.98, 29.57), 'anhui': ('安徽', 'Anhwei', 117.28, 31.86), 'india': ('印度', 'India', 72.88, 19.08), 'europe': ('北歐、德國、瑞士', 'Scandinavia, Germany and Switzerland', 10.75, 59.91), 'fourprov': ('江、浙、贛、皖四省', 'Kiangsu, Chekiang, Kiangsi and Anhwei', 118.3, 29.7)}
used = {}
def pl(k):
    if k in X: z, e, x, y = X[k]; used[k] = {'zh': z, 'en': e, 'x': x, 'y': y}
    else: q = PL['h-' + k]; used[k] = {'zh': q['zh'], 'en': q['en'], 'x': q['x'], 'y': q['y']}
    return k
def D(s):
    q = s.split('-'); y = int(q[0]); m = int(q[1]) if len(q) > 1 else 1; d = int(q[2]) if len(q) > 2 else 1; return round(y + (m - 1) / 12 + (d - 1) / 365, 3)
# 起 | 迄 | 地 | 準不準（=：有年月；~：大概） | 中文 | 英文 | 出處。迄寫的是那個月結束（寫到月）
def rows(t):
    r = []
    for l in t.strip().split('\n'):
        a, b, p, c, z, e, s = [x.strip() for x in l.split('|')]; q = b.split('-'); end = D(b) + (1 / 12 if len(q) == 2 else 1 if len(q) == 1 else 0); r.append({'a': D(a), 'b': round(end, 3), 'p': pl(p), 'c': 1 if c == '~' else 0, 'zh': z, 'en': e, 's': s.split(',')})
    r.sort(key=lambda q: q['a'])
    for i in range(len(r) - 1):
        if r[i]['b'] > r[i + 1]['a'] > r[i]['a']: r[i]['b'] = r[i + 1]['a']
    return r
NEE = rows('''
1920-02|1921|fuzhou|=|在福州讀書；二月余慈度來佈道，四月二十九日得救|At school in Foochow; Dora Yu preaches there in February and he is saved on April 29|hist2,s2
1922|1924-10|fuzhou|~|在福州開始擘餅聚會，出版《復興報》，常到羅星塔和受恩教士那裏|The Lord’s table begins in Foochow; he publishes The Present Testimony and often visits M. E. Barber|hist2,testimony
1924-11|1925-05|sitiawan|=|到馬來亞實兆遠，那裏有了南洋第一處召會|To Sitiawan, Malaya, where the first local church in Southeast Asia is raised up|s23
1925-06|1926-02|pagoda|~|住在福州城外羅星塔，辦《基督徒報》|Living at Pagoda Anchorage outside Foochow, publishing The Christian|testimony,hist2
1926-03|1926-04|xiamen|=|在廈門、鼓浪嶼、漳州、同安作工約兩個月|About two months in Amoy, Kulangsu, Changchow and Tung-An|s23
1926-06|1926-08|anhui|~|夏天在安徽帶領復興聚會|Revival meetings in Anhwei during the summer|s23
1926-09|1926-10|xiamen|~|再到閩南，在廈門、同安設立聚會|South Fukien again; meetings established in Amoy and Tung-An|s23
1926-11|1926-12|nanjing|~|在南京幫助繙譯司可福聖經函授課程|In Nanking, helping translate the Scofield correspondence course|s23,s14
1927-01|1927-02|wuxi|=|在無錫鄉間寫《屬靈人》|In the country near Wusih, writing The Spiritual Man|s23
1927-03|1928-05|shanghai|=|到上海，後來定居；一九二八年二月第一次得勝聚會|To Shanghai, where he later settles; the first overcomer conference, February 1928|s23
1928-06|1928-08|kulingjx|~|夏天到江西牯嶺休養|Resting at Kuling, Kiangsi, during the summer|s23
1928-09|1930-06|shanghai|~|在上海；《屬靈人》三冊出版（一九二八年秋）|In Shanghai; the three volumes of The Spiritual Man are published, fall 1928|s27
1930-07|1930-07|kulingjx|=|再到江西牯嶺休養|Kuling, Kiangsi, again|s23
1930-08|1930-12|shanghai|~|在上海|In Shanghai|v17
1931-01|1931-01|shantou|=|到汕頭、揭陽，月底回上海|Swatow and Chieh-Yang, returning to Shanghai at the end of the month|s23
1931-02|1931-02|shanghai|=|在上海|In Shanghai|v17
1931-03|1931-03|japan|=|到日本一週|One week in Japan|s23
1931-04|1932-02|shanghai|~|在上海；九月第二次得勝聚會（這一年也到過北平）|In Shanghai; the second overcomer conference in September (he also visited Peking this year)|v17,s31,s23
1932-03|1932-04-10|jinan|=|在濟南對齊魯大學學生講道，作工十一天|Tsinan: speaking at Chi-Loo University, eleven days|s23
1932-04-11|1932-05|shanghai|~|在上海|In Shanghai|s23
1932-06|1932-07|yantai|=|到煙臺講道約一週，又到黃縣浸信會神學院；在李常受家裏住兩三天，是兩人第一次見面|About a week in Chefoo, then the Baptist seminary at Hwang-Hsien; two or three days in Witness Lee’s home, their first meeting|s23,s31
1932-08|1933-03|shanghai|~|在上海；十一月為八位弟兄會訪客開特別聚會|In Shanghai; a special conference in November with eight Brethren visitors|s24
1933-04|1933-04|yantai|=|經濟南到煙臺，在李常受家裏住約十天|By way of Tsinan to Chefoo, about ten days in Witness Lee’s home|s23,s31
1933-06-20|1933-07-20|london|=|經法國到倫敦，訪問弟兄會各聚會和史百克弟兄|By way of France to London, visiting the Brethren assemblies and T. Austin-Sparks|s23
1933-07-21|1933-08-10|newyork|~|經溫哥華、紐約，八月回國|Vancouver and New York, returning to China in August|s23
1933-08-11|1934-06|shanghai|=|在上海；十月起接待李常受同住約四個月，一月第三次得勝聚會|In Shanghai; from October Witness Lee is his guest for about four months; the third overcomer conference in January|s31,s32
1934-07|1934-08|fuzhou|=|回福州休息、講道|Resting and speaking in Foochow|s32,v41
1934-09|1934-09|shanghai|~|回上海|Back in Shanghai|s32
1934-10|1934-10|hangzhou|=|在杭州開第四次得勝聚會，會後結婚，李常受作伴郎|The fourth overcomer conference in Hangchow; he is married at its close, with Witness Lee as best man|s32
1934-11|1935-01|shanghai|~|在上海|In Shanghai|s32
1935-02|1935-04|southwest|~|到浙江、江西、湖南、廣西、貴州、雲南一帶|Through Chekiang, Kiangsi and Hunan to Kwangsi, Kweichow and Yunnan|s23,s32
1935-05|1935-06|hangzhou|~|在杭州西湖查讀雅歌兩三週|Two or three weeks at West Lake, Hangchow, studying the Song of Songs|s32
1935-07|1935-08|yantai|=|在煙臺李常受家裏住一個多月，講得勝的生命，帶進復興|Over a month in Witness Lee’s home in Chefoo; he speaks on the overcoming life and a revival follows|s32,s23
1935-09|1935-09|shanghai|=|回上海，特會講聖靈的澆灌|Shanghai: a conference on the outpouring of the Spirit|s24
1935-10|1935-10|gulangyu|=|在鼓浪嶼與同工有特會|A conference with the co-workers at Kulangsu|s23
1935-11|1935-11|quanzhou|=|泉州得勝聚會|The overcomer conference in Chuenchow|v41
1935-12|1935-12|shanghai|~|在上海|In Shanghai|s32
1936-01|1936-01|tianjin|=|到北平、天津，有一週特別聚會|Peking and Tientsin: a week of special meetings|s23,s32
1936-02|1936-04|shanghai|~|在上海|In Shanghai|s32
1936-05|1936-05|kaifeng|=|到河南開封向省府官員傳福音約一週|About a week in Kaifeng, Honan, preaching to provincial officials|s23,s32
1936-06|1936-09|shanghai|~|在上海|In Shanghai|s23
1936-10|1936-10|gulangyu|=|廈門特會；在鼓浪嶼作三次見證（十八日、二十日）|The conference in Amoy; his three testimonies at Kulangsu (October 18 and 20)|v42,test3
1936-12|1936-12|fuzhou|=|福州特會|The conference in Foochow|v42
1937-01|1937-03|shanghai|=|同工特會，講《工作的再思》的信息|The co-workers’ conference; the messages of Rethinking the Work|s33
1937-04|1937-04|guangzhou|=|在廣州釋放信息|Messages in Canton|v43
1937-05|1937-06|shanghai|=|在上海與同工交通|Fellowship with the co-workers in Shanghai|v43
1937-07|1937-07|manila|=|在馬尼拉早晚聚會，又到碧瑤|Morning and evening meetings in Manila; a retreat at Baguio|s23
1937-08|1937-09|singapore|=|新加坡特會，又到實兆遠、檳城（文集記八月，傳記記九月）|The conference in Singapore, then Sitiawan and Penang (August in the Collected Works, September in the biography)|v43,s23
1937-10|1937-11|hankou|=|在漢口與沿海來的同工退修，再講《工作的再思》的信息|Hankow: a retreat for the co-workers from the coast, giving again the messages of Rethinking the Work|s23
1937-12|1938-02|hongkong|~|香港，曾回上海；二月在香港查經|Hong Kong, with a return to Shanghai; Bible study in February|s23
1938-03|1938-04|penang|~|經新加坡到檳城釋放信息|By way of Singapore to Penang|s23,v43
1938-05|1938-05|india|~|經印度往倫敦|By way of India to London|s23
1938-06|1938-09|london|=|在倫敦；七月二十二日參加開西大會|London; the Keswick Convention on July 22|s23
1938-10|1938-10|europe|=|訪問丹麥、挪威、德國、瑞士|Denmark, Norway, Germany and Switzerland|s23
1938-11|1939-05|london|=|在倫敦把《工作的再思》譯成英文|In London, putting Rethinking the Work into English|s23,v30
1939-06|1939-06|india|~|經印度、新加坡回國|Home by way of India and Singapore|s23
1939-07|1941|shanghai|~|在上海；八月特會講基督的身體；一九四〇年起訓練（一九四一年曾到香港）|In Shanghai; the August conference on the Body of Christ; trainings from 1940 (a visit to Hong Kong in 1941)|s33,s23
1942|1942|shanghai|~|上海召會起風波，停止盡職|Turmoil in the church in Shanghai; his ministry is suspended|cw1987
1943|1946-05|chongqing|~|戰時在重慶；一九四五年三月起講啟示錄七封書信（一九四三年曾回福州）|In Chungking during the war; from March 1945 he speaks on the seven epistles in Revelation (a visit to Foochow in 1943)|s23,s33
1946-06|1947-08|shanghai|~|回到上海|Back in Shanghai|s33
1947-09|1948-03|fuzhou|=|在福州；九月與人談話，三月恢復職事|In Foochow: talks in September; his ministry is resumed in March|v57,s33
1948-04|1948-05-20|shanghai|=|上海特會，恢復盡職|The conference in Shanghai; he resumes his ministry|v57,s33
1948-05-21|1948-10-08|guling|=|福州鼓嶺第一期訓練|The first training at Kuling Mountain, Foochow|v59
1948-10-09|1949-02|shanghai|~|在上海；十一月、二月兩次同工聚會|In Shanghai; co-workers’ meetings in November and February|s33
1949-03|1949-03-15|taipei|=|到臺北與負責弟兄交通十天|Ten days of fellowship with the responsible brothers in Taipei|s23
1949-03-16|1949-12|guling|~|鼓嶺第二期訓練|The second training at Kuling|s33,v59
1950-01|1950-03-15|hongkong|=|在香港約兩個半月，帶進復興；三月中回大陸|About two and a half months in Hong Kong, with a revival; he returns to the mainland in mid-March|s23,s33
1950-04|1952-02|shanghai|~|在大陸|On the mainland|s33
1952-03|1972-05|shanghai|~|為主被囚，一九五六年被判十五年；一九七二年五月三十日在監禁中離世|Imprisoned for the Lord, sentenced to fifteen years in 1956; he dies in confinement on May 30, 1972|nee,seer21
''')
LEE = rows('''
1905|1933-08|yantai|~|家在煙臺；一九二五年四月得救，一九三二年煙臺召會興起|At home in Chefoo; saved in April 1925; the church in Chefoo is raised up in 1932|s31
1933-09|1933-09|changchun|=|到長春十七天|Seventeen days in Ch’ang-ch’un|s31
1933-10|1934-01|shanghai|=|到上海作倪柝聲的客人，約四個月|In Shanghai as Watchman Nee’s guest for about four months|s31
1934-02|1934-04|yantai|~|回煙臺|Back in Chefoo|s32
1934-05|1934-07|shanghai|=|在上海，編輯《通問彙刊》和《基督徒報》|In Shanghai, editing the Collection of Newsletters and The Christian|s32
1934-08|1934-09|pingyang|~|訪問浙江平陽眾召會|Visiting the churches in Ping-Yang, Chekiang|s32
1934-10|1934-10|hangzhou|=|杭州第四次得勝聚會，作倪柝聲的伴郎|The fourth overcomer conference in Hangchow; best man at Watchman Nee’s wedding|s32
1934-11|1934-12|yantai|=|回煙臺休息|Resting in Chefoo|s32
1935-01|1935-04|shanghai|=|元旦到上海，處理風波|To Shanghai on January 1 to care for the turmoil there|s32
1935-05|1935-05|hangzhou|~|在西湖與倪柝聲一同查讀雅歌|At West Lake with Watchman Nee, studying the Song of Songs|s32
1935-06|1935-10|yantai|=|回煙臺；七、八月接待倪柝聲夫婦，有復興|Back in Chefoo; Brother and Sister Nee are his guests in July and August, and a revival comes|s32
1935-11|1936-04|tianjin|~|派往華北，在天津、北平作工|Assigned to the north: Tientsin and Peking|s32
1936-05|1936-05|kaifeng|=|與倪柝聲在河南傳福音約一週|About a week in Honan preaching with Watchman Nee|s32
1936-06|1936-12|beiping|~|在北平、天津作工|Working in Peking and Tientsin|s32
1937-01|1937-01|shanghai|=|上海同工特會|The co-workers’ conference in Shanghai|s33
1937-02|1937-03|nanjing|~|在杭州、南京等地盡職|Ministering in Hangchow, Nanking and other cities|hclc6
1937-06|1937-09|northwest|~|在綏遠、山西、陝西各地；曾到漢口|Traveling in Suiyuan, Shansi and Shensi; a stop in Hankow|s33
1937-10|1939-07|yantai|~|在煙臺和華北|In Chefoo and north China|s33
1939-08|1939-08|shanghai|=|到上海參加基督身體的特會|To Shanghai for the conference on the Body of Christ|s33
1939-09|1940-03|yantai|~|在煙臺|In Chefoo|s33
1940-04|1940-06|shanghai|=|參加倪柝聲的訓練約兩個月|About two months in Watchman Nee’s training|s33
1940-07|1944-05|yantai|~|在煙臺；一九四二年底起大復興，一九四三年五月被日本憲兵監禁|In Chefoo; the great revival from the end of 1942; imprisoned by the Japanese military police in May 1943|s33
1944-06|1946-05|qingdao|~|在青島休養約兩年|About two years of recuperation in Tsingtao|s33
1946-06|1946-06|nanjing|=|受邀到南京|Invited to Nanking|s33
1946-07|1946-07|shanghai|=|到上海約三週，與倪柝聲重逢|About three weeks in Shanghai; he sees Watchman Nee again|s33
1946-08|1946-09|qingdao|~|回北方|Back in the north|s33
1946-10|1947-11|shanghai|=|全家遷到南京、上海一帶作工|Moves with his family to labor in the Nanking–Shanghai district|s33
1947-12|1948-01|hongkong|=|到香港、廣州、汕頭、廈門|Hong Kong, Canton, Swatow and Amoy|s33
1948-02|1948-03|fuzhou|=|到福州，與倪柝聲交通|To Foochow, in fellowship with Watchman Nee|s33
1948-04|1949-03|shanghai|=|在上海；十一月、二月同工聚會，倪柝聲提議他出國|In Shanghai; at the co-workers’ meetings in November and February Watchman Nee proposes that he go abroad|s33
1949-04|1949-04|fuzhou|~|到福州看望倪柝聲和訓練|To Foochow, visiting Watchman Nee and the training|s33
1949-05|1950-02-14|taipei|=|被差到臺灣|Sent to Taiwan|s33
1950-02-15|1950-03|hongkong|=|在香港與倪柝聲最後一次同工|In Hong Kong, laboring with Watchman Nee for the last time|s33
1950-04|1962-09|taipei|~|住臺北，每年往馬尼拉、香港；一九五八年到倫敦|Living in Taipei, with yearly visits to Manila and Hong Kong; in London in 1958|s33,hclc8
1962-10|1974-03|losangeles|~|遷到洛杉磯，在美國各地盡職|Moves to Los Angeles and ministers throughout the United States|lead6
1974-04|1984-09|anaheim|~|職事遷到安那翰，開始生命讀經|The ministry moves to Anaheim; the Life-studies begin|anaheim,gen1
1984-10|1989-06|taipei|~|多半在臺北，研究神命定的路，開辦全時間訓練|Mostly in Taipei, studying the God-ordained way and beginning the full-time training|elders9,outline6
1989-07|1997-06-09|anaheim|~|回安那翰；一九九七年二月最後一次在公開特會中盡職，六月九日離世|Back in Anaheim; his last public conference in February 1997; he goes to the Lord on June 9|lee,organic
''')
S = core['sources']
for t in (NEE, LEE):
    for q in t:
        for k in q['s']: assert k in SRC or k in S, k
        q['s'] = [k if k in SRC else 'c:' + k for k in q['s']]
# ---- 信息 ----
CN = {c: i for i, c in enumerate('〇一二三四五六七八九十')}
def cn(s): return CN[s] if len(s) == 1 else (10 + CN[s[1]] if s[0] == '十' else CN[s[0]] * 10 + (CN[s[2]] if len(s) > 2 else 0))
def month(t):
    m = re.search(r'(?<![〇一二三四五六七八九十])(十[一二]?|[一二三四五六七八九])(?:至[〇一二三四五六七八九十]+)?月(?:([一二三]?十?[一二三四五六七八九]?)日)?', t)
    if m: return cn(m.group(1)), (cn(m.group(2)) if m.group(2) else None)
    for w, n in (('春', 3), ('夏', 7), ('暑', 7), ('秋', 10), ('冬', 12)):
        if w in t: return n, None
    return None, None
CHINESE = {'taipei', 'taichung', 'kaohsiung', 'hongkong', 'manila', 'shanghai', 'fuzhou', 'guling', 'chongqing', 'quanzhou', 'hankou', 'tianjin'}; ENG = {'losangeles', 'anaheim', 'irving', 'newyork', 'sanfrancisco', 'sacramento', 'seattle', 'chicago', 'atlanta', 'cleveland', 'whittier', 'altadena', 'lasvegas', 'pasadena', 'miami', 'boston', 'houston', 'london', 'stuttgart', 'copenhagen', 'toronto', 'vancouver'}
def tongue(w, y, ps, t):
    if '中文' in t: return 'zh', 1
    if re.search('國際|臺灣、香港、馬來西亞', t): return '', 0
    a = [p for p in ps if p in CHINESE]; b = [p for p in ps if p in ENG]
    if w == 'nee': return 'zh', 0
    return ('zh', 0) if a and not b and len(a) == len(ps) else ('en', 0) if b and not a and len(b) == len(ps) else ('', 0)
W = []
for e in core['events']:
    who = [k for k in ('nee', 'lee') if 'hp-' + k in e['w']]
    if len(who) != 1 or '《' not in e['zh'] or not re.search('釋放《|出版《|創辦《|始出版|後來成書《|後來刊印為《|查經', e['zh']) or e['id'] in (9535, 9551): continue
    zt = re.search('《(.+?)》', e['zh']).group(1); et = re.search('“(.+?)”', e['en']); et = et.group(1) if et else (re.search(r'(?:publishes|as|begins? to publish|launches|writes the first volume of) (?:in \w+ )?((?:The |Notes |Concerning )?[A-Z][^,;(.]+)', e['en']) or [0, ''])[1]
    ps = [pl(p[2:]) for p in e['p'] if p.startswith('h-')]; m, d = month(e['zh']); l, sure = tongue(who[0], e['y'], ps, e['zh']); n = re.search('（(.+?)）', e['zh'][e['zh'].find('》'):] or ''); ne = re.search(r'\(([^)]+)\)\s*$', e['en'])
    W.append({'w': who[0], 'y': e['y'], 'm': m, 'd': d, 'zh': zt, 'en': et.strip(), 'p': ps, 'l': l, 'ls': sure, 'n': n.group(1) if n else '', 'ne': ne.group(1) if ne else '', 's': ['c:' + k for k in e['src']], 'k': 'w' if re.search('出版|創辦|寫', e['zh']) and '釋放' not in e['zh'] else 'b'})
def add(w, y, m, zh, en, p, l, src, msgs=None, n='', ne='', ls=0, d=None, k='b'): W.append({'w': w, 'y': y, 'm': m, 'd': d, 'zh': zh, 'en': en, 'p': [pl(x) for x in p], 'l': l, 'ls': ls, 'n': n, 'ne': ne, 's': src.split(','), 'k': k, **({'g': [list(q) for q in msgs]} if msgs else {})})
def M(t): return [[x.strip() for x in l.split('|')] for l in t.strip().split('\n')]      # 日期 | 中文（暫譯） | 英文
# 查得到中文版原篇題的（英文篇題 → 日期、中文版篇題、哪一頁）。沒有列在這裏的是暫譯，畫面上逐篇註明
L = 'https://logos-rhema.com/Nee/Nee%s.html'; J = 'https://ministrydigest.twgbr.org/8026-%s.html'
OFF = {'Salvation of the Soul (1)': (None, '魂的得救（一）', L % '0370'), 'Salvation of the Soul (3)': (None, '魂的得救（三）', L % '0372'), 'Redeeming the Time': (None, '贖回光陰', L % '0375'),
 'Deliverance from Sin and from the Law': (None, '脫離罪與脫離律法', J % '0406/webpg/2-2-1'), 'The Conditions for Receiving the Outpouring of the Holy Spirit': ('1935-11-18', '得聖靈澆灌的條件與注意事項', L % '0779'), 'The Works of the Holy Spirit and the Benefit of the Outpouring of the Holy Spirit': (None, '聖靈的工作與得聖靈澆灌的益處', L % '0781'), 'The Holy Spirit and the Law': ('1935-11-20', '聖靈與律法', J % '0406/webpg/2-2-2'),
 'The Flesh and the Work of God': (None, '肉體與神的工作', J % '0605/webpg/3-4-1'), 'The Cross of Christ': (None, '基督的十字架', L % '0815'), 'The Nature of the Overcoming Life': (None, '得勝生命的性質', L % '0818'),
 'God’s Love, Mercy, Grace, and Righteousness': (None, '神的愛、憐憫、恩典與公義', J % '0606/webpg/2-3-2'), 'Reckoning': ('1937-08-06', '「算」', L % '0835'), 'God’s Way of Accomplishing His Purpose (1)': ('1937-08-08', '神如何成功祂的目的（一）', L % '0838'), 'The Mind of Christ Jesus (1)': ('1938-04-03', '基督耶穌的心（一）', J % '0204/webpg/2-4-1'), 'The Mind of Christ Jesus (2)': ('1938-04-04', '基督耶穌的心（二）', J % '0204/webpg/2-4-2'),
 'The Body of Christ': (None, '基督的身體', L % '0859'), 'The Ministry in the Body': (None, '身體的職事', J % '0807/webpg/1-6-4'), 'The Warfare of Life': (None, '生命的爭戰', J % '1005/webpg/2-2-1'), 'The Symptoms of Obsession and Causes for Obsession': (None, '著迷的現象與原因', L % '0881'),
 'God’s Work of Recovery (1)': ('1948-04-12', '神恢復的工作', J % '0203/webpg/1-2-2'), 'God’s Work of Recovery (2)': ('1948-04-12', '神恢復的工作（續）', J % '0203/webpg/1-2-3'), 'The Absoluteness of the Truth and the Relationship between the Body and Its Members': ('1948-04-17', '真理的絕對，身體與肢體的關係', J % '0508/webpg/2-1-3'), 'Money and Occupations': ('1948-04-19', '錢財與職業', J % '0706/webpg/2-4-2'), 'The Desolation of the Church and the Advance of the Church': ('1948-04-19', '教會的荒涼與進步', J % '0601/webpg/2-5-2'), 'Voluntary Poverty and Submission to Authority': ('1948-04-28', '自願貧窮，順服權柄', L % '1144'),
 **{f'The Breaking of the Outer Man and the Use of the Spirit ({i})': (None, f'外面之人的破碎與靈的使用（{c}）', J % f'0802/webpg/2-5-{i + 2}') for i, c in ((1, '一'), (2, '二'), (3, '三'), (4, '四'))}, 'The Principle of Authority': (None, '權柄的原則', J % '0901/webpg/3-4-1')}
add('nee', 1930, 6, '講經記錄（單篇）', 'Notes on Scriptural Messages (single messages)', ['shanghai'], 'zh', 'v17', M('''1930-06-06|逾越節（一）|The Passover (1)
1930-06-20|逾越節（二）|The Passover (2)
1930-07-04|魂的得救（一）|Salvation of the Soul (1)
1930-07-19|魂的得救（二）|Salvation of the Soul (2)
1930-08-07|魂的得救（三）|Salvation of the Soul (3)
1930-12-08|信徒在神面前的價值|A Believer’s Worth before God
1931-01-13|贖回光陰|Redeeming the Time
1931-02-21|聖靈的印記|The Seal of the Holy Spirit
1931-04-24|兩個安息|The Two Rests
1932-01-03|關於上海工作的幾句話|A Few Words concerning the Work in Shanghai'''), '一九三〇年六月至一九三二年一月，有日期的各篇', 'June 1930 to January 1932, the dated messages')
add('nee', 1934, 7, '福州的信息與談話', 'Messages and Fellowship Given in Foochow in 1934', ['fuzhou'], 'zh', 'v41', M('''1934-07-29|從罪和律法得釋放|Deliverance from Sin and from the Law
1934|生命與光|Life and Light
1934|私下的談話（一）至（四）|Private Talks (1)–(4)'''))
add('nee', 1935, 11, '泉州得勝聚會', 'Overcomer Conference in Chuenchow', ['quanzhou'], 'zh', 'v41', M('''1935-11|叫飢餓的得飽美食|He Fills the Hungry
1935-11|得勝的生命|The Overcoming Life
1935-11|怎樣經歷基督作得勝的生命|How to Experience Christ as the Overcoming Life
1935-11|信徒與基督的關係|A Believer’s Relationship with Christ
1935-11-16|甚麼是信心|What Is Faith
1935-11|基督徒的路|The Way of a Christian
1935-11-17|奉獻|Consecration
1935-11|得勝生命的保守|The Guarding of the Overcoming Life
1935-11|得勝生命中的試誘、失敗與長進|Temptations, Failures, and Progress in the Overcoming Life
1935-11-18|關於聖靈澆灌的說明|A Word of Explanation concerning the Outpouring of the Holy Spirit
1935-11|接受聖靈澆灌的條件|The Conditions for Receiving the Outpouring of the Holy Spirit
1935-11|聖靈澆灌的顯明和憑據|The Manifestations and Evidences of the Outpouring of the Holy Spirit
1935-11-19|聖靈的工作與聖靈澆灌的益處|The Works of the Holy Spirit and the Benefit of the Outpouring of the Holy Spirit
1935-11-19|得勝生活的語調|The Tone of an Overcoming Living
1935-11|聖靈與律法|The Holy Spirit and the Law
1935-11-20|向神癲狂|Being beside Ourselves to God
1935-11|中國各地工作的報告|A Report on the Various Regions of Work in China
1935-11-21|恩賜、職事與功用|Gifts, Ministries, and Operations'''))
add('nee', 1936, 10, '廈門特會', 'Conference in Amoy', ['xiamen', 'gulangyu'], 'zh', 'v42', M('''1936-10-13|洗腳（一）|Foot-washing (1)
1936-10-14|新約的申言者|The New Testament Prophet
1936-10-15|在家庭中作頭|On Assuming Headship in the Family
1936-10-15|洗腳（二）|Foot-washing (2)
1936-10-16|認識基督並祂復活的大能|Knowing Christ and the Power of His Resurrection
1936-10-17|肉體|The Flesh and the Work of God
1936-10-17|談話（二）|Talks (2)'''), '十月十三日起；所列為查得日期的各篇', 'From October 13; the messages whose dates have been found')
add('nee', 1936, 10, '倪柝聲弟兄三次公開的見證', 'Watchman Nee’s Testimony', ['gulangyu'], 'zh', 'test3', M('''1936-10-18|第一次見證：得救與蒙召|The First Testimony: Salvation and Calling
1936-10-20|第二次見證|The Second Testimony
1936-10-20|第三次見證|The Third Testimony'''), '十月十八、二十日，同工聚會', 'October 18 and 20, co-workers’ meeting', d=18)
add('nee', 1936, 12, '福州特會', 'Conference in Foochow', ['fuzhou'], 'zh', 'v42', M('''1936-12-12|談話（一）|Talks (1)
1936-12-16|基督的十字架|The Cross of Christ
1936-12-19|得勝|The Nature of the Overcoming Life
1936-12-23|談話（二）|Talks (2)
1936-12-23|談話（三）|Talks (3)'''), '所列為查得日期的各篇', 'The messages whose dates have been found')
add('nee', 1937, 4, '廣州的信息', 'Messages in Canton', ['guangzhou'], 'zh', 'v43', M('''1937-04|耶穌基督的啟示|The Revelation of Jesus Christ
1937-04|神打岔人的說話|God Interrupting Man’s Speaking
1937-04|人、罪人、罪與罪行|Man, Sinner, Sin, and Sins
1937-04|神的愛、憐憫、恩典與公義|God’s Love, Mercy, Grace, and Righteousness'''))
add('nee', 1937, 6, '與上海同工的交通', 'Fellowship with Co-workers in Shanghai', ['shanghai'], 'zh', 'v43', M('''1937-06|地方召會見證的彰顯與實行|The Expression and Practice of the Testimony of the Local Church
1937-06|出國前餞別席上的談話|A Talk with Brother Nee at His Farewell Dinner Prior to His Trip Overseas'''))
add('nee', 1937, 8, '新加坡特會', 'Conference in Singapore', ['singapore'], 'zh', 'v43', M('''1937-08|赦免與稱義|Forgiveness and Justification
1937-08|基督的死與復活（一）（二）|The Death and Resurrection of Christ (1), (2)
1937-08|算|Reckoning
1937-08|活的信心|A Living Faith
1937-08|山上的啟示|The Revelation on the Mountain
1937-08|神達成祂目的的路（一）|God’s Way of Accomplishing His Purpose (1)
1937-08|神如何成功祂的目的（二）|God’s Way of Accomplishing His Purpose (2)
1937-08|得勝的生命|The Overcoming Life
1937-08|得勝的路|The Way to Overcome'''))
add('nee', 1938, 4, '檳城的信息', 'Messages in Penang', ['penang'], 'zh', 'v43', M('''1938-04|神是光|God Is Light
1938-04|一|The Mind of Christ Jesus (1)
1938-04|二|The Mind of Christ Jesus (2)
1938-04|學十字架的功課|Learning the Lesson of the Cross
1938-04|五種赦免|Five Kinds of Forgiveness'''))
add('nee', 1939, 4, 'Concerning Our Missions（《工作的再思》英文本）', 'Concerning Our Missions (later The Normal Christian Church Life)', ['london'], 'en', 'v30', None, '倪柝聲親自負責繙譯和編輯；序言寫於倫敦', 'Watchman Nee was himself responsible for the translation and editing; the preface is dated from London', 1, k='w')
add('nee', 1939, 8, '基督奧祕的特會', 'Conference on the Mystery of Christ', ['shanghai'], 'zh', 'v44,s33', M('''1939-08|基督的奧祕|The Mystery of Christ
1939-08|基督的身體|The Body of Christ
1939-08|作信徒與作肢體的不同|The Difference between Being a Believer and Being a Member
1939-08|身體的供應|The Supply of the Body
1939-08|身體的保護、限制與職事|The Protection, Limitation, and Ministry of the Body
1939-08|身體裏的權柄|Authority in the Body
1939-08|身體的膏油塗抹|The Anointing of the Body
1939-08|身體的次序|The Order of the Body
1939-08|身體的原則|The Principle of the Body
1939-08|身體裏的豐富|The Riches in the Body
1939-08|身體裏的職事|The Ministry in the Body'''), '八月，李常受也在場', 'August; Witness Lee also attended')
add('nee', 1939, None, '一九三九年上海的信息', 'Shanghai Messages of 1939', ['shanghai'], 'zh', 'v44', M('''1939|供應生命的職事|A Ministry That Supplies Life
1939|基督徒生活的能力|The Power of the Christian Life
1939|基督徒生活的原則|The Principles of the Christian Life
1939|在主裏軟弱|Being Weak in the Lord
1939|不愛自己的魂生命|Loving Not Our Own Life
1939|神的光與自我剖析|God’s Light and Self-analysis
1939|爭戰|The Warfare of Life'''))
add('nee', 1940, None, '一九四〇年上海的信息', 'Shanghai Messages of 1940', ['shanghai'], 'zh', 'v44', M('''1940|對召會的攻擊|The Attack on the Church
1940|意志與生命的律|The Will and the Law of Life
1940|豫嘗來世的權能|A Foretaste of the Powers of the Age to Come
1940|著迷與光|Obsession and Light
1940|著鬼、著迷與神的光|Possession, Obsession, and the Light of God
1940|執迷的現象與原因|The Symptoms of Obsession and Causes for Obsession
1940|在神話語上正當的人|A Proper Person in God’s Word
1940|神兩個堅固的根基|God’s Two Firm Foundations
1940|苦膽調和的酒|Wine Mingled with Gall
1940|神的基業─基督的豐富|God’s Inheritance—the Riches of Christ'''))
add('nee', 1947, 9, '福州的談話', 'Talks in Foochow', ['fuzhou'], 'zh', 'v57', M('''1947-09-05|神的憐憫|The Mercy of God
1947-09-07|關於不絆跌|On Not Being Stumbled'''), d=5)
add('nee', 1948, 4, '恢復職事的上海特會', 'Messages in Shanghai (the resumption of his ministry)', ['shanghai'], 'zh', 'v57', M('''1948-04|今日事奉的路及其要點|The Way of Our Service Today and Its Crucial Points
1948-04|身體的恢復與職事的權柄|The Recovery of the Body and the Authority of the Ministry
1948-04|召會的路|The Way of the Church
1948-04|一|God’s Work of Recovery (1)
1948-04|二|God’s Work of Recovery (2)
1948-04|三|Voluntary Poverty and Submission to Authority
1948-04|全體事奉與權柄的恢復|The Whole Body Serving and the Recovery of Authority
1948-04|身體的帶領與全體事奉|The Leading of the Body and the Whole Body Serving
1948-04|瓦器裏的寶貝與耶路撒冷的原則|The Treasure in the Earthen Vessel and the Principle of Jerusalem
1948-04|真理的絕對，以及身體與肢體的關係|The Absoluteness of the Truth and the Relationship between the Body and Its Members
1948-05|林前十二章的身體與工作的路|The Body in 1 Corinthians 12 and the Way of the Work
1948-05|錢財與職業|Money and Occupations
1948-05|召會的荒涼與召會的往前|The Desolation of the Church and the Advance of the Church
1948-05|對付瑪門與事奉神|Dealing with Mammon and Serving God
1948-05|全體的事奉|The Service of the Whole Body'''), '四月至五月；有日期的是查到講時的，其餘目錄只記月分', 'April to May; dated where the record gives the day, otherwise only the month')
add('nee', 1948, 6, '鼓嶺訓練記錄（第一期）', 'Miscellaneous Records of the Kuling Training (first term)', ['guling', 'fuzhou'], 'zh', 'v59,v60', M('''1948-05-25|靈|The Breaking of the Outer Man and the Use of the Spirit (1)
1948-05-26|靈|The Breaking of the Outer Man and the Use of the Spirit (2)
1948-05-27|靈|The Breaking of the Outer Man and the Use of the Spirit (3)
1948-05-28|靈|The Breaking of the Outer Man and the Use of the Spirit (4)
1948-06-02|瑪門（福州海關巷）|Mammon (Customs Lane, Foochow)
1948-06-19|權柄的原則|The Principle of Authority
1948-06-21|舊約中背叛的例子|Examples of Rebellion in the Old Testament
1948-06-29|關於順服與權柄的問題|Questions concerning Submission and Authority
1948-07-02|問答聚會（二）|Question-and-Answer Session (2)
1948-09-08|鼓嶺的工作與全國的工作|The Work in Kuling and the Work throughout China
1948-10-04|訓練結束的交通|Fellowship at the Conclusion of the Training'''), '五月下旬至十月初；所列為查得日期的各篇。同期信息另成《權柄與順服》《初信造就》《教會的事務》《主工人的性格》《神話語的職事》等書', 'Late May to early October; the messages whose dates have been found. Other messages of the training became Authority and Submission, Messages for Building Up New Believers, Church Affairs, The Character of the Lord’s Worker, and The Ministry of God’s Word')
add('lee', 1974, 4, '創世記生命讀經', 'Life-study of Genesis', ['anaheim'], 'en', 'gen1', M('''1974-04-06|創世記概要與中心思想|Genesis—the General Sketch and Central Thought'''), '第一篇於四月六日，此後每週末逐卷往前', 'Message 1 on April 6, then every weekend, book after book', d=6)
add('lee', 1979, 2, 'Basic Lessons on Life', 'Basic Lessons on Life', ['anaheim'], 'en', 'bll', None, '二月至十一月，對南加州的長老和同工', 'February to November, to the elders and co-workers in Southern California')
add('lee', 1979, 2, 'Basic Lessons on Service', 'Basic Lessons on Service', ['anaheim'], 'en', 'bls', None, '二月至十二月，對南加州的長老和同工', 'February to December, to the elders and co-workers in Southern California')
hit = set()
for q in W:
    for g in q.get('g', []):
        if g[2] in OFF: hit.add(g[2]); d, z, u = OFF[g[2]]; g[0] = d or g[0]; g[1] = z; g.append(u)
    if 'g' in q: q['g'].sort(key=lambda g: g[0] if len(g[0]) > 7 else g[0] + '-99')
assert hit == set(OFF), set(OFF) - hit
print('中文版篇題', len(hit), '篇；暫譯', sum(len(g) < 4 for q in W for g in q.get('g', [])))
for q in W:
    if q['zh'] == '正常的基督徒生活': q.update(l='en', ls=1, n='一九三八至一九三九年在歐洲；先用英文出版，再譯成中文', ne='1938–1939 in Europe; published first in English, then translated into Chinese', s=q['s'] + ['s27'])
    if q['zh'] in ('聖潔沒有瑕疵',) and not q['en']: q['en'] = 'The Glorious Church'
W.sort(key=lambda q: (q['y'], q['m'] or 13, q['d'] or 0)); W = [{'i': i, **{k: v for k, v in q.items() if v not in (None, '', [])}} for i, q in enumerate(W)]
for q in W: q.setdefault('l', ''); q.setdefault('ls', 0)
# 同在一處的日子
T = []
for a in NEE:
    for b in LEE:
        s, e = max(a['a'], b['a']), min(a['b'], b['b']); same = a['p'] == b['p'] or {a['p'], b['p']} in ({'guling', 'fuzhou'}, {'beiping', 'tianjin'})
        if same and e - s > .01: T.append({'a': s, 'b': round(e, 3), 'p': 'fuzhou' if 'guling' in (a['p'], b['p']) else a['p']})
T.sort(key=lambda q: q['a']); out = []
for q in T:
    if out and out[-1]['p'] == q['p'] and q['a'] - out[-1]['b'] < .02: out[-1]['b'] = q['b']
    else: out.append(q)
KEEP = {k for t in (NEE, LEE) for q in t for k in q['s'] if k[:2] == 'c:'} | {k for q in W for k in q['s'] if k[:2] == 'c:'}; SRC.update({k: S[k[2:]] if len(S[k[2:]]) > 2 else [S[k[2:]][0], *S[k[2:]]] for k in KEEP})
EN = {'《歷史與啟示》第二篇': 'History and Revelation, msg. 2 (in Chinese)', '《李常受文集一九八七年第二冊》〈跟隨職事與脫開組織〉': 'The Collected Works of Witness Lee, 1987, vol. 2 (in Chinese)', '《倪柝聲弟兄三次公開的見證》第二篇': 'Watchman Nee’s Testimony, msg. 2 (in Chinese)', '《實行主當前恢復之路》第三章': 'The Way to Practice the Lord’s Present Recovery, ch. 3 (in Chinese)', '《李常受文集一九九四至一九九七年第四冊》〈在安那翰的各種聚會〉第二章': 'The Collected Works of Witness Lee, 1994–1997, vol. 4 (in Chinese)'}
SRC.update({k: [v[0], EN[v[0]], v[2]] for k, v in SRC.items() if v[0] == v[1]})
json.dump({'places': used, 'nee': NEE, 'lee': LEE, 'both': out, 'works': W, 'src': SRC}, open(R + '/scripts/library/lives_base.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(NEE), len(LEE), len(W), sum(len(q.get('g', [])) for q in W), 'msgs', os.path.getsize(R + '/scripts/library/lives_base.json') >> 10, 'KB'); print([(q['a'], q['b'], q['p']) for q in out]); print([(q['zh'], q['en']) for q in W if not q.get('en')]); print({l: sum(q['l'] == l for q in W) for l in ('zh', 'en', '')})
