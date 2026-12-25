"""導覽故事 → site/data/tours.json。每站一行：
地點 id（可多個，空格隔開）|年|經節|路線 id|標題|title|說明|text
說明是自己寫的短句，不是經文；要讀經文請點經節。"""
import json, os, re
from common import OUT, RCV, jdump

T = {}
T['abraham'] = ('亞伯拉罕的行程', 'The journeys of Abraham', '從吾珥到迦南，蒙召過帳棚的生活', 'From Ur to Canaan, a life of the tent', '''
a6cf75c|-1921|Gen.11.31 Acts.7.2||吾珥：蒙神呼召|Ur: called by God|榮耀的神在米所波大米向亞伯蘭顯現，他就離開本地。|The God of glory appears to Abram in Mesopotamia, and he leaves his land.
a6d9af3|-1921|Gen.11.31 Gen.12.4|r001|哈蘭：在半路停留|Haran: a stop on the way|他拉帶著全家到了哈蘭就住下；他拉死後，亞伯蘭再往前行。|Terah's household settles in Haran; after his death Abram goes on.
adf74d4|-1921|Gen.12.6 Gen.12.7|r002 r003|示劍：第一座壇|Shechem: the first altar|神應許把這地賜給他的後裔，他在這裏築了一座壇。|God promises the land to his seed, and he builds an altar.
a64f355|-1921|Gen.12.8|r003|伯特利：帳棚與壇|Bethel: the tent and the altar|他在伯特利和艾城之間支搭帳棚，又築一座壇，呼求主名。|He pitches his tent between Bethel and Ai, builds an altar and calls on the Lord's name.
af301ca|-1921|Gen.12.10|r005|埃及：因飢荒下去|Egypt: driven by famine|迦南地有飢荒，他下埃及去；後來帶著一切所有的回到南地。|Famine takes him down to Egypt; later he returns to the south with all he has.
a85151a|-1913|Gen.13.18 Gen.14.13||希伯崙：住在幔利|Hebron: dwelling at Mamre|與羅得分開以後，他搬到希伯崙，在那裏築壇。|After parting from Lot he moves to Hebron and builds an altar.
a69c1d4|-1913|Gen.14.15|r012|大馬色以北：救回羅得|North of Damascus: Lot rescued|他率領家中的壯丁追趕四王，把羅得和財物都奪回來。|With the men of his house he pursues the four kings and brings Lot back.
a15257a|-1913|Gen.14.18|r013|撒冷：遇見麥基洗德|Salem: meeting Melchizedek|撒冷王麥基洗德帶著餅和酒出來迎接，為他祝福。|Melchizedek king of Salem brings out bread and wine and blesses him.
a075d61|-1897|Gen.21.31 Gen.21.33||別是巴：起誓的井|Beer-sheba: the well of the oath|他與亞比米勒立約，栽上一棵垂絲柳樹，呼求永遠神的名。|He makes a covenant with Abimelech, plants a tamarisk and calls on the eternal God.
aac1fcf|-1872|Gen.22.2 Gen.22.14|r019 r020|摩利亞山：獻上以撒|Mount Moriah: Isaac offered|神試驗他，並豫備了一隻公羊代替以撒。|God tests him and provides a ram in place of Isaac.
ae00861|-1859|Gen.23.19 Gen.25.9||麥比拉洞：安葬之地|Machpelah: the burial place|他買下這塊田和洞安葬撒拉，後來自己也葬在這裏。|He buys the field and cave to bury Sarah, and is later buried here himself.''')
T['exodus'] = ('出埃及的行程', 'The exodus', '從蘭塞到約但河，四十年的曠野路', 'From Rameses to the Jordan, forty years in the wilderness', '''
a079b21|-1491|Exod.12.37 Num.33.3||蘭塞：踰越節後起行|Rameses: leaving after the Passover|以色列人在踰越節的次日從蘭塞起行，步行的男人約六十萬。|The day after the Passover Israel leaves Rameses, about six hundred thousand men on foot.
aa28709|-1491|Exod.12.37 Exod.13.18||疏割：第一站|Succoth: the first camp|神沒有領他們走非利士人之地的近路，卻領他們繞道曠野。|God does not lead them by the near way of the Philistines but around by the wilderness.
a27d0e0|-1491|Exod.13.20 Exod.13.21||以倘：雲柱與火柱|Etham: the pillar of cloud and fire|耶和華日間用雲柱、夜間用火柱在前面引路。|Jehovah goes before them in a pillar of cloud by day and of fire by night.
ababfd2|-1491|Exod.14.2 Exod.14.22|r042|比哈希錄：過紅海|Pi-hahiroth: crossing the Red Sea|後有追兵，前有大海；海水分開，以色列人走乾地過去。|With the army behind and the sea ahead, the waters divide and Israel crosses on dry ground.
ad3970d|-1491|Exod.15.23 Exod.15.25|r042|瑪拉：苦水變甜|Marah: bitter water made sweet|水苦不能喝，摩西把神所指示的樹丟在水裏，水就甜了。|The water is bitter until Moses throws in the tree God shows him.
a2410c1|-1491|Exod.15.27|r042|以琳：十二股水泉|Elim: twelve springs|那裏有十二股水泉和七十棵棕樹，他們就在水邊安營。|They camp beside twelve springs and seventy palm trees.
a05ebb7|-1491|Exod.17.1 Exod.17.6 Exod.17.8|r043b|利非訂：磐石出水|Rephidim: water from the rock|摩西擊打磐石，水就流出；約書亞在這裏與亞瑪力人爭戰。|Moses strikes the rock and water flows; Joshua fights Amalek here.
abfba2a|-1491|Exod.19.1 Exod.20.1 Exod.40.17|r043b|西乃山：頒布律法，立起帳幕|Mount Sinai: the law and the tabernacle|他們在山下約住一年，領受律法，並按山上的樣式立起帳幕。|They stay about a year, receive the law and raise the tabernacle after the pattern shown on the mountain.
ac2cef0|-1490|Num.13.26 Num.14.33|r044|加低斯：不信的報告|Kadesh-barnea: the report of unbelief|探子回報，百姓因不信不肯進去，就在曠野飄流。|The spies report, the people refuse to go in, and they wander in the wilderness.
ad8027f|-1453|Num.20.22 Num.20.28|r046|何珥山：亞倫去世|Mount Hor: the death of Aaron|亞倫死在山頂，他的兒子以利亞撒接續作大祭司。|Aaron dies on the mountaintop and Eleazar his son succeeds him.
aefaa2d|-1451|Deut.34.1 Deut.34.5|r047|尼波山：摩西遠眺美地|Mount Nebo: Moses views the land|摩西在山頂看見神所應許的全地，就死在那裏。|From the summit Moses sees the whole promised land, and he dies there.
ab94aea|-1451|Josh.3.17 Josh.4.19|r054|吉甲：過約但河|Gilgal: across the Jordan|約但河水斷絕，全民過河，在吉甲立起十二塊石頭。|The Jordan is cut off, the people cross and set up twelve stones at Gilgal.''')
T['ark'] = ('約櫃的行程', 'The journey of the ark', '從西乃到聖殿，神同在的見證', 'From Sinai to the temple, the testimony of God’s presence', '''
abfba2a|-1490|Exod.25.10 Exod.37.1||西乃山：製造約櫃|Mount Sinai: the ark is made|比撒列用皂莢木包金製造約櫃，裏面放見證的版。|Bezalel makes the ark of acacia wood overlaid with gold, to hold the tablets of the testimony.
ae686c9|-1451|Josh.3.13 Josh.3.17|r054|約但河：祭司抬櫃先行|The Jordan: the priests go first|抬約櫃的祭司腳一入水，約但河的水就斷絕。|When the priests carrying the ark step in, the waters of the Jordan are cut off.
a231f80|-1451|Josh.6.6 Josh.6.20|r055|耶利哥：繞城七日|Jericho: seven days around the city|約櫃隨著吹角的祭司繞城，第七日城牆塌陷。|The ark goes around the city behind the trumpets; on the seventh day the wall falls.
aa4680a|-1444|Josh.18.1 1Sam.3.3||示羅：會幕設立|Shiloh: the tent of meeting|會幕立在示羅，約櫃在那裏直到撒母耳的時候。|The tent of meeting is set up at Shiloh, and the ark stays until Samuel's time.
abfdefc|-1122|1Sam.4.3 1Sam.4.11|r077|以便以謝：約櫃被擄|Ebenezer: the ark is captured|以色列人把約櫃抬到戰場，卻被非利士人擄去。|Israel brings the ark to the battlefield, and the Philistines capture it.
a30c937|-1122|1Sam.5.1 1Sam.5.4|r078|亞實突：大袞仆倒|Ashdod: Dagon falls|約櫃放在大袞廟裏，大袞的像兩次仆倒在約櫃前。|In the house of Dagon the idol falls twice before the ark.
a3fc47a|-1122|1Sam.5.10 1Sam.6.1|r078|以革倫：非利士人恐慌|Ekron: panic among the Philistines|約櫃到哪城，哪城就遭災；七個月後他們決定送回。|Every city that receives it is struck; after seven months they send it back.
a3b5b53|-1122|1Sam.6.12 1Sam.6.19|r078|伯示麥：牛車送回|Beth-shemesh: back on a cart|兩頭母牛拉著新車，直行大道，回到以色列境內。|Two cows draw a new cart straight along the road into Israel.
a9bba61|-1122|1Sam.7.1 1Sam.7.2|r078|基列耶琳：亞比拿達的家|Kiriath-jearim: the house of Abinadab|約櫃在這裏多年，直到大衛要把它接上來。|The ark remains here many years until David comes for it.
a15257a|-1045|2Sam.6.12 2Sam.6.17||耶路撒冷：大衛迎接約櫃|Jerusalem: David brings up the ark|大衛歡樂的把約櫃抬進大衛城，安放在他所搭的帳幕裏。|David joyfully brings it into his city and sets it in the tent he has pitched.
a15257a|-1005|1Kgs.8.6 1Kgs.8.10||耶路撒冷：進入聖殿|Jerusalem: into the temple|所羅門建成聖殿，約櫃進入至聖所，耶和華的榮光充滿殿。|Solomon's temple is finished, the ark enters the Holy of Holies, and glory fills the house.''')
T['david'] = ('大衛的腳蹤', 'The steps of David', '從牧羊人到作王', 'From shepherd to king', '''
a112427|-1067|1Sam.16.1 1Sam.16.13||伯利恆：受膏|Bethlehem: anointed|撒母耳在耶西的眾子中膏了最小的大衛。|Samuel anoints David, the youngest of Jesse's sons.
ab183f8|-1067|1Sam.17.2 1Sam.17.49|r085|以拉谷：擊殺歌利亞|The valley of Elah: Goliath|他用機絃甩石，奉萬軍之耶和華的名得勝。|With a sling and a stone he prevails in the name of Jehovah of hosts.
afdda14|-1066|1Sam.21.1 1Sam.21.6||挪伯：吃陳設餅|Nob: the bread of the Presence|他逃避掃羅，祭司亞希米勒給他陳設餅。|Fleeing from Saul he receives the bread of the Presence from Ahimelech the priest.
af82614|-1066|1Sam.22.1 1Sam.22.2||亞杜蘭洞：四百人歸附|The cave of Adullam: four hundred gather|受窘迫的、欠債的都來投奔他，他作他們的頭目。|Those in distress and debt come to him and he becomes their captain.
a51df0e|-1065|1Sam.24.1 1Sam.24.6|r087b|隱基底：不害耶和華的受膏者|En-gedi: sparing the Lord's anointed|掃羅落在他手中，他只割下外袍的衣襟。|With Saul in his power he only cuts the skirt of his robe.
a0ed7ff|-1056|1Sam.27.6 1Sam.30.18|r089|洗革拉：在非利士地|Ziklag: in Philistine land|他住在洗革拉；城被亞瑪力人焚燒，他追回一切。|He lives at Ziklag; when Amalek burns it he recovers everything.
a85151a|-1055|2Sam.2.4 2Sam.5.3||希伯崙：作王七年半|Hebron: king for seven years and a half|先作猶大的王，後來全以色列的長老膏他作王。|He is made king over Judah, then the elders of all Israel anoint him.
a15257a|-1048|2Sam.5.6 2Sam.5.7||耶路撒冷：大衛城|Jerusalem: the city of David|他攻取錫安的保障，把這裏作為京城。|He takes the stronghold of Zion and makes it his capital.
ae5bfe9|-1023|2Sam.17.24 2Sam.18.33||瑪哈念：避押沙龍|Mahanaim: fleeing Absalom|押沙龍背叛，大衛過約但河到瑪哈念；後來回到耶路撒冷。|When Absalom revolts David crosses the Jordan to Mahanaim, and later returns to Jerusalem.''')
T['exile'] = ('被擄與歸回', 'Exile and return', '失去美地，再回來重建', 'The land lost, and the return to rebuild', '''
a041bb3|-721|2Kgs.17.6|r140 r141|撒瑪利亞：北國滅亡|Samaria: the northern kingdom falls|亞述王攻取撒瑪利亞，把以色列人遷到亞述。|The king of Assyria takes Samaria and carries Israel away.
a15257a|-587|2Kgs.25.9 2Kgs.25.10|r151|耶路撒冷：聖殿被焚|Jerusalem: the temple is burned|巴比倫軍燒燬聖殿，拆毀城牆，把百姓擄去。|The army of Babylon burns the temple, breaks the walls and carries the people away.
a217d18|-580|Ps.137.1 Dan.1.1||巴比倫：在河邊哭泣|Babylon: weeping by the rivers|被擄的人在巴比倫居住七十年；但以理和以西結在這裏盡職。|The captives live there for seventy years; Daniel and Ezekiel serve among them.
a15257a|-538|Ezra.1.3 Ezra.3.3 Ezra.3.10||耶路撒冷：第一次歸回|Jerusalem: the first return|古列下詔，所羅巴伯帶領約五萬人回來，築壇並立殿的根基。|By Cyrus's decree Zerubbabel leads about fifty thousand back; the altar is built and the temple founded.
a15257a|-516|Ezra.6.15||耶路撒冷：聖殿建成|Jerusalem: the temple completed|因哈該和撒迦利亞的申言，停頓的工作恢復，殿得以完工。|Through the prophesying of Haggai and Zechariah the work resumes and the house is finished.
a033b84|-480|Esth.2.17 Esth.8.8|r154|書珊：以斯帖作王后|Susa: Esther becomes queen|神在暗中保守分散在波斯各省的猶太人。|God secretly preserves the Jews scattered through the provinces of Persia.
a6c3859|-457|Ezra.7.9 Ezra.8.21||亞哈瓦河：以斯拉歸回|The river Ahava: Ezra returns|以斯拉在河邊禁食求神保守，沒有求王派兵護送。|Ezra fasts by the river for God's protection and asks the king for no escort.
a15257a|-445|Neh.2.17 Neh.6.15||耶路撒冷：重修城牆|Jerusalem: the wall rebuilt|尼希米帶領百姓一手作工一手拿兵器，五十二天完工。|Nehemiah leads the people, tool in one hand and weapon in the other; it takes fifty-two days.''')
T['jesus'] = ('主耶穌在地上的行程', 'The Lord Jesus on the earth', '從伯利恆到橄欖山', 'From Bethlehem to the Mount of Olives', '''
a112427|-4|Luke.2.4 Luke.2.7|r153b|伯利恆：降生|Bethlehem: His birth|約瑟和馬利亞上伯利恆報名上冊，主耶穌生在那裏，放在馬槽裏。|Joseph and Mary go to Bethlehem to register; Jesus is born and laid in a manger.
af301ca|-4|Matt.2.14|r155a|埃及：避希律|Egypt: away from Herod|約瑟夜間帶著孩子和祂母親逃往埃及，直到希律死了。|Joseph takes the child and His mother to Egypt by night until Herod dies.
af5884f|-4|Matt.2.23 Luke.2.51|r155b|拿撒勒：隱藏的三十年|Nazareth: thirty hidden years|祂在這小城長大，人稱祂為木匠。|He grows up in this small town and is known as the carpenter.
ae686c9|26|Matt.3.13 Matt.3.16||約但河：受浸|The Jordan: His baptism|祂受了約翰的浸，那靈彷彿鴿子降在祂身上。|He is baptized by John, and the Spirit descends on Him like a dove.
a031bda|27|John.2.1 John.2.11|r161|迦拿：變水為酒|Cana: water into wine|這是祂所行的頭一個表記。|This is the first of the signs He does.
a27b472|27|John.4.5 John.4.14|r162|敘加：井旁談道|Sychar: at the well|祂向一個撒瑪利亞婦人啟示活水。|He tells a Samaritan woman about the living water.
af2161c|28|Matt.4.13 Mark.2.1|r165|迦百農：盡職的中心|Capernaum: center of His ministry|祂遷到海邊的迦百農，在加利利各處教訓、傳福音、醫病。|He moves to Capernaum by the sea and teaches, preaches and heals throughout Galilee.
ab7bf48|29|Matt.16.13 Matt.16.18||該撒利亞腓立比：召會的啟示|Caesarea Philippi: the church revealed|彼得認出祂是基督，祂說要建造祂的召會。|Peter recognizes Him as the Christ, and He speaks of building His church.
a4f35bc|30|John.11.43 John.12.3|r177|伯大尼：拉撒路復活|Bethany: Lazarus raised|祂叫拉撒路復活，馬利亞在這裏用香膏抹祂。|He raises Lazarus, and Mary anoints Him here.
a631d35|30|Matt.27.33 Luke.23.33||髑髏地：釘十字架|Golgotha: the crucifixion|祂在這裏被釘十字架，為我們的罪受死。|Here He is crucified and dies for our sins.
ae7274b|30|Luke.24.13 Luke.24.31|r192|以馬忤斯：復活後同行|Emmaus: walking after resurrection|復活的主在路上與兩個門徒同行，為他們講解聖經。|The risen Lord walks with two disciples and opens the Scriptures to them.
ac2c4c5|30|Acts.1.9 Acts.1.12|r193|橄欖山：升天|Mount of Olives: His ascension|門徒正看的時候，祂被取上升；祂還要照樣回來。|As the disciples watch He is taken up, and He will come in the same way.''')
T['paul1'] = ('保羅第一次行程', 'Paul’s first journey', '從安提阿到加拉太南部', 'From Antioch to southern Galatia', '''
ae41ab4|50|Acts.13.1 Acts.13.3|r202|安提阿：聖靈差遣|Antioch: sent by the Spirit|幾位申言者和教師事奉禁食時，聖靈分別巴拿巴和掃羅。|While prophets and teachers minister and fast, the Spirit sets apart Barnabas and Saul.
afa863b|50|Acts.13.5|r202|撒拉米：在會堂傳講|Salamis: in the synagogues|他們坐船到居比路，在猶太人的會堂傳講神的話。|They sail to Cyprus and announce the word of God in the synagogues.
a314765|50|Acts.13.6 Acts.13.12|r202|帕弗：省長信主|Paphos: the proconsul believes|行邪術的以呂馬受審判，省長士求保羅就信了。|Elymas the magician is judged and Sergius Paulus believes.
aff04b8|50|Acts.13.13|r202|別加：馬可離開|Perga: Mark departs|到了旁非利亞的別加，馬可約翰離開他們回耶路撒冷。|At Perga in Pamphylia John Mark leaves them for Jerusalem.
a6c704a|50|Acts.13.14 Acts.13.46|r202|彼西底的安提阿：轉向外邦人|Antioch of Pisidia: to the Gentiles|猶太人棄絕這道，他們就轉向外邦人。|When the Jews reject the word they turn to the Gentiles.
ae425aa|51|Acts.14.1 Acts.14.5|r202|以哥念：許多人信|Iconium: many believe|猶太人和希利尼人信的很多，也有人想用石頭打他們。|A great number of Jews and Greeks believe, and some plan to stone them.
af0719d|51|Acts.14.8 Acts.14.19|r202|路司得：被石頭打|Lystra: stoned|瘸腿的得醫治；保羅被石頭打，拖到城外，又起來進城。|A lame man is healed; Paul is stoned, dragged out, and rises to go back in.
aa401a9|51|Acts.14.20 Acts.14.21|r202|特庇：得了好些門徒|Derbe: many disciples|他們在這裏傳福音，然後循原路回去堅固門徒，選立長老。|They preach here, then go back the same way to strengthen the disciples and appoint elders.
ae41ab4|51|Acts.14.26 Acts.14.27|r202|回到安提阿|Back to Antioch|他們聚集召會，述說神為外邦人開了信的門。|They gather the church and tell how God opened a door of faith to the Gentiles.''')
T['paul2'] = ('保羅第二次行程', 'Paul’s second journey', '福音進入歐洲', 'The gospel enters Europe', '''
ae41ab4|52|Acts.15.40|r203|安提阿：揀選西拉|Antioch: Silas chosen|保羅與巴拿巴分開，帶著西拉走遍敘利亞和基利家。|Paul parts from Barnabas and goes with Silas through Syria and Cilicia.
af0719d|52|Acts.16.1 Acts.16.3|r203|路司得：提摩太加入|Lystra: Timothy joins|當地弟兄都稱讚提摩太，保羅就帶他同去。|The brothers speak well of Timothy, and Paul takes him along.
a91c509|52|Acts.16.8 Acts.16.9|r203|特羅亞：馬其頓的呼聲|Troas: the Macedonian call|聖靈兩次攔阻以後，夜間有馬其頓人的異象。|After the Spirit forbids them twice, a man of Macedonia appears in a vision by night.
a49e1d0|52|Acts.16.14 Acts.16.25|r203|腓立比：河邊與監獄|Philippi: the river and the prison|呂底亞一家得救；保羅和西拉在獄中唱詩，獄卒也信了。|Lydia's house is saved; Paul and Silas sing in prison, and the jailer believes.
afa9d8e|53|Acts.17.1 1Thess.1.9|r203|帖撒羅尼迦：離棄偶像|Thessalonica: turned from idols|保羅在會堂辯論三個安息日，有些人信了，城裏起了騷亂。|Paul reasons in the synagogue for three Sabbaths; some believe and the city is stirred.
a62fe31|53|Acts.17.10 Acts.17.11|r203|庇哩亞：天天查考聖經|Berea: examining the Scriptures|這裏的人熱切領受這道，天天查考聖經。|The people here receive the word eagerly and examine the Scriptures daily.
a1fe6e7|53|Acts.17.16 Acts.17.22|r203|雅典：在亞略巴古|Athens: at the Areopagus|保羅見滿城偶像，就向他們傳那未識之神。|Seeing the city full of idols, Paul makes known the God they do not know.
a6f437a|54|Acts.18.1 Acts.18.11|r203|哥林多：住了一年半|Corinth: a year and a half|他與亞居拉、百基拉一同織帳棚，並寫帖撒羅尼迦前後書。|He makes tents with Aquila and Prisca, and writes the letters to the Thessalonians.
a5feb15|55|Acts.18.19 Acts.18.21|r203|以弗所：短暫停留|Ephesus: a short stay|他在會堂辯論，答應神若願意就再回來。|He reasons in the synagogue and promises to return if God wills.''')
T['paul3'] = ('保羅第三次行程', 'Paul’s third journey', '在以弗所三年，然後上耶路撒冷', 'Three years in Ephesus, then up to Jerusalem', '''
ae41ab4|56|Acts.18.23|r204|安提阿：再次出發|Antioch: setting out again|他依次走遍加拉太和弗呂家，堅固眾門徒。|He passes through Galatia and Phrygia, strengthening the disciples.
a5feb15|59|Acts.19.1 Acts.19.10 Acts.20.31|r204|以弗所：全亞西亞都聽見|Ephesus: all Asia hears|在推喇奴的學房天天講論兩年，亞西亞的人都聽見主的話。|For two years he speaks daily in the school of Tyrannus, and all in Asia hear the word.
a49e1d0|60|Acts.20.1 2Cor.7.5|r204|馬其頓：勸勉信徒|Macedonia: encouraging the believers|他走遍那一帶，用許多話勸勉人，又寫哥林多後書。|He goes through that region with much exhortation, and writes 2 Corinthians.
a6f437a|60|Acts.20.2 Rom.16.23|r204|哥林多：寫羅馬書|Corinth: writing to the Romans|他在希臘住了三個月，從這裏寫信給羅馬的聖徒。|He spends three months in Greece and writes from here to the saints in Rome.
a91c509|60|Acts.20.7 Acts.20.9|r204|特羅亞：擘餅與猶推古|Troas: the breaking of bread|七日的第一日聚集擘餅，猶推古從樓上掉下又活過來。|On the first day of the week they gather to break bread; Eutychus falls and is brought back alive.
a55027d|60|Acts.20.17 Acts.20.28|r204|米利都：囑咐長老|Miletus: charge to the elders|他請以弗所的長老來，囑咐他們牧養神的召會。|He calls the elders of Ephesus and charges them to shepherd the church of God.
a58735e|60|Acts.21.8 Acts.21.11|r204|該撒利亞：亞迦布的豫言|Caesarea: the prophecy of Agabus|亞迦布用腰帶捆自己手腳，豫言保羅要被捆鎖。|Agabus binds himself with Paul's girdle to foretell his bonds.
a15257a|60|Acts.21.17 Acts.21.33|r204|耶路撒冷：被捉拿|Jerusalem: seized|他在殿裏被猶太人拿住，千夫長把他鎖起來。|He is seized in the temple, and the commander puts him in chains.''')
T['rome'] = ('保羅往羅馬的航程', 'Paul’s voyage to Rome', '風暴、船破，仍然到了羅馬', 'Through storm and shipwreck to Rome', '''
a58735e|62|Acts.25.11 Acts.27.1|r205|該撒利亞：上訴該撒|Caesarea: appeal to Caesar|他在這裏被囚兩年，向非斯都要求上訴於該撒。|After two years in custody he appeals to Caesar before Festus.
a98e4d7|62|Acts.27.3|r205|西頓：見朋友|Sidon: seeing his friends|百夫長猶流寬待他，准他去受朋友的照應。|Julius the centurion lets him go to his friends and be cared for.
aa4b3e2|62|Acts.27.5 Acts.27.6|r205|每拉：換船|Myra: a change of ship|他們換上一隻從亞歷山太往義大利去的船。|They board a ship of Alexandria bound for Italy.
aae626a|62|Acts.27.8 Acts.27.10|r205|佳澳：保羅的勸告|Fair Havens: Paul's advice|保羅勸他們不要再行船，百夫長卻信從船長。|Paul warns against sailing on, but the centurion follows the pilot.
a57835d|63|Acts.27.44 Acts.28.5|r205|米利大：船破得救|Malta: shipwreck and rescue|船上二百七十六人都上了岸；毒蛇咬保羅，他卻沒有受傷。|All two hundred and seventy-six reach land; a viper bites Paul but he is unharmed.
a1e3697|63|Acts.28.12|r205|敘拉古：停泊三日|Syracuse: three days in port|過了冬，他們再換一隻船往北航行。|After the winter they take another ship northward.
a4488e9|63|Acts.28.13 Acts.28.14|r205|部丟利：遇見弟兄|Puteoli: meeting the brothers|他們在這裏遇見弟兄，同住了七天。|They find brothers here and stay with them seven days.
afc8e7a|63|Acts.28.16 Acts.28.31|r205|羅馬：在租的房子傳國度|Rome: proclaiming the kingdom|他住在自己租的房子兩年，寫了以弗所、腓立比、歌羅西等書。|He lives two years in his rented house and writes Ephesians, Philippians and Colossians.''')
T['seven'] = ('啟示錄的七個召會', 'The seven churches of Revelation', '約翰從拔摩海島寫信給亞西亞的七個召會', 'John writes from Patmos to seven churches in Asia', '''
a8f60f3|90|Rev.1.9 Rev.1.11||拔摩：約翰被放逐|Patmos: John in exile|約翰為神的話被放逐到這海島，主叫他寫信給七個召會。|Exiled for the word of God, John is told to write to seven churches.
a5feb15|90|Rev.2.1 Rev.2.4||以弗所：離棄起初的愛|Ephesus: first love left|主稱許他們的勞碌，卻責備他們離棄了起初的愛。|The Lord commends their labor but rebukes them for leaving their first love.
a2e65fb|90|Rev.2.8 Rev.2.10||士每拿：受苦的召會|Smyrna: the suffering church|主對他們沒有責備，只鼓勵他們至死忠信。|He has no rebuke for them, only a call to be faithful unto death.
a75d2c1|90|Rev.2.12 Rev.2.17||別迦摩：與世界聯合|Pergamum: joined to the world|那裏有撒但的座位；得勝的要得隱藏的嗎哪。|Satan's throne is there; the overcomer will receive hidden manna.
a94b661|90|Rev.2.18 Rev.2.20||推雅推喇：容讓耶洗別|Thyatira: tolerating Jezebel|主責備他們容讓那自稱是女申言者的婦人。|The Lord rebukes them for tolerating the woman who calls herself a prophetess.
aab4a5f|90|Rev.3.1 Rev.3.4||撒狄：按名是活的|Sardis: a name of living|他們按名是活的，其實是死的，但仍有幾名未曾污穢。|They have a name that they live but are dead, though a few are undefiled.
a1c7cc1|90|Rev.3.7 Rev.3.8||非拉鐵非：弟兄相愛|Philadelphia: brotherly love|他們略有一點能力，遵守了主的話，沒有否認祂的名。|With a little power they have kept His word and not denied His name.
a83fb1e|90|Rev.3.14 Rev.3.20||老底嘉：不冷不熱|Laodicea: lukewarm|他們自以為富足；主站在門外叩門。|They think themselves rich, and the Lord stands at the door and knocks.''')
T['recovery'] = ('主今日恢復的開展', 'The spread of the Lord’s recovery', '從福州到全地', 'From Foochow to the whole earth', '''
h-fuzhou|1922|||福州：開始擘餅聚會|Foochow: the breaking of bread begins|倪柝聲一九二〇年得救，一九二二年與王載夫婦在福州開始擘餅聚會。|Saved in 1920, Watchman Nee begins to meet in Foochow with John Wang and his wife in 1922.
h-sitiawan|1925|||實兆遠：南洋第一處|Sitiawan: the first in Southeast Asia|馬來亞的實兆遠有了聚會，是南洋第一處地方召會。|Meetings begin in Sitiawan, Malaya, the first local church in Southeast Asia.
h-shanghai|1927|||上海：工作的中心|Shanghai: center of the work|上海召會興起，後來成為文字和特會的中心。|The church in Shanghai is raised up and becomes the center for literature and conferences.
h-yantai|1932|||煙臺：華北的見證|Chefoo: a testimony in the north|煙臺召會興起，李常受開始為主說話。|The church in Chefoo is raised up, and Witness Lee begins to speak for the Lord.
h-london|1938|||倫敦：訪問歐洲|London: a visit to Europe|倪柝聲訪問英國與北歐約一年半，參加開西大會。|Watchman Nee visits Britain and northern Europe for about a year and a half and attends Keswick.
h-taipei|1949|||臺北：在臺灣繁增|Taipei: increase in Taiwan|李常受被差到臺灣，眾召會五年內由數百人增到兩萬人。|Witness Lee is sent to Taiwan; in five years the churches grow from hundreds to twenty thousand.
h-manila|1950|||馬尼拉：菲律賓|Manila: the Philippines|馬尼拉有了正當的召會生活，後來開展到南部各島。|Proper church life begins in Manila and later spreads to the southern islands.
h-losangeles|1962|||洛杉磯：進入美國|Los Angeles: into the United States|李常受在洛杉磯開始盡職，以後開展到全美。|Witness Lee begins to minister in Los Angeles, and the work spreads across America.
h-anaheim|1974|||安那翰：生命讀經訓練|Anaheim: the life-study trainings|職事遷到安那翰，開始每半年一次的生命讀經訓練。|The ministry moves to Anaheim, and semiannual life-study trainings begin.
h-moscow|1991|||莫斯科：開展到俄國|Moscow: into Russia|主的恢復開展到俄國，同工與受過訓練的聖徒前往。|The recovery spreads to Russia as co-workers and trained saints go there.''')


