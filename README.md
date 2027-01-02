# 来年无我

**NEXT YEAR, WITHOUT ME** · Cocos Creator 3.8.5 · 工程名 `Untitled`

用 Creator 打开本目录，从 [ChapterOne.scene](./assets/ChapterOne.scene) 预览。全游戏共用这个场景，由 [Journey.prefab](./assets/Prefabs/entry/Journey.prefab) 承载地图和界面。

每次开始或恢复任务先读[项目总规范](./nywm_prj.md)。实装、工程审查、构建或调试前再完整阅读[工程开发规范](./nywm_Engineering.md)。查找剧本、地图、系统设计和图鉴，请看[策划与设计索引](./requirements/README.md)。按任务查关联和修改影响可从 [AI 阅读导航](./ai/README.md)进入。

## 工程目录结构

```text
untitled_game/
├── assets/                     Cocos 工程资源
│   ├── ChapterOne.scene        唯一运行场景
│   ├── script/                 TypeScript 游戏脚本，按功能分组
│   ├── Prefabs/                入口、地图和界面预制体，包名为 prefabs
│   ├── resources/              按路径加载的地图、图集、音频和数据
│   └── VigilVoices.json        配音母版，供离线导出使用
├── requirements/               策划文档、设计图和制作规范
├── ai/                         AI 阅读导航和项目知识库
│   └── knowledge/              专题、重点档案、来源索引和复核记录
├── source-assets/              美术源素材与制作记录
│   ├── README.md               归档、命名、版本与接入流程
│   ├── nywm_ArtManifest.md     设计参考索引、素材编号与工程去向
│   ├── art/                    角色、场景、道具、装备、界面等源稿
│   └── templates/asset/        新建素材组时复制的目录与记录模板
├── tools/                      离线工具及其依赖配置
│   ├── art/                    地图、圣所、旧旅程主角和标题画面的制作工具
│   ├── audio/                  配音、配乐和音效导出工具
│   ├── characters/             角色帧表、图鉴及关系图生成工具
│   ├── knowledge/              知识库扫描、查询与增量维护工具
│   ├── checks/                 章节逻辑与工程资源回归检查
│   ├── build/                  Windows 本机调试脚本
│   └── pack.cjs                圣所、旧旅程主角、地图与序幕资源导出入口
├── archive/html-prototype/     早期 HTML 原型
├── settings/                   Creator 工程设置
├── build-templates/            构建模板
├── extensions/                 Creator 编辑器扩展
├── .creator/                   编辑器资源模板
├── .agents/                    项目专用技能
├── package.json                Creator 工程名称、标识和引擎版本
├── tsconfig.json               游戏脚本的 TypeScript 配置
├── AGENTS.md                   Codex 任务入口
├── nywm_prj.md                 项目总规范与任务阅读指引
└── nywm_Engineering.md         Cocos 工程开发规范
```

**脚本与预制体按功能配对。** 例如，设置界面的脚本放在 [script/ui/settings/](./assets/script/ui/settings/)，对应预制体放在 [Prefabs/ui/settings/](./assets/Prefabs/ui/settings/)。移动已有 Cocos 资源时，通过 Creator 或项目 MCP 保留 UUID，并核对代码中的加载路径。

**根目录的 `build/` 存放构建产物，`tools/build/` 存放调试脚本。** Git 跟踪调试脚本，忽略本机构建产物、引擎缓存 `library/`、临时目录 `temp/` 以及 `local/`、`profiles/` 和 `native/`。

## 按任务查找

