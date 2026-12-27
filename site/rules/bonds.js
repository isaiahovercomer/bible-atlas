/* 人與人的關係：羈絆（同隊就有）、集合（認識齊了就一直有）、對手（遇上了更有力）。出處都核對過恢復本。
   id|中|英|出處|誰|要幾位|加成 */
import { WHO } from './people.js';
export const BUFF = { hp: ['血量', 'Health'], atk: ['力量', 'Might'], tec: ['智慧', 'Insight'], def: ['防禦', 'Defence'], spd: ['敏捷', 'Speed'], crit: ['會心', 'Critical'] };
const fx = s => Object.fromEntries(s.split(' ').map(x => { const m = /^([a-z]+)([\d.]+)$/.exec(x); return [m[1], +m[2]]; }));
export const buffText = (e, zh) => Object.entries(e).map(([k, v]) => `${BUFF[k][zh ? 0 : 1]} +${Math.round(v * 100)}%`).join(zh ? '、' : ', ');
const B = `
first|起初的家|The first home|Gen2:24|adam eve|2|hp.1 def.1
two_sons|田裏和羊群|Field and flock|Gen4:2|adam eve abel|3|hp.12 tec.12
sevens|在地上行走的人|Men who walked|Gen6:9|enoch noah|2|spd.08 def.1
ark|一同進方舟|Into the ark together|Gen7:13|noah shem ham japheth|2|def.12 hp.08
sons3|三個兒子|Three sons|Gen9:19|shem ham japheth|3|atk.12 spd.06
tent|幔利的帳棚|The tent at Mamre|Gen18:6|abram sarai|2|tec.1 hp.1
kin|叔姪同行|Uncle and nephew|Gen13:1|abram lot|2|spd.06 atk.08
allies|聯盟的人|Allies in covenant|Gen14:13|abram mamre soldier|2|atk.12 crit.05
house|主人和管家|Master and steward|Gen15:2|abram eliezer|2|spd.06 tec.08
well|井旁的託付|The errand at the well|Gen24:15|eliezer rebekah|2|spd.08 hp.08
altar|二人同行|The two went together|Gen22:6|abram isaac|2|def.12 hp.1
isaac_r|以撒的帳棚|Isaac’s tent|Gen24:67|isaac rebekah|2|hp.1 tec.08
twins|抱住親嘴|The embrace|Gen33:4|jacob esau|2|atk.12 hp.08
seven_y|如同幾天|Like a few days|Gen29:20|jacob rachel|2|atk.1 spd.06
leah_h|建立家室|Building the house|Ruth4:11|jacob leah rachel|3|hp.15 def.12
laban_h|石堆為證|The heap of witness|Gen31:48|jacob laban|2|def.1 spd.05
brothers|弟兄相認|The brothers reunited|Gen45:14|joseph benjamin|2|hp.12 tec.08
surety|替他作保|Surety for the boy|Gen43:9|judah benjamin|2|def.12 atk.08
leah_s|利亞的兒子|Sons of Leah|Gen35:23|reuben simeon levi judah issachar zebulun|3|atk.14 def.08
rachel_s|拉結的兒子|Sons of Rachel|Gen35:24|rachel joseph benjamin|3|tec.12 spd.08
maids_s|使女的兒子|Sons of the maids|Gen35:25|dan naphtali gad asher|3|spd.1 crit.08
exodus|領出埃及|Out of Egypt|Exod4:28|moses aaron|2|tec.12 def.08
siblings|打發在前面的|Sent before you|Mic6:4|moses aaron miriam|3|tec.14 spd.08
hands|扶住他的手|Hands held steady|Exod17:12|moses aaron hur|3|def.18 tec.1
counsel|岳父的話|A father-in-law’s counsel|Exod18:24|moses jethro|2|tec.1 spd.06
tabernacle|照樣製造|Made after the pattern|Exod31:2|moses bezalel|2|def.12 tec.08
attend|作他的幫手|His attendant|Exod24:13|moses joshua|2|atk.12 def.08
spies|專一跟從的兩個|The two who followed fully|Num14:38|joshua caleb|2|atk.14 hp.08
jericho|牆上的窗戶|The window in the wall|Josh6:25|joshua rahab|2|spd.08 def.1
rahab_b|家譜裏的人|In the genealogy|Matt1:5|rahab boaz ruth|2|hp.12 tec.08
kishon|他泊山的歌|The song from Tabor|Judg5:1|deborah barak jael|2|atk.12 tec.1
harvest|大麥收割|The barley harvest|Ruth2:3|ruth naomi boaz|2|hp.12 tec.1
lent|借給的孩子|The lent child|1Sam1:28|hannah samuel|2|tec.14 hp.06
horn|膏油臨到|The horn poured out|1Sam16:13|samuel david|2|atk.12 tec.08
covenant|愛他如同自己|As his own soul|1Sam18:3|david jonathan|2|atk.12 spd.08
bless_d|攔住你的手|She held back his hand|1Sam25:33|david abigail|2|hp.12 def.08
throne|接續王位|The throne after him|1Kgs2:12|david solomon|2|tec.12 atk.08
mantle|兩人走乾地|Two on dry ground|2Kgs2:8|elijah elisha|2|tec.15 spd.06
jordan|約但河邊|By the Jordan|2Kgs5:10|elisha naaman|2|hp.14 atk.06
siege|被圍的城|The city besieged|2Kgs19:20|hezekiah isaiah|2|def.15 tec.08
furnace|火窰裏的三個|Three in the furnace|Dan3:23|shadrach meshach abednego|3|def.18 hp.12
captives|不玷污自己的|They would not be defiled|Dan1:6|daniel shadrach meshach abednego|2|tec.1 def.1
queen|為這時機|For such a time|Esth4:14|esther mordecai|2|tec.1 hp.1
wall_b|牆和書卷|The wall and the book|Neh8:9|ezra nehemiah|2|def.14 tec.08
bethlehem|伯利恆的路上|On the way to Bethlehem|Luke2:4|mary joseph_n|2|def.12 hp.1
fishers|海邊的四個|Four by the sea|Matt4:18|peter andrew james john|2|atk.1 spd.08
inner|帶着三個人|The three taken along|Matt17:1|peter james john|3|atk.14 tec.12
first_met|先找着哥哥|He first found his brother|John1:41|andrew peter|2|spd.08 hp.1
come_see|你來看|Come and see|John1:46|philip bartholomew|2|tec.1 spd.06
twelve|十二位|The twelve|Matt10:2|peter andrew james john philip bartholomew thomas matthew james_a thaddaeus simon_z matthias|3|hp.1 atk.08 tec.08
bethany|伯大尼的家|The home at Bethany|John12:2|martha lazarus|2|hp.14 def.08
dawn|清早的墳墓|The tomb at dawn|John20:2|mary_m peter john|2|spd.12 tec.06
tables|被選的七位|The seven chosen|Acts6:5|stephen philip_e|2|tec.1 def.1
widows|約帕的樓上|The upper room in Joppa|Acts9:40|peter dorcas|2|hp.14 tec.06
antioch|分別出來作工|Set apart for the work|Acts13:2|barnabas paul|2|tec.14 hp.08
midnight|半夜唱詩|Singing at midnight|Acts16:25|paul silas|2|tec.1 atk.1
like_soul|真孩子|True child|1Tim1:2|paul timothy|2|tec.12 spd.06
physician|獨有路加|Only Luke|2Tim4:11|paul luke|2|hp.16 tec.06
helpers|同去的人|Fellow travelers|Acts16:3|paul silas timothy luke|3|tec.12 atk.1 spd.05
tents|製造帳棚|Tentmakers|Acts18:3|paul aquila priscilla|2|def.12 tec.08
taught|接他來講解|They took him in|Acts18:26|aquila priscilla apollos|2|tec.12 hp.06
crete|留在革哩底|Left in Crete|Titus1:5|paul titus|2|def.1 tec.1
philippi|開了她的心|Her heart was opened|Acts16:14|paul lydia|2|hp.12 def.08
`;
export const BONDS = B.trim().split('\n').map(l => { const [id, zh, en, v, who, need, e] = l.split('|'); if (!e) throw new Error('bond ' + id); return { id, zh, en, v, who: who.split(' '), need: +need, e: fx(e) }; });
// 幾位都在，才算成；超過最少人數，每多一位再加三成
export const bondsOf = team => BONDS.map(b => { const n = b.who.filter(k => team.includes(k)).length; return n >= b.need ? { b, n, x: 1 + .3 * (n - b.need) } : null; }).filter(Boolean);
export const sumBuff = l => { const p = {}; for (const [e, x] of l) for (const k in e) p[k] = (p[k] || 0) + e[k] * x; for (const k in p) p[k] = Math.min(p[k], .45); return p; };
export const SETS = [['tribe', '十二支派', 'The twelve tribes', 'Gen49:28', 'reuben simeon levi judah dan naphtali gad asher issachar zebulun joseph benjamin', { hp: .06, def: .04 }], ['apostle', '十二使徒', 'The twelve apostles', 'Rev21:14', 'peter andrew james john philip bartholomew thomas matthew james_a thaddaeus simon_z matthias', { tec: .06, atk: .04 }], ['father', '列祖的家', 'The house of the fathers', 'Gen50:24', 'abram sarai isaac rebekah jacob rachel leah joseph', { hp: .05, atk: .03 }], ['judge', '士師的日子', 'The days of the judges', 'Judg2:16', 'ehud deborah barak jael gideon samson ruth boaz', { atk: .05, spd: .02 }], ['prophet', '申言者', 'The prophets', 'Heb1:1', 'samuel elijah elisha jonah isaiah jeremiah daniel john_b', { tec: .06, spd: .02 }], ['women', '信心的婦女', 'Women of faith', 'Heb11:35', 'sarai rebekah miriam rahab deborah ruth hannah abigail esther mary mary_m martha dorcas lydia priscilla', { hp: .05, tec: .04 }], ['work', '職事的同工', 'Fellow workers', 'Col4:11', 'barnabas paul silas timothy luke lydia aquila priscilla apollos titus', { tec: .05, def: .04 }]].map(([id, zh, en, v, who, e]) => ({ id, zh, en, v, who: who.split(' '), e }));
const RV = 'david:goliath moses:pharaoh2 aaron:pharaoh2 moses:taskmaster gideon:midian barak:sisera deborah:sisera jael:sisera esther:haman mordecai:haman daniel:belshazzar daniel:nebuchad shadrach:nebuchad meshach:nebuchad abednego:nebuchad hezekiah:sennacherib isaiah:sennacherib elijah:ahab abram:chedor soldier:chedor mamre:chedor joshua:amalek hur:amalek samson:philistine jonathan:philistine david:philistine joseph_n:herod john_b:herod peter:herod sarai:pharaoh'.split(' ').map(x => x.split(':'));
export const rivalOf = (a, b) => RV.some(([x, y]) => x === a && y === b) ? .25 : 0, rivalsOf = k => RV.filter(([x, y]) => y === k).map(x => x[0]).concat(RV.filter(([x]) => x === k).map(x => x[1]));
for (const b of [...BONDS, ...SETS]) for (const k of b.who) if (!WHO[k]) throw new Error('bond who ' + b.id + ' ' + k);
