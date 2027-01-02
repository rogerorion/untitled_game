// Appearance, load, gait and timing are authored per figure. tab-separated groups
// in the source list are not used as identifiers: a costume can recur in flashbacks.
const people = [];
const models={N:'贵族礼服',K:'重甲骑士',P:'长袍祭司',C:'商人市民',F:'平民流民'};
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
group(0,'南方村尾 · 旧日秋收',`
caller 追问的孩子 F plum flax boots bowl call 51 8 1 8 -1 4 682|短额发　补过的袖口|一群孩子沿石板路跑。面包才过磨坊，他就急着问还剩多少。|踮起脚喊话，两手在嘴边拢成小喇叭，喊完放下半截。
runner 跑在前头的男孩 F blue rust flax curls measure 58 10 -2 9 1 6 640|乱卷发　红布腰带|他抢到村尾，跑得说不出话，只好用两手比给新婚夫妇看。|身子前倾，喘一口气，两只手又往外分开一点。
loaf 村头分面包的人 F rust bone soot kerchief loaf 75 14 1 10 1 3 1140|白围裙　短头巾　长面包|一条长面包从她手里传出去，要够全村人分。|横着托稳整条面包，走路时两肘留开。
share 掰面包的乡亲 F flax moss boots curls crumb 78 11 -2 8 2 5 880|土黄大袖　新麦面包|掰之前先比比宽窄，还得给后面留一口。|一头倚着臂弯，另一手比在脆皮上。
groom 村尾新郎 F moss rust boots crop hot 80 14 -2 10 -1 4 949|卷发鬓角　红结　半条热面包|新麦面包传到村尾，还剩半条。烫得他左手换右手。|两肘架开，面包随手腕交替抬起。嘴里那一块是新娘替他掰的。
bride 村尾新娘 F plum bone boots braid morsel 76 11 2 9 -1 3 1012|花环　白纱　面包块|丈夫才腾出手，她已经掰下一块，塞进他嘴里。|头朝新郎偏去，右手托着刚掰下的面包，另一手提裙。
cooper 借桶人 C umber moss soot crop lend 79 16 1 11 1 5 962|短髭　腰锤　月牙白漆|听说村尾要酿酒，他把自家的酒桶一推，喊新郎接住。|双掌压住横桶，肩膀随桶前送。小锤别在腰侧。
`);
group(0,'南方乡间 · 荒年',`
parent 新郎抱着孩子 F moss rust boots crop cradle 80 14 1 10 0 3 1194|旧红结　婴儿襁褓|头一个荒年，当初拦酒桶的那双手托着孩子。夫妇俩等到日落。|掌心托住后脑，另一臂兜住襁褓。小步换重心，轻轻摇着孩子。
neighbor 捎话的邻居 F ash blue ash wrap crumbs 71 12 3 9 -1 3 1124|旧蓝头巾　面包屑|面包到磨坊就分完了。走到小两口面前，她摊开手心，里面只剩些碎屑。|一手拢着披巾，一手翻掌向前，手指缓缓张开。
slicer 切薄片的人 F blue flax soot temples slice 77 12 -2 8 2 3 1085|窄刃餐刀　薄面包片|又过了一年，第一个人拿刀切面包。薄片举起来时，透过气孔能看见天。|右手收刀，刃尖朝下。左腕抬高，让光透过面包。
sower 播种人 F umber flax boots band seed 75 15 3 10 1 5 1182|麻布种袋　麦粒　绑腿|山坡泛了青，中间却空了一长道。扒开土，麦粒饱胀，芽眼塌了。|左臂压住种袋，右手捏一粒麦子，指尖转向亮处。
mender 借桶人·七年后 C umber moss soot crop mend 77 16 3 11 1 3 1250|斑白鬓角　小锤　半弯白漆|当年借出去的酒桶，如今在磨坊里接雨。他还是来敲紧松动的铁箍。|一手扶桶沿，另一手提锤。落锤时肩肘同时松下去。
`);
group(0,'双链河 · 送穗',`
hauler 送穗纤夫 F soot ash boots band tow 78 16 -5 10 2 4 1320|粗绳　肩垫　卷裤脚|雨里，纤夫喊着号子，把盖着油布的新麦拖往王城。|绳压在右肩，身体前倾。脚掌站稳再送髋，两手扣住绳子。
boat 送穗船工 C moss boots soot band bundle 78 15 3 11 2 4 1080|皮肩垫　暗绿坎肩　麦捆|雨一停，他掀开油布，把压弯的穗头一支支扶起来。|右肩吃重，腰偏到另一侧，步子宽而稳。
`);
group(0,'王城东岸 · 议事厅',`
envoy 递诏侍从 N moss blue flax cap decree 77 11 2 8 -1 5 812|扁帽　金边短褂　卷诏|他捧诏书过老桥。国王手边的红蜡还没凉，他已摊开下一份。|目光向下，左臂夹卷，右手扶着展开的纸边，快步时收紧手肘。
king 阿尔登国王 N blue gold boots curls seal 84 15 -1 10 1 3 1350|王冠　深蓝礼服　王印|各教区该交的粮数已经写在纸上。国王在东岸的议事厅里一份份盖印。|肩背挺直，左手压着诏书，右手执印。走动时上身稳，金边衣摆跟着步子轻移。
`);
group(0,'大圣所 · 拣穗',`
sort 拣穗祭司 P bone gold boots bald sprig 78 10 -2 8 1 2 1050|旧白窄领　单穗|进了大圣所，送来的麦子还得再挑一遍。|含胸小步，眼睛贴着手里的穗尖。
tie 扎穗祭司 P flax red bone temples sheaf 75 14 0 11 0 3 1120|红束袖　麻线　麦束|拣出的穗子齐了，他再用麻线绕上两道。|双臂箍着一大束麦，不让长茎散开。
`);
group(0,'西岸 · 面炉街',`
baker 面炉师傅 C rust bone ash kerchief shovel 78 17 -2 11 -1 4 1090|沾粉围裙　木铲　新面包|铁门一开，他递出第一块面包。队伍的末尾还在山脚下。|小臂托平长柄，出炉时两手一推。左肩朝向等面包的人。
market 领面包的市妇 C umber moss soot bonnet end 73 13 -3 10 2 4 895|窄帽　棕围裙　面包|她刚接过面包，见身边的人都仰起脸，也跟着朝山上望。|一肩低，双手把热面包托在身前，眼睛往上抬。
listener 后排老人 F flax umber bone bald staff 70 12 4 9 -2 2 1510|土黄风帽　木杖|他得从两个人的肩头之间找麦穗。|走一步先送杖，手掌再压下去。
`);
group(0,'大圣所 · 宣告',`
pope 教皇 P bone wine bone crown wheat 91 16 0 11 1 2 1420|白金日冠　深红披肩　新麦|王城的人仰起头，等他宣告今年的收成。|脚步等距，袍边轻动。沉甸甸的穗子坠在一侧。
`);
group(0,'南方村尾 · 征粮车',`
bell 沿河敲钟人 F blue boots soot band rope 80 12 -3 8 1 5 975|束袖　发带　钟绳|一座钟楼接着一座，把消息送回乡间。|身体略向后仰，一手在上，一手在下。
porter 抬秤骑士 K steel red soot crop beam 81 15 3 10 1 4 1135|半盔　皮肩垫　大秤杆|钟声传到村口时，骑士们从征粮车上抬下大秤。|右手握住肩头的秤杆，掌心向上。挂钩随脚步轻摆。
priest 乡间祭司 P bone rust boots robe book 78 13 -1 8 1 3 1100|灰白长袍　赭领　征粮名册|他今早才拿到征额。把名册转给村尾女人看时，他也说不准拉纤的人几时能回来。|名册有分量，托书的手腕比翻页那只低。
weigher 掌秤人 C soot flax boots cap steelyard 76 12 -1 8 2 3 978|皮围裙　秤砣　铜提环|征粮车停在村尾。他朝门里问还剩多少，女人的手却一直攥着袋口。|提环悬在右手，左手拨砣，视线跟着秤杆的起落走。
grain 村尾交麦女人 F umber flax boots kerchief sack 73 13 3 10 1 3 1260|挽袖　褐头巾　半袋麦子|袋底已经落上秤盘，手却还攥着袋口。这是开春要下地的。|右胯抵着麦袋，提袋口和托底的手落在不同高度。
lamp 挂灯男孩 F bone umber soot bowl lamp 52 9 1 9 -1 3 870|过长衣袖　提灯|门里，男孩离门钩只差一点。|脚跟微提，灯环挂在指间，另一只手托底。
`);
group(0,'村口与河滩 · 服役抵债',`
debtor 替兄服役的庄稼人 F moss flax boots wet debt 76 14 4 9 -1 4 1272|挽袖　拇指墨痕　纤绳|哥哥下不了床。他沿着哥哥的名字摸到那一行，按下拇指，第一个走进水里。|右手拇指还沾着墨。肩头搭住绳圈，左手向下收紧，试过河底才落脚。
`);
group(0,'南方圣所 · 封仓',`
xix 十九 K ice red soot helm sword 95 14 0 10 1 4 990|蓝灰半盔　日冠铜徽　暗红旧披风|第七次跪上石阶，他还在等一块能接家人来种的田。|松肩站立，左手轻扶剑鞘。日冠铜徽是制式徽记。披风内领留着母亲缝的浅色斜针。迈步时右臂自然摆动，披风下摆稍晚跟上。
chant 献麦祭司 P bone gold bone full offering 79 15 0 11 -2 3 1320|烟熏宽袖　白须　谷粒|今晚要在祭火前领唱，直到报晓钟响。|双手拢在腹前，吸气时撑开胸前的袍褶。
`);
group(0,'南渠故乡 · 童年秋收',`
young 童年十九 F rust flax soot crop crust 56 9 -2 9 0 6 705|赤褐短褂　面包脆皮|村头掰走一头，抄小路赶到村尾，还想再吃另一头。|平眉直鼻，手把脆皮藏到腰侧，脚比旁人快。
mother 十九的母亲 F umber blue soot wrap apron 74 12 1 8 0 4 1050|灰蓝头巾　浅斜针　围裙|她早在村尾等着，知道儿子会从哪条小路跑过来。|拇指勾在围裙边，走一步，头巾的短尾轻轻摆一下。
`);
group(0,'圣所石阶 · 点名',`
clerk 点名书记官 P bone plum soot cap pen 78 12 2 8 1 4 890|旧白窄袖　羽笔　纸卷|他挨个念出守夜人的番号，等到应答才往下移。|脚步快，执笔的手始终悬着，另一边夹住纸卷。
front 队首守夜人 K steel red boots whiskers hip 81 15 0 11 0 5 1040|浓髭　束披风　凹边胫甲|排在最前面，紧张时只有腮肉动了一下。|脚跟靠拢。一手扶着鞘口，落膝时才不会碰响。
rear 队尾守夜人 K ice blue flax temples belt 77 11 2 8 -1 3 805|浅鬓　半盔　膝布|队尾跟着前面的人，一点点把空隙补齐。|窄肩，手靠近膝布。落脚快，步幅短。
pray 祝祷的老妇 F umber flax bone wrap prayer 68 11 -2 8 -2 2 1370|褐披巾　木扣|等祭司换气，她才抬起脸，和众人一起应声。|双手抵在下巴，小步收拢，指尖随气息起伏。
`);
group(0,'各教区 · 选穗',`
glean 教区挑穗人 F umber flax bone braid wheat 73 11 2 8 -1 3 1160|花白发辫　草绳袖　麦穗|各教区把当地最饱满的穗子送往王城。|并脚慢走，一手攥茎，另一手护着长芒。
`);
group(0,'南方村尾 · 旧俗',`
last 村尾接面包的人 F moss flax bone cap end 76 11 3 8 -1 2 1270|毡帽　八字须　面包尾|传到他手里要是还剩一口，便是个好年。|背弓着，步子很碎，双掌护住短短一截。
`);
group(1,'圣所石阶 · 守夜与报晓',`
boy 年轻骑士 K ice blue flax helm sword 77 12 0 10 -1 3 832|蓝灰半盔　灰布待核册　缝皮剑柄|头一次守夜。他家做鞋，连犁都没摸过，已经许给十九一头还没出生的牛犊。|肩窄，双手拘谨扶剑。与十九穿同制肩甲，走路时剑尖略提。
monk 抬肩的修士 P ash umber boots bald brace 73 16 -1 11 0 3 1275|灰袍　束肘带|从背后托住年轻骑士，把前臂送到肩胛下。|两脚分开，臂弯收向胸口，退阶很慢。
novice 抬脚的修士 P ash flax flax crop low 80 10 2 8 -1 3 1145|窄绳　束起的下摆|绕到脚边，慢慢放平蜷着的双腿。他看一眼同伴，等着一起起身。|耳朵外突，手臂低垂，侧着肩落脚。
pull 阶下老兵 K steel rust soot whiskers lift 75 16 -2 11 2 5 1010|黑短髭　斜掖披风|他向十九行守夜礼。两人扣住右小臂，老兵整个人往后一仰，才把十九拉起来。|腿短肩宽，后脚踩牢，右手空着。
`);
group(1,'南堤下 · 荒村车队',`
farmer 白眉老农 F flax umber bone straw jar 72 12 2 8 -1 2 1240|左眉白　右眉黑　油麻　种粮罐|送去王城的好穗是他挑的。这次想托十九不挑大小，抓一把麦子带去。|双手微颤，托罐时腰往后让。面对他，白眉在画面右边。
wave 扶车把的妇人 F blue flax flax bun stop 76 11 -3 8 1 3 1077|高发髻　旧蓝裙|老农回头时，她冲他直摆手。后来她立起车轮，和老农一起把它推上车轴。|一手靠车辕的高度，另一掌往外。裙边掖高便于侧移。
roll 背铺盖的男人 F flax soot boots full roll 80 14 -4 10 1 4 1180|厚领垫　绑绳　铺盖|停下来歇脚，肩上的捆绳还没有解。|上身前倾，一手拽绳，铺盖随肩膀轻晃。
`);
group(1,'荒村村口 · 傍晚',`
lookout 村口望风人 F flax ash soot wet collar 72 11 4 8 1 2 1490|紧领麻衫　汗湿鬓发|他坚持留下望风。看见骑士，撑着栅栏喊了一声。|高烧使肩膀急促起伏。两手空着，领口还遮住里面的东西。
`);
group(1,'教会骑士院 · 授徽',`
veteran 授徽的老骑士 K steel red bone whiskers badge 79 14 1 9 -2 3 1225|灰眉　徽绳　制式铜徽|在教会骑士院受训时，老骑士挨个为新兵挂上铜徽。|横移小步，双手分开绳圈。
recruit 十九·初入伍 K ice red soot crop belt 92 14 0 9 0 4 901|新甲　干净下颌|还没守过头一夜，胸前的日冠也是新的。|脖子绷直，手指贴在新扣好的皮带上。
`);
group(1,'荒村 · 西栅',`
fork 持叉人 F moss flax boots crop fork 78 13 -1 8 2 4 1005|硬短发　短褂　铁叉|他肯跟十九去山堡，只求等车走远。十九刚迈向墙边豁口，叉尖就抵住了胸甲。|瘦颊一边有笑窝，扛土磨白了肩缝。两手一前一后平握长柄。
axe 持斧人 F umber rust soot crop axe 76 16 2 11 1 4 1110|宽鼻　袖窿浅补布　劈柴斧|西栅外那车每停一次，他的肩膀也跟着往前使劲。|两膝弯着，两手攥斧。侧面跨步，斧刃劈中十九的左肩甲。
lid 西祭台守门人 F bone soot ash temples lid 78 15 -2 11 0 3 1125|半白头发　熏黑锅盖　断剑|站在祭台石阶上，只消横挪半步，他就能把门闩挡严。|左手举锅盖，右手收断剑。洗白的旧衫胸前空空。
`);
group(1,'南堤 · 修堤',`
manager 南堤管事 C umber moss soot cap slate 79 11 -1 8 1 4 1020|皮护腕　账板|照持叉人的说法，管事答应过替他们销账。|账板靠在肋边，另一只手腾着。
`);
group(1,'往年 · 追捕',`
partner 同行追捕骑士 K steel blue boots temples hip 80 13 3 9 -2 5 897|高束皮带　佩剑|往年两人一同出来，一个开口，另一个就该绕到前面去了。|侧着肩走，手掌压住剑鞘。
`);
group(1,'荒村 · 西祭台',`
wounded 十九·左肩受伤 K ice red soot helm sword 95 14 0 10 1 3 1210|左肩甲裂口　日冠铜徽　旧披风|斧刃劈歪了左肩甲。车轴在栅外又响了，他把右耳转向那边。|左肩压低，甲叶咬在一起。左臂贴紧身体，右手仍能拔剑。靴面沾了一小块湿泥。
`);
group(1,'石阶 · 姿势参考',`
helper 身后扶人者 F soot umber bone temples reach 74 12 3 8 -1 4 1070|灰鬓　粗呢袖　方补丁|承托姿势参考。正文由两名修士抬人，这一姿势供抬肩者参考。|重心靠前，双臂微曲。外衣没有身份标志。
`);
group(1,'南堤 · 车队群演',`
turn 扭脸的乡亲 F umber ash soot crop cross 74 15 3 11 0 3 1170|连眉　汗白短褂|有的人干脆转过脸，让车把上的汗衫挡住自己。|下巴宽，前臂交叠，换步时肩先转。
wash 晾衣的妇人 F rust bone ash bun laundry 73 13 -1 10 2 4 950|窄围裙　湿衣|车把上晾着一路汗湿的衣裳。|两肘往里夹，布从手间垂下，走起来略微摇摆。
wheel 看车轮的少年 F moss umber boots crop wedge 63 10 2 8 1 4 845|膝补丁　木楔|老农还在车下，他守着轮子边的木楔。|双膝常弯，眼睛往下看，脚掌落得轻。
bowls 守瓦碗的女孩 F plum flax soot braid bowls 53 9 -1 9 -1 3 863|短辫　宽衣　两只碗|两只瓦碗套在一起，碰响一声她就抱紧一点。|夹住碗沿，走一步低一次头。
shoe 鞋底开线的老人 F ash moss bone whiskers shoe 69 11 4 8 -2 2 1460|灰须　毡帽　补鞋线|歇脚这点工夫，够把松开的鞋底再缠几圈。|两腿吃力不均，先试探脚尖再把身体挪过去。
nurse 抱孩子的女人 F moss bone boots bun baby 75 12 3 9 -1 3 1205|旧白胸巾　裹布|她从一辆辆手推车之间侧身挤过去。|一臂托住腿弯，另一手护住小脑袋，腰偏向空着的一侧。
infant 怀里的幼儿 F moss bone boots bun infant 75 12 3 9 -1 3 1205|细软胎发　旧白裹布|铁甲响时，小手攥紧了胸前的布。|随抱持者移动。换步传到襁褓，露出的一只脚跟着摆动。
empty 牵空袋的孩子 F rust flax soot bowl empty 55 9 2 8 0 4 764|赤褐短裤　旧麻袋|袋子比胳膊长，倒着走还会踩住自己的袋角。|夹紧布团，留一截缝边拖在身旁。
`);
group(1,'旧稿 · 追捕途中',`
borrow 借鞋的人 F umber moss boots wet shoe 73 10 -4 8 -1 2 1300|碎发　破鞋|上路前，想先去借双鞋。|重心避开一只脚，脚跟落得慢。
farewell 想向妻子辞行的人 F blue umber soot temples stop 78 14 3 11 2 3 1030|错系的衣带　旧布衫|临行只想跟家里人说一声。|肩膀朝家门，手掌朝骑士。
widower 挑水的鳏夫 F ash flax boots whiskers water 76 14 -2 9 -2 3 1290|垫肩　扁担　水桶|怕两个闺女往井边去，他非要把家里的水缸挑满才肯走。|肩头受压，两只桶总比脚晚一些跟上来。
older 鳏夫的长女 F moss flax boots braid bucket 59 10 -1 8 1 3 854|单辫　木桶|父亲临走前放心不下的，是井台有多高。|抱着空桶，脚尖先落地。
younger 鳏夫的幼女 F flax plum boots bowl cuff 50 8 1 8 -1 2 735|短刘海　长袖口|跟着姐姐，刚能扶到桶底。|两手缩在袖里，小步跟着走。
`);
group(2,'荒村西栅 · 入夜',`
elder 磨剑老人 K moss umber bone beard long 80 14 -1 9 -1 3 1260|苔绿短披肩　旧右肩甲　磨钝的剑|磨剑声停了。老人叫十九先收剑，侧过肩，让背上的长包袱先过栅门。|松肩垂剑，呼吸很慢。右肩旧铁藏在披肩底下。磨钝长剑时，每隔一阵便用袖口试剑尖。
`);
group(2,'旧事 · 押粮与学剑',`
river 河滩守船骑士 K steel blue soot full bowls 78 15 -2 11 1 4 1095|络腮胡　汤碗|一桶豌豆汤送到河滩，分到最后少了一大碗。|踩着软沙，提脚慢，端碗时双肩往里收。
spar 雨天陪练的同袍 K umber flax flax crop wrapblade 80 12 1 9 0 5 940|黄眉　裹布剑|雨天窝在草棚里，输了的人要出去饮马。|卸了外甲，手心把布结按在剑柄上。
coach 教会骑士院教习 K steel red ash crop rod 82 15 -1 11 1 4 1155|方额　窄胫甲　树枝|他拿树枝在泥地里划线。前脚越线就得重练。|走得平稳，眼睛一直盯着脚。
cadet 看线的新兵 K ice moss boots crop belt 77 11 2 8 -1 3 883|大护腕　贴额短发|雨早把线冲没了，有些人还会在出剑前低头。|双肘绷着，前脚落地时下巴跟着压低。
`);
group(2,'旧渡口 · 禁令',`
boatman 旧渡口的船家 C blue umber ash band pass 75 14 -2 9 1 3 1040|旧腰绳　放行条　短桨|从前看过放行条便能渡人。船家们头一次听到禁渡的命令，是在同行的绞架下。|右手攥桨，左手捏着旧条子。听人宣读时，下巴慢慢低下去。
`);
group(2,'旧渡口 · 捎信',`
ferry 赤脚后生 C moss umber soot wet pole 76 12 -2 8 2 3 917|暗绿短衣　卷裤腿　长篙|他追问死者生前的习惯。听到「白眉毛」，才知道该去南渠找谁。|脚趾抓住船板，双手握篙，膝随水面高低调整。
`);
group(2,'栈桥 · 捞剑往事',`
brother 老人的哥哥 F moss boots ash whiskers shear 77 14 -2 10 0 3 1195|短须　皮围腰　羊毛剪|哥哥捞上来的那把剑，后来打成了四把剪子。|左手空着理毛，右手拿剪。
father 兄弟俩的父亲 F rust flax ash bald open 74 13 2 10 -1 3 1200|稀发　卷袖|两个儿子各捞起一把剑，他看出了两门营生。|重量落在一边，掌心摊开比量。
smith 打剪子的铁匠 C umber boots soot full hammer 78 16 1 11 1 4 1092|黑须　皮裙　钳锤|他把那把还留着一点尖的旧剑改成了剪子。|左手钳，右手锤，脚步随腰转。
`);
group(2,'石阶 · 刻名',`
fish 鱼纹旁的故人 F umber moss ash temples cross 73 11 -3 8 -2 2 1380|灰发　磨亮的衣肘|名字太长，刻到石头边沿，又折了回来。|生前造型参考。耳朵偏向水面，记忆里还有笛声。
flute1 吹笛的长子 F blue soot boots crop flute 78 12 0 8 0 4 975|直发　宽腰带　木笛|开河节，三兄弟在船上吹笛。|两脚分开，手肘抬得最高。
flute2 吹笛的次子 F moss flax soot curls flute 74 13 2 10 -1 3 1035|卷发　短背心　木笛|船轻轻一晃，他顺势退半步。|松着肩，笛身斜垂，膝盖微屈。
flute3 吹笛的小儿子 F flax rust boots wet flute 65 10 -2 8 2 3 818|额发　长袖　木笛|靠近兄长一点，好跟着他们换气。|两肘内夹，小步追上去。
carver 留名会刻字人 F ash blue soot band chisel 72 13 4 9 1 2 1265|挽袖　刻刀　小锤|有的字一遇水纹就散了，有的凹槽积满细沙。|低头靠近水线，双腕收拢。只见刻痕，刻字人的样貌供参考。
`);
group(2,'栈桥 · 故人',`
cobbler 年轻骑士的父亲 C rust boots ash whiskers boot 74 14 -1 10 1 3 1127|圆脸　短灰胡　鞋楦|那年轻人从小跟父亲学做鞋。|转身慢，手心托稳一只还未缝好的靴子。
sister 年轻骑士的妹妹 F bone plum flax curls purse 58 9 1 10 -1 4 744|软额发　碎皮钱袋|做靴子剩下的皮，哥哥拿来给她缝了个钱袋。|一手托底，一手捏着袋口。
`);
group(2,'待核册 · 造型参考',`
portrait 长须骑士 K steel ash boots full hip 81 13 1 8 -1 3 1190|窄额　长须　护颈|画师连胡子都画得清楚。|册中只见人像，静立与步态供造型参照。
broad 宽脸骑士 K ice soot ash bald belt 76 16 -3 11 2 4 1075|秃鬓　断眉　重甲|纸上这张脸偏向一肩。|眉峰断开，双肩不等高。步态为美术推演。
back 册中背影 K steel moss boots helm back 79 14 2 10 0 4 1150|低盔沿　偏垂披风|有一页只留下披甲的背影。|只看背面，换步时披风移向一边，不补出正脸。
`);
group(2,'旧渡口 · 船棚',`
shore 磨剑老人·赤脚 K moss umber bone beard canvas 80 14 -1 9 -1 2 1516|卷起的裤脚　半张帆布　旧右肩甲|长剑已经沉入河底，靴子和长包袱还在栈桥上。老人拉起帆布，听见铁靴声，停住了。|赤脚在碎石上试着落地。抬臂掀起披肩，右肩旧铁露出一端分岔的凹痕。
`);
group(2,'旧渡口 · 晨雾',`
shell 雾中披甲人 K ice steel soot helm blade 81 15 0 10 0 4 1110|闭合面甲　新肩片　佩剑|铁靴声顺着石板路下来。最后一级，那人侧身沿着水边走来。|头盔端平，停下时胸甲毫无起伏。右肩迎光的一道凹痕和老人的位置相同。
`);
group(2,'旧事 · 右肩旧伤',`
rescue 抬车的乡亲 F umber bone boots whiskers brace 73 16 -3 11 1 3 1230|塌鼻　短须　粗布垫肩|磨剑老人被翻倒的粮车压住，十几个人才把车抬起来。|压低膝盖，厚背抵着垫肩。
`);
group(2,'旧渡口 · 问甲',`
forge 西山老铁匠 C ash boots bone full tongs 76 15 2 9 -2 3 1250|灰胡子　高皮裙　铁钳|那身旧甲，他前后改过五回。|老人记忆中的模样。一眼半闭，指腹摸着肩片的接缝。
`);
group(2,'上游纤道 · 晨雾渐散',`
towpath 十九·离渡 K ice red soot helm sword 95 14 0 10 1 3 1150|右食指根包布　旧皮条　新肩片|离渡时，老人把新肩片绑在他背上。试走几步，结又往右挪了挪，避开左肩挨过斧子的地方。|左肩甲内衬已垫好碎布。右手脱下破手套，布条绕过食指根，露出拇指。肩片跟着步子轻晃。
`);

