# 人物志、角色美术与动作

**检索词** 人物志、角色、人物关系、身份揭示、角色图鉴、六组模型、换装、伤侧、动画、角色设计、形象优化、细节打磨、护甲、盔甲、面甲、四向行走、步态、静立、穿模、披风、扶鞘、帧表、守夜礼、半拍、群演、人物比例、身高上限、高大角色、扩画布、帧格、脚点、frameOverrides、头像裁切

开始或恢复角色美术任务时，读完[项目总规范](../../../nywm_prj.md)先完整读[角色美术资源规范](../../../requirements/08_characters/nywm_CharacterArt.md)。涉及剧情还要依次完整读[故事大纲](../../../requirements/01_story/overview/nywm_Story.md)与[章节设计规范](../../../requirements/01_story/overview/nywm_ChapterStoryDesign.md)，核对定稿剧本。美术工作还须遵守[全项目规范](../../../requirements/00_art/nywm_ArtGeneration.md)。换装、装备制作或审看另读[装备美术规范](../../../requirements/06_items/nywm_EquipmentArt.md)，打开[定稿图鉴](../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)。

## 按章节查身份与状态（含剧透）

[分章人物志](../../../requirements/08_characters/nywm_charactersList.md#cast-index)按首次可辨认的场面编排。试声、造型建议与备选群演供制作参考。图鉴收录回忆、转述和册页，不证明真人在场。档案名、检索词仅供查找。台词、物品说明、头像按玩家此时所知命名。

| 时点 | 身份与复查入口 |
| --- | --- |
| [序章](../../../requirements/01_story/chapter00/nywm_Chapter00_Prologue.md)至[第一章](../../../requirements/01_story/chapter01/nywm_Chapter01.md) | [十九](../entities/characters/xix.md)与[年轻骑士](../entities/characters/boy.md)跨报幕仍并肩跪守。报晓后才发现新兵死亡。[阶下老兵](../entities/characters/pull.md)扣臂拉起十九。[白眉老农](../entities/characters/farmer.md)托种。村里只用[荒村四人](../../../requirements/08_characters/nywm_charactersList.md#village-cast)当时的称呼 |
| [第二章](../../../requirements/01_story/chapter02/nywm_Chapter02.md) | [磨剑老人](../entities/characters/anton.md)先被认作四十二，临别报本名。把他、[雾中披甲人](../entities/characters/shell.md)、船棚湿像分开。看[三招](../../../requirements/08_characters/nywm_charactersList.md#duel)时从蹬地后比剑路，真人每招前多一次低头 |
| [第三章](../../../requirements/01_story/chapter03/nywm_Chapter03.md) | [山堡人物](../../../requirements/08_characters/nywm_charactersList.md#cast03)分炉棚、模房和方楼上下层。回访旧渡口时前船指路，后船[赤脚后生](../entities/characters/ferry.md)捎话 |
| [第四章](../../../requirements/08_characters/nywm_charactersList.md#cast04)至[第五章](../../../requirements/08_characters/nywm_charactersList.md#cast05) | [莉妲](../entities/characters/lida.md)之父是[守门人](../entities/characters/oren.md)，北仓女孩之父是[望风人](../entities/characters/watcher.md)。老农认[持叉人](../entities/characters/fork.md)属石井、[持斧人](../entities/characters/axe.md)属南磨。王室密探可查账，旁证须看拓本 |
| [第六章](../../../requirements/08_characters/nywm_charactersList.md#cast06)至[第九章](../../../requirements/08_characters/nywm_charactersList.md#cast09) | [马丁](../entities/characters/martin.md)交柄救人。粮驳去向决定身份和手上物件。[第七章](../../../requirements/08_characters/nywm_charactersList.md#cast07)分开看送汤兄妹和收剑祖母。[第八章](../../../requirements/08_characters/nywm_charactersList.md#cast08)从北境归来的孩子与荒村孩子分组 |
| [听诉日](../../../requirements/08_characters/nywm_charactersList.md#cast10)至[终章](../../../requirements/08_characters/nywm_charactersList.md#cast-end) | 先查第四章见证记号、第六章来路、第八章契书、第十章是否离队，再按[十一章](../../../requirements/08_characters/nywm_charactersList.md#cast11)、[十二章](../../../requirements/08_characters/nywm_charactersList.md#cast12)、[十三章](../../../requirements/08_characters/nywm_charactersList.md#cast13)各路线看人物。抵抗军十二章后直入终章 |

## 八方职责与关键人物

- [日冠教会](../entities/organizations/church.md)掌征粮与开仓。[教会骑士院](../entities/organizations/order.md)调兵、记功、核赏，[审判庭](../entities/organizations/court.md)记名拘人。查[教皇](../entities/characters/pope.md)、[院长](../entities/characters/master.md)与[点名书记官](../entities/characters/clerk.md)，区分授剑、提名、点名。
- [阿尔登王室](../entities/organizations/crown.md)以粮、银车和旧驿路争取支持。查[国王](../entities/characters/king.md)、[王室密探](../entities/characters/spy.md)与[留名会](../entities/organizations/names.md)，区分购粮收据、拓本与证词。
- [三桥商盟](../entities/organizations/trade.md)和[北境七堡联盟](../entities/organizations/north.md)查[船主](../entities/characters/shipowner.md)出示的契书与父母去留。[护田义军](../entities/organizations/field.md)看守田、合旗与拆旗，区分王旗和村旗。
- 沿途人物另查[西山老铁匠](../entities/characters/forge.md)、[试铁肢的伤兵](../entities/characters/soldier.md)、[山堡书记官](../entities/characters/fortclerk.md)。[北仓女孩](../entities/characters/girl.md)与[祖母](../entities/characters/grandmother.md)关系到继承和领田，[同乡老妇](../entities/characters/neighbor.md)和[十九的母亲](../entities/characters/mother.md)关系到退信与回乡。

## 从档案回到画面

- [角色规范](../../../requirements/08_characters/nywm_CharacterArt.md)第二至四节只保留长袍祭司、重甲骑士、贵族礼服、商人市民、平民流民、特殊兜帽六组基础模型。每人单独设计脸、轮廓、负重、重心、手势和动作节奏，换阵营时保留本人特征。伤侧一律按角色自身，避免整帧镜像。
- 按[物品交接](../../../requirements/06_items/nywm_CharacterItems.md#routes)查何时失去、借到或取回原物。按[组织配置](../../../requirements/06_items/nywm_OrganizationLoadouts.md)核对常规装束，不能因同穿一套衣服就推定归属。旧称查章节规范第五节。
- 新角色绘制精度至少 64 × 64。三类表现为静立、行走、标志动作。按规范第五节同时看头像、全身、实际大小、灰度及双人逐帧对照，核支撑脚、持物点、披风和收势。伤者按能力动作，死亡角色和石膏空甲没有呼吸。

## 从十九的定稿开始审看

- 新画与返修先看[角色定稿基准](../../../requirements/08_characters/nywm_CharacterArt.md#角色美术定稿基准)和[同脚点对照](../../../source-assets/art/characters/player/xix/final/CHR_XIX_EVOLUTION.png)。取像素与分面精度、结构和表演完成度。身高、面孔与动作习惯按各人设定。
- [人物比例与帧格](../../../requirements/08_characters/nywm_CharacterArt.md#人物比例与帧格)以开盔静立首帧 95 px 为参照，96 px 是十九开盔静立、行走的峰值。身高不设统一上限。高大角色可扩画布，保持同屏像素网格和场景落脚位置，按新帧格复核索引、裁切与取帧。换版时带着穿戴高度、动作伸展最远的帧和接触点做[场景复查](../../../requirements/03_scenes/nywm_SceneDesign.md#角色换版后的场景复查)。
- [单个造型扩框](../../../README.md#为单个造型扩展图鉴画布)在[名录](../../../tools/characters/roster.cjs)的 `frameOverrides` 按造型 id 配置。读取图鉴时，条目的 `frame` 优先于全局尺寸与脚点。头像默认随脚点移动，可指定 `crop`、`walkCrop`。双人对照共用倍率和地面。圣所等运行图集另按[工程规范](../../../nywm_Engineering.md#资源更新)核对。
- 护甲、鞋靴与佩剑看[护甲与活动部件](../../../requirements/08_characters/nywm_CharacterArt.md#护甲与活动部件)。先查连接、承重和层次，再补亮边与磨损。对齐开合面甲和四向肩腰，移开前臂看侧背，换状态时查同一零件。
- 静立和行走看[四向动图](../../../source-assets/art/characters/player/xix/final/CHR_XIX_GAIT.gif)与[动作复查点](../../../requirements/08_characters/nywm_CharacterArt.md#行走先看承重再看披风)。先稳住支撑脚与躯干，再修手臂遮挡和自由下摆。[逐轮取舍](../../../source-assets/art/characters/player/xix/README.md#从十九的改稿看取舍)记录了回到首版步态时如何保留穿模修正。

## 离线资料与实际制作进度

[离线图鉴](../../../requirements/08_characters/nywm_characters.html)对照[全身](../../../requirements/08_characters/sprites/roster.png)、[头像](../../../requirements/08_characters/sprites/faces.png)和[帧表索引](../../../requirements/08_characters/sprites/index.json)。当前索引覆盖序章至第二章 39、30、25 项，合计 94 项、95 张动画帧表，同人可占多项。现有 94 项均为每格 128 × 128，脚点 (64, 105)，每行 12 格，动作周期以毫秒计。通常第 0 行静立、第 1 行行走。成年十九 `xix` 的护甲 v11 默认[开盔](../../../requirements/08_characters/sprites/xix.png)，同一条目通过 `closedFile` 提供[合盔](../../../requirements/08_characters/sprites/xix-closed.png)。正面静立按 `idleRows` 取第 0、2、3、4 行的 38 帧，按 `idleDurations` 循环 7000 ms。四向行走按 `walkRows` 取正面、向左、向右、背面的第 1、5、6、7 行，各 12 帧，循环 990 ms。图鉴选择十九行走后可以切换方向。开盔、合盔切换保留动作进度，同步头像和下载帧表。圣所与旧旅程取默认开盔版。初入伍、负伤和离渡各有 38 格静立与 12 格正面行走。序章、第一章关系图取常态，第二、三章取离渡。标志动作及[第三章关系图](../../../requirements/01_story/chapter03/nywm_Chapter03_Relations.png)里的头像不能算作已交付的第三章独立帧表。

单人查看成年十九时，选「场景行走」可在仓前小院看起步、四向绕行和收步，用进度条逐帧核对脚步和投影。其他造型与双人对照隐藏该入口。预览的位移和时长仅供离线审看，下载的透明帧表保留原样。

人物、造型或动作变更时，核对[人物志的审看要求](../../../requirements/08_characters/nywm_charactersList.md#review)、图鉴、各章关系图和实际使用该帧的场景。离线制作时先导出角色，再更新相关关系图。若需同步到游戏，再按[工程开发规范](../../../nywm_Engineering.md#资源更新)更新圣所及实际用到的[其他资源](../../../source-assets/art/characters/player/xix/README.md#各处如何同步)。若同时改动剧本或故事设计，还须同步大纲流程图和 PNG。
