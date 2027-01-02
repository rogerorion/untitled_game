# 地图、路线与视线

**检索词** 全境图、阿尔登、北境七堡、双链河、王城、南渠、教区圣所、南堤、荒村、枯圣林、旧渡口、上游纤道、西山山堡、南渡口、现用地图、历史地图、地图预览图、地图实装素材、地表底图、物件图集、current、history

## 读图顺序

[地图设计](../../../requirements/02_maps/nywm_MapDesign.md)第十一节含原图复用要求。章节正文确定事件、时序与相对位置。用总览认方向，详图排入口、遮挡与通行，距离和占地只作示意。详图可表现单一时刻，出现某件物品不能证明全章都能看见。涉及剧情先按[故事专题](01_story.md)回读。制作时再查[场景规范](../../../requirements/03_scenes/nywm_SceneDesign.md)和[美术规范](../../../requirements/00_art/nywm_ArtGeneration.md)。

**区分交付阶段。** `current/` 收录设计预览图。仅改预览图无需导出游戏资源。按[地图实装素材交付](../../../requirements/02_maps/nywm_MapDesign.md#地图实装素材交付)要求，实装时须按可游玩区域另交工程可直接使用的地表底图、透明物件图集或单件图及配套地图数据，保留源文件并核对导入引用、裁切、摆放、碰撞与寻路。按[场景第四章](../../../requirements/03_scenes/nywm_SceneDesign.md#门窗与家具的起稿尺度)用十九校准比例，换实际登场人物复核门窗、家具与沿路动作空间。地面通行另按脚底和障碍占地核对。

| 查阅对象 | 当前依据 | 关键限制 |
| --- | --- | --- |
| 王国、序章 | [全境图 V3](../../../requirements/02_maps/world/current/alden-year7-v3.png) · [序章路线](../../../requirements/02_maps/nywm_MapDesign.md#prologue-route) · [剧本](../../../requirements/01_story/chapter00/nywm_Chapter00_Prologue.md) | 上北下南。北境七堡为地名。双链河穿王城，分水闸在城南。荒村与十九故乡分开，三桥商盟桥址与国界待定。序章为演出，征粮村未具名。 |
| 第一章 | [区域总览](../../../requirements/02_maps/chapter01/current/00-区域总览.png) · [剧本](../../../requirements/01_story/chapter01/nywm_Chapter01.md) | [南方圣所](../../../requirements/02_maps/chapter01/current/01-圣所.png)出院南行，到[南堤](../../../requirements/02_maps/chapter01/current/02-南堤.png)才折向西。十九走干路，由东口入[荒村](../../../requirements/02_maps/chapter01/current/03-荒村.png)。先闻车响，经晾场与仓间才见车尾。 |
| 第二章村内 | [荒村夜景](../../../requirements/02_maps/chapter02/current/01-荒村夜景.png) · [剧本](../../../requirements/01_story/chapter02/nywm_Chapter02.md) | 复用第一章布局，保留西栅开启与小鞋一仰一扣。搬运走仓前宽街，右仓安放四人。两处暖光示意一盏灯的先后位置。 |
| 第二章村外 | [连续地图总览](../../../requirements/02_maps/chapter02/current/00-连续地图总览.png) · [坡顶岔路](../../../requirements/02_maps/chapter02/current/02-坡顶岔路.png) · [枯圣林平地](../../../requirements/02_maps/chapter02/current/03-枯圣林平地.png) · [旧渡口与上游纤道](../../../requirements/02_maps/chapter02/current/04-旧渡口与上游纤道.png) | 出西栅到纤道尽头连续步行。车辙往南，人沿北路进林。三招后先听橹再见水。下坡先到宽阶，再上栈桥回望船棚，纤道首弯前可同岸告别。 |
| 第三章 | [山堡文字布局](../../../requirements/02_maps/nywm_MapDesign.md#fortress) · [方楼](../../../requirements/02_maps/nywm_MapDesign.md#fortress-tower) · [渡口回访](../../../requirements/02_maps/nywm_MapDesign.md#ferry-return) · [剧本](../../../requirements/01_story/chapter03/nywm_Chapter03.md) | 已绘范围止于第二章上游纤道。进堡、留宿、次日下山。回到旧渡口的同一级石阶，改为两条船。南渡口只由前船船家指出，场地留给第四章。 |

## 旧稿能回答什么

- 当前布局以 `current/` 和正文为准。[旧渡口 V1](../../../requirements/02_maps/chapter02/history/v01/old-ferry-v1.png)可按第九节局部参考水下剑群。初到时靠反光与雾隐藏，走到左湾栈桥才逐渐显露。距离和初见视野仍用现用详图。
- [全境 V2](../../../requirements/02_maps/world/history/v02/alden-year7-v2.png)、[荒村扩展](../../../requirements/02_maps/chapter01/history/v01/village-expanded.png)、[染坊屋顶](../../../requirements/02_maps/chapter01/history/v01/dyeworks-roof.png)、[第二章总览 V1](../../../requirements/02_maps/chapter02/history/v01/region-overview-v1.png)用于追溯。别把布市、井台、钟棚、北仓解锁或旧染坊揭顶示例带入现行路线。

**改动复查。** 路形变了，先核对进出、回访和镜头，再查[场景专题](03_scenes.md)的碰撞、寻路与遮挡。地标相似时对照[南方圣所](../entities/locations/南方圣所.md)与[王城](../entities/locations/王城.md)、[南堤](../entities/locations/南堤.md)与[分水闸](../entities/locations/分水闸.md)、[旧渡口](../entities/locations/旧渡口.md)与[南渡口](../entities/locations/南渡口.md)及[南渠故乡](../entities/locations/南渠故乡.md)。
