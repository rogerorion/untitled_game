# 《来年无我》美术源素材库

[素材清单](./nywm_ArtManifest.md) · [设计参考索引](./nywm_ArtManifest.md#设计参考) · [制作记录模板](./templates/asset/README.md) · [圣所庭院实例](./art/sanctuary/README.md) · [美术生成规范](../requirements/00_art/nywm_ArtGeneration.md) · [工程首页](../README.md)

**找图先查清单，改图先找源稿。** [策划索引](../requirements/README.md)指向设计依据、现用地图和审看图鉴。这里保存新素材的制作过程和定稿。游戏读取 `assets/` 中已接入的资源。定稿后可以停在「待接入」，不用为了归档而运行导出工具。

## 从参考图查到交付物

| 手里的资料 | 查什么 |
| --- | --- |
| 地图、装备图鉴 | 查[地图版本](./nywm_ArtManifest.md#地图预览与场景)或[装备基准](./nywm_ArtManifest.md#装备图鉴)，在记录里写明借鉴的布局、比例或配色。可玩底图、单件图标等另用素材编号登记 |
| 角色帧表 | 从[角色索引](./nywm_ArtManifest.md#角色图鉴与帧表)按原标识找文件，再查[圣所对照表](./nywm_ArtManifest.md#圣所帧表对照)确认是否参与拼接及对应行号 |
| 剧情、人物关系和成长图 | 查[图源与生成工具](./nywm_ArtManifest.md#剧情与成长)。只更新配套图时，保留原目录并核对引用，不增加工程素材行 |

资料换版时，在清单的设计参考分组更新原图链接和适用范围。发生实际接入时，补上交付物编号和引用依据，并从工程分组链接回相应设计参考。多项素材共用同一依据时，可在组首集中说明。

## 新素材放哪里

以下目录均相对 [art/](./art/)。按主要用途选一个位置。同一素材跨章节复用时，在记录里列出使用位置，保留一份源稿。

| 类型 | 存放位置 | 归类示例 |
| --- | --- | --- |
| 角色 | [主角](./art/characters/player/) · [NPC](./art/characters/npc/) · [敌人](./art/characters/enemies/) | 按角色和造型归组，全身、头像、动作分别登记 |
| 场景 | [通用](./art/scenes/common/) · [序章](./art/scenes/chapter00/) · [第一章](./art/scenes/chapter01/) · [第二章](./art/scenes/chapter02/) · [第三章](./art/scenes/chapter03/) | 通用树木、门窗放 `common/`，专用地表和遮挡层按章节、地点归组 |
| 道具 | [材料](./art/items/materials/) · [消耗品](./art/items/consumables/) · [证物](./art/items/evidence/) | 单件图标和场内实物各自保留物品编号 |
| 装备 | [武器](./art/equipment/weapons/) · [护甲](./art/equipment/armor/) · [盾牌](./art/equipment/shields/) · [穿戴部件](./art/equipment/wearable/) | 图标按装备类别归档，换装用的部件放 `wearable/` |
| 界面 | [通用](./art/ui/common/) · [标题](./art/ui/title/) · [对话](./art/ui/dialogue/) · [行囊](./art/ui/inventory/) | 各页面共用的控件放 `common/`，页面专属图按功能归组 |
| 其他 | [特效](./art/effects/) · [独立插画](./art/illustrations/) · [字体与美术字](./art/fonts/) | 有使用限制的字体或外部素材在记录中注明来源和授权范围 |

[圣所庭院](./art/sanctuary/)沿用现有路径。代码绘制的图片以清单列出的脚本为制作入口。离线角色帧表继续由[角色工具](../tools/characters/build.cjs)写入[图鉴目录](../requirements/08_characters/sprites/)，不在这里再存一套。

## 从立项到接入

1. **登记用途。** 先按物品编号、角色标识或地点查重。在[清单](./nywm_ArtManifest.md)对应分组新增一行，填编号、用途、制作和接入状态。一个能单独替换的交付物占一行。多帧共用一张帧表时，在制作记录中列行列和时长。
2. **建组并留存依据。** 将 [templates/asset/](./templates/asset/) 整个复制到分类目录下，以英文小写和下划线给对象命名。填写其中的 `README.md`，从清单链接到该记录。简单图标可按同类共用一组目录和一份记录，用编号区分。
3. **生成与返修。** 在 `drafts/` 保留候选图，把可编辑源文件放在 `source/`。每轮记下提示词、参考图各自的用途和允许改动的范围。按[交稿检查](../requirements/00_art/nywm_ArtGeneration.md#五交稿前合看与核对)合看后记录采用、退回或待确认的原因。
4. **确认定稿。** 将采用的交付文件放入 `final/`，在记录中标明采用的候选、版本、尺寸及定位点，更新清单。补画新版时保留原定稿，直到新版本获确认。重要旧稿可另存到组内 `history/vNN/`。
5. **单独跟踪接入。** 明确要求接入时，再按[工程开发规范](../nywm_Engineering.md#资源更新)处理。登记实际工程路径、版本、预制体节点或加载脚本。新版制作中若游戏仍用旧版，两处版本分开写。没有运行验证时只记录已查到的引用。

## 编号和文件名

编号由大写英文及数字组成，用下划线分隔类别、对象与用途。章节独占素材加 `CH00`、`CH01` 等，共用素材省略章号。类别使用 `CHR`、`SC`、`ITEM`、`EQ`、`UI`、`FX`、`ILL`、`FONT`。沿用[物品库](../requirements/06_items/nywm_ItemCatalog.md)的编号和[角色帧表](../requirements/08_characters/sprites/index.json)的标识。编号随素材保留，版本单独记录。

[荒村地形由第一、二章共用](../requirements/02_maps/nywm_MapDesign.md#地图实装素材交付)，适合放在 `scenes/common/`。下图只示范其中一张底图的命名。实装该区域时还需交付透明物件和配套地图数据。

```text
art/scenes/common/village/
├── README.md                            生成依据、决策及接入记录
├── drafts/SC_VILLAGE_GROUND_v02_a.png
├── drafts/SC_VILLAGE_GROUND_v02_b.png
├── source/SC_VILLAGE_GROUND_v02.aseprite
└── final/SC_VILLAGE_GROUND.png
```

首轮为 `v01`，返修递增，同轮方案用 `_a`、`_b` 区分。定稿文件名保持稳定，版本写入清单和记录。已有导出脚本依赖的文件名、目录和大小写保持原样。仅有一份无损定稿时可直接把它作为源稿，不必复制到 `source/`。

## 版本管理

- 知识库在每次查询时自动检查清单和各组的 `README.md`。在项目根目录用 `node tools/knowledge/kb.cjs status` 查看变化与漏登记录，用 `node tools/knowledge/kb.cjs find SC_CH01_SANCTUARY_COURT` 按编号查清单和制作记录。同路径换图时请更新文档中的版本。详见[知识库追踪范围](../tools/knowledge/README.md#源素材文档)。
- 随项目保存清单、制作记录、获准入库的可编辑源文件、定稿及有保留价值的历史稿。第三方原件按授权范围存放。
- [本目录的忽略规则](./.gitignore)只对 `art/` 下的候选稿和临时输出生效。需要跨设备保留的候选稿应先备份，或将选中的版本移入 `history/`。清单和记录不要只链接本机忽略的文件。
- 空分类里的 `.gitkeep` 用于保留目录。临时导出放在组内 `temp/`。请勿在本库复制 Creator 的 `.meta`。
