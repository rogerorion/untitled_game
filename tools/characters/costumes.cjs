// Six wardrobe patterns, using five existing source sheets.
const outfits = module.exports = [];
const patterns = {
    robe: ['长袍祭司','Character01'], armor:['重甲骑士','Knight_10'],
    court:['贵族礼服','Character10'], trade:['商人市民','Character05'],
    folk:['平民流民','Character01'], hood:['特殊兜帽','Character05']
};
function dress(name,pattern,colors,hat,prop,motion,width,height,rank=0,label='角色装束') {
    const [group,sheet]=patterns[pattern];
    const source=hat==='recruit'?'Knight_11':sheet;
    outfits.push({name,pattern,group,source,colors:colors.split(' ').map(c=>'#'+c),hat,prop,motion,width,height,rank,label});
}

// Main fabric, second fabric, trim. Clothing is shared within a pattern.
dress('教皇','robe','f7e9c6 a22432 f2b54f','mitre','sun','抬手赐福',1.04,1.09,1);
dress('圣武院院长','armor','4c5260 982337 e5ac46','marshal','command','举杖列阵',1.16,1.1,2);
dress('审判庭裁判长','hood','48414e 8e1f37 c3cbce','judge','writ','落笔逼近',.98,1.06,3);
dress('丰收仪式主持祭司','robe','ffdfaa d86856 faba36','wheat','censer','举穗巡香',1.02,1.03,4);
dress('国王','court','284e8e 23604e f7c256','crown','seal','托印等候',1.04,1.05,5);
dress('粮仓总管','trade','926145 434249 e8ac48','official','scale','压秤核重',1.15,1,6);
dress('商会会长','trade','37705c 854c32 efb958','fur','order','拨珠展单',1.04,.98,7);
dress('十九','armor','505065 952e39 b7b5af','broken','blade','握剑迟疑',.98,1.02,8);

dress('大祭司','robe','922337 39303d e2a346','tall','bible','俯读圣典',.91,1.08);
dress('枢机主教','robe','a0363d 422d3a d59441','cap','vote','拨珠议事',1.03,.98);
dress('村庄祭司','robe','a79278 675045 e4cdaa','bonnet','cross','记名安抚',.98,.96);
dress('随军祭司','robe','cdcec5 434e76 788997','helm','healer','俯身换药',1,1);
dress('圣物守护者','robe','514957 282533 c39b51','veil','chest','抱匣守夜',1,1,0,'公开守卫');
dress('圣物守护者','hood','4d4953 332e3b c39b51','veil','candle','提烛引路',1,1,0,'隐匿引路');
dress('宗教骑士团成员','armor','595e69 94353c bdc6cf','helm','shield','持盾巡逻',1,1);
dress('圣所卫队','armor','697788 373643 cda04c','guard','spear','横矛换岗',1.08,1.02);
dress('骑士团新兵','armor','89898b a8574c c59464','recruit','wood','迟步操练',.9,.94);
dress('王室继承人','court','86bada ecf1f4 f5c878','circlet','charter','轻展婚书',.92,.99);
dress('王室财政官','court','674377 335f54 c59551','scholar','ledger','低头核账',.92,1.03);
dress('地方领主','court','8d3741 794a39 a6acb0','lord','key','持钥巡仓',1.1,1);
dress('贵族骑士','court','315385 8791a2 eec467','plume','cup','举杯致意',.98,1.02,0,'宫廷礼服');
dress('贵族骑士','armor','345486 296050 eec467','plume','arms','举盾戒备',1.04,1.02,0,'出战重甲');
dress('粮商','trade','c79548 5d683a f5cf73','kerchief','grain','捻麦验粮',1.07,.96);
dress('运输商队队长','trade','784932 53718b d79854','brim','crate','回身点车',1.12,1.03);
dress('行会会长','trade','963638 5e4032 daaa4e','guild','hammer','举锤试敲',1.1,.99);
dress('城市执法官','trade','547795 37404d a9bac8','guard','baton','巡街查牌',1,1.04);
dress('黑市商人','trade','4c405e 352f3c ae7951','mask','vial','袖底递信',.95,.93);
dress('农民','folk','997549 72713e ddb35e','straw','hoe','俯身锄地',.96,.99);
dress('农奴','folk','806354 57473c bba286','rag','yoke','负重挪步',.93,.9);
dress('饥荒难民','folk','635550 463c42 a78856','rag','bowl','蜷身举碗',.81,.83);
dress('村庄妇女','folk','a05242 556c8a d9b899','wrap','pail','换手提水',.94,.98);
dress('老人','folk','826b59 57453b d0cab6','elder','stick','拄杖挪步',.93,.84);
dress('儿童','folk','bd9156 61809b e0be86','child','bread','快步护食',.7,.7);
dress('普通村民','folk','d1bc99 557797 9b4941','kerchief','basket','提篮让路',1,1);
dress('磨坊工与面包工','folk','cdb589 f5e6c9 936147','baker','flour','掂袋推铲',1.08,.99);
dress('矿工与伐木工','folk','525260 354e6b b07645','miner','pick','挥镐开岩',1.15,1.04);
dress('赎罪仆役','folk','b7a997 685144 916047','shaved','broom','低头扫地',.95,.89);
dress('秘密信仰者','hood','644979 3e5069 e1d4bd','hood','rune','短暂亮符',.94,.97);
dress('王室密探','hood','354e71 242639 a4adba','mask','letter','掩身接信',.91,1.02);
dress('民间医者','hood','396649 805744 d6d0b3','herbs','herbs','摇瓶察药',1,.91);
