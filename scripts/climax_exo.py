# 出埃及記各關的主結局。寫法同 climax.py；Q 引的是出埃及記。
def Q(ref, z, e, ms=None): return {'cap': {'zh': f'「{z}」（出{ref}）', 'en': f'“{e}” (Exod. {ref})'}, 'ms': ms or max(3200, 1500 + len(z) * 120), 'qt': 1}
X('exo1', 'hope',
  NW(NIGHT, INDOOR, WARM, ON(me=(0, 0, .3), pu=(-1, .3, .8)), {'hold': 'me', 'it': 'baby'}, CUT((.5, 1.5, 2.1), 'me')), {'snd': 'baby', 'v': .5}, SAY('又一個男孩。外面在找他，屋裏沒有人說話。', 'Another boy. Outside they are looking for him. Inside no one says a word.'),
  Q('1:17', '接生婦敬畏神', 'the midwives feared God'), NR('pu', 1.2, .4, 1.5), DO('pu', '_look_around'),
  NW(GLOOM, WARM, ON(me=(0, 0, 3.0), pu=(-1.1, .2, 3.0), k1=(1, -2, 0), k2=(-2, -3, .5), k3=(2.4, -4, 2)), MVC((.4, 1.5, 2.8), (.8, 3.4, 7), (0, 1, -2), 10)), DO('k1', '_laugh', loop=1), DO('k3', '_wave', loop=1), SAY('許多年以後，滿街的孩子跑過去，沒有一個認得你。你認得他們每一個。', 'Years later the street is full of children running by. Not one of them knows you. You know them all.', 5200))
X('exo2', 'hope',
  NW(DAY, WARM, ON(me=(-1, 0, 1.5), ch=(8.6, 0, 0)), {'prop': 'ch', 'baby': 1, 'lid': 1, 'float': 1, 's': .1}, {'show': ['rd', 'rd2']}, CUT((6.4, .6, 2.6), (8.6, -.6, 0))), {'snd': 'water', 'v': .7}, SAY('石漆把水擋在外面。箱子裏面是乾的。', 'The pitch keeps the water out. Inside, the little ark is dry.'),
  NR('me', 1.2, .4, 1.3), {'snd': 'baby', 'v': .7}, SAY('你從這裏到箱子，一共四十步。你數過了。', 'From where you stand to the basket is forty paces. You have counted them.'),
  NW(DAY, WARM, ON(pr=(4.4, 0, 1.57), jo=(3.4, .4, 1.57), me=(2.6, 1, 1.57)), {'hold': 'jo', 'it': 'baby'}, MVC((5.4, 1.5, 2.2), (8, 3, 6), (3.4, 1, .4), 10)), Q('2:10', '因我把他從水裏拉出來', 'Because I drew him out of the water'), SAY('八十年後，他要站在另一片水前面，舉起手來。', 'Eighty years from now he will stand before other waters, and lift up his hand.', 4800))
X('exo2b', 'sorrow',
  NW(DAY, ON(ms=(0, 0, .3)), CUT((.6, 1.6, 1.9), 'ms')), DO('ms', '_look_around'), Q('2:12', '他左右觀看，見沒有人', 'he looked this way and that, and when he saw that there was no one there'), SAY('他看了左邊，看了右邊。他沒有往上看。', 'He looked to the left, and he looked to the right. He did not look up.'),
  NW(GLOOM, ON(ms=(0, 2, 3.1)), CUT((1.4, 1.2, 4.6), (0, 1.1, 0))), GO('ms', (0, -14), 1.6), {'snd': 'gust', 'v': .8}, {'fx': 'dust', 'at': [0, .2, 0], 'n': 40, 'r': 2, 'rep': 3, 'ev': 900}, Q('2:15', '但摩西逃避法老，去米甸地居住', 'But Moses fled from Pharaoh to dwell in the land of Midian'),
  NW(NIGHT, ON(ms=(0, 0, 3.1)), CUT((0, 1.3, 3), (0, 1.8, -4))), DO('ms', 'Crouch_Idle', loop=1), {'cam': {'to': [0, 1, 4], 'at': [0, 10, -14], 's': 8}}, SAY('四十歲，兩手空空。從這一夜起，他有四十年要走。', 'He is forty, and his hands are empty. From this night there are forty years to walk.', 4800))
CX['exo2']['o'] = (27, 14)
