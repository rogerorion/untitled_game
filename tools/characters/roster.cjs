// Appearance, load, gait and timing are authored per figure. tab-separated groups
// in the source list are not used as identifiers: a costume can recur in flashbacks.
const people = [];
const models={K:'重甲骑士',P:'长袍祭司',C:'商人市民',F:'平民流民'};
function group(chapter,role,rows){
  for (const line of rows.trim().split('\n')) {
    const [spec,gear,story,note]=line.split('|');
    const [id,name,model,coat,trim,hair,style,item,...numbers]=spec.split(' ');
    // stature, half shoulder, offset, face half width, brow, step, ms per stride
    const [height,span,lean,jaw,brow,step,walk]=numbers.map(Number);
    people.push({id,name,chapter,model:models[model],role,coat,trim,hair,style,item,
      height,span,lean,jaw,brow,step,walk,gear,story,note,
      idle:({farmer:2450,elder:4400,pope:4200,lookout:1620,shell:3200})[id]||walk*3+height*4});
  }
}
group(0,'教区圣所',`
xix 十九 K ice red soot helm sword 79 14 0 10 1 4 990|蓝灰半盔　日冠铜徽　暗红旧披风|第七次跪上石阶，他还在等一块能接家人来种的田。|右手戴铁手套。披风内领留着母亲缝的浅色斜针。步子沉稳，转身时披风慢半步。
`);
group(0,'旧俗 · 传面包',`
loaf 村头分面包的人 F rust bone soot kerchief loaf 75 14 1 10 1 3 1140|白围裙　短头巾　长面包|一条长面包从她手里传出去，要够全村人分。|横着托稳整条面包，走路时两肘留开。
share 掰面包的乡亲 F flax moss boots curls crumb 78 11 -2 8 2 5 880|土黄大袖　新麦面包|掰之前先比比宽窄，还得给后面留一口。|一头倚着臂弯，另一手比在脆皮上。
last 村尾接面包的人 F moss flax bone cap end 76 11 3 8 -1 2 1270|毡帽　八字须　面包尾|传到他手里要是还剩一口，便是个好年。|背弓着，步子很碎，双掌护住短短一截。
young 童年十九 F rust flax soot crop crust 56 9 -2 9 0 6 705|赤褐短褂　面包脆皮|村头掰走一头，抄小路赶到村尾，还想再吃另一头。|平眉直鼻，手把脆皮藏到腰侧，脚比旁人快。
mother 十九的母亲 F umber blue soot wrap apron 74 12 1 8 0 4 1050|灰蓝头巾　浅斜针　围裙|她早在村尾等着，知道儿子会从哪条小路跑过来。|拇指勾在围裙边，走一步，头巾的短尾轻轻摆一下。
`);
group(0,'王城 · 麦穗与钟声',`
glean 教区挑穗人 F umber flax bone braid wheat 73 11 2 8 -1 3 1160|花白发辫　草绳袖　麦穗|各教区把当地最饱满的穗子送往王城。|并脚慢走，一手攥茎，另一手护着长芒。
boat 送穗船工 C moss boots soot band bundle 78 15 3 11 2 4 1080|皮肩垫　暗绿坎肩　麦捆|船靠了西岸，还要把成捆的麦子扛下跳板。|右肩吃重，腰偏到另一侧，步子宽而稳。
sort 拣穗祭司 P bone gold boots bald sprig 78 10 -2 8 1 2 1050|旧白窄领　单穗|进了大圣所，送来的麦子还得再挑一遍。|含胸小步，眼睛贴着手里的穗尖。
tie 扎穗祭司 P flax red bone temples sheaf 75 14 0 11 0 3 1120|红束袖　麻线　麦束|拣出的穗子齐了，他再用麻线绕上两道。|双臂箍着一大束麦，不让长茎散开。
pope 教皇 P bone wine bone crown wheat 91 16 0 11 1 2 1420|白金日冠　深红披肩　新麦|王城的人仰起头，等他宣告今年的收成。|脚步等距，袍边轻动。沉甸甸的穗子坠在一侧。
market 前排市妇 C umber moss soot bonnet scale 73 13 -3 10 2 4 895|窄帽　棕围裙　秤砣|挪到前头，才看得见教皇手里那一束。|一肩低，托着围裙里的秤砣，眼睛朝上。
listener 后排老人 F flax umber bone bald staff 70 12 4 9 -2 2 1510|土黄风帽　木杖|他得从两个人的肩头之间找麦穗。|走一步先送杖，手掌再压下去。
bell 沿河敲钟人 F blue boots soot band rope 80 12 -3 8 1 5 975|束袖　发带　钟绳|一座钟楼接着一座，把消息送回乡间。|身体略向后仰，一手在上，一手在下。
`);
group(0,'南方村尾',`
priest 乡间祭司 P bone rust boots robe book 78 13 -1 8 1 3 1100|灰白长袍　赭领　征粮册|走到村尾，天快黑了。他得问明白，这户人家交粮还是出人。|名册有分量，托书的手腕比翻页那只低。
grain 交麦女人 F umber flax boots kerchief sack 73 13 3 10 1 3 1260|挽袖　褐头巾　半袋麦子|袋底已经落上秤盘，手却还攥着袋口。这是开春要下地的。|右胯抵着麦袋，提袋口和托底的手落在不同高度。
lamp 挂灯男孩 F bone umber soot bowl lamp 52 9 1 9 -1 3 870|过长衣袖　提灯|门里，男孩离门钩只差一点。|脚跟微提，灯环挂在指间，另一只手托底。
`);
group(0,'教区圣所',`
chant 献麦祭司 P bone gold bone full offering 79 15 0 11 -2 3 1320|烟熏宽袖　白须　谷粒|今晚要在祭火前领唱，直到报晓钟响。|双手拢在腹前，吸气时撑开胸前的袍褶。
clerk 点名书记官 P bone plum soot cap pen 78 12 2 8 1 4 890|旧白窄袖　羽笔　纸卷|他挨个念出守夜人的番号，等到应答才往下移。|脚步快，执笔的手始终悬着，另一边夹住纸卷。
front 队首守夜人 K steel red boots whiskers hip 81 15 0 11 0 5 1040|浓髭　束披风　凹边胫甲|排在最前面，紧张时只有腮肉动了一下。|脚跟靠拢。一手扶着鞘口，落膝时才不会碰响。
rear 队尾守夜人 K ice blue flax temples belt 77 11 2 8 -1 3 805|浅鬓　半盔　膝布|队尾跟着前面的人，一点点把空隙补齐。|窄肩，手靠近膝布。落脚快，步幅短。
pray 祝祷的老妇 F umber flax bone wrap prayer 68 11 -2 8 -2 2 1370|褐披巾　木扣|等祭司换气，她才抬起脸，和众人一起应声。|双手抵在下巴，小步收拢，指尖随气息起伏。
`);
group(1,'报晓 · 石阶',`
boy 年轻骑士 K ice blue flax helm sword 77 12 0 10 -1 3 832|蓝灰半盔　灰布待核册　缝皮剑柄|头一次守夜。他家做鞋，分到田后，还想让十九教他犁地。|生前肩窄，双手拘谨扶剑。与十九穿同制肩甲，走路时剑尖略提。
helper 身后扶人者 F soot umber bone temples reach 74 12 3 8 -1 4 1070|灰鬓　粗呢袖　方补丁|头盔顺着十九的胳膊滑下去，有人从后面接住了重量。|重心靠前，双臂微曲。外衣没有身份标志。
monk 抬肩的修士 P ash umber boots bald brace 73 16 -1 11 0 3 1275|灰袍　束肘带|他守在头侧，要托住肩背和那顶头盔。|两脚分开，臂弯收向胸口，退阶很慢。
novice 抬脚的修士 P ash flax flax crop low 80 10 2 8 -1 3 1145|窄绳　束起的下摆|他看一眼靴子，又看一眼同伴。两人得同时起身。|耳朵外突，手臂低垂，侧着肩落脚。
pull 阶下骑士 K steel rust soot whiskers lift 75 16 -2 11 2 5 1010|黑短髭　斜掖披风|扣住彼此的小臂，他得用上全身分量，才能把十九从石阶拉起来。|腿短肩宽，后脚踩牢，右手空着。
`);
group(1,'南堤 · 荒村车队',`
farmer 白眉老农 F flax umber bone straw jar 72 12 2 8 -1 2 1240|左眉白　右眉黑　油麻　种粮罐|送去王城的好穗是他挑的。这次想托十九不挑大小，抓一把麦子带去。|双手微颤，托罐时腰往后让。面对他，白眉在画面右边。
wave 摆手的乡亲 F blue flax flax bun stop 76 11 -3 8 1 3 1077|高发髻　旧蓝裙|老农回头看车队时，她低低地摆了摆手。|一手靠车辕的高度，另一掌往外。裙边掖高便于侧移。
turn 扭脸的乡亲 F umber ash soot crop cross 74 15 3 11 0 3 1170|连眉　汗白短褂|有的人干脆转过脸，让车把上的汗衫挡住自己。|下巴宽，前臂交叠，换步时肩先转。
wash 晾衣的妇人 F rust bone ash bun laundry 73 13 -1 10 2 4 950|窄围裙　湿衣|车把上晾着一路汗湿的衣裳。|两肘往里夹，布从手间垂下，走起来略微摇摆。
wheel 看车轮的少年 F moss umber boots crop wedge 63 10 2 8 1 4 845|膝补丁　木楔|老农还在车下，他守着轮子边的木楔。|双膝常弯，眼睛往下看，脚掌落得轻。
roll 背铺盖的男人 F flax soot boots full roll 80 14 -4 10 1 4 1180|厚领垫　绑绳　铺盖|停下来歇脚，肩上的捆绳还没有解。|上身前倾，一手拽绳，铺盖随肩膀轻晃。
bowls 守瓦碗的女孩 F plum flax soot braid bowls 53 9 -1 9 -1 3 863|短辫　宽衣　两只碗|两只瓦碗套在一起，碰响一声她就抱紧一点。|夹住碗沿，走一步低一次头。
shoe 鞋底开线的老人 F ash moss bone whiskers shoe 69 11 4 8 -2 2 1460|灰须　毡帽　补鞋线|歇脚这点工夫，够把松开的鞋底再缠几圈。|两腿吃力不均，先试探脚尖再把身体挪过去。
nurse 抱孩子的女人 F moss bone boots bun baby 75 12 3 9 -1 3 1205|旧白胸巾　裹布|她从一辆辆手推车之间侧身挤过去。|一臂托住腿弯，另一手护住小脑袋，腰偏向空着的一侧。
infant 怀里的幼儿 F moss bone boots bun infant 75 12 3 9 -1 3 1205|细软胎发　旧白裹布|铁甲响时，小手攥紧了胸前的布。|随抱持者移动。换步传到襁褓，露出的一只脚跟着摆动。
empty 牵空袋的孩子 F rust flax soot bowl empty 55 9 2 8 0 4 764|赤褐短裤　旧麻袋|袋子比胳膊长，倒着走还会踩住自己的袋角。|夹紧布团，留一截缝边拖在身旁。
`);
group(1,'荒村 · 西栅',`
lookout 村口望风人 F flax ash soot wet collar 72 11 4 8 1 2 1490|紧领麻衫　汗湿鬓发|他坚持留下望风。看见骑士，撑着栅栏喊了一声。|高烧使肩膀急促起伏。两手空着，领口还遮住里面的东西。
fork 铁叉手 F moss flax boots crop fork 78 13 -1 8 2 4 1005|硬短发　短褂　铁叉|他想请十九把两只靴子都是干的这件事写下来。|瘦颊一边有笑窝，扛土磨白了肩缝。两手一前一后平握长柄。
axe 斧手 F umber rust soot crop axe 76 16 2 11 1 4 1110|宽鼻　无袖外褂　劈柴斧|西栅外那车每停一次，他的肩膀也跟着往前使劲。|两膝弯着，肩背厚，两手攥住斧柄。
lid 西祭台守门人 F bone soot ash temples lid 78 15 -2 11 0 3 1125|半白头发　熏黑锅盖　断剑|站在祭台石阶上，只消横挪半步，他就能把门闩挡严。|左手举锅盖，右手收断剑。洗白的旧衫胸前空空。
`);
group(1,'回忆与转述',`
veteran 授徽的老骑士 K steel red bone whiskers badge 79 14 1 9 -2 3 1225|灰眉　徽绳　制式铜徽|受剑那天，老骑士挨个为新兵挂上铜徽。|横移小步，双手分开绳圈。
recruit 十九·初入伍 K ice red soot crop belt 78 12 -1 9 0 4 901|新甲　干净下颌|还没守过头一夜，胸前的日冠也是新的。|脖子绷直，手指贴在新扣好的皮带上。
partner 同行清役骑士 K steel blue boots temples hip 80 13 3 9 -2 5 897|高束皮带　佩剑|往年两人一同出来，一个开口，另一个就该绕到前面去了。|侧着肩走，手掌压住剑鞘。
borrow 借鞋的人 F umber moss boots wet shoe 73 10 -4 8 -1 2 1300|碎发　破鞋|上路前，想先去借双鞋。|重心避开一只脚，脚跟落得慢。
farewell 想向妻子辞行的人 F blue umber soot temples stop 78 14 3 11 2 3 1030|错系的衣带　旧布衫|临行只想跟家里人说一声。|肩膀朝家门，手掌朝骑士。
widower 挑水的鳏夫 F ash flax boots whiskers water 76 14 -2 9 -2 3 1290|垫肩　扁担　水桶|怕两个闺女往井边去，他非要把家里的水缸挑满才肯走。|肩头受压，两只桶总比脚晚一些跟上来。
older 鳏夫的长女 F moss flax boots braid bucket 59 10 -1 8 1 3 854|单辫　木桶|父亲临走前放心不下的，是井台有多高。|抱着空桶，脚尖先落地。
younger 鳏夫的幼女 F flax plum boots bowl cuff 50 8 1 8 -1 2 735|短刘海　长袖口|跟着姐姐，刚能扶到桶底。|两手缩在袖里，小步跟着走。
manager 南堤管事 C umber moss soot cap slate 79 11 -1 8 1 4 1020|皮护腕　账板|照铁叉手的说法，管事答应过替他们销账。|账板靠在肋边，另一只手腾着。
`);
group(2,'枯圣林 · 旧渡口',`
elder 磨剑老人 K moss umber bone beard long 80 14 -1 9 -1 3 1260|苔绿短披肩　旧右肩甲　磨钝的剑|林里那阵磨剑声停了。来人叫十九先把剑收好，再过来搭把手。|松肩垂剑，呼吸很慢。右肩旧铁藏在披肩底下。
ferry 赤脚后生 C moss umber soot wet pole 76 12 -2 8 2 3 917|暗绿短衣　卷裤腿　长篙|渡船已经离岸，听见有人喊，他又把船尾撑回去。|脚趾抓住船板，双手握篙，膝随水面高低调整。
shell 雾中披甲人 K ice steel soot helm blade 81 15 0 10 0 4 1110|闭合面甲　新肩片　佩剑|铁靴声顺着石板路下来。最后一级，那人侧身沿着水边走来。|头盔端平，停下时胸甲毫无起伏。右肩迎光的一道凹痕和老人的位置相同。
`);
group(2,'待核册 · 造型参考',`
portrait 长须骑士 K steel ash boots full hip 81 13 1 8 -1 3 1190|窄额　长须　护颈|画师连胡子都画得清楚。|册中只见人像，静立与步态供造型参照。
broad 宽脸骑士 K ice soot ash bald belt 76 16 -3 11 2 4 1075|秃鬓　断眉　重甲|纸上这张脸偏向一肩。|眉峰断开，双肩不等高。步态为美术推演。
back 册中背影 K steel moss boots helm back 79 14 2 10 0 4 1150|低盔沿　偏垂披风|有一页只留下披甲的背影。|只看背面，换步时披风移向一边，不补出正脸。
`);
group(2,'回忆 · 旧日同袍',`
river 河滩守船人 K steel blue soot full bowls 78 15 -2 11 1 4 1095|络腮胡　汤碗|一桶豌豆汤送到河滩，分到最后少了一大碗。|踩着软沙，提脚慢，端碗时双肩往里收。
spar 雨天陪练的同袍 K umber flax flax crop wrapblade 80 12 1 9 0 5 940|黄眉　裹布剑|雨天窝在草棚里，输了的人要出去饮马。|卸了外甲，手心把布结按在剑柄上。
coach 圣武院教习 K steel red ash crop rod 82 15 -1 11 1 4 1155|方额　窄胫甲　木条|当年在泥地里划下了一条线。|走得平稳，眼睛一直盯着脚。
cadet 看线的新兵 K ice moss boots crop belt 77 11 2 8 -1 3 883|大护腕　贴额短发|雨早把线冲没了，有些人还会在出剑前低头。|双肘绷着，前脚落地时下巴跟着压低。
rescue 抬车的乡亲 F umber bone boots whiskers brace 73 16 -3 11 1 3 1230|塌鼻　短须　粗布垫肩|那年粮车翻了，十几个人才抬得起来。|压低膝盖，厚背抵着垫肩。
`);
group(2,'回忆 · 双链河畔',`
brother 老人的哥哥 F moss boots ash whiskers shear 77 14 -2 10 0 3 1195|短须　皮围腰　羊毛剪|哥哥捞上来的那把剑，后来打成了四把剪子。|左手空着理毛，右手拿剪。
father 兄弟俩的父亲 F rust flax ash bald open 74 13 2 10 -1 3 1200|稀发　卷袖|两个儿子各捞起一把剑，他看出了两门营生。|重量落在一边，掌心摊开比量。
smith 打剪子的铁匠 C umber boots soot full hammer 78 16 1 11 1 4 1092|黑须　皮裙　钳锤|他把那把还留着一点尖的旧剑改成了剪子。|左手钳，右手锤，脚步随腰转。
fish 鱼纹旁的故人 F umber moss ash temples cross 73 11 -3 8 -2 2 1380|灰发　磨亮的衣肘|名字太长，刻到石头边沿，又折了回来。|生前造型参考。耳朵偏向水面，记忆里还有笛声。
flute1 吹笛的长子 F blue soot boots crop flute 78 12 0 8 0 4 975|直发　宽腰带　木笛|开河节，三兄弟在船上吹笛。|两脚分开，手肘抬得最高。
flute2 吹笛的次子 F moss flax soot curls flute 74 13 2 10 -1 3 1035|卷发　短背心　木笛|船轻轻一晃，他顺势退半步。|松着肩，笛身斜垂，膝盖微屈。
flute3 吹笛的小儿子 F flax rust boots wet flute 65 10 -2 8 2 3 818|额发　长袖　木笛|靠近兄长一点，好跟着他们换气。|两肘内夹，小步追上去。
carver 石阶刻字人 F ash blue soot band chisel 72 13 4 9 1 2 1265|挽袖　刻刀　小锤|有的字一遇水纹就散了，有的凹槽积满细沙。|只作劳作造型参考。低头，双腕靠近，身份未明。
cobbler 年轻骑士的父亲 C rust boots ash whiskers boot 74 14 -1 10 1 3 1127|圆脸　短灰胡　鞋楦|那年轻人从小跟父亲学做鞋。|转身慢，手心托稳一只还未缝好的靴子。
sister 年轻骑士的妹妹 F bone plum flax curls purse 58 9 1 10 -1 4 744|软额发　碎皮钱袋|做靴子剩下的皮，哥哥拿来给她缝了个钱袋。|一手托底，一手捏着袋口。
forge 西山老铁匠 C ash boots bone full tongs 76 15 2 9 -2 3 1250|灰胡子　高皮裙　铁钳|那身旧甲，他前后改过五回。|老人记忆中的模样。一眼半闭，指腹摸着肩片的接缝。
`);
module.exports=people;
