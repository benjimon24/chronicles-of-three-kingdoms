// Captions fit the timed film. The dossier has room for decisions and consequences.
export interface StoryBeat {
  label: string;
  caption: string;
  text: string;
  labelZh: string;
  captionZh: string;
  textZh: string;
}

export const story:Record<string, StoryBeat[]> = {
  'guandu-m1': [
    {
      label: "The far bank",
      caption: "Across the Yellow River from Yuan Shao, Liu Yan braces for a siege.",
      text: "Yuan Shao marches from Ye to Liyang. Between his army and the garrison at Baima lies the Yellow River. On the far bank, Liu Yan holds the town for Cao Cao.",
      labelZh: "隔河相望",
      captionZh: "袁紹率大軍抵達黎陽。黃河對岸，就是劉延鎮守的白馬。",
      textZh: "袁紹從鄴城南下，駐軍黎陽。要向南進軍，得先渡過黃河，還得對付守在白馬的劉延。",
    },
    {
      label: "Yan Liang goes first",
      caption: "Yan Liang crosses to take Baima. Yuan Shao waits at Liyang.",
      text: "Yuan Shao sends Yan Liang, Guo Tu and Chunyu Qiong across the Yellow River to take Baima. He keeps the main army at Liyang.",
      labelZh: "顏良先渡",
      captionZh: "顏良先渡黃河，袁紹與主力留在黎陽。",
      textZh: "袁紹派顏良、郭圖、淳于瓊先渡黃河，進攻白馬。袁紹本人和主力仍在黎陽。",
    },
    {
      label: "Liu Yan holds the gates",
      caption: "Liu Yan holds Baima. How long before help arrives from Guandu?",
      text: "Yan Liang presses the siege. Each day Liu Yan holds the town buys Cao Cao another day to bring help from Guandu.",
      labelZh: "劉延守城",
      captionZh: "劉延守住了白馬。官渡的援軍還要多久才到？",
      textZh: "顏良加緊圍城。劉延每多守一天，曹操就多一天時間從官渡調兵北上。",
    },
    {
      label: "The road to Baima",
      caption: "Cao Cao has too few men to fight all of Yuan Shao’s army.",
      text: "Cao Cao must reach Liu Yan. If he marches straight to Baima, Yuan Shao can send more men across the river to meet him.",
      labelZh: "救援之難",
      captionZh: "曹操兵少，若與袁紹全軍交鋒，勝算渺茫。",
      textZh: "曹操得救劉延。可若直奔白馬，袁紹就能從對岸派兵增援顏良。",
    },
  ],
  'guandu-m2': [
    {
      label: "A feint at Yanjin",
      caption: "At Yanjin, Cao Cao makes a show of crossing behind Yuan Shao.",
      text: "Xun You proposes a feint. West of Baima, Cao Cao makes ready to cross at Yanjin and threaten Yuan Shao’s rear. His men stay on the south bank.",
      labelZh: "聲東擊西",
      captionZh: "曹操在白馬以西的延津擺出渡河的架勢。",
      textZh: "荀攸獻計。曹操在延津擺出渡河之勢，威脅袁軍後方，兵馬卻始終留在南岸。",
    },
    {
      label: "Yuan Shao takes the bait",
      caption: "Yuan Shao sends men west. The road east opens for Cao Cao.",
      text: "Yuan Shao cannot leave his rear exposed. He sends troops west along the north bank, drawing them farther from Yan Liang with every mile.",
      labelZh: "袁紹分兵",
      captionZh: "袁紹分兵西援，曹操東進的機會來了。",
      textZh: "袁紹怕後路受襲，分兵沿北岸西行。這支人馬越往西走，離顏良就越遠。",
    },
    {
      label: "Guan Yu’s divided loyalties",
      caption: "Guan Yu owes Cao Cao a debt. His lord Liu Bei is with Yuan Shao.",
      text: "Cao Cao sends Guan Yu and Zhang Liao racing east. Cao Cao’s victory in Xu Province had separated Guan Yu from Liu Bei. Liu Bei found refuge with Yuan Shao. Guan Yu has told Zhang Liao he will repay Cao Cao’s kindness, then return to Liu Bei.",
      labelZh: "關羽的承諾",
      captionZh: "關羽為曹操打頭陣，劉備卻在袁紹軍中。",
      textZh: "曹操派關羽、張遼打頭陣，急行東進。當初曹操擊敗劉備，關羽與劉備失散。劉備投奔袁紹，關羽則告訴張遼，自己報答曹操的厚待後，定要回到劉備身邊。",
    },
    {
      label: "Beneath the banner",
      caption: "Guan Yu kills Yan Liang, freeing Baima. His debt to Cao Cao is paid.",
      text: "Guan Yu spots Yan Liang’s canopy above the crowd, rides straight for him and kills him. Baima is free. Cao Cao rewards Guan Yu handsomely, knowing that he now has every reason to leave.",
      labelZh: "直取顏良",
      captionZh: "關羽望見顏良的麾蓋，策馬衝入敵陣，斬下顏良。",
      textZh: "關羽望見顏良的麾蓋，策馬衝入敵陣，斬殺顏良。白馬解圍，關羽也報了恩。曹操明知他就要離去，仍厚加賞賜。",
    },
  ],
  'guandu-m2b-yanjin': [
    {
      label: "A town on the move",
      caption: "Cao Cao leads Baima’s people west. Yuan Shao finally crosses in pursuit.",
      text: "Cao Cao takes the people of Baima west along the south bank. Only now does Yuan Shao bring his main army across the Yellow River. His cavalry races ahead.",
      labelZh: "百姓西遷",
      captionZh: "曹操護送白馬百姓西行。這時，袁紹才親自渡河追趕。",
      textZh: "曹操帶白馬百姓沿黃河南岸西撤。直到此時，袁紹才率主力渡過黃河，派騎兵先行追擊。",
    },
    {
      label: "Liu Bei gives chase",
      caption: "Liu Bei and Wen Chou close in. Cao Cao orders his riders to unsaddle.",
      text: "Liu Bei is fighting for Yuan Shao. He and Wen Chou lead thousands of riders after the man who drove Liu Bei out of Xu Province. South of Yanjin, Cao Cao has fewer than six hundred horsemen. He orders them to unsaddle.",
      labelZh: "劉備追來了",
      captionZh: "劉備與文醜率騎兵追來，曹操卻命部下解鞍。",
      textZh: "此刻劉備正為袁紹作戰。他與文醜率數千騎追趕的，正是當初把他逐出徐州的曹操。延津以南，曹操手下不足六百騎，卻下令解鞍放馬。",
    },
    {
      label: "The bait",
      caption: "Wen Chou’s riders spot the carts. Some break ranks.",
      text: "Cao Cao leaves the carts from Baima out on the road. Cao Cao’s officers want to fall back. Xun You wants the carts left in sight. Some of Wen Chou’s riders peel away to seize them.",
      labelZh: "輜重為餌",
      captionZh: "文醜的騎兵看見輜重車，有人離隊去搶。",
      textZh: "曹操把白馬的輜重車留在坡下的路上。曹軍諸將想退回營中，荀攸卻要留下這個誘餌。果然，部分追兵離隊搶車。",
    },
    {
      label: "Into the gap",
      caption: "Cao Cao gives the signal. His riders charge. Wen Chou falls.",
      text: "Now Cao Cao orders his men back into the saddle. Xu Huang joins the charge against the scattered horsemen. Wen Chou dies in the fighting, and the pursuit collapses.",
      labelZh: "上馬出擊",
      captionZh: "曹操一聲令下，眾騎上馬衝鋒。文醜戰死。",
      textZh: "曹操等的就是這一刻。他下令上馬，徐晃與眾騎一同衝向分散的追兵。文醜戰死，追兵潰散。",
    },
  ],
  'guandu-m3': [
    {
      label: "After Baima · Guan Yu’s farewell",
      caption: "Guan Yu leaves a letter and rides back to Liu Bei. Cao Cao lets him go.",
      text: "Cao Cao falls back to Guandu. Yuan Shao camps at Yangwu. For Guan Yu, the debt he owed Cao Cao ended at Baima. He seals up Cao Cao’s gifts, writes a farewell letter and leaves to rejoin Liu Bei. Cao Cao’s men want to give chase. He orders them to let Guan Yu go.",
      labelZh: "白馬之後 · 關羽留書",
      captionZh: "關羽留書告辭，回到劉備身邊。曹操下令不得追趕。",
      textZh: "曹操退守官渡，袁紹進駐陽武。回看白馬一戰，立功的關羽還有一個承諾要守。他封存曹操的賞賜，留書告辭，去尋投奔袁紹的劉備。左右想追，曹操卻讓他們放關羽走。",
    },
    {
      label: "A letter to Xun Yu",
      caption: "With grain running low at Guandu, Cao Cao considers retreat.",
      text: "Yuan Shao moves his camps closer. Cao Cao writes to Xun Yu about falling back to the imperial court at Xu. Xun Yu urges him to hold. Retreat now, he warns, and Yuan Shao will press the advantage.",
      labelZh: "一封求計書",
      captionZh: "糧草將盡，曹操寫信給荀彧，商量退兵。",
      textZh: "袁紹步步進逼，曹操寫信給荀彧，考慮退回許都。荀彧力勸他守住官渡，此時撤兵，正好讓袁紹乘虛而入。",
    },
    {
      label: "Above and below",
      caption: "Yuan Shao digs tunnels. Cao Cao’s men cut across them with trenches.",
      text: "Yuan Shao’s archers shoot down from towers until Cao Cao’s stone throwers batter them down. When the attackers tunnel under the defenses, the defenders dig trenches across their path.",
      labelZh: "地上地下",
      captionZh: "袁紹築起高櫓，又開挖地道。曹操上下迎戰。",
      textZh: "袁軍登高櫓放箭，曹操用發石車擊毀高櫓。袁軍又想挖地道攻入營內，守軍便掘長塹攔截。",
    },
    {
      label: "A convoy at Wuchao",
      caption: "Chunyu Qiong stops at Wuchao with the grain Yuan Shao needs.",
      text: "While Cao Cao counts his remaining grain, Yuan Shao’s convoy reaches Wuchao. Chunyu Qiong and four other officers guard it, forty li north of Yuan Shao’s camp.",
      labelZh: "糧車夜宿烏巢",
      captionZh: "淳于瓊押糧抵達烏巢，袁軍就等著這批糧草。",
      textZh: "曹操正為糧草發愁，袁紹的新糧卻到了。淳于瓊等五將護送糧車，夜宿袁營以北四十里的烏巢。",
    },
  ],
  'guandu-m3b-xuyou': [
    {
      label: "The plan Yuan Shao refused",
      caption: "Xu You wants to strike the imperial court. Yuan Shao insists on Guandu.",
      text: "Xu You urges Yuan Shao to send troops straight to Xu, where the emperor lives. Cao Cao would have to turn back. Yuan Shao wants to take Guandu first.",
      labelZh: "許攸獻策",
      captionZh: "許攸主張直取許都，袁紹堅持先攻官渡。",
      textZh: "許攸勸袁紹分兵奔襲天子所在的許都，逼曹操回師。袁紹卻執意先拿下官渡。",
    },
    {
      label: "Across the lines",
      caption: "Xu You crosses to Cao Cao with a secret. He knows where the grain is.",
      text: "Xu You leaves Yuan Shao’s camp for Guandu. He knows where Chunyu Qiong has halted the convoy. Now he must persuade an old friend to trust a man who has just changed sides.",
      labelZh: "許攸離營",
      captionZh: "許攸離開了袁紹。他知道那批糧草在哪裡。",
      textZh: "許攸離開袁營，穿過兩軍防線去見曹操。淳于瓊的糧車在哪裡過夜，他一清二楚。",
    },
    {
      label: "The story of the barefoot welcome",
      caption: "A year’s worth of grain, Cao Cao claims. Xu You doubts it.",
      text: "In one telling, Cao Cao rushes out barefoot to greet his old friend. Xu You asks how long the grain will last. A year, Cao Cao claims. Xu You presses him. Six months. Only when Xu You challenges him again does Cao Cao admit the truth. One month.",
      labelZh: "跣足相迎",
      captionZh: "曹操說糧食足夠吃一年。許攸不信，繼續追問。",
      textZh: "相傳曹操連鞋都顧不上穿，便奔出去迎接故人。許攸問糧草能撐多久，曹操先說一年，追問之下改口半年，最後才吐露實情，只剩一個月。",
    },
    {
      label: "The grain at Wuchao",
      caption: "One month, Cao Cao admits. Xu You tells him where to strike.",
      text: "Cao Cao has little time left. Xu You gives him a target. At Wuchao, the grain that feeds Yuan Shao’s army sits within reach. Several officers distrust the newcomer. Xun You and Jia Xu urge Cao Cao to act.",
      labelZh: "許攸的解法",
      captionZh: "原來只夠一個月。許攸勸曹操去烏巢燒糧。",
      textZh: "許攸指出糧車所在，勸曹操一把火燒掉烏巢積糧，讓袁紹無糧養兵。左右還在疑慮，荀攸和賈詡已勸曹操動手。",
    },
  ],
  'guandu-m4': [
    {
      label: "Cao Hong’s watch",
      caption: "Cao Cao takes five thousand men. Cao Hong must hold Guandu without them.",
      text: "Cao Cao chooses five thousand men on foot and horseback and takes command himself. He leaves Cao Hong to hold the camp. If Guandu falls, the raiders will have nowhere to return.",
      labelZh: "留守的人",
      captionZh: "曹操帶走五千人。曹洪得靠剩下的兵馬守住官渡。",
      textZh: "曹操親自挑選步騎五千，領兵出擊，把大營交給曹洪。一旦官渡失守，出征的將士便無處可歸。",
    },
    {
      label: "Dawn at Wuchao",
      caption: "At dawn, Chunyu Qiong sees how few have come. He comes out to fight.",
      text: "Under cover of darkness, Cao Cao leads his men around the siege lines. One account describes them carrying bundles of kindling under Yuan Shao’s own flags. At dawn, Chunyu Qiong sees the small force and comes out to fight.",
      labelZh: "天明抵烏巢",
      captionZh: "曹操率軍夜行。天一亮，淳于瓊看清來兵竟如此之少。",
      textZh: "曹操趁夜繞過袁軍防線。相傳將士打著袁軍旗號，人人抱著柴束。天明抵達烏巢，淳于瓊見敵軍人少，便出營列陣。",
    },
    {
      label: "Yuan Shao’s wager",
      caption: "Yuan Shao sends riders to Wuchao. He orders Zhang He to take Guandu.",
      text: "Yuan Shao sends cavalry to help Chunyu Qiong. He gives Zhang He and Gao Lan a different order. Take Guandu while Cao Cao is away, and even a victory at Wuchao could leave him stranded.",
      labelZh: "袁紹的盤算",
      captionZh: "袁紹派騎兵救烏巢，卻命大將去攻官渡。",
      textZh: "袁紹派騎兵救淳于瓊，另命張郃、高覽趁曹操不在時攻下官渡。如此一來，曹操即使拿下烏巢，也將無營可歸。",
    },
    {
      label: "Riders at his back",
      caption: "Relief riders close in. Cao Cao keeps attacking until the grain burns.",
      text: "Chunyu Qiong falls back inside his camp. Cao Cao’s men ask him to spare troops to face the approaching cavalry. He refuses to split his force. The raiders break through and set the grain alight.",
      labelZh: "援騎將至",
      captionZh: "援騎逼近曹軍背後，曹操仍催兵猛攻，直到糧車起火。",
      textZh: "淳于瓊退入營內。袁軍援騎逼近，有人請曹操分兵抵擋。曹操不肯分兵，眾人拼死攻入烏巢，點燃了糧草。",
    },
  ],
  'guandu-m4b-defection': [
    {
      label: "The other battle",
      caption: "Zhang He must take the very camp he warned would hold.",
      text: "Zhang He warned Yuan Shao that Guandu would hold. Now he and Gao Lan have orders to take it. While Cao Cao attacks Wuchao, Cao Hong keeps them outside the walls.",
      labelZh: "另一處戰場",
      captionZh: "張郃奉命攻取的，偏偏是他斷言攻不下的官渡。",
      textZh: "張郃早就提醒袁紹，官渡營壘堅固，難以攻下。如今他卻和高覽奉命來攻。曹操在烏巢作戰，曹洪把兩人擋在營外。",
    },
    {
      label: "News from Wuchao",
      caption: "News reaches Zhang He. Wuchao has fallen. Guandu still stands.",
      text: "Zhang He had urged Yuan Shao to save the convoy. Now word of its destruction reaches the men outside Guandu. The camp they were sent to take is still in Cao Hong’s hands.",
      labelZh: "烏巢傳來敗訊",
      captionZh: "攻營的將士聽到了消息。烏巢已失，官渡卻還沒攻下。",
      textZh: "張郃曾力勸袁紹先救烏巢。如今糧隊覆滅的消息傳到陣前，奉命攻取的官渡卻仍在曹洪手中。",
    },
    {
      label: "A dangerous return",
      caption: "Zhang He and Gao Lan abandon the assault and surrender to Cao Cao.",
      text: "Zhang He and Gao Lan abandon the assault and surrender. According to Zhang He’s biography, Guo Tu has accused him of taking pleasure in the defeat. Going back to Yuan Shao could cost him his life.",
      labelZh: "回營之險",
      captionZh: "張郃、高覽再度來到曹洪營前。這一次，是來投降。",
      textZh: "張郃、高覽停止進攻，轉投曹操。據《張郃傳》，郭圖向袁紹進讒，說張郃見袁軍戰敗竟然高興。此時若回袁營，張郃恐怕性命難保。",
    },
    {
      label: "The cost of staying",
      caption: "Cao Hong holds Guandu. How will Yuan Shao feed his army?",
      text: "Cao Hong has kept the road to Xu open. Yuan Shao has lost two generals and the grain convoy. The longer he stays at Guandu, the hungrier his army grows.",
      labelZh: "圍城的代價",
      captionZh: "曹洪守住了官渡。再圍一天，袁紹拿什麼餵飽大軍？",
      textZh: "通往許都的道路仍由曹洪把守。袁紹失了糧草，又折了兩員大將。大軍每多留一天，便多一天缺糧之苦。",
    },
  ],
  'guandu-m5': [
    {
      label: "The road north",
      caption: "Yuan Shao’s men drop their weapons and run for the river.",
      text: "The siege lines give way. Men streaming north leave weapons, baggage and the records of Yuan Shao’s headquarters behind them.",
      labelZh: "爭相北逃",
      captionZh: "袁紹的士兵拋下兵器，向黃河奔逃。",
      textZh: "圍城的陣線瓦解了。將士爭相北逃，留下兵器、輜重，連袁紹大營裡的文書也沒帶走。",
    },
    {
      label: "Back across the river",
      caption: "Yuan Shao flees across the river with his son and a few riders.",
      text: "Months ago Yuan Shao brought an army across this river in pursuit of Cao Cao. Now he and his son Yuan Tan flee north with a handful of riders. Cao Cao’s men cannot catch them.",
      labelZh: "再渡黃河",
      captionZh: "袁紹又渡過了黃河。這一次，身邊只剩寥寥數騎。",
      textZh: "當初袁紹率大軍渡河追趕曹操，如今卻和兒子袁譚帶著少數騎兵渡河北逃。曹軍追之不及。",
    },
    {
      label: "Familiar names",
      caption: "Cao Cao finds letters from his own men in Yuan Shao’s camp.",
      text: "Cao Cao’s men take the abandoned headquarters. Among Yuan Shao’s papers are letters from the imperial court and from men serving in Cao Cao’s own army.",
      labelZh: "熟悉的名字",
      captionZh: "曹操在袁紹營裡，發現了自己部下寫來的信。",
      textZh: "曹軍接收袁紹留下的大營。清點文書時，他們發現有人從許都寫信給袁紹，還有些信，竟出自曹操自己軍中。",
    },
    {
      label: "The second fire",
      caption: "At Wuchao, Cao Cao burned grain. Now he burns letters to spare his men.",
      text: "Cao Cao orders the letters burned. When Yuan Shao was at his strongest, even Cao Cao had doubted he would survive. How could he blame his men for sharing that fear?",
      labelZh: "第二把火",
      captionZh: "在烏巢，曹操燒了敵軍的糧。如今他燒掉書信，放過了自己人。",
      textZh: "曹操命人把信全部燒掉。袁紹勢盛時，連他自己都沒有把握保住性命，又怎能怪部下也曾害怕？",
    },
  ],
};

