# 經文進行中的「這一刻」（moment）和隱藏的結局（hidden）。設計原則見 docs/LEVEL-DESIGN.md。由 scene_acts.py 載入，save() 時加進每一關。
# M(問, [(選項, 演出, 旗標)…], 不選時的演出)；H(名, 謎語, 結局的話, 演出, 需要的旗標)。文字都寫（中, 英）。全是想像，不可和經文相反。
def M(ask, opts, idle=None): return {'ask': T(*ask), 'opts': [{**T(*o[0]), 'play': o[1], **({'flag': o[2]} if len(o) > 2 else {})} for o in opts], **({'idle': {'play': idle}} if idle else {})}
def H(title, riddle, text, play, need): return {**T(*title), 'title': T(*title), 'riddle': T(*riddle), 'say': T(*text), 'play': [{'fade': 1}, *play], 'need': need}
S = lambda z, e, ms=3000: {'cap': T(z, e), 'ms': ms}
near = lambda k, r=1.6, a=.5, h=1.6, s=2, **q: {'cam': {'near': [k, r, a, h], 's': s, **q}}
cut = lambda k, r=1.6, a=.5, h=1.6, **q: near(k, r, a, h, cut=1, **q)
def shot(fr, to, at, s=9, **q): return {'cam': {'from': fr, 'to': to, 'at': at, 's': s, **q}}
IN = {'fade': 0}
DAWN = {'world': {'lum': .75, 'sun': .6, 'moon': 0, 'stars': 0}}
DARK = {'world': {'lum': .3, 'sun': 0, 'moon': 1, 'stars': 1, 'clouds': .4}}
FULL = {'world': {'lum': 1, 'sun': 1, 'moon': 0, 'stars': 0, 'clouds': 1}}

