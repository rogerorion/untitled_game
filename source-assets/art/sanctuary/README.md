# 圣所庭院底图

[工程素材登记](../../nywm_ArtManifest.md#圣所) · [设计参考与输入](../../nywm_ArtManifest.md#地图预览与场景) · [源素材管理](../../README.md) · [制作源图](./court.png) · [运行副本](../../../assets/resources/sanctuary/court.png)

## 制作依据

| 项目 | 已核对的信息 |
| --- | --- |
| 编号与用途 | `SC_CH01_SANCTUARY_COURT`，圣所场景的庭院底图 |
| 设计参照 | [圣所详图](../../../requirements/02_maps/chapter01/current/01-圣所.png)用于核对布局。[场景规范](../../../requirements/03_scenes/nywm_SceneDesign.md)第五、六章和[美术生成规范](../../../requirements/00_art/nywm_ArtGeneration.md)用于后续返修与交接 |
| 源稿与版本 | 现用母图为本目录的 `court.png`。原始提示词、生成参数、可编辑分层稿及最初的美术版号未记录 |
| 返修边界 | 维持现有画布和定位。人物、光效和交互点由场景另行处理。调整台阶、门廊或通路时，需复查遮挡、通行及交互位置 |

## 从源图到游戏

1. 原图与运行副本均为 1536 × 1024 像素。现有[导出脚本](../../../tools/art/sanctuary/pack.cjs)直接复制 `source-assets/art/sanctuary/court.png`。该路径固定，返修时可用组内 `drafts/` 与 `source/`，采用后仍以原路径交付。
2. [圣所预制体](../../../assets/Prefabs/map/sanctuary/Sanctuary.prefab)的 `Terrain` 节点通过 SpriteFrame 绑定运行副本。节点尺寸为 1536 × 1024，锚点为 (0.5, 0.5)。[舞台脚本](../../../assets/script/map/sanctuary/SanctuaryStage.ts)控制镜头和明暗，实际可见区域随镜头变化。
3. 本次建档对照了两份 PNG 的 SHA-256、运行图的 `.meta` 和预制体引用。两份图内容相同。没有重新导出、修改底图或启动游戏，未复验画面、碰撞和交互。

后续若新图已采用但还未接入，分别记录新源图版号与仍在使用的工程版本。授权更新工程时再按[资源更新步骤](../../../nywm_Engineering.md#资源更新)导出。仅替换运行副本会被下一次导出覆盖。