export const introductions:Record<string,{en:string;zh:string}> = {
  "guandu-court": {
    en:"Whoever shelters the emperor can speak in his name. Yuan Shao has the first chance to offer him a home.",
    zh:"誰迎天子，誰便能以天子之名發號施令。袁紹先得此機。"
  },
  "guandu-north": {
    en:"With his last northern rival cornered, Yuan Shao must decide how to fight the man who holds the court.",
    zh:"北方勁敵已陷絕境，袁紹得決定如何對付掌握朝廷的曹操。"
  },
  "guandu-east": {
    en:"Cao Cao has prepared for an invasion from the north. Liu Bei has just opened a second front.",
    zh:"曹操原本防備北方來敵，劉備卻在東面另闢戰場。"
  },
  "guandu-return": {
    en:"Guan Yu owes Cao Cao a debt and Liu Bei a promise. At Baima he has finally found a way to honor both.",
    zh:"關羽欠曹操一份恩情，也對劉備有過承諾。白馬一戰，終於讓他兩全。"
  },
  "guandu-m1": {
    "en": "Yan Liang is about to cross the river. Liu Yan has one town to hold, and help is still at Guandu.",
    "zh": "顏良即將渡河，劉延孤守白馬，援軍還在官渡。"
  },
  "guandu-m2": {
    "en": "Baima is close to breaking. Cao Cao’s best hope of saving it is a general he took prisoner only months ago.",
    "zh": "白馬危在旦夕。曹操要靠一位剛降的敵將去解圍。"
  },
  "guandu-m2b-yanjin": {
    "en": "Cao Cao has a town to move. Among the horsemen chasing him is Liu Bei, the rival he drove into Yuan Shao’s arms.",
    "zh": "曹操要護送全城百姓撤離。追兵之中，正有被他逼去投靠袁紹的劉備。"
  },
  "guandu-m3": {
    "en": "Cao Cao has beaten Yuan Shao twice on the river. Now he has to keep an army fed.",
    "zh": "曹操在河畔連勝兩場，回到官渡，卻得為全軍下一頓飯發愁。"
  },
  "guandu-m3b-xuyou": {
    "en": "A man who knows Yuan Shao’s plans is about to ask Cao Cao a question he would rather avoid.",
    "zh": "一位熟知袁紹部署的故人，正要問曹操一個他最不願回答的問題。"
  },
  "guandu-m4": {
    "en": "Cao Cao has one night to reach the grain. Cao Hong must keep a camp for him to come home to.",
    "zh": "曹操要連夜趕到烏巢。曹洪得守住官渡，讓他還有大營可回。"
  },
  "guandu-m4b-defection": {
    "en": "Zhang He urged Yuan Shao to save the convoy. Now he must carry out the order he argued against.",
    "zh": "張郃力勸袁紹先救糧隊，如今卻得親自執行他反對的命令。"
  },
  "guandu-m5": {
    "en": "Yuan Shao can still escape across the river. The men who wrote to him have left their names behind.",
    "zh": "袁紹還能渡河北逃，寫信給他的人卻把名字留在了營裡。"
  }
};