// These labels describe the source of a depiction, not a different identity.
const kinds={
  回忆:'young mother veteran recruit partner river spar coach cadet',
  转述:'manager rescue brother father smith fish flute1 flute2 flute3 carver cobbler sister forge boatman',
  册页:'portrait broad back',
  备选:'last helper borrow farewell widower older younger turn wash wheel bowls shoe nurse infant empty',
};
const kindById=new Map(Object.entries(kinds).flatMap(([label,ids])=>ids.split(' ').map(id=>[id,label])));
const later={
  xix:['序章 · 两股麦秆','最后一袋麦子的草绳散了一股。十九把它捻紧，递进仓门。那是老兵教他认的留种标记，七年来他没等到一道把种子还回去的命令。'],
  clerk:['第一章 · 廊下发令','昨夜点名的书记官在名册上写下「守满一夜」。廊下宣读延期告示后，他交给十九一卷欠役追捕令，在功绩簿上登记差事，夹回画着梯子的旧回执。'],
  wounded:['第一章 · 入夜','怀中是年轻骑士留下的灰布待核册。三笔「待核」却自行洇在十九自己的功绩簿上。他另写下两只靴子都是干的，签了番号。'],
  farmer:['南堤 · 护膝结','送往王城的好穗，他挑了四天。这一把麦子谁也没挑。十九拿绑护膝的结封口，老农越扯越紧，十九双手分开两只绳耳才解开。'],
  ferry:['旧渡口 · 捎信','十九说起拿斧子的人听见车轮声也跟着耸肩，又认下三人死在自己剑下。船转过半圈，后生才回头喊，答应上南渠叫人。'],
  shore:['旧渡口 · 三道斜凹','旧铁凹痕边磨得发亮，湿石膏的小岔让拇指碰塌了，新铁上没有旧磨痕。三处都在人物右肩。老人解下的长剑柄皮条，最后用来捆起新肩片。'],
  boy:['报晓 · 合盔','报晓时，他睁着眼，头顺着十九的上臂滑下。十九两次探过护颈，左手托住下巴，右手合下面甲。书记官写完「守满一夜」，十九才松手。附图定格在合盔前。'],
  lookout:['村口 · 解领','十九解开湿领，露出一枚和自己相同的日冠铜徽。他的手一直搭在望风人颈侧，直到脉息停下。'],
  lid:['西祭台 · 还礼','锅盖脱手后，他在空着的胸口碰了碰右拳。十九扣住他的小臂，收住力，挨着他坐下。油布卷里是另一道欠役追捕令。'],
  elder:['本章后续 · 相认与道别','他抱怨十九又在数到二时抢着抬。灯下露出旧甲的凹痕，十九才叫出「四十二」。他每次出剑前都低头看脚，晚半拍。临别穿靴时，他两次说出本名「安东」。'],
  shell:['本章后续 · 破甲','三招跟老人相同，偏偏少了低头的半拍。直到头盔撞落，才看见石膏和空腔。右臂折断，空甲只剩左手能撑石。湿像始终留在船棚。'],
};
// Extra space belongs to a specific appearance, not to its whole model.
// Coordinates are relative to the new frame. Leave crops out to follow the feet.
const frameOverrides={
  // king: {width:128,height:160,anchor:[64,137]},
};
for(const [id,layout] of Object.entries(frameOverrides)){
  const p=people.find(person=>person.id===id);
  if(!p)throw Error('Unknown frame override: '+id);
  const {crop,walkCrop,...frame}=layout;
  Object.assign(p,{frame,crop,walkCrop});
}
for(const p of people){
  p.kind=kindById.get(p.id)||'正篇';
  p.later=later[p.id];
}
module.exports=people;
