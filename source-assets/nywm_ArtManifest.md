# 《来年无我》美术素材清单

[源素材管理](./README.md) · [制作记录模板](./templates/asset/README.md) · [美术生成规范](../requirements/00_art/nywm_ArtGeneration.md)

**从设计查实装**　[设计参考索引](#设计参考) · [剧情与成长](#剧情与成长) · [地图预览与场景](#地图预览与场景) · [装备图鉴](#装备图鉴) · [角色图鉴与帧表](#角色图鉴与帧表) · [圣所帧表对照](#圣所帧表对照)

**从工程查来源**　[圣所](#圣所) · [界面](#界面) · [地图与序幕](#地图与序幕) · [共享图集](#共享图集) · [离线输入](#离线输入)

## 怎样读这张表

首批盘点覆盖 `assets/` 下的 41 张 PNG。8 张有预制体绑定，27 张有加载代码，另有 6 张由离线工具读取。清单只记录文件和静态引用，未据此认定运行效果或美术验收已经通过。

**后续补录**　中文题字和设置齿轮尚未定位到独立源稿或绘制脚本。标题背景已归档换装前的原图与本次局部图层。`vigil/` 仍有 15 张沿用[原型副本](#原型副本)，十九的行走、出击和倒地另有[现行源稿](./art/characters/player/xix/README.md#各处如何同步)。找到制作源文件后补链接，保留已有编号和工程路径。

- **制作**使用「待制作、制作中、待审、返修中、已定稿、停用」。原有文件填「存量」，保留在用信息，不补写未知的审批结论。标为「待补来源」的条目尚未定位到独立源稿或对应的生成脚本。
- **版本**填写本轮制作版号，如 `v02`。存量文件以当前工程 PNG 最近一次变更的 Git 短提交号为基线。图后数字为整张文件的宽 × 高，显示尺寸与帧格另记。
- **接入**使用「待接入、已接入、待更新、仅离线、已下线」。已接入需有预制体绑定或加载代码。定稿领先于工程时填「待更新」，在工程文件旁保留在用版号。无法判定去向时填「待核实」。
- **新增或返修**时按编号查重，在对应分组新增或更新一行，新类别可增加分组。来源栏链接组内制作记录，未接入时工程文件填「—」。以下各组列出当前引用依据，新条目的依据如有不同，另记在制作记录中。

新增素材时可复制下面一行。把「记录」换成相对链接，工程同步后填写实际文件链接和尺寸。

```text
| 素材编号 | 用途 | v01 | 待制作 | 记录 | 待接入 | — |
```

## 圣所

查庭院布局和底图来源见[圣所详图与制作源图](#地图预览与场景)。查 `CHR_SANCTUARY_CAST` 中每位角色的原图和行号见[圣所帧表对照](#圣所帧表对照)。

[圣所导出脚本](../tools/art/sanctuary/pack.cjs)复制庭院源图并绘制五张帧表。底图绑定在[圣所预制体](../assets/Prefabs/map/sanctuary/Sanctuary.prefab)的 `Terrain` 节点。其余五张由[圣所会话](../assets/script/chapter/sanctuary/SanctuarySession.ts)加载，[舞台](../assets/script/map/sanctuary/SanctuaryStage.ts)按行列裁切。[圣所面板](../assets/script/ui/sanctuary/VigilPanel.ts)还从 `cast` 取头像。

| 素材编号 | 用途 | 版本 | 制作 | 来源或记录 | 接入 | 工程文件 · 像素 |
| --- | --- | --- | --- | --- | --- | --- |
| `SC_CH01_SANCTUARY_COURT` | 庭院底图 | `301679a` | 存量 | [源图](./art/sanctuary/court.png) · [记录](./art/sanctuary/README.md) | 已接入 | [court.png](../assets/resources/sanctuary/court.png) · 1536 × 1024 |
| `SC_CH01_SANCTUARY_GROUND` | 圣所地表与石阶 · 1536 × 1024 | v02 | 待审 | [分层记录](./art/sanctuary/layers/README.md) | 待接入 | — |
| `SC_CH01_SANCTUARY_PROPS` | 建筑、散件与光效 · 36 帧 | v02 | 待审 | [分层记录](./art/sanctuary/layers/README.md) | 待接入 | — |
| `SC_CH01_SANCTUARY_MAP` | 圣所图层、坐标与通行数据 | v02 | 待审 | [分层记录](./art/sanctuary/layers/README.md) | 待接入 | — |
| `SC_CH01_SANCTUARY_ATLAS` | Cocos 图集索引 | v02 | 待审 | [分层记录](./art/sanctuary/layers/README.md) | 待接入 | — |
| `SC_CH01_SANCTUARY_TERRAIN` | 现有 Terrain 兼容底图 | v02 | 待审 | [分层记录](./art/sanctuary/layers/README.md) | 待接入 | — |
| `CHR_SANCTUARY_CAST` | 人物与动作，128 × 128 每格 | `301679a` + 十九常态及演出 v11 | 存量 | [圣所脚本](../tools/art/sanctuary/pack.cjs) | 已接入 | [cast.png](../assets/resources/sanctuary/cast.png) · 1664 × 3968 |
| `CHR_XIX_ARMOR` | 十九护甲、[F01 行路皮靴](../requirements/06_items/nywm_ItemCatalog.md#f01)与 [W01 佩剑](../requirements/06_items/nywm_ItemCatalog.md#w01)，[H01](../requirements/06_items/nywm_ItemCatalog.md#h01) 默认开盔。F02 仅作[靴部画法参考](../requirements/06_items/nywm_EquipmentArt.md#穿到人物身上怎样检查) | v11 | 已定稿 | [制作记录](./art/characters/player/xix/README.md#正式素材与导出) · [导出入口](./art/characters/player/xix/source/armor-v11.cjs) · [三版四向对照](./art/characters/player/xix/README.md#三版四向行走对照) | 已接入 | [cast.png](../assets/resources/sanctuary/cast.png) · [travel.png](../assets/resources/sanctuary/travel.png) |
| `CHR_XIX_WALK` | 成年十九开盔四向行走 | v11 | 已定稿 | [制作记录](./art/characters/player/xix/README.md#正式素材与导出) · [母版](./art/characters/player/xix/final/CHR_XIX_WALK.png) · [时序](./art/characters/player/xix/final/CHR_XIX_WALK.json) | 已接入 | [cast.png](../assets/resources/sanctuary/cast.png) · [travel.png](../assets/resources/sanctuary/travel.png) |
| `CHR_XIX_STOPS` | 成年十九开盔四向站定，圣所取侧背三格 | v11 | 已定稿 | [制作记录](./art/characters/player/xix/README.md) · [母版](./art/characters/player/xix/final/CHR_XIX_STOPS.png) | 已接入 | [travel.png](../assets/resources/sanctuary/travel.png) 第 12 列 |
| `CHR_XIX_IDLE` | 成年十九开盔静立，轻扶剑鞘 | v11 | 已定稿 | [制作记录](./art/characters/player/xix/README.md) · [母版](./art/characters/player/xix/final/CHR_XIX_IDLE.png) | 已接入 | [cast.png](../assets/resources/sanctuary/cast.png) · [帧位与时序](../assets/resources/sanctuary/xix-idle.json) |
| `CHR_SANCTUARY_WATCH` | 守卫动作，128 × 128 每格 | `301679a` | 存量 | [圣所脚本](../tools/art/sanctuary/pack.cjs) | 已接入 | [watch.png](../assets/resources/sanctuary/watch.png) · 1536 × 1536 |
| `CHR_SANCTUARY_TRAVEL` | 十九开盔侧背行走与站定，128 × 128 每格 | v11 | 已定稿 | [圣所脚本](../tools/art/sanctuary/pack.cjs) · [制作记录](./art/characters/player/xix/README.md) | 已接入 | [travel.png](../assets/resources/sanctuary/travel.png) · 1664 × 384 |
| `CHR_SANCTUARY_RITE` | 双人动作，176 × 128 每格 | `301679a` + 十九 v11 | 存量 | [圣所脚本](../tools/art/sanctuary/pack.cjs) · [演出分层](../tools/art/sanctuary/xix.cjs) | 已接入 | [rite.png](../assets/resources/sanctuary/rite.png) · 2112 × 896 |
| `SC_SANCTUARY_CART` | 车辆动作，342 × 162 每格 | `301679a` | 存量 | [圣所脚本](../tools/art/sanctuary/pack.cjs) | 已接入 | [cart.png](../assets/resources/sanctuary/cart.png) · 2052 × 324 |

## 界面

标题背景和控件的画法见[美术规范](../requirements/00_art/nywm_ArtGeneration.md#一先按用途选画法)。[成长流程图](#剧情与成长)用于核对系统关系，不能据此认定成长界面已有配套图片。

以下图片均由[标题预制体](../assets/Prefabs/ui/title/Title.prefab)引用。`SettingsGear` 同时用于[序幕](../assets/Prefabs/ui/prologue/Prologue.prefab)、[对话](../assets/Prefabs/ui/dialogue/Dialogue.prefab)和[行囊](../assets/Prefabs/ui/inventory/Inventory.prefab)。替换时需核对四处显示大小。

| 素材编号 | 用途 | 版本 | 制作 | 来源或记录 | 接入 | 工程文件 · 像素 |
| --- | --- | --- | --- | --- | --- | --- |
| `UI_TITLE_DAWN` | 标题背景 Dawn，十九开盔 | `301679a` + 护甲 v11 | 待审 | [局部图层与提示词](./art/ui/title/dawn/README.md) | 已接入 | [VigilDawn.png](../assets/Prefabs/ui/title/VigilDawn.png) · 1672 × 941 |
| `UI_TITLE_WORDMARK_CN` | 中文题字 Calligraphy | `301679a` | 存量 | 待补来源 | 已接入 | [WordmarkCN.png](../assets/Prefabs/ui/title/WordmarkCN.png) · 2172 × 724 |
| `UI_TITLE_ORNAMENT` | 日冠麦穗 Frame1 | `301679a` | 存量 | [绘制脚本](../tools/art/title/title-ornaments.cjs) | 已接入 | [SunAndWheat.png](../assets/Prefabs/ui/title/SunAndWheat.png) · 275 × 58 |
| `UI_TITLE_START` | 开始按钮 Start | `301679a` | 存量 | [绘制脚本](../tools/art/title/title-ornaments.cjs) | 已接入 | [VigilStart.png](../assets/Prefabs/ui/title/VigilStart.png) · 322 × 62 |
| `UI_TITLE_OPTION` | 次按钮 Replay、Hint | `301679a` | 存量 | [绘制脚本](../tools/art/title/title-ornaments.cjs) | 已接入 | [VigilOption.png](../assets/Prefabs/ui/title/VigilOption.png) · 322 × 54 |
| `UI_TITLE_SETTINGS` | 设置底板 Settings | `301679a` | 存量 | [绘制脚本](../tools/art/title/title-ornaments.cjs) | 已接入 | [VigilSettings.png](../assets/Prefabs/ui/title/VigilSettings.png) · 150 × 46 |
| `UI_COMMON_SETTINGS_GEAR` | 设置齿轮 SettingsGear | `9470ce9` | 存量 | 待补来源 | 已接入 | [SettingsGear.png](../assets/Prefabs/ui/title/SettingsGear.png) · 1254 × 1254 |

## 地图与序幕

查地点和版本见[地图预览与场景](#地图预览与场景)。序幕四张插画由脚本绘制，与[剧情流程图和人物关系图](#剧情与成长)分开维护。

[导出总入口](../tools/pack.cjs)生成下列图片和[地图数据](../assets/script/map/MapData.ts)。[入口组件](../assets/script/entry/ChapterOne.ts)按区域名加载底图与同名 `Props` 图集，[地图显示](../assets/script/map/VigilView.ts)读取物件矩形。[序幕组件](../assets/script/ui/prologue/PrologueView.ts)按序号切换四张插画。这里的英文区域名沿用当前工程。

| 素材编号 | 用途 | 版本 | 制作 | 来源或记录 | 接入 | 工程文件 · 像素 |
| --- | --- | --- | --- | --- | --- | --- |
| `SC_ROAD_GROUND` | 道路底图 | `3ec71d8` | 存量 | [绘制脚本](../tools/art/maps/PilgrimMap.ts) | 已接入 | [road.png](../assets/resources/scenery/road.png) · 1408 × 416 |
| `SC_ROAD_PROPS` | 道路物件 | `3ec71d8` | 存量 | [绘制脚本](../tools/art/maps/PilgrimMap.ts) | 已接入 | [roadProps.png](../assets/resources/scenery/roadProps.png) · 1024 × 1024 |
| `SC_STREET_GROUND` | 街道底图 | `3ec71d8` | 存量 | [绘制脚本](../tools/art/maps/PilgrimMap.ts) | 已接入 | [street.png](../assets/resources/scenery/street.png) · 1408 × 416 |
| `SC_STREET_PROPS` | 街道物件 | `3ec71d8` | 存量 | [绘制脚本](../tools/art/maps/PilgrimMap.ts) | 已接入 | [streetProps.png](../assets/resources/scenery/streetProps.png) · 1024 × 1024 |
| `SC_FOREST_GROUND` | 林地底图 | `3ec71d8` | 存量 | [绘制脚本](../tools/art/maps/ForestMap.ts) | 已接入 | [forest.png](../assets/resources/scenery/forest.png) · 1408 × 416 |
| `SC_FOREST_PROPS` | 林地物件 | `3ec71d8` | 存量 | [绘制脚本](../tools/art/maps/ForestMap.ts) | 已接入 | [forestProps.png](../assets/resources/scenery/forestProps.png) · 1024 × 1024 |
| `ILL_PROLOGUE_01` | 序幕插画 1 | `3ec71d8` | 存量 | [绘制脚本](../tools/art/maps/PrologueView.ts) | 已接入 | [intro0.png](../assets/resources/scenery/intro0.png) · 384 × 148 |
| `ILL_PROLOGUE_02` | 序幕插画 2 | `3ec71d8` | 存量 | [绘制脚本](../tools/art/maps/PrologueView.ts) | 已接入 | [intro1.png](../assets/resources/scenery/intro1.png) · 384 × 148 |
| `ILL_PROLOGUE_03` | 序幕插画 3 · 跪姿背影 | `3ec71d8` + 十九 v11 | 存量 | [绘制脚本](../tools/art/maps/PrologueView.ts) | 已接入 | [intro2.png](../assets/resources/scenery/intro2.png) · 384 × 148 |
| `ILL_PROLOGUE_04` | 序幕插画 4 · 跪守背影 | `3ec71d8` + 十九 v11 | 存量 | [绘制脚本](../tools/art/maps/PrologueView.ts) | 已接入 | [intro3.png](../assets/resources/scenery/intro3.png) · 384 × 148 |

## 原型副本

[早期 HTML 原型](../archive/html-prototype/nywm.html)内嵌 18 张 PNG。建档时逐张解码并比对 SHA-256，均与下方「共享图集」和「离线输入」中的同名图片一致。可据此追溯历史版本，原始制作文件、作者和授权仍需另查。目前 `walk`、`strike`、`fallen` 三张已由十九 v11 换代，只有其余 15 张仍沿用该批旧图。

## 共享图集

查单件物品的画法见[装备图鉴](#装备图鉴)。查同名角色的造型见[角色图鉴与帧表](#角色图鉴与帧表)。旧旅程的主角可从[十九母版](./art/characters/player/xix/README.md#各处如何同步)单独导出。[全量导出](../tools/pack.cjs)也会重写下表的 `walk.png`、`strike.png`、`fallen.png`，只导出圣所时跳过这三张。`knight` 保留给其他骑士。

[入口组件](../assets/script/entry/ChapterOne.ts)的 `sharedSheets` 列出这 12 张图，按 `vigil/` 前缀加载。具体取帧见[地图显示](../assets/script/map/VigilView.ts)、[林地显示](../assets/script/map/ForestView.ts)和[界面绘制](../assets/script/ui/JourneyPage.ts)。静立时序和头像裁切共用 [xix-idle.json](../assets/resources/sanctuary/xix-idle.json)。

**旧旅程的十九。** [导出工具](../tools/art/journey-xix.cjs)把 128 × 128 原格排成 12 列。`walk` 第 0–3 行连续放 38 格静立，第 3 行第 2–5 列放正、左、右、背四格站定，第 4–7 行依次放四向行走。各向 12 格。旧旅程按原移动速度和步频每秒播放 33 格，约 364 ms 一轮。按第 3 格起步，第 0、6 格落脚。正面站立按 7000 ms 循环，头像取首格 (43, 5) 的 42 × 42 区域。镜头内整格显示为 96 × 96，脚点仍取原格 (64, 105)。圣所和图鉴沿用各自的排法与时长。

| 素材编号 | 用途 | 版本 | 制作 | 来源或记录 | 接入 | 工程文件 · 像素 |
| --- | --- | --- | --- | --- | --- | --- |
| `CHR_VIGIL_KNIGHT` | 骑士图集 | `23f986b` | 存量 | [原型副本](#原型副本) | 已接入 | [knight.png](../assets/resources/vigil/knight.png) · 512 × 256 |
| `CHR_VIGIL_WALK` | 十九静立、四向行走、站定与头像 | v11 | 已定稿 | [玩家导出](../tools/art/journey-xix.cjs) · [记录](./art/characters/player/xix/README.md#各处如何同步) | 已接入 | [walk.png](../assets/resources/vigil/walk.png) · 1536 × 1024 |
| `CHR_VIGIL_STRIKE` | 十九四向出剑，每向 4 格 | v11 | 待审 | [玩家导出](../tools/art/journey-xix.cjs) · [记录](./art/characters/player/xix/README.md#各处如何同步) | 已接入 | [strike.png](../assets/resources/vigil/strike.png) · 512 × 512 |
| `CHR_VIGIL_FALLEN` | 十九倒地单帧 | v11 | 待审 | [玩家导出](../tools/art/journey-xix.cjs) · [记录](./art/characters/player/xix/README.md#各处如何同步) | 已接入 | [fallen.png](../assets/resources/vigil/fallen.png) · 128 × 128 |
| `CHR_VIGIL_DEFEAT` | 落败帧 | `23f986b` | 存量 | [原型副本](#原型副本) | 已接入 | [defeat.png](../assets/resources/vigil/defeat.png) · 128 × 32 |
| `UI_VIGIL_ICONS` | 共享图标 | `23f986b` | 存量 | [原型副本](#原型副本) | 已接入 | [icons.png](../assets/resources/vigil/icons.png) · 96 × 96 |
| `CHR_VIGIL_YOUTH` | 青年帧 | `23f986b` | 存量 | [原型副本](#原型副本) | 已接入 | [youth.png](../assets/resources/vigil/youth.png) · 128 × 32 |
| `CHR_VIGIL_SCRIBE` | 书记官图集 | `23f986b` | 存量 | [原型副本](#原型副本) | 已接入 | [scribe.png](../assets/resources/vigil/scribe.png) · 512 × 256 |
| `CHR_VIGIL_PEASANT` | 农人帧 | `23f986b` | 存量 | [原型副本](#原型副本) | 已接入 | [peasant.png](../assets/resources/vigil/peasant.png) · 128 × 32 |
| `CHR_VIGIL_MAN` | 男性人物图集 | `23f986b` | 存量 | [原型副本](#原型副本) | 已接入 | [man.png](../assets/resources/vigil/man.png) · 512 × 256 |
| `CHR_VIGIL_VILLAGER` | 村民帧 | `23f986b` | 存量 | [原型副本](#原型副本) | 已接入 | [villager.png](../assets/resources/vigil/villager.png) · 128 × 32 |
| `CHR_VIGIL_CLERK` | 文员帧 | `23f986b` | 存量 | [原型副本](#原型副本) | 已接入 | [clerk.png](../assets/resources/vigil/clerk.png) · 128 × 32 |

## 离线输入

[地图导出工具](../tools/pack.cjs)会读取 `assets/resources/vigil/` 下的全部 PNG。以下图片未列在 `sharedSheets` 中。前五张可在[道路与街道绘制](../tools/art/maps/PilgrimMap.ts)或[林地绘制](../tools/art/maps/ForestMap.ts)中定位到具体用途。`folk` 只确认被读入，是否实际参与绘制仍待核实。保留这些输入路径。

| 素材编号 | 用途 | 版本 | 制作 | 来源或记录 | 接入 | 工程文件 · 像素 |
| --- | --- | --- | --- | --- | --- | --- |
| `SC_VIGIL_BUILDINGS` | 建筑部件 | `23f986b` | 存量 | [原型副本](#原型副本) | 仅离线 | [buildings.png](../assets/resources/vigil/buildings.png) · 768 × 768 |
| `SC_VIGIL_GRASS` | 草丛 | `23f986b` | 存量 | [原型副本](#原型副本) | 仅离线 | [grass.png](../assets/resources/vigil/grass.png) · 128 × 16 |
| `SC_VIGIL_GROUND` | 地表纹理 | `23f986b` | 存量 | [原型副本](#原型副本) | 仅离线 | [ground.png](../assets/resources/vigil/ground.png) · 448 × 256 |
| `SC_VIGIL_MARKET` | 集市与散件 | `23f986b` | 存量 | [原型副本](#原型副本) | 仅离线 | [market.png](../assets/resources/vigil/market.png) · 512 × 512 |
| `SC_VIGIL_TREES` | 树木与枝叶 | `23f986b` | 存量 | [原型副本](#原型副本) | 仅离线 | [trees.png](../assets/resources/vigil/trees.png) · 336 × 320 |
| `CHR_VIGIL_FOLK` | 人物图集，具体用途待核 | `23f986b` | 存量 | [原型副本](#原型副本) | 待核实 | [folk.png](../assets/resources/vigil/folk.png) · 512 × 256 |

## 离线审看

| 素材编号 | 用途 | 版本 | 制作 | 来源或记录 | 接入 | 工程文件 |
| --- | --- | --- | --- | --- | --- | --- |
| `CHR_XIX_REFERENCE` | 角色设计规范配图，取自定稿与历史对照 | v11 | 已定稿 | [站姿](./art/characters/player/xix/final/CHR_XIX_EVOLUTION.png) · [四向面甲](./art/characters/player/xix/final/CHR_XIX_HELMETS.png) · [静立](./art/characters/player/xix/final/CHR_XIX_BREATH.gif) · [步态](./art/characters/player/xix/final/CHR_XIX_GAIT.gif) · [制作记录](./art/characters/player/xix/README.md#各处如何同步) | 仅离线 | — |
| `CHR_XIX_CHAPTERS` | 初入伍、守夜、左肩受伤、离渡 | v11 | 待审 | [对照](./art/characters/player/xix/final/CHR_XIX_CHAPTERS.png) · [造型源稿](./art/characters/player/xix/source/chapters-v11.cjs) · [制作记录](./art/characters/player/xix/README.md#各处如何同步) | 仅离线 | — |
| `CHR_XIX_FACE` | 十九三版静立稿的面部裁切，沿用原版面孔 | v01 | 留档 | [制作记录](./art/characters/player/xix/README.md) | 仅离线 | — |
| `CHR_XIX_IDLE_CLOSED` | 成年十九合盔静立 | v11 | 已定稿 | [制作记录](./art/characters/player/xix/README.md) · [母版](./art/characters/player/xix/final/CHR_XIX_IDLE_CLOSED.png) | 仅离线 | — |
| `CHR_XIX_WALK_CLOSED` | 成年十九合盔四向行走 | v11 | 已定稿 | [制作记录](./art/characters/player/xix/README.md) · [母版](./art/characters/player/xix/final/CHR_XIX_WALK_CLOSED.png) | 仅离线 | — |
| `CHR_XIX_STOPS_CLOSED` | 成年十九合盔四向站定 | v11 | 已定稿 | [制作记录](./art/characters/player/xix/README.md) · [母版](./art/characters/player/xix/final/CHR_XIX_STOPS_CLOSED.png) | 仅离线 | — |
| `SC_SCENE_SAMPLE` | 全项目场景标准样图「雨后斜阳」· 1280 × 720 | 环境 v11 与开盔十九 v11 | 已定稿 | [制作记录](./art/scenes/common/scene_sample/README.md) · [受光主图](./art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE.png) · [原色同屏](./art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE_raw.png) | 仅离线 | — |
| `SC_SCENE_SAMPLE_ENV` | 同机位无人环境，无十九及其投影 · 1280 × 720 | v11 | 已定稿 | [制作记录](./art/scenes/common/scene_sample/README.md) · [无人图](./art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png) | 仅离线 | — |

## 设计参考

本索引覆盖 `requirements/` 的 **127 份配套文件**，按原目录分组。剧情 5 份、地图 15 份、装备 2 份、成长 2 份、[角色 103 份](#角色图鉴与帧表)。角色造型逐项查原帧表索引。上方工程表单独统计 41 张 PNG，一张设计图可以指导多个交付物，多张帧表也可以合成一张工程图。

**如何判读**　现用、定稿和历史描述设计版本。设计参考说明按什么画，导出输入说明工具实际读取什么，已接入还需能定位到工程引用。缺少对应证据的地方列出下一步交付内容，不预填完成状态。

**换版时**　保留原图位置，在对应分组更新链接、用途和适用版本。若输入、导出顺序或引用改变，按[制作记录模板](./templates/asset/README.md)更新对应素材编号、实际输入和工程去向，再核对两边的链接。

### 剧情与成长

| 资料及原文件 | 用途与版本 | 对应关系 |
| --- | --- | --- |
| [完整剧情流程图](../requirements/01_story/overview/nywm_Story.png) | 现用流程图 | 图源为[大纲](../requirements/01_story/overview/nywm_Story.md)中的 Mermaid。可用来定位路线与演出需求，独立插画另行登记。现有 [ILL_PROLOGUE_01 至 04](#地图与序幕)由[序幕绘制工具](../tools/art/maps/PrologueView.ts)生成 |
| 人物关系图 · [序章](../requirements/01_story/chapter00/nywm_Chapter00_Prologue_Relations.png) · [第一章](../requirements/01_story/chapter01/nywm_Chapter01_Relations.png) · [第二章](../requirements/01_story/chapter02/nywm_Chapter02_Relations.png) · [第三章](../requirements/01_story/chapter03/nywm_Chapter03_Relations.png) | 各章配套图 | [关系图工具](../tools/characters/relations.cjs)读取[离线角色图鉴](#角色图鉴与帧表)并补绘头像。关系图中的头像不能计作游戏头像或已交付的独立角色帧表 |
| 成长流程图 · [高清 PNG](../requirements/07_growth/diagrams/nywm_GrowthSystem.png) · [可编辑 SVG](../requirements/07_growth/diagrams/nywm_GrowthSystem.svg) | 同一份设计的预览和图源 | 对照[成长系统](../requirements/07_growth/nywm_GrowthSystem.md)查技能与路线。后续游戏界面的图标、控件和状态层按用途另制，未确认整图有运行引用 |

### 地图预览与场景

**[全项目场景标准样图](../requirements/00_art/nywm_ArtGeneration.md#场景标准样图) · 仓前小院「雨后斜阳」v11**　[受光主图](./art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE.png)与[原色同屏](./art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE_raw.png)按 1280 × 720、约 60° 斜俯视、1 倍显示。可玩地图、室内和场内演出用[十九静立首帧](../requirements/08_characters/sprites/xix.png)校准画风与像素精度，用样图对照人物与环境的比例、材质、细节主次和受光。主图为开盔护甲 v11，高 95 px，脚点 (631, 494)。仅供离线参考。

[无人环境](./art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png) · [石阶 4 倍](./art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE_steps_4x.png) · [木件 4 倍](./art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE_wood_4x.png) · [原色与受光对照](./art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE_light.png) · [分层与验收记录](./art/scenes/common/scene_sample/README.md)

[仓前小院历版对照](./art/scenes/common/scene_sample/README.md#从改稿看取舍)收录构图、透视、使用痕迹、角色换版与受光的改稿实例。历史图和结构线只供查找问题，生成新场景仍取上方定稿和十九原帧。

现用图按[地图设计](../requirements/02_maps/nywm_MapDesign.md)核对方向、相对位置和通路。实装按[场景规范](../requirements/03_scenes/nywm_SceneDesign.md)及[地图交付要求](../requirements/02_maps/nywm_MapDesign.md#地图实装素材交付)，按可玩区域配齐地表、透明物件和同一坐标系的地图数据。仅更新预览图无需导出。

| 现用预览图（共 10 张） | 制作或工程去向 |
| --- | --- |
| [王国全境图 V3](../requirements/02_maps/world/current/alden-year7-v3.png) | 世界方位参考，未确认整图直接用于游戏 |
| 第一章 · [区域总览](../requirements/02_maps/chapter01/current/00-区域总览.png) · [圣所](../requirements/02_maps/chapter01/current/01-圣所.png) · [南堤](../requirements/02_maps/chapter01/current/02-南堤.png) | 圣所详图用于核对布局。[庭院制作源图](./art/sanctuary/court.png)经[复制导出](../tools/art/sanctuary/pack.cjs)成为 [SC_CH01_SANCTUARY_COURT](#圣所)，由 [Terrain 节点](../assets/Prefabs/map/sanctuary/Sanctuary.prefab)引用。[圣所分层试作 v02](./art/sanctuary/layers/README.md)以十九为像素风格参照，独立导出地表、图集、数据和兼容底图，仍待审。其余预览图未确认直接参与导出 |
| 第一章 [荒村](../requirements/02_maps/chapter01/current/03-荒村.png) · 第二章 [荒村夜景](../requirements/02_maps/chapter02/current/01-荒村夜景.png) | 两章共用地形。共用底图可归入 [scenes/common/](./art/scenes/common/)，门扇、遮挡和夜间灯光另记。现用预览图与工程图尚未核定逐层对应 |
| 第二章 · [连续总览](../requirements/02_maps/chapter02/current/00-连续地图总览.png) · [坡顶岔路](../requirements/02_maps/chapter02/current/02-坡顶岔路.png) · [枯圣林平地](../requirements/02_maps/chapter02/current/03-枯圣林平地.png) · [旧渡口与上游纤道](../requirements/02_maps/chapter02/current/04-旧渡口与上游纤道.png) | 核对连续通路、视野和区域衔接。第二章专用源稿归入 [scenes/chapter02/](./art/scenes/chapter02/)，分块以实际可玩范围为准 |

**现有地图如何反查**　[地图与序幕](#地图与序幕)中的 `SC_ROAD`、`SC_STREET`、`SC_FOREST` 各有 `_GROUND` 和 `_PROPS` 两项。[导出工具](../tools/pack.cjs)使用[绘制脚本](../tools/art/maps/)和[离线输入](#离线输入)生成图片及 [MapData.ts](../assets/script/map/MapData.ts)。不能据此把 `road`、`street`、`forest` 逐一等同于新版南堤、荒村和枯圣林详图。

**历史图（共 5 张）**　[全境 V2](../requirements/02_maps/world/history/v02/alden-year7-v2.png) · [荒村扩展](../requirements/02_maps/chapter01/history/v01/village-expanded.png) · [染坊揭顶](../requirements/02_maps/chapter01/history/v01/dyeworks-roof.png) · [第二章总览 V1](../requirements/02_maps/chapter02/history/v01/region-overview-v1.png) · [旧渡口 V1](../requirements/02_maps/chapter02/history/v01/old-ferry-v1.png)。旧图用于追溯。按[地图设计第九节](../requirements/02_maps/nywm_MapDesign.md#九-旧渡口-从石阶到上游纤道)，旧渡口可局部参考水下剑群，布局仍用现行详图。

### 装备图鉴

| 原文件 | 作用 | 对应交付物 |
| --- | --- | --- |
| [像素版装备图鉴](../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png) | 道具与装备图标的定稿基准，按[装备美术规范](../requirements/06_items/nywm_EquipmentArt.md)查物件特征与材质配色 | 以[物品库编号](../requirements/06_items/nywm_ItemCatalog.md)关联单件图标、场内实物与穿戴部件。例见 [W01](../requirements/06_items/nywm_ItemCatalog.md#w01)，各用途分别登记。现有 [UI_VIGIL_ICONS](#共享图集)可追溯到旧原型，未确认与图鉴逐件对应 |
| [旧版装备图鉴](../requirements/06_items/atlas/nywm_EquipmentAtlas.png) | 历史稿 | 仅供追溯。两张整版图鉴都用于离线对照，不作为行囊整屏贴图 |

### 角色图鉴与帧表

[角色生成工具](../tools/characters/build.cjs)输出的 103 份资料按下表查找。造型与人物的关系以[角色规范](../requirements/08_characters/nywm_CharacterArt.md)和[分章人物志](../requirements/08_characters/nywm_charactersList.md#cast-index)为准。

| 资料 | 数量 | 用途与流向 |
| --- | ---: | --- |
| [离线角色图鉴 HTML](../requirements/08_characters/nywm_characters.html) | 1 | 成年十九默认开盔，可切换合盔。[关系图](#剧情与成长)中序章和第一章取开盔常态，第二、三章取离渡。成年十九的「场景行走」另内嵌[仓前小院 v11 无人图](./art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)裁片、过渡帧和投影，见[导出记录](./art/characters/player/xix/README.md#正式素材与导出)。只生成帧表时不会刷新旧 HTML |
| [帧表索引 JSON](../requirements/08_characters/sprites/index.json) | 1 | 按 `id` 查 `file`、章次与动作周期，`xix` 另有 `closedFile`。扩框造型按条目内的 `frame` 取宽、高与脚点，其他造型沿用全局 `size`、`anchor`。详见[扩框方法](../README.md#为单个造型扩展图鉴画布)。[知识库扫描器](../tools/knowledge/scan.cjs)也读取它 |
| [静立与行走帧表](../requirements/08_characters/sprites/) | 95 | 序章 39、第一章 30、第二章 25，共 94 项。另含十九[合盔帧表](../requirements/08_characters/sprites/xix-closed.png)。[圣所直接读取的 9 张](#圣所帧表对照)含十九开盔版 |
| [全身总览](../requirements/08_characters/sprites/roster.png) · [头像总览](../requirements/08_characters/sprites/faces.png) | 2 | 离线审看。圣所面板从游戏帧表裁切头像 |
| 特写 · [合盔前](../requirements/08_characters/sprites/boy-study.png) · [待核册](../requirements/08_characters/sprites/back-study.png) · [右肩](../requirements/08_characters/sprites/shore-study.png) · [船棚湿像](../requirements/08_characters/sprites/shell-study.png) | 4 | 图鉴附图。关系图工具还读取内嵌的待核册和湿像特写，不计入 94 张基础帧表 |

### 圣所帧表对照

[圣所导出工具](../tools/art/sanctuary/pack.cjs)按 `cast` 数组顺序拼接下列 PNG，输出 [CHR_SANCTUARY_CAST](#圣所) 对应的 [cast.png](../assets/resources/sanctuary/cast.png)。每格 128 × 128，**行列从 0 开始**。前 12 列各组先静立、后行走。十九的静立前 12 帧在第 0 行，后 26 帧在第 12 列的第 0–25 行，详见[逐帧位置和结束毫秒数](../assets/resources/sanctuary/xix-idle.json)。

| 基础帧表 | 角色 | 图集行号 | 面板头像取帧行 |
| --- | --- | --- | --- |
| [xix.png](../requirements/08_characters/sprites/xix.png) | 十九 | 0–1，另用第 12 列续接静立 | 0，裁切起点 (43, 5) |
| [boy.png](../requirements/08_characters/sprites/boy.png) | 年轻骑士 | 2–3 | 2 |
| [clerk.png](../requirements/08_characters/sprites/clerk.png) | 点名书记官 | 4–5 | 4 |
| [monk.png](../requirements/08_characters/sprites/monk.png) | 抬肩的修士 | 6–7 | 6 |
| [novice.png](../requirements/08_characters/sprites/novice.png) | 抬脚的修士 | 8–9 | — |
| [pull.png](../requirements/08_characters/sprites/pull.png) | 阶下老兵 | 10–11 | 10 |
| [chant.png](../requirements/08_characters/sprites/chant.png) | 献麦祭司 | 12–13 | — |
| [front.png](../requirements/08_characters/sprites/front.png) | 队首守夜人 | 14–15 | — |
| [rear.png](../requirements/08_characters/sprites/rear.png) | 队尾守夜人 | 16–17 | — |

前 12 列的第 18–30 行由脚本另绘。[十九的演出](../tools/art/sanctuary/xix.cjs)覆盖第 18、22、23、29、30 行共 60 格。双人图集 `rite` 前 48 格为探脉与替新兵合盔，接着 24 格为守夜礼。后 12 格抬人沿用原稿。[圣所会话](../assets/script/chapter/sanctuary/SanctuarySession.ts)加载图集，[舞台](../assets/script/map/sanctuary/SanctuaryStage.ts)按行列取帧。[面板](../assets/script/ui/sanctuary/VigilPanel.ts)的 `faces` 表只指定上列 5 个头像行，「—」表示该表未引用此行。调整帧序时需同时核对这两处。

**十九四向行走**　[角色帧表](../requirements/08_characters/sprites/xix.png)第 1 行进入 `cast.png` 第 1 行。按[索引](../requirements/08_characters/sprites/index.json)的 `walkRows` 把第 5、6、7 行依次放入 [travel.png](../assets/resources/sanctuary/travel.png) 第 0、1、2 行，分别向左、向右、背面。每行前 12 格循环 990 ms，第 12 列为该朝向的站定姿势。正面停步播放开盔静立。换版时复查两张图集、静立续帧和面板取自第 0 行的头像。人物关系图另读 HTML 中的内嵌图像。
