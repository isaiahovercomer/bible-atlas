"""羅馬行省（DARE，Johan Åhlfeldt；klokantech/roman-empire 的 provinces.geojson，CC BY）。
原資料約為第二世紀初的界線；這裏依新約時代調整：加拉太與加帕多家分開、呂高尼（特庇）歸加拉太、
七十二年以前基利家與敘利亞合為一省、義大利各區合併。"""
import json, os
from shapely.geometry import shape, box, Polygon
from shapely.ops import unary_union
from common import SRC

G = {f['properties']['name']: shape(f['geometry']).buffer(0)
     for f in json.load(open(os.path.join(SRC, 'dare', 'provinces.geojson')))['features']}
U = lambda *n: unary_union([G[x] for x in n]).buffer(0.004).buffer(-0.004)
lyc = G['Cilicia'].intersection(box(32, 37.05, 34, 38.3))
cil = G['Cilicia'].difference(lyc)
gc = G['Galatia et Cappadocia']
east = Polygon([(34.4, 36), (34.0, 37.5), (34.0, 38.5), (34.9, 39.5), (36.2, 40.2), (36.2, 42.5), (42, 42.5), (42, 36)])
galatia, cappadocia = unary_union([gc.difference(east), lyc]).buffer(0.01).buffer(-0.01), gc.intersection(east)
END = 285      # 戴克里先重劃行省以前
# id, zh, en, 起, 迄, 顏色, 圖形, 經節
PROV = [
 ('asia', '亞西亞', 'Asia', -27, END, '#8e6bb0', G['Asia'], ['Acts.19.10', 'Rev.1.4']),
 ('bithynia', '庇推尼與本都', 'Bithynia and Pontus', -27, END, '#4f8f6b', G['Bithynia et Pontus'], ['1Pet.1.1', 'Acts.16.7']),
 ('galatia', '加拉太', 'Galatia', -25, END, '#c08a2e', galatia, ['Gal.1.2', 'Acts.16.6']),
 ('cappadocia', '加帕多家', 'Cappadocia', 17, END, '#5b8fb9', cappadocia, ['1Pet.1.1', 'Acts.2.9']),
 ('lycia', '呂家與旁非利亞', 'Lycia and Pamphylia', 43, END, '#b5651d', G['Lycia et Pamphylia'], ['Acts.27.5', 'Acts.13.13']),
 ('syrcil', '敘利亞與基利家', 'Syria and Cilicia', -27, 72, '#3f8f7f', unary_union([G['Syria'], cil]), ['Acts.15.41', 'Gal.1.21', 'Luke.2.2']),
 ('cilicia', '基利家', 'Cilicia', 72, END, '#7a8f3f', cil, ['Acts.21.39']),
 ('syria', '敘利亞', 'Syria', 72, END, '#3f8f7f', G['Syria'], ['Luke.2.2']),
 ('judaea', '猶太', 'Judaea', 70, 135, '#7b3f8c', G['Iudaea'], []),
 ('palaestina', '敘利亞巴勒斯坦', 'Syria Palaestina', 135, END, '#7b3f8c', G['Iudaea'], []),
 ('macedonia', '馬其頓', 'Macedonia', -27, END, '#4a78a8', G['Macedonia'], ['Acts.16.12', '1Thess.1.8']),
 ('achaia', '亞該亞', 'Achaia', -27, END, '#a85a6a', G['Achaia'], ['Acts.18.12', '1Thess.1.8']),
 ('crete', '革哩底與古利奈', 'Crete and Cyrene', -27, END, '#8d6e63', G['Creta et Cyrene'], ['Titus.1.5', 'Acts.2.10']),
 ('cyprus', '居比路', 'Cyprus', -22, END, '#d4a72c', G['Cyprus'], ['Acts.13.4']),
 ('egypt', '埃及', 'Egypt', -27, END, '#b08d57', G['Aegyptus'], ['Matt.2.13', 'Acts.2.10']),
 ('italy', '義大利', 'Italy', -27, END, '#a83232', U('I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'), ['Acts.27.1', 'Heb.13.24']),
 ('sicily', '西西里', 'Sicily', -27, END, '#4f8f6b', G['Sicilia'], ['Acts.28.12']),
 ('dalmatia', '以利哩古（撻馬太）', 'Illyricum (Dalmatia)', 9, END, '#5b8fb9', G['Dalmatia'], ['Rom.15.19', '2Tim.4.10']),
 ('spain_t', '西班牙（塔拉哥）', 'Hispania Tarraconensis', -27, END, '#c08a2e', G['Tarraconensis'], ['Rom.15.24']),
 ('spain_b', '西班牙（貝提卡）', 'Hispania Baetica', -27, END, '#a85a6a', G['Baetica'], ['Rom.15.24']),
 ('lusitania', '盧西塔尼亞', 'Lusitania', -27, END, '#7a8f3f', G['Lusitania'], []),
 ('thrace', '色雷斯', 'Thrace', 46, END, '#7a8f3f', G['Thracia'], []),
 ('arabia', '亞拉伯行省', 'Arabia Petraea', 106, END, '#c08a2e', G['Arabia'], []),
 ('africa', '亞非利加', 'Africa Proconsularis', -27, END, '#4a78a8', G['Africa Proconsularis'], []),
 ('numidia', '努米底亞', 'Numidia', 198, END, '#8e6bb0', G['Numidia'], []),
 ('mauretania', '茅利塔尼亞', 'Mauretania', 44, END, '#8d6e63', U('Mauretania Caesariensis', 'Mauretania Tingitana'), []),
 ('sardinia', '撒丁與科西嘉', 'Sardinia and Corsica', 6, END, '#8d6e63', G['Sardinia et Corsica'], []),
 ('narbonensis', '納爾波高盧', 'Gallia Narbonensis', -22, END, '#4f8f6b', G['Narbonensis'], []),
 ('aquitania', '亞奎丹高盧', 'Gallia Aquitania', -22, END, '#8e6bb0', G['Aquitania'], []),
 ('lugdunensis', '里昂高盧', 'Gallia Lugdunensis', -22, END, '#5b8fb9', G['Lugdunensis'], []),
 ('belgica', '比利時高盧', 'Gallia Belgica', -22, END, '#b5651d', G['Belgica'], []),
 ('germania_i', '下日耳曼', 'Germania Inferior', 85, END, '#3f8f7f', G['Germania Inferior'], []),
 ('germania_s', '上日耳曼', 'Germania Superior', 85, END, '#d4a72c', G['Germania Superior'], []),
 ('britannia', '不列顛', 'Britannia', 43, END, '#4a78a8', G['Britannia'], []),
 ('raetia', '雷蒂亞', 'Raetia', 15, END, '#7a8f3f', G['Raetia'], []),
 ('noricum', '諾里庫姆', 'Noricum', 41, END, '#a85a6a', G['Noricum'], []),
 ('pannonia', '潘諾尼亞', 'Pannonia', 9, END, '#b08d57', U('Pannonia Superior', 'Pannonia Inferior'), []),
 ('moesia', '默西亞', 'Moesia', 6, END, '#8e6bb0', U('Moesia Superior', 'Moesia Inferior'), []),
 ('dacia', '達基亞', 'Dacia', 106, 271, '#4f8f6b', G['Dacia'], []),
]
