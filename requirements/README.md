# 《来年无我》策划与设计索引

[工程首页](../README.md) · [项目开发规范](../untitled_prj.md) · [全项目美术生成规范](./00_art/untitled_ArtGeneration.md)

## 故事与章节

[故事大纲](./01_story/overview/untitled_Story.md) · [完整剧情流程图](./01_story/overview/untitled_Story.png) · [章节故事设计规范](./01_story/overview/untitled_ChapterStoryDesign.md)

| 章节 | 人物关系 | 地图 |
| --- | --- | --- |
| [序章《丰收祭》](./01_story/chapter00/untitled_Chapter00_Prologue.md) | [序章关系图](./01_story/chapter00/untitled_Chapter00_Prologue_Relations.png) | [序章路线](./02_maps/untitled_MapDesign.md#prologue-route) |
| [第一章《十九》](./01_story/chapter01/untitled_Chapter01.md) | [第一章关系图](./01_story/chapter01/untitled_Chapter01_Relations.png) | [区域总览](./02_maps/chapter01/current/00-区域总览.png) |
| [第二章《磨剑声》](./01_story/chapter02/untitled_Chapter02.md) | [第二章关系图](./01_story/chapter02/untitled_Chapter02_Relations.png) | [连续地图总览](./02_maps/chapter02/current/00-连续地图总览.png) |
| [第三章《无主之田》](./01_story/chapter03/untitled_Chapter03.md) | [第三章关系图](./01_story/chapter03/untitled_Chapter03_Relations.png) | [山堡布局](./02_maps/untitled_MapDesign.md#fortress) |

## 设计资料

| 专题 | 规范与参考 |
| --- | --- |
| 02 地图 | [地图设计](./02_maps/untitled_MapDesign.md) · [王国全境图](./02_maps/world/current/alden-year7-v3.png) · [第一章详图](./02_maps/chapter01/current/) · [第二章详图](./02_maps/chapter02/current/) |
| 03 场景 | [场景搭建设计](./03_scenes/untitled_SceneDesign.md) |
| 04 对话 | [对话系统](./04_dialogue/untitled_DialogueSystem.md) |
| 05 战斗 | [战斗系统](./05_combat/untitled_FightSystem.md) |
| 06 道具与装备 | [系统设计](./06_items/untitled_ItemSystem.md) · [完整物品库](./06_items/untitled_ItemCatalog.md) · [人物专属物品](./06_items/untitled_CharacterItems.md) · [组织配装](./06_items/untitled_OrganizationLoadouts.md) |
| 06 装备美术 | [像素美术规范](./06_items/untitled_EquipmentArt.md) · [定稿图鉴](./06_items/atlas/untitled_EquipmentAtlas_Pixel.png) |
| 07 成长 | [成长系统](./07_growth/untitled_GrowthSystem.md) · [PNG 图](./07_growth/diagrams/untitled_GrowthSystem.png) · [SVG 图](./07_growth/diagrams/untitled_GrowthSystem.svg) |
| 08 角色 | [分章人物志](./08_characters/untitled_charactersList.md) · [角色美术规范](./08_characters/untitled_CharacterArt.md) · [离线图鉴](./08_characters/untitled_characters.html) · [帧表索引](./08_characters/sprites/index.json) |
| 09 音频 | [音效设计](./09_audio/untitled_Audio.md)（待补充） |
| 99 记录 | [开发记录](./99_records/untitled_record.md) |

## 策划目录结构

一级目录按两位编号和小写英文主题命名。下图以第一章为例展开地图版本目录。

```text
requirements/
├── 00_art/                 全项目美术生成规范
├── 01_story/               故事与剧本
│   ├── overview/           故事大纲、完整剧情流程图和章节设计规范
│   ├── chapter00/          序章剧本与人物关系图
│   ├── chapter01/          第一章剧本与人物关系图
│   ├── chapter02/          第二章剧本与人物关系图
│   └── chapter03/          第三章剧本与人物关系图
├── 02_maps/                地图设计文档与分区图
│   ├── world/              王国全境图
│   ├── chapter01/          第一章地图
│   │   ├── current/        正文采用的区域总览和地点详图
│   │   └── history/v01/    保留作对照的第一版地图
│   └── chapter02/          第二章地图
├── 03_scenes/              场景搭建与换场规范
├── 04_dialogue/            对话系统设计
├── 05_combat/              战斗系统设计
├── 06_items/               道具、装备、物品库及配装规则
│   └── atlas/              装备图鉴
├── 07_growth/              成长系统设计
│   └── diagrams/           成长系统的 PNG 和 SVG 图
├── 08_characters/          人物志、角色美术规范和离线图鉴
│   └── sprites/            角色帧表及 index.json 索引
├── 09_audio/               音效设计
└── 99_records/             开发记录
```

- **同一章的剧本和地图使用相同编号**。例如，第一章的[剧本与关系图](./01_story/chapter01/)和[地图](./02_maps/chapter01/)都在对应主题的 `chapter01/` 下。
- **查找现用地图时打开 `current/`**。旧稿按版本保存在 `history/vNN/` 下。[地图设计](./02_maps/untitled_MapDesign.md)文末列有新旧版本的对照链接。
- **新增资料时同步更新索引**。将文档放入对应主题目录，并在本页上方的章节表或专题表中补充相对链接。
