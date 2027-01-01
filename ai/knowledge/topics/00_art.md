# 美术生成、返修与实装

**检索词** 全项目美术、像素、插画、光照、材质、装备图鉴、透明图标、采样、UI、对话头像、场景底图、提梁油灯

所有美术任务按[项目总规范](../../../nywm_prj.md)完成相应必读，再按[全项目美术生成规范](../../../requirements/00_art/nywm_ArtGeneration.md)第一至三节确定画法。具体尺寸和验收条件取各专项最新规定。样图说明用途，旧素材只说明当时的制作方式。

## 先确定交付物

| 场合 | 画法和保留项 | 到哪里核对 |
| --- | --- | --- |
| 可操作场景、场内演出、常规头像 | 精细像素。推近镜头或暂时停操仍用场内画法。按实显大小保证轮廓、手势和视线可读 | [角色规范](../../../requirements/08_characters/nywm_CharacterArt.md)一至四节、[角色与演出](08_characters.md) |
| 物品、护甲、换装 | 先打开[定稿像素装备图鉴](../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)，以同类物件对照阶梯外沿、成块明暗和材质。单件图标用透明 64 × 64 画布、左上光。穿戴和落地后保留识别点，按现场光、握点及比例重画 | [装备美术](../../../requirements/06_items/nywm_EquipmentArt.md)第一至四节。无 Pixel 后缀的旧图鉴只供追溯 |
| 地图与场景 | [地图设计](../../../requirements/02_maps/nywm_MapDesign.md)正文管路线、通行与视线。现用总览定方向，详图排局部。修订设计图需附对应原图，总览保留地名，地点详图无人、无标记。可玩底图须补全遮挡下的地表，人物与可动件分层 | [场景设计](../../../requirements/03_scenes/nywm_SceneDesign.md)第二、六章核尺度、排序、阻挡与交互 |
| 标题与独立插画 | 可精绘背景。人物、地标、材质和天色要与像素画衔接。题字、文案与快捷键独立，按钮仍用精细像素。换章保留独立章号、章名 | [全项目规范](../../../requirements/00_art/nywm_ArtGeneration.md)第一、五节的圣所参照与采样要求 |
| 界面与反馈 | 标签和角标分层，框形、图标等补足颜色提示。重要选项初始等权未选，焦点、选择与确认分开。战斗特效不能挡住下一招 | [对话](../../../requirements/04_dialogue/nywm_DialogueSystem.md)第二、七节、[战斗](../../../requirements/05_combat/nywm_FightSystem.md)第八节、[行囊](../../../requirements/06_items/nywm_ItemSystem.md#bag)、[成长](../../../requirements/07_growth/nywm_GrowthSystem.md#save) |

## 判断当前画面能出现什么

- 查[大纲](../../../requirements/01_story/overview/nywm_Story.md)、[章节规范](../../../requirements/01_story/overview/nywm_ChapterStoryDesign.md)和该章正文，按角色当时所知决定标记、姓名与秘密。按[交接表](../../../requirements/06_items/nywm_CharacterItems.md#nineteen)核实眼前的持有人，常规配装无法代替实物交接。
- 例见[荒村夜景](../../../requirements/02_maps/chapter02/current/01-荒村夜景.png)和[第二章](../../../requirements/01_story/chapter02/nywm_Chapter02.md)前两场。两处暖光表示同一盏 [T01](../../../requirements/06_items/nywm_ItemCatalog.md#t01) 在不同时刻的位置。人拿走灯后，原处的光和投影也要撤去。灯熄灭时灯身仍在。

## 交付与复查

1. 按全项目规范第四节记录章节、路线、时段、参考图各取什么、允许改动部位、源尺寸、实显比例、脚点或握点、状态和应当留空的位置。先合看一件或一帧，候选稿另存。
2. 区分规则帧表与散件图集。前者按固定格连续读取，后者用打包器给出的矩形。像素和需线性缩放的插画分纹理。庭院源图在 `source-assets/art/sanctuary/court.png`，圣所导出会覆盖运行副本。
3. 在 1280 × 720 基准区复查人物、亮边、道路、中文长句和提示。核对切换前后装束、伤侧、手中物及遮挡。按各专项分别记录实际审看和未验证部分，测试遵循总规范。接入游戏时再按[工程开发规范](../../../nywm_Engineering.md)核对资源、引用与验收项。