MEN_ = [f'm{i}' for i in range(1, 9)]
MOMENTS = {
 'gen1': {
  5: M(('光和暗分開了。你往哪一邊看？', 'Light and darkness are divided. Which way do you look?'), [
      (('看亮的一邊', 'Toward the light'), [shot([0, 4, 14], [6, 4, 12], [40, 8, -30], 4), S('亮的一邊，甚麼都看得清楚，只是還沒有甚麼可看。', 'On the light side all is clear, though as yet there is nothing to see.')], 'bright'),
      (('看暗的一邊', 'Toward the darkness'), [shot([0, 4, 14], [-6, 4, 12], [-40, 10, 30], 4), S('暗的一邊甚麼也沒有。你還是多看了一會。', 'On the dark side there is nothing at all. Still you look a little longer.')], 'dark')]),
  16: M(('大光要落下去了。', 'The greater light is going down.'), [
      (('一直看着它落下', 'Watch it all the way down'), [{'world': {'lum': .5, 'sun': .4}}, shot([0, 5, 14], [4, 5, 13], [60, 6, -40], 4), S('光一點一點收起來，最後只剩一條線。', 'The light is drawn in little by little, until only a line is left.')]),
      (('轉過身，等月亮', 'Turn round and wait for the moon'), [{'world': {'lum': .3, 'sun': 0, 'moon': 1, 'stars': 1}}, shot([0, 5, 14], [-2, 5, 14], [-30, 34, -40], 4), S('先出來的是一顆很小的星。', 'The first to come out is one very small star.')])]),
  25: M(('一隻羊走到你跟前，停住了。', 'A sheep comes up to you and stops.'), [
      (('蹲下來，和牠一樣高', 'Crouch down to its height'), [{'bto': 'woolly-sheep', 'to': [1, 7]}, shot([3, 1.7, 11], [2.2, .6, 9], [.8, .55, 6.8], 3), S('草比你想的高。從這裏看，天很遠。', 'The grass is taller than you thought. From here the sky is far away.')], 'low'),
      (('站着看牠', 'Stand and look at it'), [{'bto': 'woolly-sheep', 'to': [1, 7]}, shot([3, 1.8, 11], [2.4, 1.9, 9.6], [.8, .5, 6.8], 3), S('牠看了你一眼，低下頭去喫草。', 'It glances at you, and lowers its head to graze.')])],
      [{'bto': 'woolly-sheep', 'to': [6, 0], 'nb': 1}, S('你沒有動，牠就走開了。', 'You do not move, and it wanders off.', 2200)]),
  28: M(('那二人往四面看。你跟着看哪裏？', 'The two look about them. Where do you look with them?'), [
      (('看樹上的果子', 'At the fruit on the trees'), [shot([4, 2, 10], [7, 2.4, 4], [14, 4, -8], 3), S('樹枝垂下來，誰都摘得到。', 'The branches hang low, within anyone’s reach.')]),
      (('看天上的飛鳥', 'At the birds in the sky'), [{'birds': 'circle', 'at': [0, 0], 'h': 8, 'r': 8}, shot([4, 2, 10], [2, 1.4, 9], [0, 10, -4], 3), S('一羣鳥從頭上繞過去，影子落在他們腳邊。', 'A flock wheels overhead; their shadows pass across the ground at your feet.')])])},
 'gen2a': {
  7: M(('你第一次睜開眼睛。', 'You open your eyes for the first time.'), [
      (('看自己的手', 'Look at your own hands'), [near('adam', 1.7, .5), {'do': 'adam', 'a': 'Interact'}, S('你把手翻過來，又翻過去。', 'You turn your hands over, and over again.')], 'hands'),
      (('摸一摸地上的土', 'Touch the soil on the ground'), [near('adam', 2, .7, 1.1), {'do': 'adam', 'a': 'Fixing_Kneeling', 's': 2.6}, {'fx': 'dust', 'at': 'adam', 'h': .3, 'n': 10, 'r': .4}, S('土在你手指間散開。它和你的手一個顏色。', 'The soil crumbles between your fingers. It is the colour of your hand.')], 'soil')],
      [near('adam', 2.4, .3), S('你站着，只是呼吸。', 'You stand there, and only breathe.', 2400)]),
  17: M(('聲音停了，園子裏很靜。', 'The voice has ceased, and the garden is very still.'), [
      (('往那棵樹看一眼', 'Glance toward that tree'), [{'turn': 'adam', 'at': [9, -24]}, near('adam', 2, 2.6, 1.9), S('樹站在那裏，和別的樹一樣綠。', 'The tree stands there, as green as the others.')], 'eyed'),
      (('轉過身，看其他的樹', 'Turn and look at all the others'), [{'turn': 'adam', 'at': [-20, 0]}, near('adam', 2.4, 2.7, 2.4), {'fx': 'petals', 'at': 'adam', 'n': 30, 'r': 4}, S('你數了一數，數不完。', 'You start to count them, and cannot come to the end.')], 'many')])},
 'gen2': {
  23: M(('她站在你面前。', 'She stands before you.'), [
      (('伸出手', 'Hold out your hand'), [{'do': 'adam', 'a': 'Interact'}, {'do': 'bride', 'a': 'Interact'}, S('她看看你的手，也伸出她的手來。', 'She looks at your hand, and holds out her own.')], 'reach'),
      (('先退一步，好好的看她', 'Step back first and really look'), [{'w': 900}, {'turn': 'bride', 'at': 'adam'}, S('你看着她，她也看着你。活物從來沒有這樣看過你。', 'You look at her, and she at you. No creature has ever looked at you so.')], 'step')]),
  24: M(('遠處有活物抬起頭，望着你們。', 'Far off some creatures raise their heads and watch you both.'), [
      (('招手叫牠們過來', 'Beckon them over'), [{'do': 'adam', 'a': 'Interact'}, {'beasts': 'gather', 'at': [0, -2], 'r': 5}, S('牠們一隻接一隻，往這裏走過來了。', 'One after another they start to come.')], 'wave'),
      (('由牠們看', 'Let them look'), [{'turn': 'adam', 'at': 'bride'}, S('你沒有轉頭。這一刻，你不想給任何東西起名。', 'You do not turn your head. Just now there is nothing you want to name.')])])},
 'gen3': {
  7: M(('葉子編到一半，破了一片。', 'The leaves are half sewn when one of them tears.'), [
      (('再摘一片補上', 'Pick another to mend it'), [{'fx': 'leaves', 'at': 'woman', 'h': 1, 'n': 16, 'r': .4}, {'snd': 'rustle'}, S('補上的那一片，過了一會也捲起來了。', 'Before long the new leaf curls up as well.')], 'torn'),
      (('用手按住', 'Hold it shut with your hand'), [near('adam', 2.2, .5), {'bow': 'adam'}, {'w': 1400}, {'bow': 'adam', 'k': 0}, S('你一隻手按着，就甚麼也不能作了。', 'With one hand holding it, there is nothing else you can do.')])]),
  13: M(('他們都站在光前面。你看着誰？', 'They all stand before the light. Whom do you watch?'), [
      (('看那男人', 'The man'), [near('adam', 1.7, .5), {'bow': 'adam'}, {'w': 1600}, {'bow': 'adam', 'k': 0}, S('他說話的時候，沒有往她那邊看。', 'While he spoke he did not look toward her.')], 'sawman'),
      (('看那蛇', 'The serpent'), [{'show': 'serpent'}, near('serpent', 3, .6, 1.2), {'w': 1000}, S('沒有人問牠話。牠一聲也不出。', 'No one has asked it anything. It makes no sound.')], 'sawserpent')]),
  19: M(('你腳邊長出一棵荊棘。', 'A thorn bush comes up at your feet.'), [
      (('蹲下來看它', 'Crouch down and look at it'), [{'do': 'adam', 'a': 'Crouch_Idle', 's': 2}, near('adam', 1.8, .6, .9), S('刺很尖。刺的中間，有一個很小的苞。', 'The thorns are sharp. Among them is one very small bud.')], 'thorn'),
      (('繞過去', 'Walk round it'), [{'snd': 'rustle'}, S('走了兩步，前面又是一棵。', 'Two steps on, there is another.')])])},
 'gen4': {
  2: M(('兩個孩子長大了，各作各的事。', 'The two boys have grown, each to his own work.'), [
      (('聽田裏的聲音', 'Listen to the field'), [near('cain', 2.4, .6), {'snd': 'rustle'}, {'do': 'cain', 'a': 'Fixing_Kneeling', 's': 2}, S('鋤頭一下一下，很有力。', 'The hoe falls again and again, with strength.')]),
      (('聽羊群的聲音', 'Listen to the flock'), [near('abel', 2.4, .6), {'bto': 's5', 'to': [-6.4, 3.6], 'nb': 1}, {'do': 'abel', 'a': 'Interact'}, S('他叫一聲，羊就抬起頭來。', 'He calls once, and the sheep raise their heads.')])]),
  5: M(('該隱的臉垂下來了。你離他只有幾步。', 'Cain’s countenance has fallen. You are only a few steps from him.'), [
      (('走近他', 'Go nearer to him'), [near('cain', 1.3, .4, 1.4), {'w': 1200}, {'turn': 'cain', 'at': [9, -3]}, S('他知道你來了，卻把臉轉過去。', 'He knows that you have come, and turns his face away.')], 'near'),
      (('看他壇上的籃子', 'Look at the basket on his altar'), [{'cam': {'to': [5.2, 1.9, -8.2], 'at': [3.8, 1.3, -10], 's': 2}}, {'w': 800}, S('果子還是好好的，擺得整整齊齊。', 'The fruit is sound and set out in good order.')], 'basket')]),
  12: M(('田都枯了，只有一穗還是黃的。', 'The whole field is withered; one ear alone is still golden.'), [
      (('把它撿起來', 'Pick it up'), [{'cam': {'to': [8.6, 1.3, 5.4], 'at': [10, .5, 3.4], 's': 2}}, {'fx': 'light', 'at': [10, .5, 3.4], 'n': 12, 'r': .2}, {'snd': 'rustle'}, S('你把那一穗握在手裏，沒有讓人看見。', 'You close your hand over the ear, and let no one see.')], 'grain'),
      (('留在那裏', 'Leave it there'), [{'snd': 'gust'}, {'fx': 'dust', 'at': [10, .4, 3.4], 'n': 20, 'r': .6}, S('一陣風過去，就找不到它了。', 'A wind goes by, and it can no longer be found.')])]),
  15: M(('該隱抬起頭來。', 'Cain raises his head.'), [
      (('看他的臉', 'Look at his face'), [{'bow': 'cain', 'k': 0}, near('cain', 1.1, .3, 1.5), {'w': 1500}, S('他還是該隱。只是現在，他身上有了記號。', 'He is still Cain. But now there is a mark upon him.')]),
      (('把眼睛移開', 'Turn your eyes away'), [{'cam': {'to': [9, 1.8, 8], 'at': [12.2, .1, 6.9], 's': 2}}, {'w': 900}, S('你看見的是地上那根杖。', 'What you see is the staff on the ground.')])])},
 'gen6': {
  7: M(('風裏有人笑，也有人哭。', 'On the wind there is laughter, and there is weeping.'), [
      (('往哭聲那邊看', 'Look toward the weeping'), [{'show': 'p2'}, {'put': {'p2': [10, 6, .6]}}, {'do': 'p2', 'a': 'Crouch_Idle', 'loop': 1}, shot([5, 2, 9], [7.8, 1.5, 8.2], [10, .8, 6], 3), S('有一個人坐在地上。走過的人都沒有停。', 'Someone is sitting on the ground. No one who passes stops.')], 'cry'),
      (('往笑聲那邊看', 'Look toward the laughter'), [{'show': ['p1', 'p3']}, {'put': {'p1': [10, 4, 1.2], 'p3': [11.4, 4.4, -2]}}, shot([5, 2, 9], [7.4, 1.8, 7.4], [10.8, 1.2, 4.2], 3), {'do': 'p1', 'a': 'Hit_Chest'}, S('笑的人手裏拿的，是別人的東西。', 'What the one who laughs is holding belongs to someone else.')])]),
  10: M(('三個兒子走過來，看你手裏拿的是甚麼。', 'Your three sons come over to see what is in your hand.'), [
      (('把斧子遞給他們', 'Hand them the axe'), [{'hold': 'adam', 'it': 'axe'}, {'do': 'adam', 'a': 'Interact'}, {'hold': 'adam', 'it': None}, {'hold': 'shem', 'it': 'axe'}, S('大的接過去，在手裏掂了一掂。', 'The first takes it and weighs it in his hand.'), {'hold': 'shem', 'it': None}]),
      (('先坐下，和他們說話', 'Sit down first and talk with them'), [{'do': 'adam', 'a': 'Sitting_Idle', 'loop': 1}, {'par': [[{'do': k, 'a': 'Sitting_Idle', 'loop': 1}] for k in ('shem', 'ham', 'japh')]}, {'w': 1200}, S('你說的他們還不懂，卻都沒有走開。', 'They do not yet understand what you say, but none of them goes away.'), *[{'do': k, 'a': 'Idle', 'loop': 1} for k in ('adam', 'shem', 'ham', 'japh')]])]),
  21: M(('食物都搬進去了，你手裏還有一籃。', 'The food has been carried in, and one basket is still in your hands.'), [
      (('也搬進方舟', 'Carry it into the ark too'), [{'hold': 'adam', 'it': 'basket'}, {'go': 'adam', 'to': [-4, 7]}, {'hold': 'adam', 'it': None}, S('一籃也不少。', 'Not a basket is missing.', 2200)]),
      (('放在門外的路邊', 'Set it down by the path outside'), [{'hold': 'adam', 'it': 'basket'}, {'go': 'adam', 'to': [1.4, 11.6]}, {'do': 'adam', 'a': 'PickUp_Table'}, {'hold': 'adam', 'it': None}, {'show': 'loaf'}, near('loaf', 2.6, .5, 1.2), S('你把籃子放在路邊，沒有叫誰。', 'You set the basket by the path, and call no one.')], 'left')])},
 'gen7': {
  10: M(('七天過去了，天還是晴的。', 'Seven days have gone by, and the sky is still clear.'), [
      (('走到外面看天', 'Go out and look at the sky'), [{'cam': {'to': [2, 1.6, 14], 'at': [-10, 22, -20], 's': 3}}, {'w': 900}, S('西邊有一點雲，很薄。你看了很久，它沒有散開。', 'In the west there is a wisp of cloud. You watch it for a long time; it does not disperse.')]),
      (('留在門裏等', 'Wait inside the door'), [{'cam': {'to': [-14, 3.4, 9], 'at': [-24, 5, 6], 's': 3}}, {'w': 900}, S('活物都安靜下來，像是聽見了甚麼。', 'The animals have grown quiet, as though they heard something.')])]),
  16: M(('門關上了。外面有聲音。', 'The door is shut. There are sounds outside.'), [
      (('把手放在門上', 'Lay your hand on the door'), [{'cam': {'to': [-19, 4.6, 8], 'at': [-24.6, 5.2, 6], 's': 2.4}}, {'snd': 'thud', 'v': .5}, {'w': 1400}, S('門很厚。你推了一下，它不動。關門的不是你。', 'The door is thick. You push, and it does not move. It was not you who shut it.')], 'door'),
      (('走到裏面去', 'Go farther in'), [{'snd': 'rumble', 'v': .5}, {'cam': {'to': [-8, 5, 16], 'at': [-30, 8, 6], 's': 2.4}}, S('你往裏面走，聲音漸漸小了。', 'You go farther in, and the sounds grow faint.')])]),
  20: M(('山都看不見了。', 'The mountains can no longer be seen.'), [
      (('往下看', 'Look down'), [{'cam': {'abs': 1, 'to': [-6, 34, 22], 'at': [-22, 27, 12], 's': 3}}, {'w': 900}, S('水是黑的。你起初認得的地方，都在下面。', 'The water is black. All the places you knew are beneath it.')]),
      (('往遠處看', 'Look into the distance'), [{'cam': {'abs': 1, 'to': [0, 33, 40], 'at': [60, 32, -200], 's': 3}}, {'w': 900}, S('水和天連在一起，分不出哪裏是邊。', 'Water and sky run together, with no telling where one ends.')])]),
  24: M(('又過了一天，四圍還是水。', 'Another day has gone by, and still there is water all round.'), [
      (('在木板上刻一道', 'Cut a notch in a plank'), [{'cam': {'abs': 1, 'to': [-6, 29, 24], 'at': [-24.6, 27, 9], 's': 2.6}}, {'snd': 'thud', 'v': .35}, {'w': 700}, {'snd': 'thud', 'v': .35}, S('一道挨着一道，這塊板已經快刻滿了。', 'Notch beside notch: this plank is almost full.')]),
      (('問妻子今天是第幾天', 'Ask your wife what day it is'), [{'cam': {'abs': 1, 'to': [30, 33, 60], 'at': [-34, 25, 6], 's': 3}}, S('她說了一個數，你記的是另一個。', 'She tells you a number. You had counted another.')])]),
  '8:4': M(('方舟碰到了甚麼，停住了。', 'The ark touches something, and stops.'), [
      (('叫醒全家', 'Wake your household'), [{'snd': 'thud'}, {'w': 600}, S('大家都起來了，站着不敢動，怕它又漂走。', 'They all get up, and stand quite still, for fear it should drift again.')]),
      (('先自己聽一聽', 'Listen by yourself first'), [{'quiet': 1}, {'w': 2200}, S('沒有水拍打的聲音了。你聽見角落裏有一隻羊在打鼾。', 'The slap of the water has stopped. In a corner you can hear a sheep snoring.')], 'listen')]),
  '8:17': M(('可以出去了。全家都看着你。', 'You may go out. All your household look at you.'), [
      (('自己先踏出一步', 'Take the first step yourself'), [{'go': 'adam', 'to': [-20, 6]}, near('adam', 2.6, .4), S('你的腳踏在木板上，試了一試，沒有晃。', 'You set your foot on the plank and try it. It does not sway.')]),
      (('先往裏面喊一聲', 'Call back inside first'), [{'turn': 'adam', 'at': [-34, 6]}, {'do': 'adam', 'a': 'Interact'}, {'snd': 'breath'}, S('裏面的活物全都動了起來。', 'Inside, every creature begins to stir.')])]),
  '8:12': M(('鴿子沒有再回來。', 'The dove does not come back.'), [
      (('一直望着窗外', 'Keep looking out of the window'), [{'cam': {'abs': 1, 'to': [-18, 12.2, -4], 'at': [20, 14, -60], 's': 3}}, {'w': 1600}, S('天黑了，窗戶還開着。', 'It grows dark, and the window is still open.')], 'window'),
      (('放心的把窗戶關上', 'Close the window, content'), [{'snd': 'thud', 'v': .4}, S('牠找到落腳的地方了。', 'She has found a place to rest her feet.')])])},
 'gen8': {
  '8:22': M(('田裏的青苗才剛冒出來。', 'The first green blades are only just showing in the field.'), [
      (('蹲下來等它長', 'Crouch and wait for it to grow'), [{'cam': {'to': [10.6, .9, -4], 'at': [14, .2, -8], 's': 2.4}}, {'prop': 'field', 'grow': .55, 's': 3}, S('你等着等着，忘了自己在等。', 'You wait and wait, until you forget that you are waiting.')]),
      (('去看遠處的方舟', 'Look over at the ark'), [{'cam': {'to': [8, 3, 12], 'at': [-30, 6, 2], 's': 2.4}}, {'w': 700}, S('已經有鳥在屋頂上作窩了。', 'Birds are already nesting on its roof.')])]),
  2: M(('活物忽然都躲着你。', 'All at once the animals shy away from you.'), [
      (('伸出手，站着不動', 'Hold out your hand and keep still'), [near('adam', 2.6, .7), {'do': 'adam', 'a': 'Interact'}, {'w': 900}, S('沒有一隻過來。你的手舉到酸了。', 'Not one of them comes. Your arm begins to ache.')], 'hand'),
      (('往前追幾步', 'Go a few steps after them'), [{'go': 'adam', 'to': [4, 2.6]}, {'beasts': 'flee', 'at': [4, 2]}, S('你越走近，牠們退得越遠。', 'The nearer you go, the farther they draw off.')])]),
  7: M(('三個兒子望着遠處的空地。', 'Your three sons gaze at the empty land far off.'), [
      (('指給他們看', 'Point it out to them'), [{'turn': 'adam', 'at': [20, -30]}, {'do': 'adam', 'a': 'Interact'}, {'cam': {'to': [-1, 3, 11], 'at': [14, 3, -40], 's': 2.6}}, S('那麼大的地，現在只有你們幾個人。', 'So wide a land, and for now only the few of you.')]),
      (('叫他們再坐一會', 'Ask them to sit a little longer'), [{'par': [[{'do': k, 'a': 'Sitting_Idle', 's': 2.6}] for k in ('adam', 'shem', 'ham', 'japh')]}, near('shem', 3, .5), S('他們坐下來了，眼睛還是看着遠處。', 'They sit, but their eyes are still on the distance.')])]),
  11: M(('天邊又起了一片雲。', 'A cloud rises again at the edge of the sky.'), [
      (('往方舟那裏退', 'Draw back toward the ark'), [{'world': {'lum': .7}}, {'go': 'adam', 'to': [-4, 7]}, near('adam', 2.6, 2.4, 1.9), S('你自己也沒有想到，腳就往那裏走了。', 'Before you know it, that is the way your feet are going.')], 'back'),
      (('站在原地', 'Stand where you are'), [{'world': {'lum': .7}}, near('adam', 1.8, .4), S('你把手放在壇的石頭上。石頭還是溫的。', 'You lay a hand on the stones of the altar. They are still warm.')], 'stay')]),
  14: M(('雨點落在你手背上。', 'A drop of rain falls on the back of your hand.'), [
      (('仰起臉來', 'Lift up your face'), [near('adam', 1.4, .4, 1.3), {'w': 1500}, S('雨很小。這是第一次，下雨的時候你沒有數日子。', 'It is a light rain. For the first time you do not count the days while it falls.')]),
      (('叫大家都來看', 'Call everyone to look'), [{'do': 'adam', 'a': 'Interact'}, {'cam': {'to': [-6, 3, 14], 'at': [4, 3, -6], 's': 2.4}}, S('他們跑過來，笑着，衣服都濕了。', 'They come running and laughing, their clothes all wet.')])])},
 'gen11': {
  4: M(('有人遞給你一塊還沒有燒的磚，叫你刻上名字。', 'Someone hands you a brick not yet burned, and tells you to scratch your name on it.'), [
      (('刻上自己的名字', 'Scratch your name on it'), [{'show': 'adam'}, {'hold': 'm4', 'it': 'brick'}, {'do': 'm4', 'a': 'Interact'}, {'fx': 'dust', 'at': 'm4', 'h': 1, 'n': 8, 'r': .2}, S('你刻得很深。他把它和別的磚一起放進窰裏。', 'You scratch it deep. He puts it in the kiln with the rest.'), {'hold': 'm4', 'it': None}], 'name'),
      (('還給他，甚麼也不刻', 'Give it back with nothing on it'), [{'do': 'm4', 'a': 'Hit_Chest'}, S('他看了你一眼，把自己的名字刻上去了。', 'He looks at you, and scratches his own name there.')])]),
  8: M(('一羣一羣的人走過你身邊。', 'One company after another goes past you.'), [
      (('把水囊遞給一個不認識的人', 'Offer your water to a stranger'), [{'show': 'm6'}, {'put': {'m6': [1, 7, 0], 'adam': [1, 9, 3.14]}}, {'show': 'adam'}, {'cam': {'to': [4.4, 1.8, 9.6], 'at': [1, 1.2, 8], 's': 1.6}}, {'hold': 'adam', 'it': 'pot'}, {'do': 'adam', 'a': 'Interact'}, {'hold': 'adam', 'it': None}, {'hold': 'm6', 'it': 'pot'}, S('他接過去，喝了一口，又遞還給你。', 'He takes it, drinks a mouthful, and hands it back to you.'), {'hide': 'm6'}], 'share'),
      (('看塔頂上還有沒有人', 'Look whether anyone is still on the tower'), [{'cam': {'to': [10, 2, 8], 'at': [0, 26, -34], 's': 2.4}}, {'w': 900}, S('架子上掛着一件衣服，被風吹着。', 'A garment hangs on the scaffold, blowing in the wind.')])])},
 'gen12': {
  5: M(('走了一天，羅得問：還有多遠？', 'After a day’s journey Lot asks how much farther it is.'), [
      (('說：我不知道', 'Say that you do not know'), [near('lot', 2.2, .5), {'do': 'lot', 'a': 'Idle_Talking', 's': 1.6}, {'turn': 'lot', 'at': 'adam'}, S('他等你說下去。你沒有再說甚麼。', 'He waits for you to go on. You say nothing more.')], 'dontknow'),
      (('指着前面的山', 'Point to the hills ahead'), [{'do': 'adam', 'a': 'Interact'}, {'cam': {'to': [3, 2.6, 6], 'at': [-10, 7, -50], 's': 2.6}}, S('過了那座山，前面又是一座山。', 'Beyond that hill there is another hill.')])]),
  7: M(('有個本地人遠遠站着，看你們。', 'One of the people of the land stands far off, watching you.'), [
      (('向他招手', 'Wave to him'), [{'show': 'k1'}, {'put': {'k1': [-2, -14, -.6]}}, {'cam': {'to': [-5.4, 1.8, -7], 'at': 'k1', 's': 2.4}}, {'do': 'adam', 'a': 'Interact'}, {'w': 700}, {'go': 'k1', 'to': [1, -18]}, S('他沒有招手，轉身走了。走了幾步，又回頭看一次。', 'He does not wave back, but turns to go. A few steps on he looks round once more.'), {'hide': 'k1'}], 'greet'),
      (('不理會，去找石頭', 'Pay no heed, and look for stones'), [{'turn': 'adam', 'at': 's1'}, near('adam', 2.2, .6), S('要築壇，得先有石頭。', 'To build an altar there must first be stones.')])]),
  9: M(('帳棚又拆了，要往前行。', 'The tent is down again, and you are to go on.'), [
      (('回頭看一眼那座壇', 'Look back at the altar'), [{'turn': 'adam', 'at': 'alt2'}, {'cam': {'to': [16, 2, -3], 'at': [9, 1, -14], 's': 2.4}}, {'w': 700}, S('煙很細，還沒有斷。', 'The smoke is thin, and has not yet ceased.')]),
      (('帶頭往前走', 'Lead the way on'), [{'go': 'adam', 'to': [20, 0]}, S('牲畜跟上來了。沒有人問要走到哪一天。', 'The herds follow. No one asks how many days it will be.')])])},
 'gen13': {
  7: M(('一隻羊擠到你腿邊。你不知道牠是誰的。', 'A sheep pushes up against your leg. You cannot tell whose it is.'), [
      (('看看牠的耳朵', 'Look at its ear'), [{'cam': {'to': [-1.4, 1.2, 8], 'at': 'f:woolly-sheep5', 's': 2}}, {'w': 900}, S('是羅得的。牠卻一直跟着你的羊喫草。', 'It is Lot’s. Yet it has been grazing with your sheep all along.')], 'ear'),
      (('由牠擠着', 'Let it be'), [{'w': 600}, S('是誰的都要喝水。', 'Whoever it belongs to, it needs water.')])]),
  12: M(('羅得走遠了。', 'Lot is far off now.'), [
      (('舉起手來揮一揮', 'Raise your hand and wave'), [{'show': 'lot'}, {'cam': {'to': [9, 1.9, 9.4], 'at': 'adam', 's': 1.6}}, {'do': 'adam', 'a': 'Interact'}, {'do': 'adam', 'a': 'Interact'}, S('太遠了。你不知道他有沒有看見。', 'It is too far. You do not know whether he saw.')], 'wave'),
      (('一直看到看不見', 'Watch until he is out of sight'), [{'cam': {'to': [12, 2.4, 6], 'at': [40, 2, -20], 's': 3}}, {'w': 1200}, S('最後不見的，是牲畜揚起的塵土。', 'The last thing to vanish is the dust of the herds.')])]),
  16: M(('你抓起一把塵沙。', 'You take up a handful of dust.'), [
      (('數數看', 'Try to count it'), [near('adam', 1.5, .4, 1.2), {'do': 'adam', 'a': 'Crouch_Idle', 's': 2}, S('一、二、三……風一吹，又要從頭數。', 'One, two, three … a breath of wind, and you must begin again.')], 'count'),
      (('讓它從手裏流下去', 'Let it run through your fingers'), [near('adam', 1.6, .4), {'fx': 'dust', 'at': 'adam', 'h': 1, 'n': 40, 'r': .15}, S('流了很久。原來一把有這麼多。', 'It runs for a long time. So much, in a single handful.')])])},
 'gen15': {
  3: M(('帳棚門口的燈快要滅了。', 'The lamp at the tent door is almost out.'), [
      (('添一點油', 'Add a little oil'), [{'cam': {'to': [.4, 1.5, 15.4], 'at': [-2.4, .8, 13.4], 's': 2}}, {'snd': 'flame'}, {'glow': [-2.4, .9, 13.4], 'size': 5, 's': 4}, {'w': 800}, S('火又亮起來，照着空的那半邊帳棚。', 'It burns up again, and lights the empty half of the tent.')], 'oil'),
      (('由它滅', 'Let it go out'), [{'hide': 'fire'}, {'prop': 'tent', 'lamp': 0}, {'world': {'lum': .18}}, {'w': 900}, S('暗了以後，外面反而看得更清楚。', 'Once it is dark, you can see more clearly outside.')], 'unlit')]),
  11: M(('鳥還在遠處打轉。', 'The birds still wheel in the distance.'), [
      (('站着守住', 'Stay on your feet and keep watch'), [{'turn': 'adam', 'at': [0, -20]}, {'world': {'lum': .6, 'sun': .4}}, near('adam', 2.6, 2.6, 1.9), {'w': 900}, S('日頭一點一點往下落。你沒有坐下。', 'Little by little the sun goes down. You do not sit.')], 'guard'),
      (('坐下來歇一歇', 'Sit down and rest a while'), [{'do': 'adam', 'a': 'Sitting_Idle', 's': 2.4}, near('adam', 2, .6, 1.1), S('你一坐下，就覺得累了。', 'As soon as you sit, you feel how tired you are.')])]),
  16: M(('四圍全是黑的。', 'It is utterly dark on every side.'), [
      (('聽', 'Listen'), [{'quiet': 1}, {'w': 2200}, S('連蟲子都不出聲。', 'Not even an insect makes a sound.')]),
      (('等', 'Wait'), [{'w': 2600}, {'glow': [0, .6, -9], 'size': 3, 's': 4}, S('遠處有一點火光，慢慢近了。', 'Far off there is a spark of fire, slowly coming nearer.')])]),
  18: M(('地從這一頭鋪到那一頭。', 'The land spreads from one end to the other.'), [
      (('往南看', 'Look to the south'), [{'cam': {'to': [4, 8, -4], 'at': [6, 2, 60], 's': 3}}, {'w': 600}, S('那邊是埃及的河。你去過，又回來了。', 'That way lies the river of Egypt. You have been there, and come back.')]),
      (('往北看', 'Look to the north'), [{'cam': {'to': [-4, 8, 16], 'at': [-6, 3, -60], 's': 3}}, {'w': 600}, S('那邊是大河。你是從河的那一邊來的。', 'That way lies the great River. You came from the other side of it.')])])},
 'gen12b': {
  10: M(('井底只剩一點水。', 'There is only a little water at the bottom of the well.'), [
      (('讓最小的羊先喝', 'Let the smallest sheep drink first'), [{'bto': 'woolly-sheep1', 'to': [-8.2, 7]}, {'cam': {'to': [-10.6, 1.2, 9.8], 'at': [-8.6, .4, 6.8], 's': 2}}, {'snd': 'water'}, {'w': 900}, S('牠喝得很快，喝完還舔了舔石頭。', 'It drinks fast, and when it has done it licks the stone.')], 'lambdrink'),
      (('裝進皮袋，路上用', 'Fill a skin for the road'), [{'hold': 'sarai', 'it': 'bag'}, {'turn': 'sarai', 'at': [-9, 6]}, near('sarai', 2, .5), {'do': 'sarai', 'a': 'Interact'}, S('皮袋只裝了一半。撒萊把口紮得很緊。', 'The skin is only half full. Sarai ties the neck very tight.'), {'hold': 'sarai', 'it': None}])]),
  13: M(('撒萊聽完了。經文沒有記她回答甚麼。', 'Sarai has heard. Her answer is not recorded.'), [
      (('看她的臉', 'Look at her face'), [near('sarai', 1.5, .5, 1.5), {'w': 1100}, S('她看着他，沒有說話。', 'She looks at him, and does not speak.')]),
      (('看前面的河', 'Look at the river ahead'), [{'cam': {'to': [8, 2.6, 2], 'at': [34, 0, -14], 's': 3}}, {'w': 800}, S('河邊一片綠。他們很久沒有看見這樣的顏色了。', 'All is green along the river. It is long since they saw such a colour.')])]),
  15: M(('宮門關上了。', 'The gate of the palace has closed.'), [
      (('留在門口', 'Stay by the gate'), [{'cam': {'to': [12.4, 1.8, -13], 'at': [15, 2, -21.6], 's': 2.4}}, {'w': 1200}, S('門很厚，裏面的聲音一點也聽不見。', 'The door is thick. Nothing can be heard from within.')], 'gate'),
      (('看亞伯蘭', 'Look at Abram'), [near('abram', 2, .5), {'turn': 'abram', 'at': [15, -20]}, {'bow': 'abram'}, {'w': 900}, S('他站在那裏，手裏甚麼也沒有拿。', 'He stands there with nothing in his hands.'), {'bow': 'abram', 'k': 0}])]),
  17: M(('宮裏的燈忽明忽暗，人跑來跑去。', 'The palace lamps flicker; people run to and fro.'), [
      (('跟着跑過去的人', 'Follow the one who runs past'), [{'cam': {'near': ['eg2', 2.8, .6, 1.7], 's': 1.6}}, {'go': 'eg2', 'to': [13, -9], 'run': 1}, {'turn': 'eg2', 'at': [15, -20]}, {'w': 500}, S('他跑到院子當中停下來，不知道要去叫誰。', 'He runs to the middle of the court and stops, not knowing whom to call.')]),
      (('看院子裏的駱駝', 'Look at the camels in the court'), [{'cam': {'to': [17, 2, -2.6], 'at': [20, 1.4, -6.4], 's': 2}}, {'prop': 'c1', 'kneel': 1}, S('駱駝不管這些，跪下來睡了。', 'The camel takes no notice; it kneels down and goes to sleep.'), {'prop': 'c1', 'kneel': 0, 'nb': 1}])]),
  20: M(('一隻駱駝跪在地上，不肯走。', 'One camel is on its knees and will not move.'), [
      (('推一推牠', 'Give it a push'), [{'cam': {'to': [13.4, 1.8, -1], 'at': [17.6, 1, -5], 's': 1.6}}, {'prop': 'c2', 'kneel': 1, 's': .6}, {'fx': 'dust', 'at': 'c2', 'n': 20, 'r': .8}, {'snd': 'breath'}, S('牠哼了一聲，連頭也沒有轉。', 'It grunts, and does not so much as turn its head.')]),
      (('坐下來等牠', 'Sit down and wait for it'), [{'cam': {'to': [13.4, 1.2, -1.4], 'at': [17.6, 1, -5], 's': 1.6}}, {'prop': 'c2', 'kneel': 1, 's': .6}, {'w': 1600}, S('牠嚼着草，看看你，又看看前面走遠的人。', 'It chews, looks at you, and looks at the others going off ahead.')], 'waitcamel')])},
 'gen14': {
  3: M(('谷裏有許多黑色的坑。', 'The valley is full of black pits.'), [
      (('走近一個看看', 'Go up to one and look'), [{'cam': {'to': [16.4, 1.5, 5.6], 'at': [14, .1, 2], 's': 2}}, {'w': 1300}, S('黑得照得出天空。它慢慢冒了一個泡。', 'It is so black that the sky shows in it. Slowly it gives up one bubble.')]),
      (('丟一塊石頭進去', 'Throw a stone in'), [{'cam': {'to': [16.8, 1.8, 6], 'at': [14, .1, 2], 's': 1.6}}, {'snd': 'thud'}, {'fx': 'dust', 'at': [14, .2, 2], 'n': 6, 'r': .2}, {'w': 1500}, S('石頭沒有濺起水來。它停了一下，才慢慢沉下去。', 'The stone makes no splash. It rests a moment, and then slowly goes under.')])]),
  13: M(('他跑得喘不過氣來。', 'He has run until he has no breath.'), [
      (('先遞水給他', 'First give him water'), [{'hold': 'adam', 'it': 'bag'}, {'go': 'adam', 'to': [-7.6, 8.6]}, {'do': 'adam', 'a': 'Interact'}, {'hold': 'adam', 'it': None}, {'hold': 'k9', 'it': 'bag'}, near('k9', 1.9, .6), S('他一口氣喝完，才說得出羅得的名字。', 'He drinks it down at once; only then can he say the name of Lot.'), {'hold': 'k9', 'it': None}], 'water'),
      (('蹲下來聽他說', 'Crouch down and listen'), [{'do': 'adam', 'a': 'Crouch_Idle', 's': 2}, near('k9', 2, .6, 1.2), S('他說得斷斷續續。你聽見一個名字：羅得。', 'He speaks in snatches. You catch one name: Lot.')])]),
  14: M(('人都到齊了。', 'All have come.'), [
      (('從頭數一次', 'Count them from the first'), [{'cam': {'to': [-2, 1.8, 2.6], 'at': [-12, 1.2, -4], 's': 2}}, {'turn': 'adam', 'at': [-9, -4]}, {'do': 'adam', 'a': 'Interact'}, {'w': 900}, S('三百一十六、三百一十七、三百一十八。一個不少。', 'Three hundred sixteen, seventeen, eighteen. Not one is missing.')], 'counted'),
      (('看看他們腳上的鞋', 'Look at the sandals on their feet'), [{'cam': {'to': [-6.6, .7, 5.4], 'at': [-8.4, .2, 3], 's': 2}}, {'w': 1000}, S('鞋帶都繫緊了。這條路很長。', 'Every thong is tied tight. It is a long road.')])]),
  18: M(('餅和酒擺在你面前。', 'Bread and wine are set before you.'), [
      (('先拿餅給最累的人', 'First give bread to the most tired'), [{'go': 'adam', 'to': [.4, 3.2]}, {'turn': 'adam', 'at': 'w1'}, {'do': 'adam', 'a': 'Interact'}, {'hold': 'adam', 'it': None}, {'hold': 'w1', 'it': 'loaf'}, near('w1', 2.2, .6), S('他追了一夜，手還在抖。餅掰開，是熱的。', 'He has pursued all night and his hands still shake. The bread is warm when it is broken.'), {'hold': 'w1', 'it': None}], 'share'),
      (('雙手接過來', 'Take it with both hands'), [near('adam', 1.8, .5, 1.4), {'bow': 'adam'}, {'w': 900}, {'bow': 'adam', 'k': 0}, S('你這才想起，從但回來，你還沒有坐下過。', 'Only now do you recall that since Dan you have not once sat down.')])]),
  23: M(('你袖子上黏着一根線，不是你的。', 'A thread is clinging to your sleeve. It is not yours.'), [
      (('拿下來，放回去', 'Take it off and put it back'), [{'go': 'adam', 'to': [2.4, 6.4]}, {'hold': 'adam', 'it': 'thread'}, {'show': 'yarn'}, near('adam', 1.6, .5, 1.3), {'do': 'adam', 'a': 'Interact'}, {'hold': 'adam', 'it': None}, {'put': {'yarn': [3, 7.4]}}, S('你把線放回那一堆上面。所多瑪王看着你，沒有說話。', 'You lay the thread back upon the heap. The king of Sodom watches, and says nothing.')], 'thread'),
      (('拍一拍袖子', 'Brush your sleeve'), [near('adam', 1.6, .5, 1.3), {'do': 'adam', 'a': 'Hit_Chest'}, {'fx': 'dust', 'at': 'adam', 'h': 1, 'n': 10, 'r': .2}, S('線飄下去，落在他的財物上。', 'It floats down and settles upon his goods.')])])},
 'gen16': {
  1: M(('夏甲提着水罐走過，灑出一點水。', 'Hagar goes by with a jar, and spills a little water.'), [
      (('看灑在地上的水', 'Look at the water on the ground'), [{'cam': {'to': [-1.4, .9, 10.8], 'at': [-3, .05, 8.8], 's': 1.8}}, {'fx': 'splash', 'at': [-3, .1, 8.8], 'n': 10, 'r': .2}, {'w': 1000}, S('幾點水落在乾土上，一會就不見了。', 'A few drops fall on the dry ground, and in a moment they are gone.')], 'drops'),
      (('看她的手', 'Look at her hands'), [near('hagar', 1.5, .6, 1.2), {'w': 900}, S('手指磨得很粗。水罐每天都是她提的。', 'Her fingers are rough. It is she who carries the jar every day.')])]),
  6: M(('她走遠了。水罐還在井邊。', 'She is already far off. Her jar is still by the well.'), [
      (('把水罐扶正', 'Set the jar upright'), [{'show': 'jar'}, {'cam': {'to': [-.2, 1, 9.4], 'at': [1.3, .2, 7.6], 's': 2}}, {'w': 1000}, S('罐子裏還有半罐水，映着天。', 'It is still half full, and the sky is in it.')]),
      (('看她往哪裏走', 'See which way she goes'), [{'cam': {'to': [5, 3, 4], 'at': [14, .6, -20], 's': 2.4}}, {'w': 900}, S('是往南的路。她沒有帶水。', 'It is the road to the south. She has taken no water.')])]),
  10: M(('水面上有數不清的光點。', 'There are lights beyond number on the water.'), [
      (('試着數數看', 'Try to count them'), [{'cam': {'to': [13.6, 1.3, -13.4], 'at': [12, .1, -16], 's': 2}}, {'fx': 'light', 'at': [12, .2, -16], 'n': 60, 'r': 1.5, 'rep': 3, 'ev': 600}, {'w': 1200}, S('才數到七，水一動，全都換了位置。', 'You have only come to seven when the water stirs, and all have changed places.')]),
      (('看她的臉', 'Look at her face'), [near('hagar', 1.5, .5, 1.4), {'w': 1200}, S('她嘴唇動了動，像是也在數。', 'Her lips move, as though she too were counting.')])]),
  12: M(('遠處有一匹野驢跑過。', 'Far off a wild ass goes running.'), [
      (('看牠一直跑遠', 'Watch it run out of sight'), [{'cam': {'to': [8, 2, -13], 'at': 'f:Donkey2', 's': 1.6}}, {'bto': 'Donkey2', 'to': [-22, -34], 'run': 1, 'nb': 1}, {'w': 1700}, S('沒有繩子，也沒有人趕牠。', 'There is no rope on it, and no one drives it.')], 'ass'),
      (('看地上的蹄印', 'Look at its hoof-prints'), [{'cam': {'to': [11, 1, -23], 'at': [9, 0, -26], 's': 2}}, {'fx': 'dust', 'at': [9, .1, -26], 'n': 12, 'r': .6}, {'w': 900}, S('蹄印很深，一步比一步遠。', 'The prints are deep, each farther apart than the last.')])])},
 'gen17': {
  3: M(('你的臉貼着地。', 'Your face is to the ground.'), [
      (('聞見土的味道', 'Smell the soil'), [{'cam': {'to': [1.2, .4, 5], 'at': [0, .2, 3.6], 's': 2}}, {'fx': 'dust', 'at': [0, .05, 3.4], 'n': 6, 'r': .2}, {'w': 900}, S('昨夜下過露水。土是涼的。', 'There was dew in the night. The soil is cool.')]),
      (('看眼前的一根草', 'Look at one blade of grass'), [{'cam': {'to': [.8, .3, 4.4], 'at': [0, .2, 3], 's': 2}}, {'w': 1000}, S('草上有一隻小蟲，和你一樣伏着不動。', 'On it is a small insect, as still and low as you are.')])]),
  8: M(('這地你寄居了二十四年。', 'For twenty-four years you have sojourned in this land.'), [
      (('抓一把土在手裏', 'Take up a handful of its soil'), [near('adam', 1.7, .5, 1.3), {'do': 'adam', 'a': 'Fixing_Kneeling', 's': 1.8}, {'fx': 'dust', 'at': 'adam', 'h': .5, 'n': 14, 'r': .15}, S('這一把，你還沒有買過，也沒有人賣過給你。', 'You have never bought this handful, nor has anyone sold it to you.')]),
      (('回頭看自己的帳棚', 'Look back at your tent'), [{'turn': 'adam', 'at': [-11, 13]}, {'cam': {'to': [1.6, 2.2, 1.6], 'at': [-10, 1, 12.4], 's': 2}}, {'w': 900}, S('繩子和橛子，一拔就可以走。你拔過很多次了。', 'Cords and pegs: pull them up and you can go. You have done it many times.')])]),
  17: M(('你笑了。', 'You have laughed.'), [
      (('用袖子遮住嘴', 'Cover your mouth with your sleeve'), [near('adam', 1.6, .5, .9), {'do': 'adam', 'a': 'Hit_Chest'}, S('遮住了嘴，肩膀還在抖。', 'Your mouth is hidden, but your shoulders still shake.')], 'laugh'),
      (('在心裏算一算歲數', 'Reckon up the years'), [near('adam', 1.7, .5, 1), {'w': 900}, S('一百加九十。你又算了一次，還是一樣。', 'A hundred, and ninety. You reckon it again, and it comes out the same.')])]),
  20: M(('十二個首領。你想記住這個數目。', 'Twelve princes. You want to remember the number.'), [
      (('在地上排十二塊石頭', 'Set twelve stones on the ground'), [{'show': 'twelve'}, {'turn': 'adam', 'at': [1.4, 3.2]}, {'do': 'adam', 'a': 'Fixing_Kneeling', 's': 1.8}, {'cam': {'to': [3.4, 1.9, 6], 'at': [1.4, .1, 3.2], 's': 2}}, {'w': 700}, S('你數了兩遍，剛好排成一圈。', 'You count them twice. They make just one ring.')], 'twelve'),
      (('用手指頭數', 'Count on your fingers'), [near('adam', 1.6, .5, 1.3), {'do': 'adam', 'a': 'Interact'}, S('手指頭只有十個，還差兩個。', 'You have only ten fingers. There are two over.')])]),
  25: M(('以實瑪利坐在你旁邊。', 'Ishmael is sitting beside you.'), [
      (('把外衣披在他身上', 'Put your cloak about him'), [near('ish', 1.9, .5, 1.1), {'do': 'adam', 'a': 'Interact'}, {'w': 600}, {'do': 'adam', 'a': 'Sitting_Idle', 'loop': 1}, S('他把衣服拉緊了，沒有說話。', 'He draws it close, and says nothing.')], 'cloak'),
      (('遞水給他', 'Hand him some water'), [near('ish', 1.9, .5, 1.1), {'hold': 'ish', 'it': 'bag'}, {'w': 900}, S('他喝了一口，又遞回來給你。', 'He takes one mouthful, and hands it back to you.'), {'hold': 'ish', 'it': None}])])},
 'gen18': {
  1: M(('天正熱，連羊都不動。', 'It is so hot that even the sheep are still.'), [
      (('閉上眼睛歇一會', 'Close your eyes for a while'), [near('adam', 1.8, .5, 1.1), {'bow': 'adam'}, {'w': 1200}, {'bow': 'adam', 'k': 0}, S('你才閉上眼，又睜開了。好像有人來了。', 'You have hardly closed your eyes when you open them. Someone seems to have come.')]),
      (('看遠處晃動的熱氣', 'Watch the heat shimmer far off'), [{'cam': {'to': [-6.6, 1.3, 7], 'at': [2.4, 1, -9], 's': 2}}, {'glow': [2.4, 1.2, -9], 'size': 5, 's': 4, 'op': .5}, {'w': 1200}, S('路上甚麼也沒有。再看一眼，好像有甚麼在發亮。', 'There is nothing on the road. You look again, and something seems to shine.')])]),
  7: M(('你從牛群跑回來，氣還沒有喘過來。', 'You have run back from the herd and are out of breath.'), [
      (('自己去拿奶酪', 'Go yourself for the curds'), [{'go': 'adam', 'to': [-4.4, 10], 'run': 1}, {'hold': 'adam', 'it': 'pot'}, near('adam', 2, .5), S('九十九歲的人，今天跑了三趟。', 'Ninety-nine years old, and it is your third run today.'), {'hold': 'adam', 'it': None}]),
      (('看看撒拉的餅', 'See how Sarah’s cakes are doing'), [{'cam': {'to': [-8.8, 1.3, 3.4], 'at': [-11.6, .3, 4.5], 's': 2}}, {'show': ['fire', 'bake']}, {'snd': 'flame'}, {'w': 900}, S('餅鼓起來了。香味飄到樹下。', 'The cakes have risen, and the smell of them drifts to the tree.')])]),
  8: M(('他們喫的時候，你站在旁邊。', 'While they eat, you stand by.'), [
      (('看看還缺甚麼', 'See whether anything is lacking'), [{'cam': {'to': [-.6, 1.6, 1.6], 'at': [1.8, .1, -1.2], 's': 2}}, {'w': 1100}, S('餅、奶、肉都有。你把奶壺挪近了一點。', 'Bread, milk and meat are there. You move the jug a little nearer.')], 'serve'),
      (('擦一擦額上的汗', 'Wipe the sweat from your brow'), [near('adam', 1.7, .5, 1.5), {'do': 'adam', 'a': 'Interact'}, S('你這才發覺，自己從剛才就沒有坐下過。', 'Only now do you notice that all this while you have not sat down.')])]),
  10: M(('帳棚口的簾子動了一下。', 'The curtain at the tent door has stirred.'), [
      (('往那邊看', 'Look that way'), [{'turn': 'adam', 'at': [-9, 8]}, {'cam': {'to': [-4.6, 1.5, 8.8], 'at': [-8, 1.2, 8.8], 's': 2}}, {'snd': 'rustle'}, {'w': 900}, S('沒有風。簾子後面有人。', 'There is no wind. Someone is behind the curtain.')], 'curtain'),
      (('裝作沒有看見', 'Pretend you have not seen'), [near('adam', 1.8, .5, 1.5), {'w': 900}, S('你把奶壺端正，它本來就是正的。', 'You set the jug straight. It was straight already.')])]),
  15: M(('四圍一下子安靜下來。', 'All at once it is very quiet.'), [
      (('看撒拉', 'Look at Sarah'), [near('sarah', 1.8, .5, 1.5), {'w': 1100}, S('她低着頭，手裏捏着衣角。', 'Her head is bowed; she is twisting the hem of her robe.')]),
      (('低頭看自己的腳', 'Look down at your own feet'), [{'bow': 'adam'}, near('adam', 1.8, .5, 1.2), {'w': 900}, S('你想起自己也笑過。', 'You remember that you laughed too.'), {'bow': 'adam', 'k': 0}])])},
 'gen19': {
  12: M(('他們問：你這裏還有甚麼人？', 'They ask whom else you have here.'), [
      (('用手指數一數', 'Count them on your fingers'), [{'cam': {'to': [-5.4, 1.6, -3.4], 'at': [-6.6, 1.35, -5.4], 's': 1.8}}, {'turn': 'adam', 'at': [-5.4, -3.4]}, {'do': 'adam', 'a': 'Interact'}, {'w': 500}, S('妻子、兩個女兒、兩個女婿。你的手指停在那裏，再也數不下去。', 'Wife, two daughters, two sons-in-law. Your finger stops there, and there are no more to count.')], 'count'),
      (('看看睡着的街道', 'Look out at the sleeping street'), [{'cam': {'to': [-7.8, 1.7, -4.6], 'at': [4, 1.2, 6], 's': 2}}, {'w': 1200}, S('一盞一盞的燈都滅了。你住了這麼多年，叫得出名字的沒有幾家。', 'One by one the lamps are out. After all these years, there are few houses you could name.')])]),
  16: M(('天快亮了，你還站在門口。', 'It is nearly day, and you are still at the door.'), [
      (('想想屋裏還有甚麼', 'Think what is still inside'), [{'turn': 'adam', 'at': [-8, -6]}, {'cam': {'to': [-6.4, 1.6, 0], 'at': [-8, 1.2, -6], 's': 1.8}}, {'w': 1100}, S('箱子、毯子、銀子。你一樣一樣地想，天又亮了一些。', 'The chest, the rugs, the silver. You go over them one by one, and it grows a little lighter.')], 'things'),
      (('看看妻子', 'Look at your wife'), [{'turn': 'adam', 'at': 'lw'}, {'cam': {'near': ['lw', 1.6, .5, 1.45], 's': 1.8}}, {'w': 1200}, S('她也在看這房子。', 'She too is looking at the house.')], 'wife')]),
  20: M(('那邊有一座小城。', 'There is a little city over there.'), [
      (('量一量有多遠', 'Judge how far it is'), [{'cam': {'to': [.8, 1.7, 11.4], 'at': [0, 1.4, 48], 's': 2}}, {'w': 1000}, S('跑得快，日出以前到得了。', 'If you run, you can be there by sunrise.')]),
      (('握住小女兒的手', 'Take your younger girl’s hand'), [{'turn': 'adam', 'at': 'd2'}, {'go': 'd2', 'to': [-.1, 12.2], 'sp': 1.4}, {'cam': {'near': ['d2', 1.7, .6, 1.3], 's': 1.8}}, {'w': 800}, S('她的手是冰的。你把它握緊。', 'Her hand is like ice. You hold it tight.')], 'hand')]),
  25: M(('地在腳下震動。', 'The ground is shaking under you.'), [
      (('把女兒拉到身邊', 'Draw your daughters close'), [{'par': [[{'go': 'd1', 'to': [-.1, 43.2], 'sp': 2}], [{'go': 'd2', 'to': [1, 43.2], 'sp': 2}]]}, {'cam': {'near': ['adam', 2.2, .3, 1.4], 's': 1.8}}, {'shake': 1, 'amp': .05}, {'w': 700}, S('三個人擠在一起。你數了一數，只有三個。', 'The three of you press together. You count, and there are only three.')], 'three'),
      (('低頭看自己的影子', 'Look down at your shadow'), [{'cam': {'near': ['adam', 2, .2, 1.8], 's': 1.8}}, {'bow': 'adam'}, {'w': 1300}, {'bow': 'adam', 'k': 0}, S('影子有兩個：一個是日頭的，一個是火的。', 'There are two shadows: one from the sun, and one from the fire.')])])},
 'gen18b': {
  19: M(('路在這裏往下走，前面看得見平原。', 'Here the road goes down, and the plain is in sight.'), [
      (('找一找羅得從前走的路', 'Look for the road that Lot took'), [{'turn': 'adam', 'at': [6, -84]}, {'cam': {'to': [-1.6, 2.8, 2.6], 'at': [6, 1, -60], 's': 2.4}}, {'w': 900}, S('草已經長滿了。只有你還認得是哪一條。', 'It is all grown over. Only you still know which it was.')]),
      (('看看身邊的光', 'Look at the lights beside you'), [{'cam': {'to': [-1.8, 1.6, .6], 'at': [2.4, 1.3, -3.6], 's': 2}}, {'w': 1200}, S('日頭在西邊，光卻沒有影子。', 'The sun is in the west, yet these lights cast no shadow.')])]),
  22: M(('那二位走遠了。你沒有跟上去。', 'The two have gone far off. You have not followed.'), [
      (('往前站一步', 'Take a step forward'), [{'go': 'adam', 'to': [-.2, -.4], 'sp': 1}, {'cam': {'near': ['adam', 2.2, .6, 1.5], 's': 2}}, {'w': 700}, S('你的心跳得很快。', 'Your heart is beating fast.')]),
      (('站着不動', 'Stand quite still'), [{'cam': {'near': ['adam', 2.4, .6, 1.5], 's': 2}}, {'w': 1400}, S('你站了很久。腳底下有一塊石頭頂着，你也沒有換地方。', 'You stand a long while. A stone is hard under your foot, but you do not shift.')], 'leg')]),
  26: M(('你心裏想到一家人。', 'There is one household on your mind.'), [
      (('數數羅得家有幾個人', 'Count those in Lot’s house'), [{'cam': {'near': ['adam', 1.8, .5, 1.4], 's': 2}}, {'do': 'adam', 'a': 'Interact'}, {'w': 600}, S('羅得、他的妻子、兩個女兒。你伸出四根手指頭。', 'Lot, his wife, two daughters. You hold up four fingers.')], 'four'),
      (('數數地上的石頭', 'Count the pebbles on the ground'), [{'cam': {'to': [1.2, 1.7, 3.6], 'at': [-1.8, 0, 1.2], 's': 2}}, {'w': 1200}, S('五十塊，沒有錯。你又數了一次。', 'Fifty; there is no mistake. You count them once more.')])]),
  31: M(('你的聲音越來越小。', 'Your voice grows smaller and smaller.'), [
      (('吸一口氣', 'Draw a breath'), [{'cam': {'near': ['adam', 1.7, .5, 1.5], 's': 1.8}}, {'snd': 'breath'}, {'w': 1200}, S('你想，再說一次，就一次。', 'Once more, you think. Only once more.')]),
      (('看看天色', 'Look at the sky'), [{'cam': {'to': [-2, 1.2, 3], 'at': [10, 14, -40], 's': 2}}, {'w': 1200}, S('日頭快落了。光還在你面前，沒有走。', 'The sun is almost down. The light is still before you; it has not gone.')])])},
}

