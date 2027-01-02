# 十九 · 静立、四向行走与姿势草图

**护甲 v11 开盔、合盔两版均已定稿，默认开盔。** 常态 `xix` 以序章点名时的成年十九为准。圣所和旧旅程默认开盔。初入伍、负伤、离渡和跪守保留各自的外观、姿势和接触点，见[各处如何同步](#各处如何同步)。

## 正式素材与导出

每格 128 × 128，脚点 (64, 105)，行列从 0 起算。参考[角色美术规范](../../../../../requirements/08_characters/nywm_CharacterArt.md)与[像素装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)。

| 造型 | 静立 | 四向行走 | 四向站定 | 图鉴帧表 |
| --- | --- | --- | --- | --- |
| 开盔（默认） | [首帧高 95 px](./final/CHR_XIX_IDLE.png) | [94～96 px](./final/CHR_XIX_WALK.png) | [开盔站定](./final/CHR_XIX_STOPS.png) | [xix.png](../../../../../requirements/08_characters/sprites/xix.png) |
| 合盔 | [首帧高 92 px](./final/CHR_XIX_IDLE_CLOSED.png) | [91～93 px](./final/CHR_XIX_WALK_CLOSED.png) | [合盔站定](./final/CHR_XIX_STOPS_CLOSED.png) | [xix-closed.png](../../../../../requirements/08_characters/sprites/xix-closed.png) |

- 根目录运行 `node source-assets/art/characters/player/xix/source/armor-v11.cjs --publish` 从[封存的静立 v14 和行走 v05](./history/pre-armor-v11/)及[护甲图层](./source/armor-v11.cjs)重绘六张母版。无参数仅出预览。历史试稿和对照页中的「正式版」指当时的 v14 静立和 v05 行走。
- 两版共用[静立时序](./final/CHR_XIX_IDLE.json)。单排 38 帧，4864 × 128，循环 7000 ms。
- [行走方向与时序](./final/CHR_XIX_WALK.json)沿用 [v05](#四向行走定稿-v05)。母版 1536 × 512，正面、向左、向右、背面各一行。每向 12 帧，循环 990 ms。站定图 512 × 128，四格沿用同一顺序。正面停下回到同一面甲状态的静立，其他朝向用对应站定格。
- 根目录运行 `npm --prefix tools run characters`。导出的[角色帧表](../../../../../requirements/08_characters/sprites/xix.png)为 1536 × 1024，静立用第 0、2、3、4 行，末行只取 2 格。行走用第 1、5、6、7 行。静立与行走的头像均从 (43, 5) 裁切 42 × 42。[图鉴](../../../../../requirements/08_characters/nywm_characters.html)默认展示开盔。动作栏的「开盔」「合盔」同步切换头像与全身，保留方向、暂停状态和当前进度。下载时取当前造型的帧表。
- 单人查看成年十九时，选「场景行走」可在[仓前小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)看起步、四向绕行和收步。[图鉴导出工具](../../../../../tools/characters/yard.cjs)与 v05 的 `yard.gif` 共用[路线与投影](./source/walk-v01.cjs)，两种面甲分别绘制[过渡姿势](./source/walk-v05.cjs)和投影。每圈 159 帧、14.36 秒，以 (640, 430) 为取景中心，保留 344 × 256 的原范围，按窗口向外扩展。底图、投影与过渡帧仅嵌入 HTML。进入双人对照后回到普通行走。
- 运行 `node tools/characters/relations.cjs` 同步关系图。再用 `npm --prefix tools run pack -- --sanctuary` 生成[人物图集](../../../../../assets/resources/sanctuary/cast.png)、[侧背图集](../../../../../assets/resources/sanctuary/travel.png)与[静立帧位和动作周期](../../../../../assets/resources/sanctuary/xix-idle.json)。取帧位置见[圣所帧表对照](../../../../nywm_ArtManifest.md#圣所帧表对照)。
- [圣所会话](../../../../../assets/script/chapter/sanctuary/SanctuarySession.ts)统一加载与释放，移动时累计步态时间。第 3 格起步，换向保持步相，第 0、6 格落脚发声。保留圣所的行进速度和过场时长，小院试稿里的每帧位移只供离线审看。
- **首次发布记录。** 当时直接用 Node 执行上述工具。六张母版和 v11 确认稿逐文件一致。图鉴 94 项含 95 张内嵌帧表，两版各 38 格静立、48 格行走逐格与母版相同。序章和第一章关系图同步开盔头像，第二、三章未变。圣所图集内 48 格行走、38 格静立和 3 格侧背站定与开盔母版逐像素一致。`cast.png` 只改变十九的 50 格，其余 353 格未变。Creator 已导入，图集 UUID 保留，导入的两张 PNG 与导出文件一致。已核对离线页数据、脚本语法与资源引用，未操作图鉴界面或启动游戏，实际移动时的脚底接地和音画同步未验证。
- 换版前的[正面帧表](./history/pre-walk-v05/xix.png)和[侧背行走](./history/pre-walk-v05/travel.png)供 v01 对照。静立历次试稿仍从[更早的原帧表](./history/pre-v14/xix.png)取样。

## 从十九的改稿看取舍

这轮讨论从 1 月 1 日 17 时开始。先比选面孔，接着试站姿和头身，再确认四向步态，最后才细修装备。下列版本号分属静立、行走、护甲三组。按[角色规范](../../../../../requirements/08_characters/nywm_CharacterArt.md#返修时如何取舍)判断本次要解决的问题，再选图。

| 回看哪里 | 当时为什么继续改 | 留给下次的判断方法 |
| --- | --- | --- |
| [静立沿革](#静立试稿沿革)和[同脚点对照](./final/CHR_XIX_EVOLUTION.png) | 三张新脸都不及原脸。手始终按柄显得戒备。四张草姿选第三张后，盔甲又显臃肿 | 先保住神态。用低成本草姿挑身体习惯，再调腿长、膝踝、双臂与头肩。89 px 稿保留的是身体比例，面甲加高不该压回原高度 |
| [腰侧挂剑](#v07-佩剑贴腰侧挂)和[佩剑细化](#佩剑细化试稿-v09) | 正面像把剑平摊给观众，柄也显歪 | 先按圆柱腰围画截面和挂带，让左手在剑外。再从柄头追到鞘口，最后补旧磕口、缠线与小铜箍 |
| [步态 v01](#四向行走试稿-v01) 至 [v05](#四向行走定稿-v05) | v02 加强运动后重心太晃，背面有手套穿布。v03 修了层序。v04 回到 v01 的人，沿用修好的遮挡。v05 只放开两侧布角 | 把身体、布料、前后关系分别比较。选旧动作时列出后续仍要带回的修正。只增下摆时，复查上身与原版逐格重合 |
| [肩膝](#肩甲与护膝试稿-v01)、[胸腰与臂甲](#护甲细化试稿-v02)、[侧背](#侧背轮廓试稿-v04) | 甲片太圆，肩甲看着大小不一，侧面露出整块平板 | 先比两肩内外缘，保留两侧同样的起棱，再让明暗随光变化。侧面先画肩胛到腰带的收放，再补肋片、裙甲、踝扣和接缝 |
| [面甲 v06](#开盔与合盔试稿-v06) 至 [后盔 v11](#头盔背面脊线试稿-v11) | 开盔侧面看不出能闭合。合盔后太圆、露眼、透气孔过齐。修完合盔又发现开盔还留着旧孔，后盔横带还截断了中脊 | 用[四向八格](./final/CHR_XIX_HELMETS.png)对齐同一零件，看轴、孔、折面和接缝。小部件改完回到全身，再检查相反状态与背面 |

## 各处如何同步

1. 正式母版定稿后按上节导出角色和关系图。[初入伍、常态、负伤与离渡](./final/CHR_XIX_CHAPTERS.png)共用站姿比例与步相。[章节造型](./source/chapters-v11.cjs)在常态原帧上分别画短发与贴腰带的手、挨斧的左肩与靴尖湿泥、缠布的右手与背负的右肩片。三项各有 38 格静立和 12 格正面行走。童年沿用独立造型。序章、第一章关系图取常态，第二章图注写的是离渡上山，和第三章一样取 `towpath`。
2. 运行 `node source-assets/art/characters/player/xix/source/reference-v11.cjs`。用[拼版脚本](./source/reference-v11.cjs)从原帧重出上面的三张图和[静立](./final/CHR_XIX_BREATH.gif)、[行走](./final/CHR_XIX_GAIT.gif)。原寸取样、整数倍放大，审看用标题与脚下投影分开绘制。静立左开右合，行走上开下合。共用正式时序，GIF 行走以 80 和 90 ms 分配一轮 990 ms。只用于规范和审看。
3. 运行 `node tools/pack.cjs` 同步圣所、旅程和序幕。仅需圣所时用 `--sanctuary`。圣所[特殊演出](../../../../../tools/art/sanctuary/xix.cjs)沿用原手位、站位与时序。单人肩甲直接套到跪姿会挡住新兵眼睛，承重肩随下跪内收压低，鞘绕剑格转开。探脉和替新兵合盔时保留原来的垂眼和托、探、合的手势。用 `node tools/art/sanctuary/proof.cjs` 重出动作审看。另用 `node tools/art/sanctuary/layers/export.cjs` 同步[分层候选的比例图](../../../sanctuary/layers/README.md)。
4. 旧旅程的[玩家专用导出](../../../../../tools/art/journey-xix.cjs)也可由 `node tools/art/journey-xix.cjs` 单独执行。只更新 `vigil/walk、strike、fallen`。共享骑士图仍给林地角色使用。取帧与显示见[清单](../../../../nywm_ArtManifest.md#共享图集)。另由[序幕插画](../../../../../tools/art/maps/PrologueView.ts)按背面站定格取头盔和双肩，单独画跪姿披风与剑，保留两张画中 (192, 112) 的落点。[精绘标题](../../../ui/title/dawn/README.md)沿用原构图，单独同步盔壳、肩甲、剑柄与鞘口。
5. [小院样图](../../../scenes/common/scene_sample/README.md#十九开盔与台阶投影)复用环境 v11 与开盔首帧。先同脚点比较，再下移人物及影子 3 px，让盔顶与阶影分开。按该组命令维护，旧样图及历次试稿只供追溯。

**换装后复查。** 离线图鉴 94 项、95 张动画帧表均与导出文件一致，开合各 86 格匹配母版，各 159 格小院动作可取帧。三套章节造型各 50 格非空。圣所常规 89 格及旧旅程 90 格与母版一致。圣所仅 `cast` 的 60 格剧情动作与 `rite` 的前 72 格改变，其他格未变。对照过石阶、侧背、头像、跪守双人手位及序幕两处背影。Creator 七张角色与序幕 PNG 的导入文件与导出图一致，原 UUID 保留，TypeScript 诊断无错误。未在浏览器操作或启动游戏，实际播放和设备表现未验证。

以下逐轮记录保留当时的判断和接入状态。当前采用范围以上方正式素材与本节为准。

## 头盔背面脊线试稿 v11

**`CHR_XIX_ARMOR` 已定稿。** 用户标注图 `codex-clipboard-0c274f39-040c-4996-ae9d-acaf18e26216.png` 红框指定 H01 后脑横脊与中脊的交点。[上一版](#开盔盔顶与透气孔试稿-v10)的横脊亮边和下沿暗线截断了中脊。沿用[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的蓝灰铁色与原铜轴，只重画交接处。

- [背面脊线图层](./source/armor-v11.cjs)在横带与铰轴画完后补上 3 px 宽的中脊，左亮右暗，穿过横带，向下收进护颈的 V 形折边。横向高光在脊线两侧收住，交点留一格反光。开盔、合盔共用同一处衔接，随头部移动。
- 根目录运行 `node source-assets/art/characters/player/xix/source/armor-v11.cjs`，生成 `drafts/CHR_XIX_ARMOR_v11_*`，帧表和时序沿用 v10。`detail.png` 取背面行走第 4 帧，左 v10、右 v11，上开盔、下合盔。`rear.gif` 并排行走，左旧右新。`preview.html` 首屏暂停在两版开盔背面特写，可切换合盔和全身。
- 对照[仓前小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)的原寸与 3 倍局部、深浅底和灰度图。逐格核对 180 格，仅两套背面各 12 格行走和 1 格站定有变化，每格改 24 个像素。消除头部位移后，两种状态的交点和亮边均一致。核对了行走动图 990 ms 的循环、预览页脚本语法与 15 张内嵌帧表。未操作浏览器或启动游戏，未替换正式素材。

### 三版四向行走对照

- 上排取护甲调整前的[行走 v05](./history/pre-armor-v11/CHR_XIX_WALK.png)，中、下排取本节的开盔和合盔 v11。每排依次朝正面、向左、向右和背面。每向 12 帧，同一脚点，按[原时序](./final/CHR_XIX_WALK.json)同步循环 990 ms。旧版仅有开盔。
- 从历史版和两版定稿直接取帧，根目录运行 `node source-assets/art/characters/player/xix/source/armor-walk-comparison-v11.cjs`。[拼图与动图脚本](./source/armor-walk-comparison-v11.cjs)用工具目录的 `@napi-rs/canvas` 绘制表头，沿用行走稿的脚下投影。输出 `drafts/CHR_XIX_ARMOR_v11_walk_comparison.*`。GIF 和第 4 帧 PNG 为 1080 × 1098，人物按最近邻放大 3 倍。[离线页](./source/armor-walk-view-v11.cjs)内嵌三套原图，支持放大单方向、暂停、拖帧和半速。
- 在小院原寸、灰度和放大图中核对轮廓与接地。逐帧对照动图共 144 格，所有角色像素与各自帧表一致。已核对离线页的脚本语法、取帧范围和三张内嵌图，未在浏览器操作或启动游戏。

## 开盔盔顶与透气孔试稿 v10

**`CHR_XIX_ARMOR` 已定稿。** 用户附图 `codex-clipboard-2d0d4488-2517-40a2-ab66-c60a45693b4f.png` 红框指定开盔正面盔顶。[上一版](#佩剑细化试稿-v09)的开盔沿用 v06，未同步 v07 改过的透气孔。对照[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png) H01 的蓝灰钢、活动面甲和铜轴，保留开盔首帧高度 95 px 和原脸。

- 重画正面盔顶两侧斜边与明暗折面。中脊向下隔开翻起的两条视缝。在静立首帧，合盔 y=31～35 的孔位翻到开盔 y=19～15，由中脊往两侧各为 5、4、3 px。侧面按同样的长度从面甲前端向铰轴排三道斜孔，分别画左右受光。试画后拉开斜孔间距，在孔口保留窄亮边。
- 从根目录运行 `node source-assets/art/characters/player/xix/source/armor-v10.cjs`。[像素图层与导出入口](./source/armor-v10.cjs)共用[面甲定位](./source/armor-helm-v06.cjs)和[佩剑图层](./source/armor-sword-v09.cjs)。输出到 `drafts/CHR_XIX_ARMOR_v10_*`，帧表命名、脚点和时序沿用 v09。`detail.png` 上排 v09、下排 v10，依次为正面静立首帧、右行和左行第 4 帧。`visor.gif` 并排展示正面和右行，每组左开右合。`preview.html` 默认对照两版开盔正面特写。
- 在[仓前小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)按 1280 × 720 原寸和局部 3 倍合看，另看深浅底、灰度、眨眼与四向步态。逐格对照 v09，两套共 180 格，仅开盔正面 51 格、左右各 13 格的头盔有变化。扣除头部位移后各帧孔位一致，合盔三张帧表与 v09 文件内容相同。已核对静立 7000 ms、行走 990 ms 的动图周期、离线页脚本语法和 15 张内嵌帧表。未操作浏览器或启动游戏，未替换定稿和游戏素材。

## 佩剑细化试稿 v09

**`CHR_XIX_ARMOR` 已定稿。** 沿用[上一版](#合盔中脊与盔顶试稿-v08)开盔和合盔两套造型，只改未受伤的十九挂在左胯的[佩剑 W01](../../../../../requirements/06_items/nywm_ItemCatalog.md#w01)。以[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png) W01 的红缠柄和金护手为准，按[人物志](../../../../../requirements/08_characters/nywm_charactersList.md)第二章「十九的佩剑」补剑格一端的旧磕口与鞘口暗红绕线。旧痕不表示兵器受损。

- [佩剑图层](./source/armor-sword-v09.cjs)沿原挂点分向绘制剑首、短绳结、剑格、皮鞘和带铜箍的包铁鞘尾。静立剑格中心在 (77, 64)，从原手套和前臂轮廓取遮罩。行走沿用原步相和剑鞘摆角，左手压住绕线。向右时佩剑在远侧，背面披风遮住剑鞘上段。试画时缩短了容易与剑柄混淆的绳尾，补齐两侧剑首的深色边线。
- 从根目录运行 `node source-assets/art/characters/player/xix/source/armor-v09.cjs`。[导出入口](./source/armor-v09.cjs)写入 `drafts/CHR_XIX_ARMOR_v09_*`。开盔取 `idle.png`、`walk.png` 和 `stops.png`，合盔加 `closed_` 前缀。两套均与[正式素材](#正式素材与导出)同尺寸、同脚点、同方向和时序。每套 38 格静立，四向各 12 格行走、1 格站定。行走第 0、6 格依次落右脚、左脚。
- `detail.png` 上排 v08、下排 v09，依次是正面静立首帧、左行与右行第 4 帧、背面行走第 6 帧。全身对照 `sword.gif` 按正面、左行分两组，各组左旧右新。`preview.html` 首屏并排查看开盔静立佩剑，另可切换合盔、正式版与全身。
- 用[仓前小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)按 1280 × 720 原寸与局部 3 倍合看，另看灰度、深浅底、四向落脚和摆臂。两套共 180 格与 v08 对齐，差异均在佩剑范围内，开合两套的改动相同。静立循环 7000 ms，行走循环 990 ms。已核对动图周期、离线页脚本语法和 15 张内嵌帧表。未操作浏览器或启动游戏，未替换正式素材或装备图标。

## 合盔中脊与盔顶试稿 v08

**`CHR_XIX_ARMOR` 待审，基于[合盔 v07](#合盔细化试稿-v07)。** 用户附图 `codex-clipboard-b54aa774-347a-4e71-9a59-00d52543c080.png` 的红框指定正面视缝中间与侧面前端的连接，绿框指定合盔的侧面盔顶。沿用[像素装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png) H01 的蓝灰钢与铜轴。

- 正面在 y=28 以 3 px 宽的中脊隔开两道暗缝，分别衔接额头与下颌的折面。左右侧面的视缝止于鼻梁。收拢盔顶的碎亮边，让脊线顺着前额向下，保留左上受光。盔顶高度不变，透气孔、下颌和合盔背面沿用 v07，开盔沿用 v06。
- 在根目录运行 `node source-assets/art/characters/player/xix/source/armor-v08.cjs`。[本版像素图层](./source/armor-v08.cjs)复用[上版](./source/armor-v07.cjs)未改的行与接点。输出在 `drafts/CHR_XIX_ARMOR_v08_*`，两套帧表命名、脚点与循环同 v07。`detail.png` 上排 v07、下排 v08，依次为正面静立、向右与向左行走第 4 帧。`idle.gif`、`side.gif` 左旧右新。`preview.html` 默认显示两版合盔右行特写，可切换开盔和正式版。
- 在[仓前小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)按 1280 × 720 原寸、局部 3 倍以及独立灰度和深色底合看。修复向左盔顶一格亮色外露。核对各 38 格静立、48 格行走和 4 格站定。开盔三张帧表与 v07 相同，合盔有变化的 77 格只涉及正面眼缝和两侧盔顶至鼻梁。对齐头部位移后，视缝、盔脊与铜轴稳定，眼睛不外露。已核对 GIF 周期、离线页脚本语法及 12 张内嵌帧表。未操作浏览器或启动游戏，未替换正式素材。

## 合盔细化试稿 v07

**`CHR_XIX_ARMOR` 待审，只改[上一版](#开盔与合盔试稿-v06)合盔的正面、左侧和右侧。** 用户附图 `codex-clipboard-f2088b0e-0f03-49a8-8df7-f248a082d861.png` 标出了圆弧、眼部亮点和齐头的短孔。参照 `codex-clipboard-0f7af999-c488-4cae-ba17-ea34dcdcbd2c.png` 的突出折沿、暗视缝和顺着面罩斜面排列的气孔。沿用[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png) H01 的蓝灰钢和铜轴。

- 正面让中脊接上收尖的下颌，视缝两端窄、中段低一格。侧面在视缝下方把折沿向前挑出 2 px，再斜收至下巴。每侧三道孔从前往后依次长 5、4、3 px，侧看向后倾一格。视缝内全暗，眨眼时也不露眼睛。开盔、合盔背面、头部位移、衣甲和步态沿用 v06。
- 在根目录运行 `node source-assets/art/characters/player/xix/source/armor-v07.cjs`。[像素图层与入口](./source/armor-v07.cjs)复用[面甲定位](./source/armor-helm-v06.cjs)，输出 `drafts/CHR_XIX_ARMOR_v07_*`。合盔取 `closed_idle.png`、`closed_walk.png` 和 `closed_stops.png`，开盔去掉 `closed_` 前缀。尺寸、时序和脚点同[正式素材](#正式素材与导出)。
- `detail.png` 上排 v06、下排 v07，依次为正面静立、向右和向左行走第 4 帧。左右各取 40 px 宽，保留前沿。`idle.gif` 与 `side.gif` 左旧右新，`closed_walk.gif` 为新版合盔四向行走。`preview.html` 默认对照两版合盔的右行特写，也可切换开合状态及正式版。没有制作开合过渡。
- 已在[仓前小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)按 1280 × 720 原寸与局部 3 倍合看，另查灰度和深色底。两套各 38 格静立、48 格行走、4 格站定。开盔三张帧表与 v06 完全一致。合盔仅正面 51 格和两侧各 13 格有改动，按头部位移对齐后视缝、铜轴和气孔稳定。最外侧 x=46、82，均在 (43, 5) 起的 42 × 42 头像范围内。已核对两版合盔对照动图、四向动图、离线页脚本语法及 12 张内嵌帧表。未操作浏览器或启动游戏，未替换正式素材。

## 开盔与合盔试稿 v06

**`CHR_XIX_ARMOR` 待审，沿用[面罩、后腰与护胫 v05](#面罩后腰与护胫试稿-v05)的身姿与装备。** 用户附图 `codex-clipboard-bc97fffe-9887-408e-8fdb-3b752dae5583.png` 的红线指定上掀面罩的侧面轮廓、转轴连接和气孔方向。取[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png) H01 的钢色和铜轴，按四个方向分别画出上掀和合拢两种状态。开合过程未绘制。

- **开盔。** 向右时，在去除步伐起伏的 128 × 128 网格上，后角、顶点和前沿约在 (58, 13)、(71, 10)、(80, 20)。面罩高出旧盔 3 px，保留耳侧铜轴，沿前斜面刻三道气孔。正面接续原有中脊，背面只露上沿和侧边，保留护颈。首帧可见高度 95 px，走动时从脚点量到盔顶为 94～96 px。
- **合盔。** 两侧绕同一位置的铜轴放下面罩。正面和侧面分别在 y=29、28 留出窄视缝，旧面部被钢片覆盖，气孔落在面颊，收边到 y=38。背面露出盔壳原轮廓。静立首帧 92 px，行走时为 91～93 px。正面静立第 14 帧保留眨眼。
- **导出。** 在根目录运行 `node source-assets/art/characters/player/xix/source/armor-v06.cjs`。[头盔图层](./source/armor-helm-v06.cjs)跟随原头部位移，[导出入口](./source/armor-v06.cjs)只写 `drafts/CHR_XIX_ARMOR_v06_*`。开盔用 `idle.png`、`walk.png`、`stops.png`，合盔对应文件加 `closed_` 前缀。两套画布、脚点、行序、循环和接触帧均同[正式素材](#正式素材与导出)。
- **对照。** `preview.html` 从向右行走第 4 帧的特写开始，左开右合，可切换 v05 与 v06 开盔对照。`states.png` 上排开盔、下排合盔，按正、右、左、背排列。`states_idle.gif` 和 `states_walk.gif` 同步比较两种状态，`closed_walk.gif` 单看合盔四向。另有 `detail.png` 上排 v05、下排 v06 开盔。
- **复查。** 在[仓前小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)按原寸和 3 倍局部合看，`states_scene.png` 为 1280 × 720 对照。另查灰度、深色底、眨眼和四向换步。两套各 38 格静立、48 格行走、4 格站定均与同姿势 v05 比对。去除头部位移后，各方向盔顶和铜轴无跳动，开盔保留原脸，合盔的下沿与领口相接，颏下至鞋底未改。核对了离线页脚本语法、12 张内嵌帧表及动图周期。未操作浏览器或启动游戏，未替换正式素材。

## 面罩、后腰与护胫试稿 v05

**`CHR_XIX_ARMOR` 上版对照，接续[侧背轮廓 v04](#侧背轮廓试稿-v04)。** 用户附图 `codex-clipboard-5a69cd43-5585-4247-9dc2-0585e7c13050.png` 对应向右行走第 8 帧。红框分别标出腰带下的后裙甲和远腿的护胫。按[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 H01 铜轴和 F02 护胫分面，在原帧网格上重画。

- **侧面面罩。** 从耳侧铜轴接出斜向钢片，前端保留三道气孔，掀起的下沿与眉甲之间留一条暗缝。两侧分别画受光，保留脸和盔顶。面罩常开，未制作开合动作。
- **后腰。** 保留肩胛到腰带的曲线。对照附图，y=70–75 的后裙甲依次内收 1、1、2、2、2、2 px，空出的位置露出披风暗衬。近臂、手和剑仍压在这层前面。
- **护胫。** 侧面沿膝踝方向画窄棱，缩腿时省去横缝，远腿压低反光。正背面在靴口皮带上方补折边，护膝、鞋和地面接触点保留原样。
- **导出。** 在根目录运行 `node source-assets/art/characters/player/xix/source/armor-v05.cjs`。[像素图层](./source/armor-plates-v05.cjs)与[导出入口](./source/armor-v05.cjs)仅生成 `drafts/CHR_XIX_ARMOR_v05_*`，帧格、脚点、方向与时序同[正式素材](#正式素材与导出)。`preview.html` 从附图帧开始，左 v04、右 v05，左栏可切到正式版。`detail.png` 为 10 倍同帧对照，`side.gif`、`left.gif` 和 `idle.gif` 为 5 倍同步对照，`walk.gif` 为四向行走。
- **复查。** 在[仓前小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)按 1280 × 720 原寸及 4 倍局部合看，另查灰度、深色底站定、头像裁切和四向步相。逐格比对 38 格静立、48 格行走与 4 格站定。只有两侧的 26 格改变透明轮廓，每格面罩前端多 8 个不透明像素。护胫只改原甲片内的钢色，腰甲调整未超出红框所在的交界。离线页脚本语法和 9 张内嵌帧表已核对，未操作浏览器或启动游戏。正式素材未替换。

## 侧背轮廓试稿 v04

**`CHR_XIX_ARMOR` 上版对照，沿用[护甲与重靴 v03](#护甲与重靴试稿-v03)。** 用户附图 `codex-clipboard-0686f3da-7b25-4f12-9666-ae8c63f50259.png` 里的红线只指定 B01 背甲与 C01 披风的交界。对齐向右行走第 8 帧，把红线换算到原生网格作为描边中心。肩胛最凸处收 2 px，腰带收 1 px，腰下顺着原有甲片向外放。两面同用躯干坐标，先画背甲和露出的暗衬，再由近臂和佩剑遮住相交处。

- 在根目录运行 `node source-assets/art/characters/player/xix/source/armor-v04.cjs`。[轮廓与导出入口](./source/armor-v04.cjs)只写 `drafts/CHR_XIX_ARMOR_v04_*`。帧表和时序同[正式素材](#正式素材与导出)。`preview.html` 默认定位到红线所指的向右侧背，`detail.png` 是同帧 11 倍局部，`side.gif`、`left.gif` 是 5 倍同步对照，左 v03、右 v04。
- 在[仓前小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)按 1 倍和 4 倍核对肩胛到腰带的转折。复查 `scene.png`（1280 × 720，原色及投影）、灰度、左右摆臂和深底站定。90 格对照中，仅两侧各 12 格行走和 1 格站定有变化，向右限 x=52–59，向左限 x=69–76，均在 y=41–71 内。透明轮廓、披风下摆、正背面和静立均保持原样。核对了离线页脚本语法及 9 张内嵌帧表，未操作浏览器或启动游戏。未替换正式素材。

## 护甲与重靴试稿 v03

**`CHR_XIX_ARMOR` 上版对照，限未受伤的成年十九。** 以[护甲细化 v02](#护甲细化试稿-v02)为底。用户所附三张红框图（文件名依次以 `codex-clipboard-387f8f8e`、`codex-clipboard-2b3099fb`、`codex-clipboard-9880c283` 开头）分别指定肩片内棱、侧面背甲轮廓和后盔下半部。配色和形制参照[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 B01、H01、F02。

- [甲片与后盔](./source/armor-plates-v03.cjs)沿用正面两肩各 14 px 的宽度，靠领口的一侧都折起一道窄棱。走动时按肩线转向补亮边，铜徽仍在原侧。侧面从肩胛向腰带逐渐收窄，腰下甲片重新放开，露出一小段披风暗衬。背面保留盔顶和铰钉，下部两层护颈向中脊折成浅 V。
- [包铁重靴](./source/armor-boots-v03.cjs)分开外侧踝扣、活动脚背、包铁靴尖和厚皮底。侧面按五种倾角分别画两个方向的受光，背面四档抬跟露出足弓和鞋钉。保留原来的脚点、换步节奏、手与剑的关系和披风摆动。
- 根目录运行 `node source-assets/art/characters/player/xix/source/armor-v03.cjs`。[导出入口](./source/armor-v03.cjs)从正式母版逐版重绘，输出仅在 `drafts/CHR_XIX_ARMOR_v03_*`。帧表尺寸、行列、方向和时序同[正式素材](#正式素材与导出)。[离线对照页](./source/armor-view-v01.cjs)生成的 `preview.html` 左 v02、右 v03，左栏可切正式版。双肩、侧背、后盔依次定位到静立首帧、向右第 8 帧、背面首帧，靴子保留当前方向与帧位。`detail.png` 每组左旧右新，6 倍。`idle.gif`、`side.gif`、`back.gif` 为 5 倍同步对照，`walk.gif`、`steps.gif` 为新版四向全身和靴部。
- 在[小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)石阶前以 1 倍和 3 倍合看首批帧，清掉侧背收腰处残留的旧轮廓，复看正面转肩时的遮挡。`scene.png` 为 1280 × 720 原色与投影，下排依次是正式、v02、v03 正面、向左、向右、背面和年轻骑士。核对灰度图、动图关键帧和对照页 9 张内嵌帧表。38 格静立、48 格行走、4 格站定与 v02 逐像素比较，变化限于上述部位，靴子外轮廓与接地点不变。已检查离线页脚本语法，未操作浏览器或启动游戏。未替换正式母版。

## 护甲细化试稿 v02

**`CHR_XIX_ARMOR` 上版对照，限未受伤的成年十九。** 在[上一版肩甲与护膝](#肩甲与护膝试稿-v01)上调整双肩、护裆、侧面腰胯、臂甲和胸甲。用户的三张红框图（文件名以 `codex-clipboard-fbb3f451`、`codex-clipboard-dad9826d`、`codex-clipboard-02fecfaa` 开头）依次定位护裆、侧躯干和手臂。所附骑士图 `codex-clipboard-8fa6d5c3-3e5a-4b34-919c-60afecc16f95.png` 只参考活动叠片、铆接和折边。图中胸口有遮挡，另画浅中脊，向下接 V 形腹甲。沿用 B01 蓝灰铁、左上光和制式铜徽。

- 正面两肩最宽处从画面左 13、右 16 改为各 14 px。肩胛随原动作错开。腰下短护片上宽下窄，侧面露出前后甲连接带、束腰和叠片。护肘跟随肘点，腕口收在皮手套上方。保留 v01 护膝、原来的脸、开面盔、领口斜针、佩剑、披风和步态。
- 在根目录运行 `node source-assets/art/characters/player/xix/source/armor-v02.cjs`。[像素稿](./source/armor-plates-v02.cjs)按静立呼吸分开胸、肩、肘、腕的偏移，行走时在原关节上画甲片。[导出入口](./source/armor-v02.cjs)从正式母版分别绘制 v01、v02，只写 `drafts/CHR_XIX_ARMOR_v02_*`。格位和时序同[正式素材](#正式素材与导出)。`idle.gif` 与 `side.gif` 左 v01 右 v02，5 倍同步。另有 5 倍正侧局部 `detail.png`、3 倍四向行走 `walk.gif`、2 倍逐帧 `keys.png` 和[离线对照页](./source/armor-view-v01.cjs)生成的 `preview.html`，左栏也可切换正式版。
- 对照[仓前小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)的 `scene.png`（1280 × 720，原色和投影，1 倍），下排从左为正式、v01、v02、向左、向右、背面和年轻骑士。另看 `gray.png` 与 GIF 关键帧，收短胸口亮线、恢复侧胸暗边。对比 v01 的 38 格静立、48 格行走、4 格站定，变化限于肩胸、腰胯和臂甲区域。披风色块未变，新增亮面没有越过外轮廓。九张内嵌帧表与文件一致，已核对页面脚本语法，未操作浏览器或启动游戏。正式图鉴和圣所资源保持原样。

## 肩甲与护膝试稿 v01

**`CHR_XIX_ARMOR` 上版对照，限未受伤的十九。** 沿用正面静立 v14、四向行走与站定 v05。用户所附骑士图（`codex-clipboard-7ecebc18-d5d8-4990-a83d-92947706e9f7.png`）只取肩顶斜面、外翻叠片和护膝下方的 V 形折边。按[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 B01 保留蓝灰铁色。肩甲从领侧向外切斜，暗缝分开两片。护膝中脊对向靴尖，下片随小腿转折。保留开面盔、脸、铜徽、斜针、旧披风与佩剑，未添盾牌、雕花和纹章。

- 根目录运行 `node source-assets/art/characters/player/xix/source/armor-v01.cjs`。[甲片像素稿](./source/armor-plates-v01.cjs)在静立原帧上按呼吸位移套用局部遮罩。行走时按原来的肩膝关节绘制，侧面收住屈膝时探出护膝的胫甲上角，背面让披风盖住肩片内沿，保留原膝后绑带。[导出入口](./source/armor-v01.cjs)只写入 `drafts/CHR_XIX_ARMOR_v01_*`，正式素材、图鉴和圣所保持原样。
- `idle.png`、`walk.png`、`stops.png` 的格位、尺寸、脚点和时序同[正式素材](#正式素材与导出)。静立 38 帧循环 7000 ms，行走正面、向左、向右、背面每向 12 帧循环 990 ms，右脚第 0 格、左脚第 6 格落地。四向站定各一格。[离线对比页生成器](./source/armor-view-v01.cjs)输出 `preview.html`，左原版、右候选，可切全身、肩甲、护膝、原寸及灰度。另存静立对照 `idle.gif`、四向 `walk.gif`、局部 `detail.png` 和逐帧 `keys.png`。
- 先在[仓前小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)石阶前按 1 倍和 4 倍看首帧，再合看 `scene.png`（1280 × 720，原色、投影）、`gray.png`、头像、静立与行走分帧和动图。折边与下片在原尺寸能分开，屈膝时胫甲收在护膝里面。逐像素核对 38 格静立、48 格行走、4 格站定，差异限于肩甲、护膝和相接处。关闭甲片后回绘行走和侧背站定，与 v05 逐格一致。已核对预览页内嵌的六张帧表和脚本语法，未在浏览器中操作或启动游戏。受伤与离渡造型、跪守等演出不在本轮范围内。

## 四向行走定稿 v05

**`CHR_XIX_WALK` 护甲换版前的定稿。** 从 [v04](#四向行走试稿-v04) 继续，只让左右侧面行走时的 C01 披风下摆多飘动一点。保留[定稿装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的暗红布色和破口。内褶先收，外角沿弧线扬起再落下，前后行程从 2 px 调至 5 px。沿用远臂、披风、近臂的顺序。

- 根目录运行 `node source-assets/art/characters/player/xix/source/walk-v05.cjs`。[侧面下摆与导出入口](./source/walk-v05.cjs)复用 [v04 披风](./source/walk-cloth-v04.cjs)，按每步 6 帧调整布角、内褶和亮边。仅输出 `drafts/CHR_XIX_WALK_v05_*`。帧表仍为正面、向左、向右、背面各 12 格，每格 128 × 128，脚点 (64, 105)，每轮 990 ms，第 1、7 帧落脚。
- `compare.gif` 左组向右、右组向左，组内左 v04、右 v05。`detail.gif` 为向右的 6 倍半速特写。`preview.html` 默认向右同步对照，可逐帧查看和试走。另附四向 `loop.gif` 与[小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)中的 `yard.gif`。
- 先在石阶前按 1 倍、4 倍合看十九原帧和两版侧面，再核对 1280 × 720 原色同屏、灰度与动图。与 v04 的 48 格原帧逐像素对齐，只有向左 x=80–96、向右 x=32–48 的下摆区域有差异，两侧均在 y=69–87 内。手臂遮挡复核无异常，站定帧表和时序文件与 v04 一致。核对了离线页脚本语法和 6 张内嵌图，未在浏览器实操或启动游戏。正式换版结果见[正式素材与导出](#正式素材与导出)。

## 四向行走试稿 v04

**`CHR_XIX_WALK` 历史试稿，留作离线对照。** 以 [v01](#四向行走试稿-v01) 的四向行走为底，保留身材、脸、步态、手臂与佩剑轨迹，只调整旧披风及其遮挡。按 [v03](#四向行走试稿-v03) 的处理固定手臂与披风的先后顺序。造型参照 [v14 静立](./history/pre-armor-v11/CHR_XIX_IDLE.png)，暗红布色、领口和磨损参照[像素装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 C01。当前游戏、正式图鉴与角色规范均未改。

- [披风分层和褶皱](./source/walk-cloth-v04.cjs)按 v01 的落脚时点绘制。肩领贴甲，腰间折面、下摆和磨损的布角依次跟上。换腿时两侧布料分别抬起，侧面内褶先收，外角稍晚落下。正面保留手套和剑鞘在前。背面在双臂之间补暗衬，取消左肘外的布片和右手套跨帧换层。侧面以远臂、披风、近臂的顺序绘制。沿布面单独描边，沿用[短缝修整](./source/walk-seams.cjs)处理袖口和下摆交界。
- 根目录运行 `node source-assets/art/characters/player/xix/source/walk-v04.cjs`。[入口](./source/walk-v04.cjs)调用 [v01 的绘制与导出](./source/walk-v01.cjs)，在内存中重建对照帧。仅写入 `drafts/CHR_XIX_WALK_v04_*`。主帧表 `strip.png` 为 1536 × 512，正面、向左、向右、背面各一行，每格 128 × 128，脚点 (64, 105)。每行 12 帧循环 990 ms，第 1、7 帧右、左脚依次落地。`timing.json` 与 v01 相同。另存站定姿势、地面与投影，沿用第一版的起停和换向方式。
- [离线对照页](./source/walk-view-v01.cjs)导出 `preview.html`，默认左 v01、右 v04，背面同步。可切方向、调速、逐帧、看四向或在小院试走。`compare.gif` 左组背面、右组向左，各组按 v01、v04 排列。`loop.gif` 四向同看，`yard.gif` 在[小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)中按横向 4 px、纵向 2 px 每帧试走。
- 先在石阶前按 1 倍和 4 倍合看背面首帧、v01 与十九原帧，再查 `scene.png` 的 1280 × 720 同屏、`gray.png` 灰度和 `keys.png` 的全部 48 帧。按脚点对照 v01，差异集中在披风、露出的底层及交界。背面 12 帧及站定姿势逐像素核对 y=49–95 的披风外层，未见手套覆盖。左右侧面各 13 格核对近臂与远臂遮挡，向左第 2 帧腰后不再露出远侧手套。回绘 v01、v03 行走与各自原帧表一致。复查了三张动图的解码帧、页面脚本语法和 6 张内嵌图，未在浏览器实操或启动游戏。

## 四向行走试稿 v03

**`CHR_XIX_WALK` 历史试稿，留作离线对照。** 按本轮反馈，以 [v01](#四向行走试稿-v01) 的平稳感为参照，保留 [v02](#四向行走试稿-v02) 的落脚、起停和转向。重点看盔顶与肩线、背面手套和暗红布边。面甲、脸和身材对照 [v14 静立](./history/pre-armor-v11/CHR_XIX_IDLE.png)，材质对照[定稿装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 H01、B01、C01、G01、W01 与 F02。未替换图鉴或游戏素材，未更新角色规范。

- [步态与背面分层](./source/walk-balance-v03.cjs)沿用 128 × 128 原生网格和脚点 (64, 105)。四向行走的头盔、胸甲与腰带同步下沉 1 px。头部横向固定，重心靠髋部向支撑腿偏 1 px 表现。背面披风下摆横移范围从 5 px 收到 2 px。收紧右臂摆幅，左手仍轻扶剑鞘。
- 背面原先在第 5→6、10→11 帧切换右手套与披风的先后顺序。改为先画双臂、剑和手套，再画重叠的布褶与披风主体。收回左臂外侧的布角，保留鞘尾。侧面按远侧手臂、披风、近侧手臂的顺序叠放，斜背转身保留近臂在前。补齐袖口、护手和布边交界的细小透空。
- 根目录运行 `node source-assets/art/characters/player/xix/source/walk-v03.cjs`。[生成入口](./source/walk-v03.cjs)调用[共用导出工具](./source/walk-study.cjs)，只写入 `drafts/CHR_XIX_WALK_v03_*`。行走帧表、过渡帧表、投影和时序布局同 v02。四向各 12 帧，990 ms 一轮，右、左脚在第 1、7 帧落地。横向每帧 4 px，纵向 2 px。
- `compare.gif` 从左至右为 v01、v02、v03，上排背面、下排正面。`loop.gif` 展示 v03 四向，`yard.gif` 和 `turn.gif` 展示[小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)中的移动与换向。[离线页](./source/walk-view-v02.cjs)导出 `preview.html`，默认三版背面同步，按方向切换或查看 v03 四向和小院试走。
- 已在石阶前按 1 倍与 4 倍合看背面首个落脚姿势，再核对 `scene.png` 的 1280 × 720 原色同屏、`gray.png`、`keys.png` 和 `angles.png`。逐帧比对背面行走、收步与站定的 25 格，y=40–94 的披风外层与合成图一致。正面行走与收步 24 格的盔面和五官按位移对齐后与 v14 一致。时序表与 v02 相同。复查了动图解码帧、离线页脚本语法和 7 张内嵌图，未在浏览器实操，未启动游戏。

## 四向行走试稿 v02

**`CHR_XIX_WALK` 历史试稿，留作离线对照。** 从 [v01](#四向行走试稿-v01) 继续，沿用[成年十九 v14](./history/pre-armor-v11/CHR_XIX_IDLE.png)的身材、上掀面甲、斜针与左手扶鞘的习惯。装备仍对照[定稿图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 H01、B01、G01、F02、C01、W01。正式帧表、图鉴、游戏和规范未改。

- [正面](./source/walk-front-v02.cjs)降低抬膝高度，脚跟落下后逐步压平靴底，摆臂避开护膝。[侧面](./source/walk-side-v02.cjs)略前倾，落脚后腰胯先沉，胸甲晚一帧，盔顶只在第 13、14 像素行之间起伏。两靴在交错时错开前后与高度。近侧右腕的摆幅从 23 px 收到 18 px，重画过脚时的靴底。左手与鞘沿腰带挂点一起运动，侧面鞘尾抬高约 3–4 px，避开后脚。[背面](./source/walk-back-v02.cjs)让布褶从肩背向下传递，下摆晚于腰肩回落。
- [转向](./source/walk-turn-v02.cjs)采用四个斜向，每个朝向各画左脚和右脚承重两种姿势。转直角经过一个斜向，掉头经过两个斜向和中间的正面、背面或侧面。[动作衔接](./source/walk-motion-v02.cjs)按当前步态选用过渡姿势，起步先换重心，停下先收脚。斜向仅用于转身。
- 在根目录运行 `node source-assets/art/characters/player/xix/source/walk-v02.cjs`。输出到 `drafts/CHR_XIX_WALK_v02_*`。脚点 (64, 105)，单格 128 × 128。`strip.png` 为 1536 × 512，从上到下为正面、向左、向右、背面。每向 12 帧循环 990 ms，第 1、7 帧分别为右、左脚落地。`transitions.png` 为 1536 × 640，前四行与行走逐格对应，供起步和收步使用。末行前四格是站姿，余下八格是转向姿势，顺序见 `timing.json`。投影与人物分开。
- [离线页](./source/walk-view-v02.cjs)生成 `preview.html`，按方向对照站姿、v01 和 v02。小院可自动演示或用方向键、WASD 和屏幕按钮试走。`loop.gif` 四向同步，`compare.gif` 从左到右为正面 v01、v02 与向右 v01、v02。`yard.gif` 在[小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)内以 2 倍显示绕行动作，`turn.gif` 以 3 倍显示掉头和收步。横向每帧 4 px，纵向 2 px，仅作画面预览。
- 已将首个落脚姿势和旧稿、定稿在石阶前合看，再查 `scene.png` 的 1280 × 720 原色同屏、`gray.png` 灰度、`keys.png` 逐帧及 `angles.png` 转向图。对照收步与行走的正面头部，按盔顶和水平位移对齐后，面孔与头盔和 v14 一致。已检查导出动图的时长、落脚、护膝与手套间隙、鞘尾和转向衔接。离线页已核对内嵌图片与脚本语法，未在浏览器实操，未启动游戏。

## 四向行走试稿 v01

**`CHR_XIX_WALK` 历史试稿，留作离线对照。** 以[静立 v14](./history/pre-armor-v11/CHR_XIX_IDLE.png)首帧的身材、开面盔和左手扶鞘姿势为准。原行走起步时会显矮，横走时正脸仍朝观众。这次先让支撑腿接住重量，肩腰随换步轻转，再让右臂反摆、披风下缘稍晚跟上。按[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)对照 W01、H01、B01、G01、F02、C01 的形制与用色。当时的[正面行走](./history/pre-walk-v05/xix.png)和[侧背行走](./history/pre-walk-v05/travel.png)只供同尺度对比，未替换。

在根目录运行 `node source-assets/art/characters/player/xix/source/walk-v01.cjs`。[正面](./source/walk-front-v01.cjs)沿用静立的脸与盔壳，按足跟、膝盖、脚尖分开画承重和离地。[两侧](./source/walk-side-v01.cjs)按各自朝向分层，向左时剑在近侧，向右时腰包在近侧。[背面](./source/walk-back-v01.cjs)以靴跟翻起和披风错开辨认换脚。[离线页](./source/walk-view-v01.cjs)嵌入帧表、地面和投影。[GIF 编码器](./source/gif-v03.cjs)可选择优先保留角色用色。

- 输出到 `drafts/CHR_XIX_WALK_v01_*`。透明 `strip.png` 为 1536 × 512，每格 128 × 128，脚点 (64, 105)。从上到下为正面、向左、向右、背面。各行从左到右 12 帧，循环 990 ms，第 1、7 帧分别为右、左脚落地。时序见 `timing.json`。
- `preview.html` 可四向同步、慢放、逐帧对照和在小院试走。`loop.gif` 并排看四向，`compare.gif` 依次为定稿静立、现用行走和试稿。`yard.gif` 在[小院 v11 无人底图](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)上按两倍展示起步、绕行与收步。横向每帧移动 4 px，纵向 2 px。此距离、直角换向与收脚姿势只用于试稿。
- 先将正面落脚帧与站姿、旧步态放到石阶前，再查看 `scene.png` 的 1280 × 720 原色同屏、`gray.png` 灰度和 `keys.png` 的所有姿势。盔顶比静立上下各动一格，双脚交替，佩剑留在左胯。修整了披风边的孤点、侧面抬腿时的护胫和鞘尾。已核对动图帧数、时长、试走动图的角色色板、离线页脚本语法和内嵌图。浏览器限制本地文件，尚未实际操作页面。未接入游戏。

## 静立试稿沿革

v01 三版面部留作参考。v02 试摆四种姿势，选中 03 轻扶剑鞘。v03 试做静立动画，v04 微调身材比例，v05 进一步调高并收回右脚。v06 调整头、左腿和佩剑。v07 按侧挂示意图重画腰带、佩剑和左手的衔接。v08 略收双臂。v09 调整披风、肩手、护甲和呼吸。v10 选中 E 的身材，v11 调整半盔与佩剑，v12 微调盔顶棱角。v13 参照用户提供的头盔重绘中脊和上掀的面甲，v14 补齐画面右侧盔壳，获选定稿。

## v14 盔壳右缘

按用户标注图 `codex-clipboard-b3f3eead-85ba-4e3d-b3a6-a4ccac6d66ea.png` 修正画面右上方的轮廓。v13 盔壳右缘连续三格竖直下落，与上掀面甲相接处显得凹陷。只重排此处四行台阶和蓝灰铁暗面，让斜边过渡到铜铰钉。首帧修订范围为 x=69–74、y=18–21。每帧补齐 5 格，另调 8 格颜色。逐帧对照，其余像素不变。首帧仍高 92 px，面甲始终打开。

在根目录运行 `node source-assets/art/characters/player/xix/source/idle-v14.cjs`，可加 `--first` 先看首帧。[绘制脚本](./source/idle-v14.cjs)按 v13 帧表与时序对齐眉线，沿用[小院 v02](../../../scenes/common/scene_sample/README.md)和 [GIF 编码器](./source/gif-v03.cjs)，仅写本组 `drafts/CHR_XIX_IDLE_v14_*`。正面微侧，单排 38 帧，每格 128 × 128，脚点 (64, 105)，循环 7000 ms。左 v13、右 v14，`corner.png` 放大 20 倍，[离线页](./source/view-v14.cjs)可按 C 查看右侧接缝。

按上版机位在 1280 × 720 以 1 倍合看原帧、v13、v14 与年轻骑士。另查 4 倍局部、光照开关及灰度，盔侧轮廓连续，呼吸时与铰钉保持对齐。三份 GIF 解码后时序和角色颜色一致，离线页已核对脚本语法、内嵌帧表及时间数据。未在浏览器操作，未启动游戏。保留旧稿与正式素材。

## v13 中脊与上掀面甲

用户提供的正面头盔图 `codex-clipboard-0a311b33-4145-46ae-82ec-3e0f6b4b386a.png` 供本轮取形。沿用[蓝灰半盔 H01](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的铁色、铜铰钉和护颊。把参考图的窄中脊和两道弧边画在盔壳与上掀的面甲上，眼缝和气孔都留在眉毛上方。试过较高的脊尖，全身看显得过尖。选用高出一格的低脊，收窄额箍高光，保留左上受光的折面。首帧头部 23 × 25 px，靴底到盔顶 92 px。

在根目录运行 `node source-assets/art/characters/player/xix/source/idle-v13.cjs`，加 `--first` 只导出首帧与静态对照。[绘制脚本](./source/idle-v13.cjs)读取 v12 的 `strip.png` 和 `timing.json`，按眉线对齐盔壳，复用[小院 v02](../../../scenes/common/scene_sample/README.md)、[GIF 编码器](./source/gif-v03.cjs)和本轮[离线页脚本](./source/view-v13.cjs)。输出仅限本组 `drafts/CHR_XIX_IDLE_v13_*`。头部 `head.gif` 和全身 `compare.gif` 左为 v12，右为 v13。`loop.gif` 为庭院单人版，`preview.html` 可同步逐帧、切换背景与剪影。

- 正面微侧，单排 38 帧，每格 128 × 128，脚点 (64, 105)，从左至右 7000 ms 循环。逐帧对照 v12，每帧变化 99 格，均在头盔范围内。眉眼、眨眼、胡茬、剑柄与手套位置、披风和站姿保持一致。
- 按 v12 相同机位在 1280 × 720 以 1 倍合看十九原帧、v12、v13 与年轻骑士。对照 4 倍局部、灰度和光照开关，盔脊和面甲分层清楚，眼睛与眉毛无遮挡。三份 GIF 解码后角色颜色和时序一致。已核对离线页内嵌图、脚本语法与时序，未在浏览器操作，未启动游戏。正式素材和旧稿保留。

## v12 盔顶折面

沿用 v11 静立，只调整[蓝灰半盔 H01](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)顶部五排。试过窄顶和竖脊，缩小后盔顶显尖。选用八格短平顶，向两侧各接一段斜边，收短左上高光，右侧用暗面交代折角。头部仍为 23 × 24 px，首帧全身高 91 px。

在根目录运行 `node source-assets/art/characters/player/xix/source/idle-v12.cjs`，可加 `--first` 先看首帧。[绘制脚本](./source/idle-v12.cjs)读取 v11 的 `strip.png` 与 `timing.json`，逐帧按头部起伏绘制盔顶，复用[小院 v02](../../../scenes/common/scene_sample/README.md)及 [GIF 编码器](./source/gif-v03.cjs)。[离线页](./source/view-v12.cjs)可切换头像、全身和剪影。仅输出本组 `drafts/CHR_XIX_IDLE_v12_*`，`head.gif` 和 `compare.gif` 均为左 v11、右 v12，`loop.gif` 单看新版。

正面微侧，单排 38 帧，128 × 128，脚点 (64, 105)，从左至右循环 7000 ms。逐帧对照 v11，每帧只改盔顶 17 个像素，面甲、眼神、手与鞘的接触和披风均与原动作一致。按 v11 相同机位在 1280 × 720 以 1 倍合看原帧、v11、v12 和年轻骑士，另查 4 倍局部、光照开关及灰度。三份 GIF 解码后时长和角色颜色一致。已核对离线页内嵌图、时序和脚本，未在浏览器操作，未启动游戏。正式素材和旧稿保留。

## v11 半盔与佩剑

以 v10 E 的 89 px 站姿为底稿，保留脸、身体比例、手势和脚点。参照[定稿装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 H01、W01 与[角色规范](../../../../../requirements/08_characters/nywm_CharacterArt.md)的守夜人造型，用整数像素重画两处。

- **半盔**　原先盔顶只剩两格宽，盔壳和面甲挤在一起。试过加高一排和两排，选两排。盔顶改为六格宽的圆弧，暗缝隔开掀起的面甲，保留五处开孔，在近侧补铜铰钉。首帧盔顶到下巴为 23 × 24 px，靴底到盔顶为 91 px。眼位、肩宽和躯干均未移动。
- **佩剑**　原来柄和鞘共用斜率，红缠带的亮面却连续五行近乎竖直。现在从护手中心 (77, 64) 起，每向下三格向画面右侧走一格。柄首中心 (74, 54)、鞘口 (78, 67)、鞘尾 (86, 91) 按同一条线取整。重排缠带和护手的亮边，保留剑在左手与腰之间的遮挡关系。

在根目录运行 `node source-assets/art/characters/player/xix/source/idle-v11.cjs`，加 `--first` 只出首帧和静态对照。[绘制脚本](./source/idle-v11.cjs)读取 v10 E 的对照稿与[小院 v02](../../../scenes/common/scene_sample/README.md)背景，复用 [GIF 编码器](./source/gif-v03.cjs)，由[预览脚本](./source/view-v11.cjs)生成单页。只写本组 `drafts/CHR_XIX_IDLE_v11_*`。

- `compare.gif` 左 v10 E、右 v11。`loop.gif` 为庭院单人版。`preview.html` 可放大头盔、佩剑和逐帧查看。`mount_detail.png` 的中图隐去新版左前臂和手套，供检查鞘口。
- `strip.png` 为正面微侧单排 38 帧，每格 128 × 128，脚点 (64, 105)。按 `timing.json` 从左至右循环 7000 ms。第 14 帧眨眼，第 33–36 帧右手松指，左手全程扶鞘。逐帧对照眼鼻、下颌、手与剑、腰扣和靴底，半盔和佩剑以外与 v10 E 一致。
- `scene.png` 在 1280 × 720 以 1 倍叠入真实原帧、v10 E、v11 和年轻骑士，脚点从 (530, 468) 起横向相隔 75 px。复查了 4 倍局部、关闭场景光照的底图、灰度和全套静立帧。两份 GIF 解码后帧时长与角色颜色一致。离线页核对了内嵌图像、时序、控件引用和脚本语法，未在浏览器操作。旧稿、正式帧表、图鉴和运行素材未改，未启动游戏。

## v10 头身比例

按 v09 的静立动作试调头身。对照[定稿装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 H01 蓝灰半盔和 B01 分层肩甲，重画盔顶、抬起的面甲与两侧护颊。保留原版的眉眼、鼻口、胡茬及眨眼。下表尺寸均为首帧的原生像素，头部从盔顶量到下巴，肩宽量两块肩甲最外沿。各稿共用原帧的 128 × 128 帧格和脚点 (64, 105)。

| 画面顺序 | 改动 | 头部宽 × 高 | 肩宽 | 全身高度 |
| --- | --- | --- | --- | --- |
| A | v09 对照 | 25 × 25 | 36 | 86 |
| B | 只收头部 | 23 × 22 | 36 | 83 |
| C | 只加大躯干 | 25 × 25 | 38 | 89 |
| D | 缩小头盔，左右肩甲各向外 1 格，加长胸甲 | 23 × 22 | 38 | 86 |
| E | 在 D 上给胸甲、大腿及小腿各加 1 格，腰带、手与剑一起提高 2 格 | 23 × 22 | 38 | 89 |

B 和 C 用首帧单独比较改动。D 保持 v09 身高，E 是本轮建议稿，胸甲和护膝的间距略大，手与鞘口仍贴合。另试过 91 px，腿部继续拉长后，佩剑相对显短。按[场景比例](../../../../../requirements/03_scenes/nywm_SceneDesign.md#像素精度)以常规视角约 80 px 的角色为参照，86 px 和 89 px 只用于十九的候选，保留现用项目规范及角色基准。

在根目录运行 `node source-assets/art/characters/player/xix/source/idle-v10.cjs`，可加 `--first` 先看首帧。由[像素绘制脚本](./source/idle-v10.cjs)、[GIF 编码器](./source/gif-v03.cjs)与[预览页脚本](./source/view-v10.cjs)读取 v09 对照稿和[小院 v02](../../../scenes/common/scene_sample/README.md)背景，输出仅限本组 `drafts/CHR_XIX_IDLE_v10_*`。

- `proportions.png` 由左至右 A–E。`heights.gif` 对照 A、D、E。`loop.gif` 与 `tall_loop.gif` 为 D、E 的庭院单人动画。`preview.html` 可选 A/E、A/D 或 D/E，支持单看、逐帧、半速和五版首帧对照。
- D 的 `strip.png` 和 E 的 `tall_strip.png` 均为正面微侧，单排 38 帧，按各自的时序表从左至右循环 7000 ms。沿用 v09 的两次呼吸、第 14 帧眨眼与第 33–36 帧右手松指，左手始终扶鞘。两组均逐帧核对面部、站脚、腰扣、左手接触点和剑鞘。
- 在 1280 × 720 庭院并排放入原帧、A、D、E 和年轻骑士，核对光照开关、4 倍局部、灰度、头肩与全身。五份 GIF 全帧解码后角色颜色及帧时长一致。检查了离线页的内嵌图像、时序、控件引用和脚本语法，未在浏览器操作。旧稿、图鉴、正式帧表与运行素材未改，未启动游戏。

## v09 松肩扶鞘

沿用 v08 的 86 px 首帧身高、头脸、肩宽、双臂间距、站位与侧挂佩剑。对照[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 C01、B01、G01、F02 和 W01，保留领内浅线、铜徽及红缠柄。用原画的整数像素画笔分层重绘。

- 披风从肩甲后露出，佩剑一侧的长褶垂到膝后。试稿中两侧铺开会显宽，最后缩短画面左侧的布幅，留出缺口。右肩、右肘和右腕各下沉 1 格，手指微曲，拇指向腿侧收。
- 分开两块膝甲的明暗面，收暗后腿，在肩甲卷边、胸甲边缘和近侧膝甲加少量擦痕。左手仍从外侧搭在鞘口，剑柄、护手和鞘尾的坐标沿用 v07。
- 正面微侧，128 × 128，脚点 (64, 105)。单排 38 帧从左至右，按 `timing.json` 循环 7000 ms。先深吸再浅吸，第二次头和腕保持平稳。披风单独起落，第 14 帧眨眼，第 33–36 帧右手松指再收回。左手全程接触剑鞘。

备好 v08 审看文件和[小院 v02](../../../scenes/common/scene_sample/README.md)背景后，在根目录运行 `node source-assets/art/characters/player/xix/source/idle-v09.cjs`。给[绘制脚本](./source/idle-v09.cjs)加 `--first` 可先看首帧。完整导出复用 [GIF 编码器](./source/gif-v03.cjs)，由[离线页脚本](./source/view-v09.cjs)嵌入图像与时序，只写本组 `drafts/CHR_XIX_IDLE_v09_*`。看 `compare.gif` 左 v08、右 v09，`loop.gif` 为庭院单人版。打开 `preview.html` 可同位切换、半速、逐帧看右手与披风等局部。

在 1280 × 720 庭院对照原帧、v08、v09 与年轻骑士，另看 4 倍局部光影开关、灰度及放大细节。已修复下摆缺口处的单格漏底。逐帧核对头脸、腰扣、靴底、左手和鞘身，两份 GIF 解码后角色像素与帧时长吻合。离线页已核对内嵌图片、脚本语法和时序，未在浏览器操作。未启动游戏，旧候选稿、正式帧表、图鉴与运行资源保持原样。

## v08 双臂微收

沿用 v07 的 86 px 身高、肩宽、面孔、腿姿与佩剑挂点。双腕和右肘向内各收 1 格，左肘收 2 格。试过双腕各收 2 格，右手太贴腿。选用较小的幅度，补齐右肩片下方的轮廓，让左手仍搭在鞘口外侧。护甲与手套沿用[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)中 B01、G01 的材质和分片。

备好 v07 审看文件与[小院 v02](../../../scenes/common/scene_sample/README.md)背景后，在根目录运行 `node source-assets/art/characters/player/xix/source/idle-v08.cjs`。用[绘制脚本](./source/idle-v08.cjs)加 `--first` 可先看首帧。完整导出使用 [GIF 编码器](./source/gif-v03.cjs)与[离线页脚本](./source/view-v08.cjs)，仅写本组 `drafts/CHR_XIX_IDLE_v08_*`。

- 对照左 v07、右 v08。新增 `arms.png` 取两版首帧 (37, 40) 起 56 × 44 格放大 10 倍。离线页可切换双臂特写。其余文件、庭院机位与帧序沿用 v07。
- 正面微侧静立，128 × 128，脚点 (64, 105)。单排 38 帧从左至右，按 `timing.json` 循环 7000 ms。全部帧的改动限于双臂周边，剑柄、扶鞘接触点、腰扣与靴底稳定。已核对 1280 × 720 庭院、4 倍局部光影开关、灰度及手部特写。两份 GIF 解码后帧时长与角色像素吻合。离线页核对了内嵌素材、时序与脚本语法，未在浏览器操作。未启动游戏，未改 v07、正式帧表、图鉴或运行资源。

## v07 佩剑贴腰侧挂

按用户提供的圆柱示意图，将佩剑放在左腰和左手之间。保留 v06 的头脸、身形、双腿、右臂、呼吸节奏和[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)中 W01 的红缠柄与金护手。首帧高 86 px。相对 v06，柄头从 (68, 55) 移到 (75, 58)，护手中心为 (77, 66)，鞘尾收至 (85, 93)。腰带侧边的短皮带托住鞘口，左腕向外让 3 格，手指从外面搭在鞘上。用收窄的护手和前臂遮挡表现纵深。

备好 v06 审看文件与[小院 v02](../../../scenes/common/scene_sample/README.md)背景后，从根目录运行 `node source-assets/art/characters/player/xix/source/idle-v07.cjs`。用[绘制脚本](./source/idle-v07.cjs)加 `--first` 可先看首帧与挂点。完整导出复用 [GIF 编码器](./source/gif-v03.cjs)，由[预览脚本](./source/view-v07.cjs)打包单页。仅写本组 `drafts/CHR_XIX_IDLE_v07_*`。

- 双人图左 v06、右 v07，取景沿用 v06。`sword.png` 包含完整鞘尾。`mount.png` 以 10 倍显示 v06、新版隐藏左前臂与手套、新版完整姿势。隐藏只用于检查皮带挂点。
- 正面微侧静立，128 × 128，脚点 (64, 105)。单排 38 帧从左至右，按 `timing.json` 无限循环 7000 ms，第 14 帧闭眼。核对了全部帧的面孔、腰扣、靴底、剑柄、左手接触区与鞘尾。修补了披风掠过鞘尾时的一格漏底。两份 GIF 解码后帧时长和角色像素吻合。
- 按 v04 的 1280 × 720 机位复查了原版、v06、v07 与年轻骑士，另看 4 倍光影开关及灰度图。柄头让出胸甲正面，手套与鞘口可分辨。离线页核对了内嵌图像、时序与脚本语法，未在浏览器操作。未启动游戏，未改 v06、正式帧表、图鉴或运行资源。

## v06 头肩、左腿与佩剑侧挂

首帧可见范围仍为 53 × 86 px。沿用 v05 的上身比例、右腿、右手和轻扶剑鞘的手势。参考[角色规范](../../../../../requirements/08_characters/nywm_CharacterArt.md)的左右方位及[像素装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 W01、B01、F02。F02 只参照金属分面，沿用原有靴型和装束。

- 头盔与面部整体向画面右侧平移 3 格。首帧两瞳中点从 x=59.5 到 x=62.5，腰扣中心仍为 x=63。保留微侧朝向、鼻梁、眼神和胡茬。
- 本人左腿在画面右侧。膝中心由 (70, 82) 调至 (70, 81)，踝收至 x=71，靴底从 y=103 提到 y=102。重画护膝、胫甲亮边和靴尖，使膝、踝、脚尖朝向一致。两靴地影按各版脚位重排。
- 佩剑挂在左胯。试过较直的挂法，鞘尾和披风容易重叠。保留斜向后方的鞘身，按同一条轴线绘制柄头、缠带和鞘尾。缩短护手可见部分，远端被前臂遮住，左手仍搭在鞘口下方。按 W01 试用暗红缠柄与旧金色护手，保留棕皮剑鞘和冷色尾铁。

从根目录运行 `node source-assets/art/characters/player/xix/source/idle-v06.cjs`。备好 v05 的首帧、帧表、时序和背景，以及[小院 v02](../../../scenes/common/scene_sample/README.md)的环境图。用[绘制脚本](./source/idle-v06.cjs)加 `--first` 可先出首帧与合看图。完整导出使用 [GIF 编码器](./source/gif-v03.cjs)和[离线页脚本](./source/view-v06.cjs)，写入本组 `drafts/CHR_XIX_IDLE_v06_*`。

- 双人对照左 v05、右 v06。沿用 v05 文件尾名与倍率。新增 `head.png`、`sword.png` 为首帧 10 倍特写。`preview.html` 可切换全身、头肩、佩剑、腿脚和腰扣中线。
- 正面微侧。单排 38 帧从左到右，每格 128 × 128，脚点 (64, 105)。按 `timing.json` 循环 7000 ms。第 14 帧闭眼 120 ms。复查了全部帧，头脸和半盔对齐原版后像素一致，腰扣、双靴及左手接触区 x=74–82、y=68–75 稳定。修补了风吹披风经过剑鞘时的单格漏底。
- 已在 `scene.png` 按 1280 × 720、1 倍查看原版、v05、v06 和年轻骑士。取景、脚点和 4 倍对照沿用下方 v04 的记录。比对 `plain.png`、`detail.png` 和 `gray.png` 后，靴底落地，左手与侧挂位置可辨。两份 GIF 解码后时长和角色像素吻合。核对了离线页内嵌图像、时序与脚本语法，未在浏览器操作。未启动游戏，未改 v05、现用图鉴、运行资源、其他造型或动作。

## v05 调整身高与落脚

首帧从 83 px 调到 86 px，增加的 3 格放在腿部。沿用 v04 的上身、装备和轻扶剑鞘动作。本人右腿在画面左侧，膝和踝从 x=53 收到 x=56，靴尖转向前方。左膝稍松，左靴在后。两靴底从相差 3 格改为 1 格，落在 y=104 和 y=103。护腿与靴面按原版铁片、皮革分面和[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 B01、F02 重新落笔，地影随脚位调整。

备好 v04 及小院 v02 后，从根目录运行 `node source-assets/art/characters/player/xix/source/idle-v05.cjs`。[绘制脚本](./source/idle-v05.cjs)可加 `--first` 先出首帧及合看图。完整导出复用 [GIF 编码器](./source/gif-v03.cjs)，由[预览脚本](./source/view-v05.cjs)打包单页。仅写入本组 `drafts/CHR_XIX_IDLE_v05_*`。

- 沿用 v04 的文件尾名、倍率、取景与脚点。双人图左 v04，右 v05。四人合看从左到右依次是原版、v04、v05、年轻骑士。新增 `legs.png` 为 8 倍腿部对照，`preview.html` 可切换腿部特写。
- 正面微侧静立，128 × 128，脚点 (64, 105)。单排 38 帧从左到右，按 `timing.json` 循环 7000 ms，第 14 帧闭眼。扶鞘接触区 x=74–82、y=68–75。
- 已核对 1 倍庭院、放大局部、无光影和灰度图。新站姿靠右腿支撑，右靴最外沿由 x=44 收至 x=50。已补右手套内侧的单格漏底。38 帧腰扣、扶鞘点和靴底固定，头脸、半盔对齐原版睁眼和闭眼后逐像素一致。两份 GIF 解码后帧时长、角色像素吻合。离线页核对内嵌图像、时序和脚本语法，未在浏览器操作。未启动游戏，未改原图鉴、工程资源、v04 或其他动作。

## v04 静立身形对照

以 v03 轻扶剑鞘为底稿，保留原版头脸和装备。脚点不动，首帧从盔顶到靴底由 79 px 增至 83 px。腰带上移 3 格，膝部上移 2 格，胸腰间多留 1 格。两肩各收 1 格，肘部向内收，重画腰身、护腿、靴尖和披风下摆。手套与剑鞘一起随腰带移动。沿用蓝灰半盔、领内斜针、日冠铜徽、棕色腰包、佩剑和暗红披风。出场依据、同组参考与配色见下方 v03 和 v01 记录。

在项目根目录运行 `node source-assets/art/characters/player/xix/source/idle-v04.cjs`。先备好 v03 和同一处小院的 v02 环境图。用 [v04 绘制脚本](./source/idle-v04.cjs) 加 `--first` 可单出首帧及合看图。完整导出时由 [GIF 编码器](./source/gif-v03.cjs)和[对照页脚本](./source/view-v04.cjs)生成动画和离线页。仅写入本组 `drafts/CHR_XIX_IDLE_v04_*`。

| 文件尾名 | 内容与定位 |
| --- | --- |
| `compare.gif`、`compare.png`、`proof.png` | 左 v03，右 v04，脚底对齐，最近邻 6 倍。前两份为 912 × 636 的同步循环和首帧，后一份为 840 × 600 的无投影对照 |
| `loop.gif`、`court.png`、`preview.html` | 单人庭院 5 倍循环，脚点 (80, 101)，背景取自 (682, 367) 起 160 × 120 格。离线页默认浅底并排，可换庭院、灰度、逐帧或调倍率。按 1、2 同位置切换，按 3 并排 |
| `first.png`、`strip.png`、`timing.json`、`keys.png` | 正面微侧，脚点 (64, 105)。单排 38 帧，每格 128 × 128，从左至右。整轮 7000 ms，时长沿用 v03，闭眼在第 14 帧。全程轻扶剑鞘，接触区 x=74–82、y=71–78 |
| `scene.png`、`detail.png`、`plain.png`、`gray.png` | 左起为原版、v03、v04、年轻骑士。1280 × 720 同屏图按 1 倍叠放，脚点从 (498, 468) 起每隔 90 格放一人。取 (452, 374) 起 366 × 110 格放大 4 倍比较光影开关。另排浅底灰度图 |

已核对原尺寸全身和放大图。两版的护膝、靴口间距不同，灰度下能从错步和扶鞘动作区分十九与双手扶剑的年轻骑士。修补了胸甲边缘及披风折角的单格透空。38 帧头脸与半盔对齐原版睁眼、闭眼帧后逐像素一致，腰扣、靴底和扶鞘点固定。两份 GIF 回读时长与角色像素一致。离线页核对内嵌图像、时序和脚本语法，未在浏览器操作。未启动游戏，未改行走、标志动作、其他造型、原帧表、图鉴、运行图集或 v03。

## v03 轻扶剑鞘

沿用 [人物志](../../../../../requirements/08_characters/nywm_charactersList.md#cast00)中十九的身份、装束与错步站姿。按用户选择改试 v02 的第三种手势。本人右手垂在腿侧，左手指节松搭在护手下方的棕色剑鞘上。沿用原版蓝灰半盔、胸甲、铜徽、领内浅斜针、旧披风、腰包、护腿、鞋靴和佩剑，补画原来被右臂遮挡的部位。手套参照[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 G01，护手和鞘尾保持原帧的冷色金属。

在项目根目录运行 `node source-assets/art/characters/player/xix/source/idle-v03.cjs`。使用 Node.js 24，依赖[小院 v02](../../../scenes/common/scene_sample/README.md)的本地环境图。[动画源稿](./source/idle-v03.cjs)在内存中取用原版角色绘制部件，按关键帧分别控制胸甲、肩甲、头、肘、腕、披风和手指。脚点与腰带固定。由 [GIF 编码器](./source/gif-v03.cjs)和[离线预览页脚本](./source/view-v03.cjs)生成审看文件。仅写入本组 `drafts/`，文件名统一以 `CHR_XIX_IDLE_v03_` 开头。

| 文件尾名 | 用途 |
| --- | --- |
| `loop.gif`、`plain.gif` | 庭院 800 × 600、浅色底 440 × 520。最近邻 5 倍，无限循环 |
| `preview.html` | 自包含播放页，支持原版并排、换底、调倍率、暂停、逐帧和拖动。原版第一行 12 帧按 3286 ms 原速播放 |
| `strip.png`、`timing.json` | 正面微侧静立，单排 38 帧从左到右，透明帧格 128 × 128，总宽 4864。脚点 (64, 105)，左手接触区 x=75–83、y=74–81 全程固定。每帧毫秒数见 durations。第 14 帧闭眼 120 ms，两次呼吸共 7000 ms。该帧数与时序仅用于预览 |
| `first.png`、`keys.png`、`proof.png`、`gray.png` | 首帧、逐帧排图、彩色和灰度并排。并排顺序为原版、轻扶剑鞘、年轻骑士 |
| `scene.png`、`detail.png`、`plain.png`、`court.png` | 1280 × 720 环境图中的脚点依次是 (588, 468)、(678, 468)、(768, 468)。取 (542, 374) 起 276 × 110 格放大四倍对照光影开关。单人预览另取 (682, 367) 起 160 × 120 格的背景，脚点 (80, 101) |

已核对全部 38 帧。按头部轮廓对齐后，睁眼和闭眼分别与原帧表第 1、10 帧逐像素一致。左手接触区、腰带扣和两只靴底稳定，披风与手套边缘的单格透空已修整。原尺寸可见左肘外弯，放大可分辨护手与指节。两份 GIF 解码后逐帧时长与角色像素吻合。离线页核对了内嵌图像、时序和脚本语法。未启动游戏，未改行走、其他造型、原帧表、图鉴或运行资源。

## v02 静立姿势草图

从左至右为原版、自然垂臂、左拇指勾腰带、左手轻扶剑鞘、双手背后。第三种进入 v03。佩剑挂在本人左胯，剑鞘角度随手臂调整。只看双手、肩肘和站距，未调整人物志、行走或其他动作。

- **速写**　`drafts/CHR_XIX_IDLE_v02_sketch.png`，1774 × 887。内置 imagegen 依据 v01 对照图最左列及 xix 原帧绘制，[完整提示词](./source/pose-v02-prompt.txt)保留输入顺序与限制。上排看全身，下排看手部，第四种补背视。速写仅指示动作，五官与比例以像素图为准。
- **像素小样**　在根目录依次运行 `node source-assets/art/characters/player/xix/source/pose-v02.cjs` 和 `& ./source-assets/art/characters/player/xix/source/pose-v02.ps1`。[姿势源稿](./source/pose-v02.cjs)读取原版首格，并在内存中复用角色绘制函数，调整臂甲、手、佩剑遮挡、躯干偏移和脚位。[排版脚本](./source/pose-v02.ps1)给 5 倍对照图加标签，输出 `drafts/CHR_XIX_IDLE_v02_pixels.png`，1600 × 552。原版头脸随重心平移，逐行比对了原格 x=49–74、y=26–49 的像素。
- **离线合看**　沿用[仓前小院 v02](../../../scenes/common/scene_sample/README.md)本地环境图。文件名前缀为 `drafts/CHR_XIX_IDLE_v02_`。`scene.png` 以 1280 × 720、1 倍显示，脚点从 (560, 490) 起水平间隔 80 px。`scene_3x.png` 与 `plain.png` 比较同一局部有无环境效果和地影，起点 (513, 387)，425 × 124，放大 3 倍。第一种与第三种在原尺寸主要靠左肘轮廓辨别，第二种手套和剑柄仍靠得近，选定后再细化。未导出正式帧表或启动游戏。

## v01 制作依据

- 按[人物志](../../../../../requirements/08_characters/nywm_charactersList.md#cast00)、[序章第八场](../../../../../requirements/01_story/chapter00/nywm_Chapter00_Prologue.md)、[角色规范](../../../../../requirements/08_characters/nywm_CharacterArt.md)和[同屏像素精度](../../../../../requirements/00_art/nywm_ArtGeneration.md#同屏像素精度)制作。保留成年守夜人的平眉、直鼻、胡茬、旧披风领内的浅色斜针和制式铜徽。没有个人纹章。
- 依照[出发装束](../../../../../requirements/06_items/nywm_OrganizationLoadouts.md#start)及[像素装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)，H01 取活动面甲，B01 取肩甲分片，G01、F01 取皮革，C01 取暗红色阶与破边，A01 取铜色日芒，W01 取红缠柄、金属护手。右手跨身搭在左胯剑柄上，左手收布头。
- [素材清单](../../../../nywm_ArtManifest.md)登记 `CHR_XIX_IDLE` 全身静立及 `CHR_XIX_FACE` 同帧裁片。以原版 128 × 128 帧格、脚点 (64, 105)、可见高度 79 px 为对照。左上为原点，向右、向下为正。机位参照[场景规范第二、三章](../../../../../requirements/03_scenes/nywm_SceneDesign.md#像素精度)。制作 v01 时，[场景标准样图](../../../../../requirements/00_art/nywm_ArtGeneration.md#场景标准样图)尚未定稿。

## v01 制作步骤

在项目根目录用 Node.js 24 和 PowerShell 7（Windows） 运行，输出均在本组 `drafts/`。候选图保留在本地，可从源稿重新导出。

1. `node source-assets/art/characters/player/xix/source/figures.cjs`。在[全身源稿](./source/figures.cjs)中用[整数像素笔](../../../../../tools/characters/pixels.js)按披风、腿足、躯干、手臂与佩剑、领口和头部的顺序绘制。在[面部源稿](./source/heads.cjs)上逐行绘制眉眼、鼻梁、鬓发和下颌。按原网格裁出面部，保留硬边、透明留白。
2. `& ./source-assets/art/characters/player/xix/source/board.ps1`。用[对照页脚本](./source/board.ps1)读取原版左上第一帧及上述六张 PNG，按最近邻放大全身 5 倍、面部 10 倍。使用系统字体微软雅黑。输出 `CHR_XIX_IDLE_v01_compare.png`，1600 × 1056。文字与地影只在对照页中显示。
3. `node source-assets/art/characters/player/xix/source/context.cjs`。[合看脚本](./source/context.cjs)从[仓前小院 v02](../../../scenes/common/scene_sample/README.md)读取无人背景和关闭效果的环境图，另读原版、三张全身 PNG 和[年轻骑士](../../../../../requirements/08_characters/sprites/boy.png)。缺少本地背景时先按小院记录生成 v02 环境。此步与主对照页相互独立。

## v01 交付规格与取舍

全身文件名为 `CHR_XIX_IDLE_v01_{a,b,c}.png`，各一格 128 × 128。面部文件名为 `CHR_XIX_FACE_v01_{a,b,c}.png`，各 36 × 32，仅供对照。下表中握点为右手中心。三版发色、眉眼、肩宽、立姿和披风开合均为本轮试画。

| 方案 | 可见范围 | 握点 | 面部裁片左上角 | 轮廓和表情 |
| --- | --- | --- | --- | --- |
| A 沉默的守夜人 | 62 × 81 | (66, 68) | (44, 22) | 侧望，长下颌，披风搭过一侧肩甲，衣摆向另一侧展开 |
| B 久经沙场的骑士 | 70 × 79 | (67, 70) | (46, 22) | 平视，厚眉、方颌、较深胡茬，肩背宽，双脚站开，佩剑角度较平 |
| C 仍怀希望的骑士 | 54 × 80 | (69, 66) | (48, 22) | 盔下露深褐短发，眼神柔和，嘴角略抬，左脚在前，披风垂向身后 |

## v01 离线复查

- 同屏图 `CHR_XIX_IDLE_v01_scene.png` 为 1280 × 720，正向约 60° 高位斜俯视。左起原版、A、B、C，脚点横坐标依次为 600、686、772、858，纵坐标均为 490。人物按 1 格对应 1 px 叠入。对照 `CHR_XIX_IDLE_v01_plain.png`，关闭环境效果与地影后仍能分清靴底和剑鞘。恢复后靴子各自接地。取 (537, 380) 起 384 × 144 格，最近邻放大 4 倍得到 `CHR_XIX_IDLE_v01_scene_4x.png`。
- `CHR_XIX_IDLE_v01_gray.png` 在最右另列年轻骑士。全身 4 倍、头部 8 倍。调整了 A 被剑鞘遮住的披风，修正 B 肘部转折、盔侧和布边透空，加亮 C 手腕的皮边。灰度下能从肩线、披风和站距区分。三个透明单格的透明度均仅有 0、255，面部与对应全身区域逐像素一致。
- 三版均未定稿、未接入，仅制作静立单帧。没有导出动作、受伤或离渡造型。未启动游戏，未验证运行效果。原角色帧表、离线角色图鉴和圣所角色图集的文件哈希与制图前一致。
