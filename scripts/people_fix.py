"""人名譯名校正（key 是人物 id）；建置時每個譯名都要能在該人的經節裏找到，找不到就印出來。"""
PFIX = dict(x.split('=') for x in '''
bera_467=比拉 bigtha_494=比革他 anani_256=阿拿尼 aniam_267=阿尼安 adna_92=阿底拿 azarael_369=亞撒列 adoni-bezek_96=亞多尼比色 eliadah_1080=以利亞大
elihu_1126=以利戶 eliphal_1142=以利法勒 elisheba_1162=以利沙巴 elienai_1112=以利乃 ezri_1247=以斯利 hassenaah_1449=哈西拿 haahashtari_1332=哈轄斯他利
harumaph_1424=哈路抹 ibnijah_1586=伊比尼雅 jehizkiah_781=耶希西家 jehiel_771=耶歇 jeremiah_855=雅利米雅 lucifer_1832=明亮之星 malcham_1900=瑪拉干
michaiah_2057=米迦 michaiah_2071=米該雅 michri_2074=米基立 meshobab_2019=米所巴 oren_2256=阿連 parshandatha_2277=巴珊大他 aridatha_300=亞利大他
peresh_2316=毘利施 phichol_2341=非各 poti-pherah_2369=波提非拉 regem-melech_2408=利堅米勒 shavsha_2493=示法 shilhi_2676=示利希 sibbechai_2737=西比該
sodi_2761=梭底 susi_2805=穌西 tabrimon_2811=他伯利們 tarshish_2829=他施斯 teresh_2842=提列 tebaliah_2833=底巴利雅 tubal-cain_2884=土八該隱 urijah_2903=烏利亞
vajezatha_2935=瓦耶撒他 zeruah_3053=洗魯阿 zetham_3056=細坦 zibiah_3064=西比亞 zophar_3105=瑣法 nimshi_2207=寧示 narcissus_2151=拿其數 aristobulus_307=亞利多布
son_of_abinadab_2763=便亞比拿達 son_of_geber_2765=便基別 son_of_hesed_2766=便希悉 son_of_hur_2767=便戶珥 hur_1573=便戶珥 hesed_1509=便希悉 hasrah_1414=哈珥哈斯
ishbi-benob_621=以實比諾 ithream_655=以特念 abishag_49=亞比煞 ahinoam_153=亞希暖 ahisamach_159=亞希撒抹 ahiram_158=亞希蘭 dodo_1022=朵多 bildad_499=比勒達
eliphaz_1145=以利法 ikkesh_596=益吉 maharai_1890=瑪哈萊 uthai_2906=烏太 uthai_2907=烏太 helek_1481=希勒 moadiah_1874=摩亞底 chilion_940=基連 enan_1190=以南
gideoni_1315=基多尼 meshullam_2026=米書蘭 ilai_2982=以來 mesha_2010=米沙 shimrith_2724=示米利 shammua_2547=沙母亞 zerah_3102=瑣轄 hanoch_1403=哈諾 harum_1423=哈崙
shupham_2115=書反 adiel_83=亞底業 eliada_1078=以利雅大 elishua_1163=以利書亞 ibhar_1584=益轄 hodevah_1542=何達威雅 hoglah_1548=曷拉 hophni_1550=何弗尼
hamutal_1368=哈慕他 nekoda_2175=尼哥大 nekoda_2176=尼哥大 rehum_2413=利宏 shethar-boznai_2674=示他波斯乃 zacher_2972=撒迦 shelomoth_2608=示羅摩 eran_1212=以蘭
jashub_1638=雅述 tahan_2812=他罕 shillem_2677=示冷 bakbakkar_590=拔巴甲 gabbai_1260=迦拜 jeuel_912=耶烏利 maadai_1847=瑪玳 ramiah_2394=拉米 shamir_2536=沙密
elah_1044=以拉 mahol_1898=瑪曷 adonikam_100=亞多尼干 elam_1052=以攔 giddel_1312=吉德 giddel_1313=吉德 zaccai_2960=薩改 zechariah_3005=撒迦利雅 zechariah_3013=撒迦利雅
mehetabel_1980=米希他別 obadiah_2216=俄巴底亞 obadiah_2217=俄巴底亞 obadiah_2218=俄巴底雅 obadiah_2220=俄巴底雅 obadiah_2221=俄巴第雅 obadiah_2224=俄巴底亞
obadiah_2225=俄巴底亞 obadiah_2226=俄巴底亞 shecaniah_2582=示迦尼雅 hezrai_1518=希斯羅 kezia_1783=基洗亞 alphaeus_192=亞勒腓
bilhah_502=辟拉 molech_2104=摩洛 nebuzar-adan_2169=尼布撒拉旦 zebah_2997=西巴
mahli_1896=末力 on_2247=安 pharaoh-nechoh_2337=法老尼哥 portius_2367=波求非斯都 cushi_964=古實人 amorite_237=亞摩利人 hivite_1534=希未人 isui_648=亦施韋 herod_1506=希律
'''.split())
PDESC = {'daughter_of_lot_older_985': '羅得的大女兒', 'daughter_of_lot_younger_984': '羅得的小女兒', 'mother_of_the_wife_of_simon_2111': '西門的岳母', 'wife_of_simon_2943': '西門的妻子',
         'the_giant_in_gath_2848': '迦特的巨人'}