o19H = [{'hide': ['gt', 'hm', 'h1', 'h2', 'h3', 'h4', 'h5', 's1', 's2', 's3', 's4', 's5', 's6', 'lw', 'ab', 'far', 'g2', 'salt', 'mat', 'cakes', 'bas']}, {'show': ['adam', 'z1', 'z2', 'z3', 'd1', 'd2', 'fire']}, {'bow': 'adam', 'k': 0}, {'do': 'adam', 'a': 'Idle', 'loop': 1}, {'do': 'd1', 'a': 'Idle', 'loop': 1}, {'do': 'd2', 'a': 'Idle', 'loop': 1}, {'prop': 'fire', 'rain': 0, 'smoke': 1, 'now': 1}]
HIDDEN = {
 'gen1': [
  H(('羊眼中的第六日', 'The sixth day, as a sheep saw it'), ('在草裏蹲下來過的人，才看得見', 'Seen only by one who has crouched in the grass'), ('從草裏往上看，那人很高，手是空的。他也蹲了下來。', 'Seen from the grass the man is very tall, and his hands are empty. Then he crouches down too.'),
    [FULL, {'show': ['man', 'woman']}, {'put': {'man': [0, 4, .3]}}, {'bto': 'woolly-sheep', 'to': [1.4, 5.6]}, shot([1, .45, 8.6], [.8, .5, 7.2], [0, 1.5, 4], 9), IN, {'w': 2200}, {'do': 'man', 'a': 'Crouch_Idle', 'loop': 1}, {'cam': {'to': [.8, .5, 7], 'at': [0, .8, 4], 's': 3}}, {'w': 1500}], ['low']),
  H(('暗處的星', 'Stars in the dark'), ('先看暗的那一邊', 'Look first toward the dark side'), ('第一日你看過的那片暗，甚麼也沒有。現在那裏滿了星。', 'On the first day you looked into that darkness and there was nothing. Now it is full of stars.'),
    [{'world': {'lum': .16, 'sun': 0, 'moon': 1, 'stars': 1, 'clouds': .1}}, {'cam': {'from': [-2, 2, 12], 'to': [-3, 2, 11], 'at': [-40, 26, 20], 's': 9}}, IN, {'fx': 'light', 'at': [-14, 6, 14], 'n': 30, 'r': 8, 'rep': 4, 'ev': 1100}, {'w': 5500}], ['dark'])],
 'gen2a': [
  H(('你從那裏起來的地方', 'The place you rose from'), ('記得土是甚麼顏色', 'Remember the colour of the soil'), ('地上有一個人形的凹處，正好和你一樣長。你在旁邊種下一棵苗。', 'In the ground is a hollow the shape of a man, just as long as you are. Beside it you set a young plant.'),
    [FULL, {'show': 'hollow'}, {'prop': 'hollow', 'plant': 0}, {'put': {'adam': [2.6, 9, 3.6]}}, shot([-3, 3.4, 9], [-1.8, 2.3, 8.4], [.4, .3, 5.8], 9), IN, {'go': 'adam', 'to': [1.6, 6.6]}, {'turn': 'adam', 'at': [.95, 5.8]}, {'do': 'adam', 'a': 'Fixing_Kneeling', 's': 3}, {'fx': 'dust', 'at': [.95, .1, 5.8], 'n': 16, 'r': .3}, {'prop': 'hollow', 'plant': 1}, {'fx': 'petals', 'at': [.95, .3, 5.8], 'n': 12, 'r': .4}, {'do': 'adam', 'a': 'Crouch_Idle', 'loop': 1}, {'w': 1200}], ['soil']),
  H(('自己回來的鹿', 'The deer that came back by itself'), ('趕走了，才等得到', 'Only one who drove it off can wait for it'), ('你趕走的那隻鹿，沒有人去找牠。傍晚牠自己回來了，站在看得見你的地方。', 'No one went to look for the deer you chased off. Toward evening it came back by itself, and stood where it could see you.'),
    [{'world': {'lum': .6, 'sun': .5}}, {'hide': 'hollow'}, {'put': {'adam': [0, 6, .4]}}, {'do': 'adam', 'a': 'Sitting_Idle', 'loop': 1}, {'bput': {'Deer': [9, -6]}}, shot([-4.4, 1.7, 8.2], [-3.6, 1.5, 7.6], [1.6, .9, 3.4], 9), IN, {'w': 1500}, {'bto': 'Deer', 'to': [3.4, 1.6], 'face': [0, 6]}, {'w': 1500}, {'turn': 'adam', 'at': 'f:Deer'}, {'w': 1200}], ['chased'])],
 'gen2': [
  H(('輪到牠們看', 'Their turn to look'), ('向遠處招過手', 'You beckoned to those far off'), ('從前是你看牠們，一隻一隻的看。現在牠們站成一圈，看着你們兩個。', 'Once it was you who looked at them, one after another. Now they stand in a ring and look at the two of you.'),
    [FULL, {'put': {'adam': [-.5, 2, 0], 'bride': [.5, 2, 0]}}, {'beasts': 'gather', 'at': [0, 2], 'r': 4.6}, shot([7, 5, 10], [4.4, 3, 9], [0, .8, 2], 9), IN, {'w': 3000}, {'par': [[{'turn': 'adam', 'at': 'bride'}], [{'turn': 'bride', 'at': 'adam'}]]}, {'beasts': 'calm'}, {'w': 1500}], ['wave']),
  H(('走錯的路', 'The wrong turnings'), ('找錯三次以上', 'Look in the wrong place three times or more'), ('你帶她把找過的地方再走一遍。每到一處，你就說：這裏沒有你。她笑了。', 'You take her round all the places where you had looked. At each one you say: you were not here. And she laughs.'),
    [FULL, {'beasts': 'back'}, {'put': {'adam': [-4, 7, 1.6], 'bride': [-5, 6.2, 1.6]}}, shot([-1, 2.4, 12], [3, 2.2, 11], 'bride', 10), IN, {'par': [[{'go': 'adam', 'to': [0, 5], 'sp': 1.4}], [{'go': 'bride', 'to': [-1, 4.4], 'sp': 1.4}]]}, {'do': 'adam', 'a': 'Interact'}, {'par': [[{'go': 'adam', 'to': [4, 3], 'sp': 1.4}], [{'go': 'bride', 'to': [3, 2.4], 'sp': 1.4}]]}, {'do': 'adam', 'a': 'Interact'}, {'do': 'bride', 'a': 'Interact'}, {'w': 600}], ['erred'])],
 'gen3': [
  H(('荊棘上的花', 'A flower on the thorns'), ('刺的中間有一個苞', 'Among the thorns there was a bud'), ('你蹲下來看過的那棵荊棘，開了一朵很小的花。她把它指給你看。', 'The thorn bush you crouched to look at has opened one very small flower. She points it out to you.'),
    [FULL, {'thorns': [22, 14], 'n': 14, 'r': 1}, {'put': {'adam': [23.6, 15.4, -2.4], 'woman': [22.8, 16, 3.4]}}, shot([25.6, 1.8, 18.4], [24.4, 1.3, 17.2], [22, .5, 14], 9), IN, {'do': 'woman', 'a': 'Interact'}, {'do': 'adam', 'a': 'Crouch_Idle', 'loop': 1}, {'fx': 'petals', 'at': [22, .5, 14], 'n': 14, 'r': .3, 'rep': 3, 'ev': 900}, {'w': 2400}], ['thorn']),
  H(('沒有人的園子', 'The garden with no one in it'), ('你看過那個不出聲的', 'You watched the one that made no sound'), ('園子裏靜下來了。果子還掛在樹上，熟了，掉在地上，沒有人聽見。', 'The garden has fallen silent. The fruit still hangs, ripens, and drops to the ground, and no one hears it.'),
    [FULL, {'hide': ['woman', 'serpent']}, {'put': {'adam': [60, 60, 0]}}, {'beasts': 'hide'}, shot([2, 2.4, -10], [5, 2, -14], [9, 3.4, -24], 10), IN, {'fx': 'leaves', 'at': [9, 5, -23], 'n': 16, 'r': 3, 'rep': 4, 'ev': 1500}, {'w': 3200}, {'snd': 'thud', 'v': .35}, {'w': 2600}], ['sawserpent'])],
 'gen4': [
  H(('握在手裏的一穗', 'The ear of grain in your hand'), ('枯了的田裏，還有甚麼是黃的', 'What was still golden in the withered field'), ('你把那一穗撒在別處，自己也忘了。有一天走過，地上站着一片麥子。', 'You scattered that ear in another place, and forgot. One day you pass by, and a patch of wheat is standing there.'),
    [FULL, {'hide': ['cain', 'abel', 'staff', 'fire']}, {'prop': 'field', 'dry': 0, 'grow': .02, 's': .1}, shot([5, 2.4, 9], [7.4, 1.4, 7], [12, .4, 1], 10), IN, {'w': 900}, {'prop': 'field', 'grow': 1, 's': 6}, {'birds': 'cross', 'at': [2, 4], 'h': 4, 'dir': [1, .05, -.3]}, {'w': 1000}], ['grain']),
  H(('他回過頭來', 'He looks back'), ('從田裏就跟着他，後來又走近他', 'You went with him from the field, and later drew near'), ('他走了很遠，忽然停下來，回頭看了一次。一路上只有你跟過他。', 'He has gone a long way when suddenly he stops and looks back. You are the only one who ever went with him.'),
    [{'world': {'lum': .6, 'sun': .5}}, {'show': 'cain'}, {'hide': 'fire'}, {'put': {'cain': [16, 10, 1.4]}}, {'bow': 'cain'}, shot([12, 1.8, 11], [13, 1.7, 11], 'cain', 8), IN, {'go': 'cain', 'to': [24, 11], 'sp': 1.5}, {'w': 900}, {'bow': 'cain', 'k': 0}, {'turn': 'cain', 'at': [13, 11]}, {'cam': {'to': [20, 1.6, 11], 'at': 'cain', 's': 3}}, {'w': 2200}], ['withCain', 'near'])],
 'gen6': [
  H(('門外的籃子', 'The basket by the path'), ('有一籃沒有搬進去', 'One basket was never carried in'), ('夜裏有人來過。籃子空了，擺得好好的，旁邊的腳印往城那邊去，沒有往方舟來。', 'Someone came in the night. The basket is empty and neatly set down. The footprints lead toward the town, not toward the ark.'),
    [{'prop': 'ark', 'frame': 1, 'plank': 1, 'pitch': 1, 's': .1}, {'prop': 'ark', 'roof': 1, 'ramp': 1}, DARK, {'hide': ['shem', 'ham', 'japh', 'wife', 'w1', 'w2', 'w3']}, {'show': ['p3', 'loaf']}, {'put': {'adam': [-20, 6, 1.57], 'p3': [6, 16, -2.6]}}, shot([-2.4, 1.6, 9.4], [-1.4, 1.4, 9.6], [2.4, .7, 12.2], 9), IN, {'go': 'p3', 'to': [2.4, 12.8], 'sp': 1.5}, {'do': 'p3', 'a': 'Crouch_Idle', 's': 2.4}, {'prop': 'loaf', 'full': 0}, {'turn': 'p3', 'at': [-20, 6]}, {'w': 1300}, {'go': 'p3', 'to': [9, 19], 'sp': 1.7}, {'hide': 'p3'}, DAWN, {'w': 1500}], ['left']),
  H(('丟在地上的那一塊', 'The plank that was thrown down'), ('請人幫過忙', 'You asked for help'), ('那個人搬了一塊就丟下走了。你把它撿起來，釘在門邊。方舟上有一塊木板，是他搬來的。', 'The man carried one plank, threw it down and left. You pick it up and nail it beside the door. There is one plank in the ark that he carried.'),
    [FULL, {'prop': 'ark', 'frame': 1, 'plank': 1, 'pitch': 1, 's': .1}, {'prop': 'ark', 'roof': 1, 'ramp': 1}, {'hide': ['p1', 'p2', 'p3']}, {'put': {'adam': [-3, 10, -2.4]}}, shot([1, 1.9, 13], [-2, 2, 13], 'adam', 9), IN, {'do': 'adam', 'a': 'PickUp_Table'}, {'hold': 'adam', 'it': 'plank'}, {'go': 'adam', 'to': [-21.6, 11]}, {'turn': 'adam', 'at': [-30, 11]}, near('adam', 3, 2.4, 1.9), {'do': 'adam', 'a': 'Interact'}, {'snd': 'thud'}, {'w': 500}, {'snd': 'thud'}, {'hold': 'adam', 'it': None}, {'w': 900}], ['asked'])],
 'gen7': [
  H(('兩隻鴿子', 'Two doves'), ('窗戶一直沒有關', 'The window was never closed'), ('你走下方舟，在樹上看見牠。不是一隻，是兩隻。', 'You come down from the ark and see her in a tree. There is not one dove there, but two.'),
    [FULL, {'world': {'deep': -9, 'hills': 1, 'trees': 1, 'grass': 1}, 'now': 1}, {'prop': 'ark', 'float': 0, 'y': 'base'}, {'prop': 'ark', 'roof': 0, 'ramp': 1, 'door': 1, 's': .1}, {'show': ['dove', 'dove2', 'oliv']}, {'prop': 'dove', 'put': [-6, 8, 2]}, {'prop': 'dove2', 'put': [6.3, 2.75, 6.6]}, {'prop': 'dove2', 'rest': 1}, {'put': {'adam': [2.4, 9.4, 2.2]}}, shot([1, 1.7, 11.4], [2, 1.8, 10.6], [6, 2.6, 6.4], 9), IN, {'prop': 'dove', 'fly': [[0, 6, 4], [4, 4, 5.4], [5.7, 2.85, 6.7]], 's': 3.6, 'land': 1}, {'cam': {'to': [2.6, 2, 10.2], 'at': [6, 2.7, 6.6], 's': 4}}, {'w': 2600}], ['window']),
  H(('還在打鼾的那一隻', 'The one still snoring'), ('停下來以後，你先聽了一聽', 'When all had stopped, you listened first'), ('都出來了。你數了一遍，少一隻。那隻打鼾的羊，還睡在裏頭。', 'They are all out. You count them, and one is missing. The sheep that snored is still asleep inside.'),
    [FULL, {'world': {'deep': -9, 'hills': 1, 'trees': 1, 'grass': 1}, 'now': 1}, {'prop': 'ark', 'float': 0, 'y': 'base'}, {'prop': 'ark', 'roof': 0, 'ramp': 1, 'door': 1, 's': .1}, {'bhide': 1}, {'put': {'adam': [-7, 7.6, -1.6]}}, shot([-1, 2.4, 12], [-3.4, 2.4, 11], [-14, 2.6, 6], 9), IN, {'do': 'adam', 'a': 'Interact'}, {'w': 1400}, {'bput': {'woolly-sheep0': [-26, 6]}}, {'bto': 'woolly-sheep0', 'to': [-9.6, 6.6], 'face': [-7, 7.6]}, {'turn': 'adam', 'at': 'f:woolly-sheep0'}, {'w': 1500}], ['listen'])],
 'gen8': [
  H(('沒有進去的門', 'The door you did not enter'), ('雲起來的時候，腳自己動了', 'When the cloud rose, your feet moved by themselves'), ('又下雨了。你站在方舟門口，一隻腳在裏面。你看着雨小下來，停了。你走了出來。', 'It rains again. You stand at the door of the ark with one foot inside. You watch the rain slacken, and stop. And you walk out.'),
    [{'world': {'lum': .45, 'sun': .1}}, {'prop': 'bow', 'on': 0, 's': .1}, {'prop': 'rain', 'on': 1, 's': .3}, {'put': {'adam': [-24.8, 6, 1.57]}}, shot([-13, 5, 11], [-15, 5.2, 9.6], [-25, 5.4, 6], 9), IN, {'snd': 'rumble', 'v': .5}, {'w': 2200}, {'prop': 'rain', 'on': 0, 's': 3}, FULL, {'par': [[{'prop': 'bow', 'on': 1, 's': 5}], [{'go': 'adam', 'to': [-9, 6], 'sp': 1.8}], [{'cam': {'to': [-4.6, 2.4, 11.4], 'at': 'adam', 's': 5}}]]}, {'cam': {'to': [-11.6, 1.8, 11], 'at': [4, 7, -40], 's': 3.4}}, {'w': 3000}], ['back']),
  H(('走近的那一隻', 'The one that came'), ('手舉到酸了', 'Your arm grew tired'), ('你早就忘了那隻手還伸着。有一隻羊走過來，把鼻子放在你手心裏。', 'You had long forgotten that your hand was still held out. A sheep comes up and lays its nose in your palm.'),
    [FULL, {'prop': 'rain', 'on': 0, 's': .1}, {'prop': 'bow', 'on': 1, 's': .3}, {'put': {'adam': [6, 6, .6]}}, {'bput': {'woolly-sheep0': [13, 13]}}, shot([3, 1.5, 9.6], [3.6, 1.2, 8.8], [6.6, .9, 6.8], 9), IN, {'w': 1000}, {'bto': 'woolly-sheep0', 'to': [6.7, 7], 'face': [6, 6]}, {'do': 'adam', 'a': 'Crouch_Idle', 'loop': 1}, {'w': 2200}], ['hand'])],
 'gen11': [
  H(('刻了名字的磚', 'The brick with a name on it'), ('你的名字刻得很深', 'You scratched your name deep'), ('不知過了多少年，風把沙吹開，露出一塊磚。上面刻着字，沒有人會念。', 'Who knows how many years later the wind uncovers a brick in the sand. There is something scratched on it. No one can read it.'),
    [{'hide': MEN_}, {'hide': ['tower', 'kiln', 'b1', 'b2', 'tentA', 'tentB', 'adam']}, {'show': 'b3'}, {'prop': 'b3', 'n': 1}, {'world': {'lum': .85, 'sun': 1, 'grass': 0, 'trees': 0}}, shot([8, 2.4, 14], [5.6, .7, 11], [4.4, .1, 9.8], 9), IN, {'snd': 'gust'}, {'fx': 'dust', 'at': [4.4, .1, 9.8], 'n': 40, 'r': 1.2, 'rep': 4, 'ev': 800}, {'w': 3400}], ['name']),
  H(('一口水', 'A mouthful of water'), ('給過一個不認識的人', 'You gave to a stranger'), ('許多天以後，你在路上走不動了。有人把水遞到你面前。你們說的話不一樣，你卻認得他。', 'Many days later you can walk no farther. Someone holds out water to you. Your words are not the same, but you know him.'),
    [{'world': {'lum': .7, 'sun': .8}}, {'hide': MEN_}, {'show': ['adam', 'm6']}, {'put': {'adam': [24, 24, -1], 'm6': [31, 27, -2]}}, {'do': 'adam', 'a': 'Sitting_Idle', 'loop': 1}, {'bow': 'adam'}, {'hold': 'm6', 'it': 'pot'}, shot([21.4, 1.6, 28], [22, 1.4, 27], [24.6, 1, 24.4], 9), IN, {'go': 'm6', 'to': [25.3, 24.6], 'sp': 1.6}, {'turn': 'm6', 'at': 'adam'}, {'do': 'm6', 'a': 'Interact'}, {'bow': 'adam', 'k': 0}, {'w': 1500}], ['share'])],
 'gen12': [
  H(('坐到火旁的人', 'The one who sat down by the fire'), ('有人回頭看了一次', 'Someone looked back once'), ('夜裏，那個本地人自己來了，在火旁坐下。他指着壇，又指着你。你們說到很晚。', 'In the night that man of the land comes of himself and sits down by the fire. He points to the altar, and to you. You talk until late.'),
    [DARK, {'show': ['tent3', 'fire', 'k1']}, {'prop': 'alt2', 'course': 9, 'fire': 1, 'smoke': 'up'}, {'put': {'adam': [11.8, -15.2, -2], 'k1': [18, -23, -.8]}}, {'do': 'adam', 'a': 'Sitting_Idle', 'loop': 1}, shot([6.4, 2.2, -20.6], [7, 1.7, -19.6], [11, .9, -16], 9), IN, {'go': 'k1', 'to': [12.6, -17.8], 'sp': 2}, {'do': 'k1', 'a': 'Interact'}, {'turn': 'k1', 'at': 'adam'}, {'do': 'k1', 'a': 'Sitting_Idle', 'loop': 1}, {'snd': 'flame'}, {'w': 2000}], ['greet']),
  H(('不再問了', 'He no longer asks'), ('你老實說過「不知道」', 'You owned that you did not know'), ('羅得不再問還有多遠。每天傍晚，他自己就去找支搭帳棚的地方。', 'Lot no longer asks how much farther it is. Every evening he goes off by himself to look for a place to pitch the tent.'),
    [{'world': {'lum': .6, 'sun': .6}}, {'hide': 'tent3'}, {'show': 'lot'}, {'put': {'adam': [8, -10, .4], 'lot': [10, -10, .3]}}, shot([5, 2, -5], [7, 2, -6], 'lot', 9), IN, {'go': 'lot', 'to': [14, -12], 'sp': 1.8}, {'do': 'lot', 'a': 'Interact'}, {'show': 'tent3'}, {'fx': 'dust', 'at': [14.5, .2, -15], 'n': 30, 'r': 2}, {'turn': 'lot', 'at': 'adam'}, {'w': 1800}], ['dontknow'])],
 'gen13': [
  H(('走回來的羊', 'The sheep that came back'), ('你向遠處揮過手', 'You waved to one far off'), ('天快黑了，羅得的一隻羊自己走了回來，站在你的羊群中間。沒有人告訴牠，兩家已經分開了。', 'It is almost dark when one of Lot’s sheep walks back by itself and stands among yours. No one has told it that the two houses have parted.'),
    [{'world': {'lum': .55, 'sun': .4}}, {'hide': ['h1', 'h2', 'h3', 'lot']}, {'put': {'adam': [3, 8, 1.8]}}, {'bput': {'woolly-sheep0': [1.6, 4.4], 'woolly-sheep1': [.2, 5.2], 'woolly-sheep2': [2.6, 3.6], 'woolly-sheep5': [22, 2]}}, shot([-1, 2, 10.6], [.4, 1.8, 10.4], [8, .8, 4], 10), IN, {'w': 700}, {'bto': 'woolly-sheep5', 'to': [3.4, 5]}, {'turn': 'adam', 'at': 'f:woolly-sheep5'}, {'w': 1800}], ['wave']),
  H(('數塵沙的人', 'The man who counted dust'), ('一、二、三……', 'One, two, three …'), ('撒萊出來叫你喫飯。你還蹲在那裏，手心裏的這一把，才數了一個角。', 'Sarai comes out to call you to eat. You are still crouching there. Of the handful in your palm you have counted one corner.'),
    [DARK, {'show': ['tentH', 'sarai']}, {'hide': 'lot'}, {'put': {'adam': [-11, -1, 1.2], 'sarai': [-15, -4, 1.2]}}, {'do': 'adam', 'a': 'Crouch_Idle', 'loop': 1}, {'bow': 'adam'}, shot([-7, 1.6, 2.4], [-8.2, 1.2, 1.2], [-11.2, .8, -1.2], 9), IN, {'fx': 'dust', 'at': [-10.6, .6, -.6], 'n': 8, 'r': .1}, {'w': 1500}, {'go': 'sarai', 'to': [-10, -3]}, {'do': 'sarai', 'a': 'Interact'}, {'bow': 'adam', 'k': 0}, {'turn': 'adam', 'at': 'sarai'}, {'w': 1200}], ['count'])],
 'gen15': [
  H(('落在地上的一顆星', 'A star upon the ground'), ('添過油', 'You added oil'), ('從很高的地方看下來，地上只有一點光，就是你添過油的那盞燈。', 'Seen from very high up there is one point of light on the earth: the lamp to which you added oil.'),
    [{'world': {'lum': .14, 'sun': 0, 'moon': 0, 'stars': 1, 'clouds': 0}}, {'hide': ['rows', 'torch', 'oven']}, {'show': 'fire'}, {'put': {'adam': [-3.4, 12.6, 1]}}, {'do': 'adam', 'a': 'Sitting_Idle', 'loop': 1}, {'glow': [-2.4, .9, 13.4], 'size': 7, 's': 14, 'op': .8}, shot([1, 2, 17], [6, 58, 44], [-2.4, .6, 13.4], 11), IN, {'w': 9500}], ['oil']),
  H(('守望的人睡着了', 'The watchman asleep'), ('鳥還在，你沒有坐下', 'The birds were still there, and you did not sit'), ('你守了一天，到底還是睡着了。後來從中間走過去的，不是你。', 'All day you had kept watch, and at last you slept. It was not you who then passed between.'),
    [{'world': {'lum': .12, 'sun': 0, 'moon': 0, 'stars': 1}}, {'show': ['rows', 'torch']}, {'hide': 'oven'}, {'put': {'adam': [3, 3.4, -1.2]}}, {'lie': 'adam'}, {'slide': 'torch', 'to': [0, -6], 's': .1}, shot([6, 2.6, 7], [5, 1.8, 6.4], [.6, .4, 0], 10), IN, {'snd': 'flame'}, {'slide': 'torch', 'to': [0, 3.6], 's': 8}, {'w': 900}], ['guard'])],
 'gen12b': [
  H(('先找到井的羊', 'The sheep that found the well'), ('有一隻先喝了水', 'One was given water first'), ('那隻先喝到水的小羊長大了。牠走在最前面，先找到了這口井。井裏滿了水。', 'The little sheep that drank first has grown. It walks ahead of all, and is the first to find the well. The well is full.'),
    [{'world': {'grass': 1, 'lum': 1, 'sun': 1, 'moon': 0, 'stars': 0}}, {'hide': ['well', 'sarai', 'c1', 'c2', 'sil', 'ph', 'eg1', 'eg2']}, {'show': ['sp', 'abram', 'lot']}, {'bow': 'abram', 'k': 0}, {'put': {'abram': [3, 9, -1.6], 'lot': [4.4, 10.4, -1.6]}}, {'bput': {'woolly-sheep1': [-2.6, 8], 'woolly-sheep0': [2, 7], 'woolly-sheep2': [2.6, 11], 'Donkey4': [6, 9]}}, shot([-5.4, 1.5, 11.4], [-6.4, 1.2, 10.6], [-7.8, .3, 6.4], 10), IN, {'par': [[{'bto': 'woolly-sheep1', 'to': [-7.4, 6.6], 'face': [-9, 6]}, {'fx': 'splash', 'at': [-8.6, .3, 6.2], 'n': 10, 'r': .2}, {'snd': 'water'}], [{'w': 1500}, {'bto': 'woolly-sheep0', 'to': [-6, 7.4]}], [{'w': 900}, {'go': 'abram', 'to': [-4.4, 7], 'sp': 1.6}]]}, {'w': 1200}], ['lambdrink']),
  H(('最後到的駱駝', 'The last of the camels'), ('你等過一個不肯走的', 'You waited for one that would not go'), ('帳棚都支搭好了，那隻駱駝到天黑才走到。牠看看大家，跪下來就睡了。', 'The tents are all pitched, and that camel only comes in after dark. It looks round at everyone, kneels down, and is asleep.'),
    [DARK, {'show': ['tent', 'abram', 'lot', 'c2']}, {'hide': ['sarai', 'c1', 'sil', 'ph', 'eg1', 'eg2', 'sv']}, {'bow': 'abram', 'k': 0}, {'prop': 'c2', 'kneel': 0, 's': .1}, {'put': {'abram': [-15.6, -5.4, 1.2], 'lot': [-16.8, -4.2, 1.2], 'c2': [-3, -1, -1.9]}}, shot([-10.6, 1.8, .6], [-11.4, 1.6, -.4], [-13.6, 1.1, -5], 11), IN, {'slide': 'c2', 'to': [-13, -4], 's': 6}, {'turn': 'abram', 'at': 'c2'}, {'prop': 'c2', 'kneel': 1, 's': 1.4}, {'snd': 'breath'}, {'fx': 'dust', 'at': 'c2', 'n': 20, 'r': .9}, {'w': 900}], ['waitcamel'])],
 'gen14': [
  H(('多了一個', 'One too many'), ('出發以前，你數過', 'Before you set out, you counted'), ('回來再數一次，多了一個。最後面跟着一個孩子，正學着別人的步子走。', 'Back again, you count once more, and there is one too many. At the very end comes a child, copying the way the others march.'),
    [FULL, {'hide': ['k5', 'k6', 'k8', 'mel', 'pile', 'yarn', 'lot', 'men'] + [f'b{i}' for i in range(10)]}, {'show': ['w1', 'w2', 'w3', 'kid']}, {'hold': 'adam', 'it': None}, {'bow': 'adam', 'k': 0}, {'put': {'adam': [-5, 5, 1.6], 'w1': [4, 7, -1.6], 'w2': [6, 7, -1.6], 'w3': [8, 7, -1.6], 'kid': [10, 7, -1.6]}}, shot([1.4, 1.6, 11.4], [1, 1.2, 10.4], [3.4, .8, 7], 10), IN, {'par': [[{'go': 'w1', 'to': [-3, 7], 'sp': 1.3}], [{'go': 'w2', 'to': [-1, 7], 'sp': 1.3}], [{'go': 'w3', 'to': [1, 7], 'sp': 1.3}], [{'go': 'kid', 'to': [3, 7], 'sp': 1.3}]]}, {'turn': 'adam', 'at': 'kid'}, {'turn': 'w3', 'at': 'kid'}, {'do': 'kid', 'a': 'Interact'}, {'w': 900}], ['counted']),
  H(('那一根線', 'That one thread'), ('你袖子上黏過甚麼？', 'What was it that clung to your sleeve?'), ('所多瑪王回去打開財物，最上面放着一根線，摺得整整齊齊。', 'The king of Sodom goes home and opens his goods. On the very top lies one thread, neatly folded.'),
    [{'world': {'lum': .45, 'sun': .2, 'moon': 1, 'stars': 1}}, {'hide': ['w1', 'w2', 'w3', 'mel', 'lot', 'kid', 'k6', 'k8']}, {'show': ['k5', 'pile', 'yarn']}, {'put': {'adam': [-40, 30], 'k5': [15, 9.2, -.7], 'pile': [14, 10.4], 'yarn': [14, 10.4]}}, {'bow': 'k5'}, shot([12, 1.7, 13.4], [13.1, .75, 11.6], [14, .2, 10.4], 8), IN, {'glow': [14, .5, 10.5], 'size': 1.6, 's': 8, 'op': .4}, {'w': 3600}, {'do': 'k5', 'a': 'Crouch_Idle', 'loop': 1}, {'cam': {'to': [11.4, 1.9, 15.4], 'at': [14.6, .8, 11.2], 's': 2.6}}, {'w': 1600}], ['thread'])],
 'gen16': [
  H(('灑出來的水', 'The water that was spilled'), ('水罐裏少了一點', 'There was a little less in the jar'), ('春天，從井到帳棚，一路開着小花。那是她每天提水走過、灑過水的地方。', 'In spring small flowers bloom all the way from the well to the tent, wherever she goes by each day and the jar spills over.'),
    [FULL, {'world': {'grass': 1}}, {'pillar': 0}, {'show': ['hagar', 'jar'] + [f'fl{i}' for i in range(8)]}, {'hide': ['abram', 'sarai', 'boy', 'jar']}, {'hold': 'hagar', 'it': 'pot'}, {'put': {'hagar': [2.8, 7.6, -1.4]}}, {'bput': {'woolly-sheep0': [8, 16], 'woolly-sheep1': [10, 15]}}, shot([1.4, 1.5, 12], [-.8, 1.1, 11.8], [-2.4, .4, 8], 10), IN, {'go': 'hagar', 'to': [-6, 9.8], 'sp': 1.2}, {'fx': 'petals', 'at': [-3, .3, 8.2], 'n': 20, 'r': 2}, {'w': 900}], ['drops']),
  H(('誰也不讓誰', 'Neither gives way'), ('你看着牠跑遠', 'You watched it run out of sight'), ('過了幾年，一個孩子趴在水邊喝水，對面一匹野驢也在喝。兩個同時抬起頭來，誰也不讓誰。', 'Some years on, a child bends to drink at the spring; across from him drinks a wild ass. Both raise their heads at once, and neither gives way.'),
    [FULL, {'world': {'grass': .3}}, {'pillar': 0}, {'hide': ['abram', 'sarai', 'hagar']}, {'show': 'boy'}, {'put': {'boy': [9.8, -15.4, 1.8]}}, {'bput': {'Donkey2': [15, -16.6]}}, {'bto': 'Donkey2', 'to': [14.8, -16.6], 'face': [9.8, -15.4], 'idle': 'Eating', 'nb': 1}, {'do': 'boy', 'a': 'Fixing_Kneeling', 'loop': 1}, {'bow': 'boy'}, shot([11.6, 2, -4.4], [11.9, 1.5, -6], [12, .6, -16], 10), IN, {'snd': 'water'}, {'w': 3600}, {'bow': 'boy', 'k': 0}, {'do': 'boy', 'a': 'Idle', 'loop': 1}, {'bto': 'Donkey2', 'to': [14.6, -16.6], 'face': [9.8, -15.4], 'idle': 'Idle_2', 'nb': 1}, {'w': 2600}], ['ass'])],
 'gen17': [
  H(('另一個人的笑聲', 'Someone else laughing'), ('你笑過，又遮住了', 'You laughed, and hid it'), ('第二年，帳棚裏又有笑聲。這一次不是你，也不是撒拉，是一個嬰孩。', 'The next year there is laughter in the tent again. This time it is not you, nor Sarah. It is a baby.'),
    [FULL, {'pillar': 0}, {'hide': ['w1', 'w2', 'w3', 'ish', 'fire', 'nat']}, {'show': 'sarah'}, {'bow': 'adam', 'k': 0}, {'do': 'adam', 'a': 'Idle', 'loop': 1}, {'do': 'sarah', 'a': 'Sitting_Idle', 'loop': 1}, {'hold': 'sarah', 'it': 'baby'}, {'put': {'sarah': [-7.6, 11.6, 1.5], 'adam': [-2, 9, -1]}}, shot([-1.6, 2, 14.4], [-2.6, 1.5, 14], [-6.8, .9, 11.2], 10), IN, {'snd': 'rustle'}, {'go': 'adam', 'to': [-6.4, 10.8], 'sp': 1.5}, {'turn': 'adam', 'at': 'sarah'}, {'bow': 'adam'}, {'w': 2600}, {'bow': 'adam', 'k': 0}, {'hold': 'sarah', 'it': None}], ['laugh']),
  H(('十二塊石頭', 'Twelve stones'), ('你怕自己忘記一個數目', 'You were afraid to forget a number'), ('第二天早上，以實瑪利在你排的十二塊石頭當中跳來跳去，一塊也沒有踩到。', 'Next morning Ishmael is leaping about within your ring of twelve stones, and touches not one of them.'),
    [FULL, {'pillar': 0}, {'hide': ['w1', 'w2', 'w3', 'sarah', 'fire', 'nat']}, {'show': ['ish', 'twelve']}, {'do': 'ish', 'a': 'Idle', 'loop': 1}, {'bow': 'adam', 'k': 0}, {'do': 'adam', 'a': 'Idle', 'loop': 1}, {'put': {'adam': [-3, 7, 2.4], 'ish': [.4, 5.4, 2.6]}}, shot([5, 2.6, 8], [4.6, 2, 7.2], [1.2, .5, 3.4], 10), IN, {'go': 'ish', 'to': [1.4, 3.4], 'run': 1}, {'go': 'ish', 'to': [2, 2.8], 'run': 1}, {'go': 'ish', 'to': [.8, 2.8], 'run': 1}, {'go': 'ish', 'to': [1.4, 3.6], 'run': 1}, {'turn': 'ish', 'at': 'adam'}, {'do': 'ish', 'a': 'Interact'}, {'w': 900}], ['twelve'])],
 'gen18': [
  H(('最後一塊餅', 'The last cake'), ('你只顧着看別人缺甚麼', 'You looked only to what others lacked'), ('客人走了，你才想起自己還沒有喫。你轉身去拿最後一塊餅，一隻羊正在嚼。', 'The visitors have gone before you recall that you have not eaten. You turn to take the last cake. A sheep is chewing it.'),
    [FULL, {'hide': ['g3', 'sarah', 'dish', 'cakes2']}, {'show': ['mat', 'cakes', 'milk']}, {'bow': 'adam', 'k': 0}, {'do': 'adam', 'a': 'Idle', 'loop': 1}, {'put': {'adam': [6, 1.4, 1.2]}}, {'bput': {'woolly-sheep3': [-2.4, 1.4]}}, shot([-1.6, 1.8, 4], [-.4, 1.2, 2.8], [1.8, .5, -1], 10), IN, {'bto': 'woolly-sheep3', 'to': [.4, -.4], 'face': [1.4, -1]}, {'hide': 'cakes'}, {'snd': 'crunch'}, {'turn': 'adam', 'at': [1.4, -1]}, {'go': 'adam', 'to': [3, -.4]}, {'do': 'adam', 'a': 'Interact'}, {'w': 1200}], ['serve']),
  H(('簾子又動了一下', 'The curtain stirs again'), ('沒有風，有甚麼動了一下', 'There was no wind, yet something stirred'), ('過了一年，簾子又動了一下。撒拉從裏面走出來，懷裏抱着一個孩子。', 'A year goes by, and the curtain stirs again. Sarah comes out from behind it with a child in her arms.'),
    [FULL, {'hide': ['g3', 'mat', 'cakes', 'cakes2', 'milk', 'dish', 'fire', 'bake', 'bas'] + [f'fl{i}' for i in range(10)]}, {'show': 'sarah'}, {'bow': 'sarah', 'k': 0}, {'do': 'sarah', 'a': 'Idle', 'loop': 1}, {'hold': 'sarah', 'it': 'baby'}, {'bow': 'adam', 'k': 0}, {'do': 'adam', 'a': 'Idle', 'loop': 1}, {'put': {'sarah': [-10, 8, 1.6], 'adam': [-4, 9.4, -1.8]}}, shot([-2, 1.8, 5], [-3.4, 1.5, 6], [-8, 1.1, 8], 10), IN, {'snd': 'rustle'}, {'w': 900}, {'go': 'sarah', 'to': [-6.6, 8.2], 'sp': 1.1}, {'go': 'adam', 'to': [-5.6, 8.8], 'sp': 1.2}, {'turn': 'adam', 'at': 'sarah'}, {'bow': 'adam'}, {'w': 1500}, {'bow': 'adam', 'k': 0}, {'hold': 'sarah', 'it': None}], ['curtain'])],
 'gen19': [
  H(('一塊布', 'A scrap of cloth'), ('你拉過一個人的袖子', 'You pulled at someone’s sleeve'), ('你鬆開手，才發現一直握着一塊布，是女婿袖子上的。', 'You open your hand and find that you have been holding a scrap of cloth all along. It is from your son-in-law’s sleeve.'),
    [{'world': {'lum': .3, 'sun': 0, 'moon': 1, 'stars': 1}}, *o19H, {'hide': ['d1', 'd2']}, {'put': {'adam': [-1, 46, .4]}}, {'do': 'adam', 'a': 'Sitting_Idle', 'loop': 1}, shot([2, 1.7, 49.4], [.6, 1.2, 47.8], [-1, .9, 46], 9), IN, {'w': 1400}, {'do': 'adam', 'a': 'Interact'}, {'bow': 'adam'}, {'w': 2600}], ['sleeve']),
  H(('門口的一盆水', 'A basin at the door'), ('你給客人端過水', 'You brought water for your guests'), ('瑣珥有一家人開了門，端出一盆水，請你洗洗腳。你站在那裏，哭了。', 'In Zoar a door opens, and someone brings out a basin and bids you wash your feet. You stand there and weep.'),
    [{'world': {'lum': .34, 'sun': 0, 'moon': 1, 'stars': 1}}, *o19H, {'show': ['s6', 'bas']}, {'put': {'adam': [2.2, 46, .5], 'd1': [1.2, 45, .5], 'd2': [2.9, 44.8, .3], 's6': [3.8, 47.6, -2.4], 'bas': [2.9, 46.9, 0]}}, shot([-1.2, 2, 48.4], [.2, 1.7, 48], [3, .9, 46.6], 10), IN, {'do': 's6', 'a': 'Interact'}, {'snd': 'water'}, {'w': 900}, {'bow': 'adam'}, {'do': 'adam', 'a': 'Crouch_Idle', 'loop': 1}, {'w': 2400}], ['water'])],
 'gen18b': [
  H(('四塊石頭', 'Four pebbles'), ('你伸出過四根手指頭', 'You held up four fingers'), ('夜裏你又回到那裏，從十塊石頭當中撿起四塊，握在手裏，睡着了。', 'In the night you go back, pick four of the ten pebbles, and fall asleep with them in your hand.'),
    [{'world': {'lum': .3, 'sun': 0, 'moon': 1, 'stars': 1}}, {'hide': ['g1', 'g2', 'g3', 'sarah']}, {'show': 'peb'}, {'prop': 'peb', 'n': 10, 's': .1}, {'bow': 'adam', 'k': 0}, {'do': 'adam', 'a': 'Idle', 'loop': 1}, {'put': {'adam': [-4.6, 6, 2.4]}}, shot([1, 1.8, 4.6], [-.4, 1.2, 4], [-2.4, .4, 1.4], 10), IN, {'go': 'adam', 'to': [-2.8, 1.8], 'sp': 1.4}, {'do': 'adam', 'a': 'Fixing_Kneeling', 's': 1.8}, {'prop': 'peb', 'n': 6, 's': 1.2}, {'do': 'adam', 'a': 'Sitting_Idle', 'loop': 1}, {'bow': 'adam'}, {'w': 1800}], ['four']),
  H(('站得太久了', 'Standing too long'), ('你一步也沒有挪動', 'You did not shift one step'), ('話說完了，你才發現腳早就麻了，一步也走不動。最後是撒拉出來把你扶回去的。', 'Only when it is over do you find that your legs have gone numb, and you cannot take one step. In the end Sarah has to come and help you home.'),
    [{'world': {'lum': .5, 'sun': .3, 'moon': 0, 'stars': 0}}, {'hide': ['g1', 'g2', 'g3']}, {'show': 'sarah'}, {'bow': 'adam', 'k': 0}, {'do': 'adam', 'a': 'Idle', 'loop': 1}, {'do': 'sarah', 'a': 'Idle', 'loop': 1}, {'put': {'adam': [-.6, .4, -.4], 'sarah': [-5, 8, 2.6]}}, shot([3.2, 1.9, 5.4], [2, 1.6, 5.8], [-1.7, .8, 1.8], 10), IN, {'do': 'adam', 'a': 'Interact'}, {'shake': .3, 'amp': .02}, {'do': 'adam', 'a': 'Hit_Chest'}, {'go': 'sarah', 'to': [-1.4, 1.2], 'sp': 2}, {'turn': 'sarah', 'at': 'adam'}, {'do': 'sarah', 'a': 'Interact'}, {'par': [[{'go': 'adam', 'to': [-2.2, 3.4], 'sp': .6}], [{'go': 'sarah', 'to': [-2.9, 3], 'sp': .6}]]}], ['leg'])],
}

