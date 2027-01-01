"""走進現場的字型：只留用得到的字，放在 scripts/fonts/，再由 scripts/speed/fonts.py 切片到 site/fonts/s/，手機沒有明體、楷體也看得到。
來源（SIL Open Font License 1.1）：思源宋體 TC：粗的（檔名仍叫 scene-kai）給標題、按鈕、旁白，中等的給經文。
用法：python3 -I scripts/build_fonts.py <放原始 ttf 的資料夾> <interlinear-bible 的資料夾>
字的範圍＝創世記、出埃及記全卷＋劇本＋介面。以後加了新的書卷，改 BOOKS 再跑一次就好。"""
import glob, json, os, sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); SRC, IL = sys.argv[1:3]; BOOKS = ['Gen', 'Exod']
text = ''.join(chr(c) for c in range(32, 127)) + '，。、；：？！「」『』（）—…·．・～‹›–‧　➤▴▾“”‘’é０１２３４５６７８９'
for b in BOOKS:
    for f in glob.glob(f'{IL}/data/rcv-zh/{b}/*.json'): text += open(f, encoding='utf8').read()
for f in glob.glob(ROOT + '/site/scenes/*.json') + [ROOT + '/site/data/books.json', ROOT + '/site/books.js', ROOT + '/site/play.js', ROOT + '/site/boot.js', ROOT + '/site/scene.js', ROOT + '/site/scene-act.js', ROOT + '/site/scene-fight.js', ROOT + '/site/scene-people.js', ROOT + '/site/heroes.js', ROOT + '/site/arena.js', ROOT + '/site/arena-more.js', ROOT + '/site/data/people-verses.json', *glob.glob(ROOT + '/site/rules/*.js'), ROOT + '/site/stories.js', ROOT + '/site/data/lives.json', ROOT + '/site/lives.js', ROOT + '/site/lives-page.js', ROOT + '/docs/GENESIS-LEVELS.md', ROOT + '/docs/SCENES.md', ROOT + '/docs/STORYBOARD.md']: text += open(f, encoding='utf8').read()
chars = {ord(c) for c in text if c >= ' '}; os.makedirs(ROOT + '/site/fonts', exist_ok=True)
for src, out, w in (('notoseriftc_NotoSerifTC.ttf', 'scene-kai.woff2', 700), ('notoseriftc_NotoSerifTC.ttf', 'scene-ming.woff2', 500)):
    f = TTFont(f'{SRC}/{src}')
    if w: f = instancer.instantiateVariableFont(f, {'wght': w})
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'liga', 'palt', 'halt']; o.hinting = False; o.name_IDs = ['*']
    s = subset.Subsetter(o); s.populate(unicodes=chars); s.subset(f); subset.save_font(f, f'{ROOT}/scripts/fonts/{out}', o)
    have = set(f.getBestCmap()); print(out, len(have), os.path.getsize(f'{ROOT}/scripts/fonts/{out}') // 1024, 'KB', '缺：' + ''.join(sorted(chr(c) for c in chars - have if c > 0x2e80)))
