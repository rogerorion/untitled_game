# 《来年无我》AI 阅读导航

**检索词** 项目规范、项目总规范、工程开发规范、设计文档、知识库、专题、档案、关联、复核、索引

开始或恢复任务时先完整读取[项目总规范](../nywm_prj.md)，按交付内容读完相关专项原文。纯故事、策划、美术制作和资料审查无需加载工程规范。涉及游戏实装、工程审查、构建或调试时，先完整阅读[工程开发规范](../nywm_Engineering.md)。

设计依据存放在 [requirements/](../requirements/README.md)。下列说明用于定位、理解和追查影响，遇到差异回到最新原文核对。

按名称浏览可打开[专题与重点档案总目录](knowledge/generated/catalog.md)。知识库含后续剧情与真实身份。给玩家展示名称或提示前，要按所在章节和实际经历核对揭露时点。

## 先看变动，再按问题取材

1. 在根目录运行 `node tools/knowledge/kb.cjs status`。这是只读扫描。遇到待复核或失效来源，先读有变化的原文，并留意原先没有登记的新资料。
2. 知道名字、编号、别称、地名或文件名时运行 `node tools/knowledge/kb.cjs find W05`，将 W05 换成实际检索词。结果含相对路径、行号、原文引用和档案状态。默认前 20 条，查完整影响范围加 `--all`，必要时换别称继续查。
3. 选取下表涉及的专题，按档案中的出处回读原文和指定图片。多专题任务合并核对。核实章次、路线、角色当时所知、规则的适用条件与例外。引用只说明两处有关，改动范围取决于实际变化的字段和后果。
4. 回答时给出结论、出处与必要的限制。分析改动时分清直接影响、条件性复查和无须调整的提及。只有推断时标明推断。原文有分歧时并列依据，先做不受影响的部分。

每次查询会自动检查[源素材文档](../tools/knowledge/README.md#源素材文档)。清单与制作记录的增删改会提醒美术专题和直接引用它们的条目。

## 任务与专题

| 任务 | 读哪些说明 | 最容易遗漏 |
| --- | --- | --- |
| 画图、返修、实装 | [全项目美术](knowledge/topics/00_art.md) · [设计参考索引](../source-assets/nywm_ArtManifest.md#设计参考)及对象所属专题 | 按素材编号对照清单和制作记录，区分预览、定稿与实际导出输入 |
| 故事、剧本、分支、演出 | [故事](knowledge/topics/01_story.md) · [序章](knowledge/topics/01_story/chapter00.md) · [第一章](knowledge/topics/01_story/chapter01.md) · [第二章](knowledge/topics/01_story/chapter02.md) · [第三章](knowledge/topics/01_story/chapter03.md) | 大纲与规范必读、后续后果、图文同步 |
| 路线、搭建、回访 | [地图](knowledge/topics/02_maps.md) · [场景](knowledge/topics/03_scenes.md) | 现用图与旧图局部例外、碰撞、遮挡、保留状态 |
| 称呼、选项、配音、回放 | [对话](knowledge/topics/04_dialogue.md) · [音频](knowledge/topics/09_audio.md) | 揭露时点、静音、输入、目标体验与实装的差别 |
| 调试场景、标题页入口 | [调试场景](knowledge/topics/10_DebugScene.md) | 区分搭建计划和已实现内容，核对上下方向、重复交谈与主线存档隔离 |
| 招式、行囊、配装、掉落、升级 | [战斗](knowledge/topics/05_combat.md) · [道具与装备](knowledge/topics/06_items.md) · [成长](knowledge/topics/07_growth.md) | 起手条件、负重、实物去向、路线与重试 |
| 人物身份、组织、造型和换装 | [角色](knowledge/topics/08_characters.md) · [全项目美术](knowledge/topics/00_art.md) · [装备](knowledge/topics/06_items.md) | 同名异人、角色帧表、装备图鉴与章节状态 |
| 历史方案、评分与参考 | [开发记录](knowledge/topics/99_records.md) | 区分历史想法、现行规范和已实现内容 |

**重点档案**可直接查[人物](knowledge/entities/characters/)、[组织](knowledge/entities/organizations/)、[地点](knowledge/entities/locations/)与[物品](knowledge/entities/items/)。例如查[日冠铜徽](knowledge/entities/items/A01.md)先分清同款实物的持有人。改[劈柴斧](knowledge/entities/items/W05.md)的重量查配装总重，改斜劈判定才追破甲与动作。普通物品如 B02 直接查编号即可。

## 什么时候写文件

- **只读任务**使用原文作答。即使索引过期也不生成文件、不写复核记录。工具不可用时按策划索引和全文检索查原文，明确缺口。
- **可写任务**发现外部变化，或修改了设计资料、项目规范或知识条目直接引用的文件后，同次交付内回读受影响的原文并增量维护。先按[维护步骤](../tools/knowledge/README.md)核实来源，再刷新索引并逐项记录复核版本。不要把未读内容标为已复核。发现关联并不自动扩大用户授权的设计改动范围。
- 只需读相关主题和档案。生成的 JSON 供工具和精确定位使用，无须逐份加载全库。