EXTRA = {
 'gen16': [{'k': 'jar', 'kind': 'item', 'it': 'pot', 'x': 1.3, 'z': 7.6, 's': 1.3}],
 'gen2a': [{'k': 'hollow', 'kind': 'hollow', 'x': 0, 'z': 6}],   # 隱藏的結局要用到的東西
 'gen6': [{'k': 'loaf', 'kind': 'basket', 'x': 2, 'z': 12.2}],
 'gen7': [{'k': 'dove2', 'kind': 'bird', 'x': 6, 'z': 6, 'color': '0xe9e2d6', 's': 1.6}, {'k': 'oliv', 'kind': 'bush', 'x': 7.4, 'z': 6, 'h': 4.6}],
}
# 前面作過的事，在中途就有回應（不必等到結局）
def payback(i, f):
    at = lambda v: next(b for b in f if b['t'] in ('read', 'hear') and v in (b.get('v') or []))['acts'].setdefault(str(v), [])
    if i == 'gen12b': at('13:1').append({'if': 'lambdrink', 'then': [{'bto': 'woolly-sheep1', 'to': [-9, 11], 'nb': 1}, {'cam': {'near': ['f:woolly-sheep1', 3, .6, 1], 's': 2}}, {'w': 900}]})
    if i == 'gen14':
        at(14).append({'if': 'water', 'then': [{'show': 'k9'}, {'put': {'k9': [-6, 1, 2.8]}}, {'cam': {'near': ['k9', 2.6, .6, 1.6], 's': 2}}, {'do': 'k9', 'a': 'Interact'}, {'w': 500}]})
        at(24).append({'if': 'share', 'then': [{'cam': {'near': ['w1', 2, .5, 1.5], 's': 1.6}}, {'hold': 'w1', 'it': 'loaf'}, {'do': 'w1', 'a': 'Interact'}, {'w': 500}, {'hold': 'w1', 'it': None}]})
    if i == 'gen17': at(27).append({'if': 'cloak', 'then': [{'cam': {'near': ['ish', 1.9, .5, 1.1], 's': 2}}, {'bow': 'ish'}, {'w': 1100}, {'bow': 'ish', 'k': 0}]})
    if i == 'gen18': at(15).insert(0, {'if': 'curtain', 'then': [{'snd': 'rustle'}, {'cam': {'to': [-4.6, 1.5, 8.8], 'at': [-8, 1.2, 8.8], 's': 1.6}}, {'w': 700}]})
    if i == 'gen19': at(26).append({'if': 'wife', 'then': [{'cam': {'near': ['salt', 2.4, .4, 1.3], 's': 2}}, {'w': 1200}]}); at(29).append({'if': 'lamp', 'then': [{'hide': 'ab'}, {'show': ['z2', 'd2']}, {'put': {'d2': [4, 46.4, 0]}}, {'cam': {'to': [6.4, 1.8, 43.6], 'at': [4.4, 1.4, 47.6], 's': .1}}, {'glow': [4.2, 1.3, 46.6], 'size': 3, 's': 4, 'op': .8}, {'w': 1600}]})
    if i == 'gen18b': at(33).append({'if': 'leg', 'then': [{'cam': {'near': ['adam', 2.6, .5, 1.2], 's': 1.6}}, {'do': 'adam', 'a': 'Fixing_Kneeling', 's': 1.4}]})
    if i == 'gen16': at(16).append({'if': 'drops', 'then': [{'show': 'fl0'}, {'show': 'fl1'}, {'cam': {'to': [3.4, 1, 9], 'at': [1.6, .2, 6.8], 's': 2}}, {'w': 1200}]})
    if i == 'gen4': f[13]['acts']['16'].append({'if': 'near', 'then': [{'bow': 'cain', 'k': 0}, {'turn': 'cain', 'at': [8, 11]}, {'w': 1200}, {'turn': 'cain', 'at': [36, 11]}]})
    if i == 'gen6': f[10]['acts']['22'].insert(0, {'if': 'told', 'then': [{'show': 'p3'}, {'put': {'p3': [8, 26, -2.4]}}]})
    if i == 'gen13': f[6]['acts']['17'].append({'if': 'water', 'then': [{'bto': 'woolly-sheep0', 'to': [-3, 4.4]}, {'bto': 'woolly-sheep1', 'to': [-5, 4.6], 'nb': 1}]})
    if i == 'gen11': f[8]['acts']['9'].append({'if': 'name', 'then': [{'show': 'b1'}, {'cam': {'to': [9.6, 1.4, 8], 'at': [8, .4, 5.6], 's': 2}}, {'w': 900}]})

def enrich(i, d):
    ms = MOMENTS.get(i, {}); d.setdefault('actors', []); d['actors'] += [a for a in EXTRA.get(i, []) if a['k'] not in [q['k'] for q in d['actors']]]
    if 'beats' in d: d['beats']['say']['moments'] = {str(k): v for k, v in ms.items()}
    else:
        for k, v in ms.items():
            hit = [b for b in d['flow'] if b['t'] in ('read', 'hear') and k in (b.get('v') or [])]; assert len(hit) == 1, (i, k); hit[0].setdefault('moments', {})[str(k)] = v
        payback(i, d['flow'])
    d['finale']['hidden'] = HIDDEN[i]
    if i == 'gen15': d['finale']['undo'] = d['finale']['undo'] + [{'lie': 'adam', 'off': 1}]
    if i == 'gen3': HIDDEN[i][0]['play'].insert(1, ct)
