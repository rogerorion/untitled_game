# 十九 · 静立、四向行走与姿势草图

**正面静立 v14、四向行走 v05 已定稿并接入圣所。** 本组对应序章点名时尚未受伤的成年十九 `xix`。面甲打开，左手轻扶剑鞘。受伤、离渡和跪守等造型及演出另用各自的素材。

## 正式素材与导出

每格 128 × 128，脚点 (64, 105)，行列从 0 起算。参考[角色美术规范](../../../../../requirements/08_characters/nywm_CharacterArt.md)与[像素装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)。

- [静立母版](./final/CHR_XIX_IDLE.png)与[时序](./final/CHR_XIX_IDLE.json)取自 v14。单排 38 帧，4864 × 128，首帧高 92 px，循环 7000 ms。
- [行走母版](./final/CHR_XIX_WALK.png)、[方向和时序](./final/CHR_XIX_WALK.json)及[站定帧](./final/CHR_XIX_STOPS.png)逐文件取自 [v05](#四向行走定稿-v05)。母版 1536 × 512，正面、向左、向右、背面各一行。每向 12 帧，循环 990 ms。站定图 512 × 128，四格沿用同一顺序。正面停下回到 v14，其他朝向用对应站定格。
- 根目录运行 `npm --prefix tools run characters`。导出的[角色帧表](../../../../../requirements/08_characters/sprites/xix.png)为 1536 × 1024，静立用第 0、2、3、4 行，末行只取 2 格。行走用第 1、5、6、7 行。静立与行走的头像均从 (43, 5) 裁切 42 × 42。[图鉴](../../../../../requirements/08_characters/nywm_characters.html)选择十九的行走后可切换方向。
- 运行 `node tools/characters/relations.cjs` 同步关系图。再用 `npm --prefix tools run pack -- --sanctuary` 生成[人物图集](../../../../../assets/resources/sanctuary/cast.png)、[侧背图集](../../../../../assets/resources/sanctuary/travel.png)与[静立帧位和动作周期](../../../../../assets/resources/sanctuary/xix-idle.json)。取帧位置见[圣所帧表对照](../../../../nywm_ArtManifest.md#圣所帧表对照)。
- [圣所会话](../../../../../assets/script/chapter/sanctuary/SanctuarySession.ts)统一加载与释放，移动时累计步态时间。第 3 格起步，换向保持步相，第 0、6 格落脚发声。保留圣所的行进速度和过场时长，小院试稿里的每帧位移只供离线审看。
- 本轮直接用 Node 执行上述工具。图鉴 94 张内嵌帧表与输出一致，四章关系图无变化。游戏图集内 48 格行走、38 格静立和 3 格侧背站定与母版逐像素一致。对照换版前的 `cast.png`，除十九正面行走外其余 391 格未变。Creator 已导入，图集 UUID 保留，导入的两张 PNG 与导出文件一致。已核对离线页数据、脚本语法与资源引用，未操作图鉴界面或启动游戏，实际移动时的脚底接地和音画同步未验证。
- 换版前的[正面帧表](./history/pre-walk-v05/xix.png)和[侧背行走](./history/pre-walk-v05/travel.png)供 v01 对照。静立历次试稿仍从[更早的原帧表](./history/pre-v14/xix.png)取样。

## 四向行走定稿 v05

**`CHR_XIX_WALK` 已采用。** 从 [v04](#四向行走试稿-v04) 继续，只让左右侧面行走时的 C01 披风下摆多飘动一点。保留[定稿装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的暗红布色和破口。内褶先收，外角沿弧线扬起再落下，前后行程从 2 px 调至 5 px。沿用远臂、披风、近臂的顺序。

- 根目录运行 `node source-assets/art/characters/player/xix/source/walk-v05.cjs`。[侧面下摆与导出入口](./source/walk-v05.cjs)复用 [v04 披风](./source/walk-cloth-v04.cjs)，按每步 6 帧调整布角、内褶和亮边。仅输出 `drafts/CHR_XIX_WALK_v05_*`。帧表仍为正面、向左、向右、背面各 12 格，每格 128 × 128，脚点 (64, 105)，每轮 990 ms，第 1、7 帧落脚。
- `compare.gif` 左组向右、右组向左，组内左 v04、右 v05。`detail.gif` 为向右的 6 倍半速特写。`preview.html` 默认向右同步对照，可逐帧查看和试走。另附四向 `loop.gif` 与[小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)中的 `yard.gif`。
- 先在石阶前按 1 倍、4 倍合看十九原帧和两版侧面，再核对 1280 × 720 原色同屏、灰度与动图。与 v04 的 48 格原帧逐像素对齐，只有向左 x=80–96、向右 x=32–48 的下摆区域有差异，两侧均在 y=69–87 内。手臂遮挡复核无异常，站定帧表和时序文件与 v04 一致。核对了离线页脚本语法和 6 张内嵌图，未在浏览器实操或启动游戏。正式换版结果见[正式素材与导出](#正式素材与导出)。

## 四向行走试稿 v04

**`CHR_XIX_WALK` 历史试稿，留作离线对照。** 以 [v01](#四向行走试稿-v01) 的四向行走为底，保留身材、脸、步态、手臂与佩剑轨迹，只调整旧披风及其遮挡。按 [v03](#四向行走试稿-v03) 的处理固定手臂与披风的先后顺序。造型参照 [v14 静立](./final/CHR_XIX_IDLE.png)，暗红布色、领口和磨损参照[像素装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 C01。当前游戏、正式图鉴与角色规范均未改。

- [披风分层和褶皱](./source/walk-cloth-v04.cjs)按 v01 的落脚时点绘制。肩领贴甲，腰间折面、下摆和磨损的布角依次跟上。换腿时两侧布料分别抬起，侧面内褶先收，外角稍晚落下。正面保留手套和剑鞘在前。背面在双臂之间补暗衬，取消左肘外的布片和右手套跨帧换层。侧面以远臂、披风、近臂的顺序绘制。沿布面单独描边，沿用[短缝修整](./source/walk-seams.cjs)处理袖口和下摆交界。
- 根目录运行 `node source-assets/art/characters/player/xix/source/walk-v04.cjs`。[入口](./source/walk-v04.cjs)调用 [v01 的绘制与导出](./source/walk-v01.cjs)，在内存中重建对照帧。仅写入 `drafts/CHR_XIX_WALK_v04_*`。主帧表 `strip.png` 为 1536 × 512，正面、向左、向右、背面各一行，每格 128 × 128，脚点 (64, 105)。每行 12 帧循环 990 ms，第 1、7 帧右、左脚依次落地。`timing.json` 与 v01 相同。另存站定姿势、地面与投影，沿用第一版的起停和换向方式。
- [离线对照页](./source/walk-view-v01.cjs)导出 `preview.html`，默认左 v01、右 v04，背面同步。可切方向、调速、逐帧、看四向或在小院试走。`compare.gif` 左组背面、右组向左，各组按 v01、v04 排列。`loop.gif` 四向同看，`yard.gif` 在[小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)中按横向 4 px、纵向 2 px 每帧试走。
- 先在石阶前按 1 倍和 4 倍合看背面首帧、v01 与十九原帧，再查 `scene.png` 的 1280 × 720 同屏、`gray.png` 灰度和 `keys.png` 的全部 48 帧。按脚点对照 v01，差异集中在披风、露出的底层及交界。背面 12 帧及站定姿势逐像素核对 y=49–95 的披风外层，未见手套覆盖。左右侧面各 13 格核对近臂与远臂遮挡，向左第 2 帧腰后不再露出远侧手套。回绘 v01、v03 行走与各自原帧表一致。复查了三张动图的解码帧、页面脚本语法和 6 张内嵌图，未在浏览器实操或启动游戏。

## 四向行走试稿 v03

**`CHR_XIX_WALK` 历史试稿，留作离线对照。** 按本轮反馈，以 [v01](#四向行走试稿-v01) 的平稳感为参照，保留 [v02](#四向行走试稿-v02) 的落脚、起停和转向。重点看盔顶与肩线、背面手套和暗红布边。面甲、脸和身材对照 [v14 静立](./final/CHR_XIX_IDLE.png)，材质对照[定稿装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 H01、B01、C01、G01、W01 与 F02。未替换图鉴或游戏素材，未更新角色规范。

- [步态与背面分层](./source/walk-balance-v03.cjs)沿用 128 × 128 原生网格和脚点 (64, 105)。四向行走的头盔、胸甲与腰带同步下沉 1 px。头部横向固定，重心靠髋部向支撑腿偏 1 px 表现。背面披风下摆横移范围从 5 px 收到 2 px。收紧右臂摆幅，左手仍轻扶剑鞘。
- 背面原先在第 5→6、10→11 帧切换右手套与披风的先后顺序。改为先画双臂、剑和手套，再画重叠的布褶与披风主体。收回左臂外侧的布角，保留鞘尾。侧面按远侧手臂、披风、近侧手臂的顺序叠放，斜背转身保留近臂在前。补齐袖口、护手和布边交界的细小透空。
- 根目录运行 `node source-assets/art/characters/player/xix/source/walk-v03.cjs`。[生成入口](./source/walk-v03.cjs)调用[共用导出工具](./source/walk-study.cjs)，只写入 `drafts/CHR_XIX_WALK_v03_*`。行走帧表、过渡帧表、投影和时序布局同 v02。四向各 12 帧，990 ms 一轮，右、左脚在第 1、7 帧落地。横向每帧 4 px，纵向 2 px。
- `compare.gif` 从左至右为 v01、v02、v03，上排背面、下排正面。`loop.gif` 展示 v03 四向，`yard.gif` 和 `turn.gif` 展示[小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)中的移动与换向。[离线页](./source/walk-view-v02.cjs)导出 `preview.html`，默认三版背面同步，按方向切换或查看 v03 四向和小院试走。
- 已在石阶前按 1 倍与 4 倍合看背面首个落脚姿势，再核对 `scene.png` 的 1280 × 720 原色同屏、`gray.png`、`keys.png` 和 `angles.png`。逐帧比对背面行走、收步与站定的 25 格，y=40–94 的披风外层与合成图一致。正面行走与收步 24 格的盔面和五官按位移对齐后与 v14 一致。时序表与 v02 相同。复查了动图解码帧、离线页脚本语法和 7 张内嵌图，未在浏览器实操，未启动游戏。

## 四向行走试稿 v02

**`CHR_XIX_WALK` 历史试稿，留作离线对照。** 从 [v01](#四向行走试稿-v01) 继续，沿用[成年十九 v14](./final/CHR_XIX_IDLE.png)的身材、上掀面甲、斜针与左手扶鞘的习惯。装备仍对照[定稿图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)的 H01、B01、G01、F02、C01、W01。正式帧表、图鉴、游戏和规范未改。

- [正面](./source/walk-front-v02.cjs)降低抬膝高度，脚跟落下后逐步压平靴底，摆臂避开护膝。[侧面](./source/walk-side-v02.cjs)略前倾，落脚后腰胯先沉，胸甲晚一帧，盔顶只在第 13、14 像素行之间起伏。两靴在交错时错开前后与高度。近侧右腕的摆幅从 23 px 收到 18 px，重画过脚时的靴底。左手与鞘沿腰带挂点一起运动，侧面鞘尾抬高约 3–4 px，避开后脚。[背面](./source/walk-back-v02.cjs)让布褶从肩背向下传递，下摆晚于腰肩回落。
- [转向](./source/walk-turn-v02.cjs)采用四个斜向，每个朝向各画左脚和右脚承重两种姿势。转直角经过一个斜向，掉头经过两个斜向和中间的正面、背面或侧面。[动作衔接](./source/walk-motion-v02.cjs)按当前步态选用过渡姿势，起步先换重心，停下先收脚。斜向仅用于转身。
- 在根目录运行 `node source-assets/art/characters/player/xix/source/walk-v02.cjs`。输出到 `drafts/CHR_XIX_WALK_v02_*`。脚点 (64, 105)，单格 128 × 128。`strip.png` 为 1536 × 512，从上到下为正面、向左、向右、背面。每向 12 帧循环 990 ms，第 1、7 帧分别为右、左脚落地。`transitions.png` 为 1536 × 640，前四行与行走逐格对应，供起步和收步使用。末行前四格是站姿，余下八格是转向姿势，顺序见 `timing.json`。投影与人物分开。
- [离线页](./source/walk-view-v02.cjs)生成 `preview.html`，按方向对照站姿、v01 和 v02。小院可自动演示或用方向键、WASD 和屏幕按钮试走。`loop.gif` 四向同步，`compare.gif` 从左到右为正面 v01、v02 与向右 v01、v02。`yard.gif` 在[小院 v11](../../../scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png)内以 2 倍显示绕行动作，`turn.gif` 以 3 倍显示掉头和收步。横向每帧 4 px，纵向 2 px，仅作画面预览。
- 已将首个落脚姿势和旧稿、定稿在石阶前合看，再查 `scene.png` 的 1280 × 720 原色同屏、`gray.png` 灰度、`keys.png` 逐帧及 `angles.png` 转向图。对照收步与行走的正面头部，按盔顶和水平位移对齐后，面孔与头盔和 v14 一致。已检查导出动图的时长、落脚、护膝与手套间隙、鞘尾和转向衔接。离线页已核对内嵌图片与脚本语法，未在浏览器实操，未启动游戏。

## 四向行走试稿 v01

**`CHR_XIX_WALK` 历史试稿，留作离线对照。** 以[静立 v14](./final/CHR_XIX_IDLE.png)首帧的身材、开面盔和左手扶鞘姿势为准。原行走起步时会显矮，横走时正脸仍朝观众。这次先让支撑腿接住重量，肩腰随换步轻转，再让右臂反摆、披风下缘稍晚跟上。按[装备图鉴](../../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)对照 W01、H01、B01、G01、F02、C01 的形制与用色。当时的[正面行走](./history/pre-walk-v05/xix.png)和[侧背行走](./history/pre-walk-v05/travel.png)只供同尺度对比，未替换。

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