def build(PL, RT):
    out, seen = [], {}
    for k, (zh, en, dz, de, body) in T.items():
        st = []
        for ln in body.strip().split('\n'):
            f = ln.split('|')
            assert len(f) == 8, (k, len(f), ln[:60])
            ps, y, rf, rt, hz, he, tz, te = f
            for p in ps.split():
                assert p in PL, (k, p)
            for r in rt.split():
                assert r in RT, (k, r)
            for r in rf.split():
                b, c, v = r.split('.')
                fn = os.path.join(RCV, 'rcv-zh', b, c + '.json')
                if (b, c) not in seen:
                    seen[b, c] = {x['n'] for x in json.load(open(fn, encoding='utf-8'))['verses']}
                assert int(v) in seen[b, c], (k, r)
            st.append({'p': ps.split(), 'y': int(y), **({'r': rf.split()} if rf else {}), **({'rt': rt.split()} if rt else {}), 'zh': hz, 'en': he.replace("'", '’'), 'tz': tz, 'te': te.replace("'", '’')})
        out.append({'id': k, 'zh': zh, 'en': en, 'dz': dz, 'de': de, 's': st})
    print('tours:', len(out), '| stops:', sum(len(x['s']) for x in out), '| bytes:', jdump(out, os.path.join(OUT, 'tours.json')))
