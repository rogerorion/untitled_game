# 美术生成、返修与实装

**检索词** 全项目美术、像素、同屏像素精度、十九静立首帧、场景标准样图、像素整理、描边、色阶、颗粒、纹理密度、地图素材、插画、光照、材质、装备图鉴、透明图标、采样、UI、对话头像、场景底图、提梁油灯、素材清单、源素材、制作记录、候选稿、定稿版本、设计参考索引、实装素材、导出输入、圣所帧表对照、CHR_SANCTUARY_CAST、SC_CH01_SANCTUARY_COURT、AI 生成、局部返修、画面主次、参考图、取舍、同条件对照、细节打磨、形象优化、原色同屏、人物受光、仓前小院、SC_SCENE_SAMPLE

所有美术任务按[项目总规范](../../../nywm_prj.md)完成相应必读，再按[全项目美术生成规范](../../../requirements/00_art/nywm_ArtGeneration.md)第一至三节确定画法。具体尺寸和验收条件取各专项最新规定。样图说明用途，旧素材只说明当时的制作方式。

## 先确定交付物

| 场合 | 画法和保留项 | 到哪里核对 |
| --- | --- | --- |
| 可操作场景、场内演出、常规头像 | 精细像素。推近镜头或暂时停操仍用场内画法。按实显大小保证轮廓、手势和视线可读 | [角色规范](../../../requirements/08_characters/nywm_CharacterArt.md)一至四节、[角色与演出](08_characters.md) |
| 物品、护甲、换装 | 先打开[定稿像素装备图鉴](../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)，以同类物件对照阶梯外沿、成块明暗和材质。单件图标用透明 64 × 64 画布、左上光。穿戴和落地后保留识别点，按现场光、握点及比例重画 | [装备美术](../../../requirements/06_items/nywm_EquipmentArt.md)第一至四节。无 Pixel 后缀的旧图鉴只供追溯 |
| 地图与场景 | [地图设计](../../../requirements/02_maps/nywm_MapDesign.md)正文管路线、通行与视线。现用总览定方向，详图排局部。修订设计图需附对应原图，总览保留地名，地点详图无人、无标记。可玩底图须补全遮挡下的地表，人物与可动件分层 | [场景设计](../../../requirements/03_scenes/nywm_SceneDesign.md)第二至四章核人物与环境的尺度，第六至九章核排序、遮挡、阻挡与交互 |
| 标题与独立插画 | 可精绘背景。人物、地标、材质和天色要与像素画衔接。题字、文案与快捷键独立，按钮仍用精细像素。换章保留独立章号、章名 | [全项目规范](../../../requirements/00_art/nywm_ArtGeneration.md)第一、五节的圣所参照与采样要求 |
| 界面与反馈 | 标签和角标分层，框形、图标等补足颜色提示。重要选项初始等权未选，焦点、选择与确认分开。战斗特效不能挡住下一招 | [对话](../../../requirements/04_dialogue/nywm_DialogueSystem.md)第二、七节、[战斗](../../../requirements/05_combat/nywm_FightSystem.md)第八节、[行囊](../../../requirements/06_items/nywm_ItemSystem.md#bag)、[成长](../../../requirements/07_growth/nywm_GrowthSystem.md#save) |

## AI 生成与返修

按[画面主次](../../../requirements/00_art/nywm_ArtGeneration.md#画面主次与细节取舍)选适合目标素材的检查方法。按[返修要求](../../../requirements/00_art/nywm_ArtGeneration.md#ai-生成与局部返修)分清底稿、造型、结构和标注图各自的作用，写清重点、轻调与保留项。保留认可的形象，从指定底稿继续。按[同条件对照](../../../requirements/00_art/nywm_ArtGeneration.md#同条件对照与取舍)复查原尺寸、前后差异和关联部件，用户指定不变的区域要核对。用[仓前小院历版对照](../../../source-assets/art/scenes/common/scene_sample/README.md#从改稿看取舍)查改法，历史图只用于诊断。[从反馈到局部改稿](../../../requirements/00_art/nywm_ArtGeneration.md#从反馈到局部改稿)和[十九的改稿取舍](../../../source-assets/art/characters/player/xix/README.md#从十九的改稿看取舍)说明怎样先试轮廓与受力，保留认可版，只带回有效修正。

## 场内素材从试画到验收

1. 读[场景规范第二至四章](../../../requirements/03_scenes/nywm_SceneDesign.md#像素精度)，按[同屏像素精度](../../../requirements/00_art/nywm_ArtGeneration.md#同屏像素精度)以[十九静立首帧](../../../requirements/08_characters/sprites/xix.png)校准画风和精度。地图详图只定布局和地标。按美术规范第四节写生成要求，先试画局部。
2. [场景标准样图](../../../requirements/00_art/nywm_ArtGeneration.md#场景标准样图)已定稿为[仓前小院「雨后斜阳」v11](../../../source-assets/art/scenes/common/scene_sample/README.md)。生成场内素材时一并提供十九原帧、目标显示比例和[受光主图](../../../source-assets/art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE.png)。按 1280 × 720、1 倍对照环境与人物的比例、材质、细节主次和受光。[原色同屏](../../../source-assets/art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE_raw.png)使用护甲 v11 开盔首帧，主图脚点 (631, 494)。样图仅离线参考，换版须经用户明确确认。
3. 按[描边与色阶](../../../requirements/00_art/nywm_ArtGeneration.md#场内描边与色阶)起稿，高清草稿落到目标网格后做[像素整理](../../../requirements/00_art/nywm_ArtGeneration.md#场内素材的像素整理)。用真实原帧离线[合看](../../../requirements/00_art/nywm_ArtGeneration.md#场内素材合看)，先用十九校准，再换实际登场人物，核对穿戴后的高度、最宽处、动作伸展最远的帧和接触点。逐项检查退回条件。记录取景、倍率和复查结论，通过后再扩展。

## 判断当前画面能出现什么

- 查[大纲](../../../requirements/01_story/overview/nywm_Story.md)、[章节规范](../../../requirements/01_story/overview/nywm_ChapterStoryDesign.md)和该章正文，按角色当时所知决定标记、姓名与秘密。按[交接表](../../../requirements/06_items/nywm_CharacterItems.md#nineteen)核实眼前的持有人，常规配装无法代替实物交接。
- 例见[荒村夜景](../../../requirements/02_maps/chapter02/current/01-荒村夜景.png)和[第二章](../../../requirements/01_story/chapter02/nywm_Chapter02.md)前两场。两处暖光表示同一盏 [T01](../../../requirements/06_items/nywm_ItemCatalog.md#t01) 在不同时刻的位置。人拿走灯后，原处的光和投影也要撤去。灯熄灭时灯身仍在。

## 设计参考与实装素材

从[设计参考索引](../../../source-assets/nywm_ArtManifest.md#设计参考)按用途回查。按[归档规则](../../../requirements/00_art/nywm_ArtGeneration.md#记录设计资料与交付物的关系)区分参考版本、实际导出输入和已接入文件。

本专题自动跟踪素材清单、归档说明、模板和 `source-assets/art/` 下各素材组的 `README.md`。看到变动提醒时，按编号对照清单行与制作记录。例如，查圣所庭院底图可运行 `node tools/knowledge/kb.cjs find SC_CH01_SANCTUARY_COURT`。归档时补齐清单链接。同路径替换源图需同步记录版本，图像内容与实际接入情况另行核实。

- **布局与源图**　[地图预览与场景](../../../source-assets/nywm_ArtManifest.md#地图预览与场景)区分现用图和历史局部。圣所详图只定布局，`SC_CH01_SANCTUARY_COURT` 的实际输入见[庭院制作记录](../../../source-assets/art/sanctuary/README.md)。其余地点按[地图交付要求](../../../requirements/02_maps/nywm_MapDesign.md#地图实装素材交付)查底图、物件及数据，不能用旧地图文件名推定新版接入。
- **圣所分层试作**　[制作与导出记录](../../../source-assets/art/sanctuary/layers/README.md)中的 v02 以十九站姿和原色板为参照。用 `SC_CH01_SANCTUARY_GROUND` 查分层文件，用 `SC_CH01_SANCTUARY_TERRAIN` 查兼容底图。两者待审，原庭院仍在用。审看页中的十九和桌面文具来自工程帧表。
- **帧表与图集**　按[帧表索引](../../../requirements/08_characters/sprites/index.json)查造型，再按[圣所导出工具](../../../tools/art/sanctuary/pack.cjs)的 `cast` 顺序核对[对应行号](../../../source-assets/nywm_ArtManifest.md#圣所帧表对照)。`CHR_SANCTUARY_CAST` 对应 `cast.png`，前 12 列的第 0–17 行取自 9 张基础帧表，第 18–30 行另绘。第 12 列从上到下接续十九静立的后 26 帧。十九护甲 v11 默认开盔，合盔保留在[角色图鉴](../../../requirements/08_characters/nywm_characters.html)和[母版](../../../source-assets/art/characters/player/xix/README.md)。`CHR_XIX_WALK` 正面用 `cast.png` 第 1 行，向左、向右、背面用 `travel.png` 第 0–2 行，第 12 列存各方向的站定帧。取帧和时序见[圣所帧表对照](../../../source-assets/nywm_ArtManifest.md#圣所帧表对照)。改行序时复查[舞台取帧](../../../assets/script/map/sanctuary/SanctuaryStage.ts)和[面板头像](../../../assets/script/ui/sanctuary/VigilPanel.ts)。圣所特殊演出另查[人物分层](../../../tools/art/sanctuary/xix.cjs)，旧旅程另查[专属图集](../../../source-assets/nywm_ArtManifest.md#共享图集)。旧版 `knight` 仍给其他角色使用。
- **离线资料**　[剧情与成长图](../../../source-assets/nywm_ArtManifest.md#剧情与成长)用于设计对照。[关系图工具](../../../tools/characters/relations.cjs)读取离线 HTML 中的图像，不能据此判定角色已经接入。[装备图鉴](../../../source-assets/nywm_ArtManifest.md#装备图鉴)决定图标画法，场内实物对照形制与材质配色。单件按物品编号另查交付记录。

## 交付与复查

按[美术规范第六节](../../../requirements/00_art/nywm_ArtGeneration.md#六素材归档与接入)先查[素材清单](../../../source-assets/nywm_ArtManifest.md)，在[源素材库](../../../source-assets/README.md)归档。按[模板](../../../source-assets/templates/asset/README.md)保存实际提示词或绘制步骤、参考图、迭代取舍和版本。归档时分开登记制作和接入进度，工程仍在使用旧图时保留旧版号。静态引用不代表运行验收通过。

1. 按全项目规范第四节记录章节、路线、时段、参考图各取什么、允许改动部位、源尺寸、实显比例、脚点或握点、状态和应当留空的位置。扩框时在[记录模板](../../../source-assets/templates/asset/README.md#交付规格)写明新旧帧格、脚点、头像裁切与动作净空。先合看一件或一帧，候选稿另存。
2. 区分规则帧表与散件图集。前者按各张帧表自己的帧格连续读取，后者用打包器给出的矩形。像素和需线性缩放的插画分纹理。庭院源图在 `source-assets/art/sanctuary/court.png`，圣所导出会覆盖运行副本。按[资源更新](../../../nywm_Engineering.md#资源更新)选导出范围。全量导出还会重写旧旅程的十九静立与行走、出剑、倒地三张图。
3. 在 1280 × 720 基准区复查人物、亮边、道路、中文长句和提示。核对切换前后装束、伤侧、手中物及遮挡。按各专项分别记录实际审看和未验证部分，测试遵循总规范。接入游戏时再按[工程开发规范](../../../nywm_Engineering.md)核对资源、引用与验收项。