| 要做的事 | 从这里开始 |
| --- | --- |
| 修改游戏逻辑 | [脚本](./assets/script/) · [入口组件](./assets/script/entry/ChapterOne.ts) |
| 调整界面 | [预制体](./assets/Prefabs/ui/) · [页面路径表](./assets/script/ui/PagePaths.ts) |
| 查找游戏内素材 | [运行资源](./assets/resources/) · [资源加载与释放](./assets/script/resource/JourneyAssets.ts) |
| 从设计图查游戏素材 | [设计参考索引](./source-assets/nywm_ArtManifest.md#设计参考) · [地图预览与场景](./source-assets/nywm_ArtManifest.md#地图预览与场景) · [圣所角色帧表对照](./source-assets/nywm_ArtManifest.md#圣所帧表对照) |
| 从工程文件查制作来源 | [素材清单](./source-assets/nywm_ArtManifest.md) · [圣所庭院建档实例](./source-assets/art/sanctuary/README.md) |
| 新建或返修美术素材 | [美术生成规范](./requirements/00_art/nywm_ArtGeneration.md) · [源素材管理](./source-assets/README.md) · [制作记录模板](./source-assets/templates/asset/README.md) |
| 查找配音母版 | [VigilVoices.json](./assets/VigilVoices.json) |
| 导出或检查资源 | [离线工具](./tools/) · [命令定义](./tools/package.json) |
| 查找工程配置 | [Creator 设置](./settings/) · [构建模板](./build-templates/) · [编辑器扩展](./extensions/) |
| 回看早期版本 | [HTML 原型](./archive/html-prototype/Vigil.html)，仅供历史参考 |

## 查阅与维护设计知识库

在根目录用 `node tools/knowledge/kb.cjs status` 查看资料变化，用 `node tools/knowledge/kb.cjs find W05` 查编号、名称或关键词。两条命令均只读，直接使用 Node.js，无须安装额外依赖。也可使用 `npm --prefix tools run kb:status` 和 `npm --prefix tools run kb:find -- W05`。

查询时会自动检查[美术素材清单和制作记录](./tools/knowledge/README.md#源素材文档)的变化。用 `node tools/knowledge/kb.cjs find SC_CH01_SANCTUARY_COURT` 可按编号查到清单行和圣所庭院制作记录。

设计以 `requirements/` 中相应原文为准。按[维护步骤](./tools/knowledge/README.md)更新受影响的知识条目。`kb:build` 仅刷新生成索引，`kb:review` 只记录已回读核对的指定版本。

## 离线制作

制作新图时，先在[素材清单](./source-assets/nywm_ArtManifest.md)查重并登记用途，再将[素材组模板](./source-assets/templates/asset/)复制到 [art/](./source-assets/art/) 的对应分类。候选稿放 `drafts/`，可编辑源稿放 `source/`，采用的交付文件放 `final/`。归档到这里即可完成美术交付。需要同步到游戏时，另行核对接入版本和引用。

调整圣所庭院底图时，请修改[制作源图](./source-assets/art/sanctuary/court.png)。运行[圣所导出工具](./tools/art/sanctuary/pack.cjs)时，它会用源图覆盖[游戏中的副本](./assets/resources/sanctuary/court.png)。

日常预览直接使用已导入的资源。首次使用需要开发依赖的离线工具时，在工程根目录执行 `npm ci --prefix tools`。角色图鉴工具要求 Node.js 22.2 或更高版本，配音导出需要 FFmpeg。

仅在对应素材发生变化时执行下列命令。导出会写入表中列出的文件或目录。

| 在工程根目录执行 | 更新内容 |
| --- | --- |
| `npm --prefix tools run characters` | [角色图鉴及帧表](./requirements/08_characters/) |
| `node tools/characters/relations.cjs` | 从角色图鉴生成各章人物关系图 |
| `node source-assets/art/characters/player/xix/source/reference-v11.cjs` | 图鉴导出后生成[十九的规范配图](./source-assets/art/characters/player/xix/README.md#各处如何同步) |
| `npm --prefix tools run pack -- --sanctuary` | 仅更新[圣所资源](./assets/resources/sanctuary/) |
| `node tools/art/journey-xix.cjs` | 仅更新[旧旅程的十九](./source-assets/nywm_ArtManifest.md#共享图集)，写入 [vigil/](./assets/resources/vigil/) 下的 `walk.png`、`strike.png`、`fallen.png` |
| `npm --prefix tools run pack` | 全量导出。先更新圣所和上述三张旧旅程主角图，再写入[序幕插画、地图底图与物件图集](./assets/resources/scenery/)及[地图数据](./assets/script/map/MapData.ts) |
| `npm --prefix tools run audio` | 配乐、逐句配音、索引和[导出签名](./tools/audio/audio-export.json) |
| `npm --prefix tools run effects` | 通用音效和圣所音效 |

角色帧表和圣所素材一起调整时，先导出角色，再导出圣所。十九母版变更时按[同步清单](./source-assets/art/characters/player/xix/README.md#各处如何同步)核对关系图、序幕、旧旅程和样图。回归检查和 Windows 调试步骤见[工程开发规范第五节](./nywm_Engineering.md#五当前工程入口)。

### 为单个造型扩展图鉴画布

在[角色名录](./tools/characters/roster.cjs)的 `frameOverrides` 中按造型 `id` 配置。例如要给国王的王冠向上留出 32 px，可加入 `king: {width:128, height:160, anchor:[64,137]}`。帧内脚点随新增的 32 行下移，人物在场景中的落脚位置不变。[扩框](./requirements/08_characters/nywm_CharacterArt.md#人物比例与帧格)只增加画布空间，保留角色原始比例。

帧宽和帧高分别设置，均为至少 128 的整数。省略 `anchor` 时脚点默认水平居中，距底边 23 px。若武器只向一侧伸出，可单独增加那一侧的留白。例如向左增加 48 px，可用 `width:176, height:128, anchor:[112,105]`。

头像的取景框默认跟随脚点平移，临近边界时会收进单格内。需要微调时，在同一配置中添加 `crop`（静立）或 `walkCrop`（行走），用 `[x,y]` 标出 42 × 42 取景框的左上角。坐标从扩展后的单格左上角起算，向右、向下为正。

运行 `npm --prefix tools run characters` 后，在[帧表索引](./requirements/08_characters/sprites/index.json)中优先读该条目的 `frame`（`width`、`height`、`anchor`）。未扩框的造型沿用全局 `size: 128` 和 `anchor: [64,105]`。扩框用于[离线图鉴](./requirements/08_characters/nywm_characters.html)，接入游戏前另查[圣所与旧旅程的取帧要求](./nywm_Engineering.md#资源更新)。
