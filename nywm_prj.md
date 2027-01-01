# 《来年无我》项目开发规范

游戏英文名为 **NEXT YEAR, WITHOUT ME**。Cocos Creator 工程名保留为 `Untitled`。

本规范适用于 Cocos Creator 3.8.5 工程及后续开发任务。目标是让游戏能在原生平台运行，让开发者能在编辑器中查看和修改场景、预制体、节点及资源引用。

## 一、每次执行前必读

每次开始或恢复项目任务时，第一步是从项目根目录完整读取最新版 `nywm_prj.md`。在修改文件、操作编辑器、运行脚本、测试或构建之前，先核对本次任务涉及的条款。规范有更新时重新读取，不凭上次会话的记忆执行。

根目录的 [AGENTS.md](./AGENTS.md) 指引 Codex 读取本文件。项目开发规则统一在本文件维护。工程入口和常用命令见[工程首页](./README.md)，各章剧本、设计规范及图鉴见[策划与设计索引](./requirements/README.md)。

### 改动后的自行验收与按需测试

- 每次修改完成后，Codex 自行对照需求复查改动，按第六节核对相关项。默认不运行测试脚本、不启动游戏做流程测试，也不为验收额外构建工程。
- 仅在用户明确要求测试时，按指定范围执行。自行验收时如有无法确认的行为，说明未验证的部分，不将其记为测试通过。

### 故事与剧情

- 任务涉及故事或剧情时，先完整阅读最新版 [nywm_Story.md](./requirements/01_story/overview/nywm_Story.md)，以其中的故事背景和大纲为依据。此要求也适用于涉及叙事的章节脚本、任务、对白、旁白、演出和分支逻辑。随后完整阅读[章节故事设计规范](./requirements/01_story/overview/nywm_ChapterStoryDesign.md)。组织名称要能提示身份或职责，首次出场要让玩家看懂成员的行动与动机。节日、仪式和事件的名称要能让人想到当天要做的事。
- 如需新增、删改或推翻既有故事设定、人物关系、关键事件、分支或结局，尽量在动手前向用户说明拟改内容、原因和影响，确认后再修改。用户已明确要求或确认的改动无需重复确认。按既有设定实现剧情或修正不改变原意的错字，可直接进行。
- 每次新增或修改故事设计、剧情大纲或剧本后，必须在同一次交付中更新[大纲](./requirements/01_story/overview/nywm_Story.md)「故事走向」里的 Mermaid 流程图，并从更新后的源码重新导出[完整剧情流程图 PNG](./requirements/01_story/overview/nywm_Story.png)。按章节故事设计规范逐条核对路线、选择后果和结局，检查图片可读性。图文同步属于交稿工作，无须启动游戏。

### 美术资料

美术生成、返修、审看与实装统一参照[全项目美术生成规范](./requirements/00_art/nywm_ArtGeneration.md)，具体尺寸和验收条件见对应专项规范。

### 角色美术资源

- 每次开始或恢复角色美术任务时，读完本文件后，必须先完整阅读并遵守最新版[《来年无我》角色美术资源规范](./requirements/08_characters/nywm_CharacterArt.md)。此要求适用于角色设定、像素绘制、换装、动画及角色图鉴的制作与审看。
- 任务同时涉及故事或剧情时，还须按上节要求阅读故事大纲。改动完成后，对照角色美术资源规范中的「自行验收清单」复查相关项。

### 道具与装备美术

- 《来年无我》的像素美术以[像素版装备图鉴](./requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)为风格参照，统一清晰的阶梯轮廓、成块明暗与材质配色。角色和场景各自沿用原有比例与视角。
- 开始或恢复道具、装备图标、穿戴部件及相关图鉴的制作或审看时，先完整阅读[道具与装备像素美术规范](./requirements/06_items/nywm_EquipmentArt.md)，打开定稿图鉴对照同类物件，交付前按规范自查。涉及角色换装时同时遵守角色美术资源规范。

### 项目 AI 知识库

- 本项目根目录及所有子目录的 AI 任务均遵守本节。先完整阅读本规范，按上文的顺序读完任务要求的专项原文。涉及设计资料的查询、制作、实现或审查时，再读 [AI 阅读导航](./ai/README.md)，每次使用知识库前从根目录运行只读命令 `node tools/knowledge/kb.cjs status`。不需要设计资料的任务无须加载知识库。
- 按任务选择相关专题与重点档案。用 `node tools/knowledge/kb.cjs find 关键词` 定位编号、名称、别称和引用，必要时加 `--all`。回到最新版 [requirements/](./requirements/) 原文和指定图片，核实适用条件、时点和例外。知识摘要不能替代必读原文。区分正式要求、示例、历史稿、原型与待补充内容。说明结论的依据和改动影响，不凭同名或链接推断同一对象，也不据此扩大改动范围。
- 手动编辑的资料在下次使用时检测。纯问答、只读审查或无写权限时只查原文，不写索引或复核记录。工具不可用、来源缺失、资料冲突或条目过期时，按[策划索引](./requirements/README.md)和原文查证，说明未能确认的部分。
- AI 改动设计资料或在可写任务中发现资料变化时，按[维护步骤](./tools/knowledge/README.md)在同次交付内回读并更新受影响的说明与关联。用 `node tools/knowledge/kb.cjs build` 刷新索引，再核对当前版本。只有已回读、已确认的条目才能用 `node tools/knowledge/kb.cjs review 条目ID@版本` 记录。未解决的差异保留待复核状态并说明。知识库维护不替代故事图文、策划索引或资源导出的同步要求。

## 二、强制要求

- **原生兼容。** 禁止用 HTML Canvas 2D 绘制整个游戏，也禁止把整帧画面上传到单张纹理后用一个 `Sprite` 显示。允许使用 Cocos 的 `cc.Canvas` 作为 UI 根节点。游戏内容由引擎节点、组件和资源构成。
- **资源管理。** 每类资源都要明确由谁加载、谁持有、何时释放。共享资源仍有使用者时不得提前释放。
- **节点管理。** 每个动态实例都要明确父节点、创建者、激活条件和退出时的处理方式。退出页面或章节时，负责该实例的模块必须回收或销毁它。
- **单场景。** 沿用 [ChapterOne.scene](assets/ChapterOne.scene) 作为唯一运行场景。章节、地图、界面和弹窗通过切换场景内的预制体实例完成。禁止为章节或页面新增运行场景。
- **目录结构。** 游戏脚本必须统一放在独立的 `assets/script/` 目录下，预制体统一放在 `assets/Prefabs/` 下。两者都必须按功能建立子目录，禁止将脚本或预制体直接平铺在 `assets/`、`assets/script/` 或 `assets/Prefabs/` 根目录。
- **先搭结构，再写脚本。** 先构建场景与预制体，再编写组件脚本并挂到预制体上，最后绑定引用、保存并验证。禁止用启动脚本临时拼出整套界面或关卡。

## 三、制作流程

新增或调整可视功能时，按以下顺序执行。已有结构先检查并复用，纯逻辑修复无需重建场景或预制体。

1. **检查主场景。** 核对项目、场景、相机、画布和现有层级，确定内容的挂载位置。只补充缺少的容器。
2. **制作预制体。** 在编辑器中搭好节点层级、布局、图像、文字和交互控件。保存预制体，并确认在编辑器中可以检查静态结构。
3. **编写脚本。** 使用 TypeScript。把可独立测试的剧情、状态和计算逻辑与显示组件分开。组件负责展示、输入和生命周期。
4. **挂载并绑定。** 将组件挂到预制体根节点或对应子节点。通过 `@property` 绑定节点、组件和资源。保存预制体，检查实例是否正确继承变更，避免只改场景里的单个实例。
5. **自行验收。** 核对预制体的脚本、引用和事件，复查进入、退出、再次进入时的初始化与清理逻辑。

例如，增加背包弹窗时，先确认主场景的弹窗容器，再制作背包面板与物品格预制体。完成布局后才编写并挂载两个组件。打开时按数据实例化物品格，关闭时解绑事件并回收或销毁实例。再次打开时，点击一次只能触发一次回调。

## 四、实现细则

### 工程外围目录

- [requirements/](./requirements/) 按两位编号和小写英文主题归类。新增设计文档时更新[索引](./requirements/README.md)。[故事总览](./requirements/01_story/overview/)存放大纲、流程图和章节规范，剧本与本章人物关系图同放在 `01_story/chapterNN/`。地图设计图按 `02_maps/world/` 或 `02_maps/chapterNN/` 分组，采用中的图片放 `current/`，保留的旧稿放 `history/vNN/`。
- [source-assets/](./source-assets/) 存放离线制作源文件。修改[圣所庭院源图](./source-assets/art/sanctuary/court.png)后通过导出工具更新[运行副本](./assets/resources/sanctuary/court.png)。配音母版仍在 [assets/VigilVoices.json](./assets/VigilVoices.json)。
- [ai/](./ai/) 存放 AI 相关资料。`ai/knowledge/` 下的 `topics/` 存专题说明，`entities/` 存重点档案，`generated/` 存可重建索引，`reviews.json` 记录复核依据。新设计仍在 `requirements/` 维护。
- [tools/](./tools/) 按用途分为 `art/`、`characters/`、`audio/`、`knowledge/`、`checks/` 和 `build/`。地图导出总入口保留为 [pack.cjs](./tools/pack.cjs)，常用命令集中在 [tools/package.json](./tools/package.json)。`tools/build/` 存放调试工具，根目录的 `build/` 存放构建产物。
- 整理外围文件时同步核对文档相对链接、命令示例、工具的输入与输出、检查脚本和忽略规则。留意目录大小写及相对路径的起点。离线输入移位时保持游戏运行资源的输出路径稳定。

### 脚本与预制体目录

同一功能的脚本和预制体使用一致的功能目录名。功能较大时继续细分，例如将界面按行囊、对话、暂停等模块拆分。只有脚本的功能不需要创建空的预制体目录。离线导出和测试工具保留在项目根目录的 `tools/` 下。

当前项目的目录示例如下。

```text
assets/
├── script/
│   ├── entry/ChapterOne.ts
│   ├── map/MapLayer.ts
│   ├── audio/JourneyAudio.ts
│   └── ui/prologue/PrologueView.ts
└── Prefabs/
    ├── entry/Journey.prefab
    ├── map/MapView.prefab
    ├── ui/prologue/Prologue.prefab
    └── ui/inventory/Inventory.prefab
```

移动 `assets/` 内的已有文件时，通过 Cocos 编辑器或项目 MCP 工具保留原有 UUID。同步更新脚本导入路径、资源加载路径、生成工具的输出位置、测试和文档链接，再验证场景与预制体引用。

### 资源与异步加载

- `assets/Prefabs/` 配置为本地 Asset Bundle，名称为 `prefabs`。场景保留入口预制体，入口保留首屏所需的地图、精灵和特效预制体。各界面按需加载，避免从场景或入口直接引用这些界面。
- 新增界面时，在 [PagePaths.ts](assets/script/ui/PagePaths.ts) 登记游戏状态与预制体路径的对应关系。路径相对于 `assets/Prefabs/`，大小写与文件一致，省略扩展名，例如 `ui/inventory/Inventory`。同步更新 [check-journey.cjs](tools/checks/check-journey.cjs) 的界面清单。
- 每个动态界面创建自己的 `JourneyAssets` 实例，通过 `await assets.prefab(path)` 取得模板，再用 `instantiate` 实例化。页面替换或退出时先销毁节点，再调用该实例的 `close()` 释放引用。取消加载时也要关闭该实例。Bundle 由引擎共享，关闭单个界面时不得清空整个包。
- 固定素材优先在预制体中绑定。动态资源统一通过项目的资源管理接口调用 Cocos 加载能力，按功能或章节申请，避免启动时加载所有章节的素材。
- 区分全局共享、章节独占和界面临时资源。合并同一资源的并发请求。显式增加的引用由持有者配对释放，先清理使用资源的实例，再释放持有的引用。
- 加载完成时检查目标节点与本次请求是否仍有效。页面已关闭或实例已复用时，释放本次持有的资源，禁止把旧结果写回新界面。加载失败时记录资源路径和原因，提供可恢复的界面状态。

### 节点与组件

- 用预制体实例化重复内容。高频创建且确有开销的节点可使用对象池。归还前清空旧数据、事件、计时器和缓动，再次取出时重置显示与交互状态。
- 启用时注册的监听在停用时解除，销毁时清理剩余订阅和持有的资源。不得每帧搜索整个节点树、重复注册事件或重复加载资源。
- 同一位置或尺寸只交给一个布局组件、动画或脚本控制。沿用现有设计分辨率与适配策略，检查不同宽高比下的文字、可见范围和点击区域。

### 跨平台与工程维护

- 使用引擎的输入、音频和存储接口。核心流程不得依赖 `window`、`document`、`HTMLCanvasElement` 或浏览器 `AudioContext`。确有平台差异时隔离到适配层，原生端必须具备对应能力。
- 预制体和组件名称应体现用途。使用 Cocos 编辑器或项目 MCP 工具维护场景、预制体及资源关系。保留现有 UUID、动画轨道和嵌套引用，禁止复制其他资源的 `.meta`。
- 修改源文件，避免直接编辑 `library/`、`temp/`、`build/` 中的生成产物。保留无关改动，资源移动或重命名后检查依赖。

## 五、当前工程入口

新增文件必须直接放入对应功能目录。

- [ChapterOne.scene](assets/ChapterOne.scene) 的 `Canvas/PilgrimRoad` 限定 1280 × 720 的显示区域，子节点使用 [Journey.prefab](assets/Prefabs/entry/Journey.prefab)。[ChapterOne.ts](assets/script/entry/ChapterOne.ts) 挂在该预制体上，持有世界层、界面层、音频节点和地图相关预制体引用，负责按游戏状态加载和切换界面。
- [Chapter.ts](assets/script/chapter/Chapter.ts)、[Street.ts](assets/script/chapter/Street.ts) 和 [Forest.ts](assets/script/chapter/Forest.ts) 处理章节、战斗和解谜状态。调整规则后复查路线、重试、解锁和剧情推进逻辑。
- 地图使用 [MapView.prefab](assets/Prefabs/map/MapView.prefab)。[MapLayer.ts](assets/script/map/MapLayer.ts) 按遮挡顺序复用精灵与特效节点。[JourneyAssets.ts](assets/script/resource/JourneyAssets.ts) 管理资源引用。切换地图时销毁旧地图实例并释放区域资源。
- 标题、序幕、主界面、对话、行囊、暂停、结算和三种谜题分别使用 [界面目录](assets/Prefabs/ui) 下的预制体。[JourneyPage.ts](assets/script/ui/JourneyPage.ts) 负责界面状态，按钮和文字的调整需要同步检查 [Chapter.ts](assets/script/chapter/Chapter.ts) 中的点击范围。
- [JourneyInput.ts](assets/script/input/JourneyInput.ts) 接收引擎输入，网页端只额外处理键盘焦点。[JourneyAudio.ts](assets/script/audio/JourneyAudio.ts) 使用三个 `AudioSource` 分别播放配乐、旁白和音效。进度通过 `sys.localStorage` 存取。

### 资源更新

日常运行直接使用已导入的资源。[早期 HTML 原型](./archive/html-prototype/Vigil.html)只作历史参考，预览和发布均从 Creator 的主场景开始。

首次使用离线工具时，从项目根目录运行 `npm ci --prefix tools` 安装开发依赖。

1. 制作角色图鉴和帧表时，从工程根目录运行 `npm --prefix tools run characters`，输出到 [08_characters/](./requirements/08_characters/)。更新各章人物关系图时，运行 `node tools/characters/relations.cjs`，该工具读取离线角色图鉴。
2. 修改地图或序幕美术后，运行 `npm --prefix tools run pack`（等同于 `node tools/pack.cjs`）。工具使用 Node.js、TypeScript 和 `@napi-rs/canvas` 离线导出圣所资源、底图、物件图集、碰撞数据和序幕插画。绘制工具位于 [tools/art/](./tools/art/)，不参与游戏运行。修改地图布局时同时检查碰撞和寻路。
3. 只更新圣所时，运行 `npm --prefix tools run pack -- --sanctuary`。[圣所导出工具](./tools/art/sanctuary/pack.cjs)读取庭院源图、[角色帧表](./requirements/08_characters/sprites/)、[序章](./requirements/01_story/chapter00/nywm_Chapter00_Prologue.md)和[第一章](./requirements/01_story/chapter01/nywm_Chapter01.md)。角色帧表有变动时先完成角色导出。
4. 更换配音母版后，运行 `npm --prefix tools run audio` 生成配乐、逐句音频、索引和[导出签名](./tools/audio/audio-export.json)。可用 `node tools/audio/export-audio.cjs` 并在首个参数指定 FFmpeg 可执行文件路径。更新音效参数后，同步修改[音效导出工具](./tools/audio/export-effects.cjs)并运行 `npm --prefix tools run effects`。
5. Creator 导入完成后核对资源引用，提交资源时带上 Creator 生成的对应 `.meta`。

### 回归检查（仅在用户要求时执行）

按测试范围运行 [`node tools/checks/check-chapter.cjs`](tools/checks/check-chapter.cjs) 或 [`node tools/checks/check-journey.cjs`](tools/checks/check-journey.cjs)。也可以分别运行 `npm --prefix tools run check:chapter` 或 `npm --prefix tools run check:journey`。两个脚本都支持把 TypeScript 模块路径作为首个参数，`./` 和 `../` 开头的路径相对于 `tools/` 解析。需要同时执行两组回归检查时，运行 `npm --prefix tools test`。

### Windows 本机调试

使用 Creator 生成 Windows x64 工程后，在 Visual Studio 2022 编译 Debug 目标。若 Creator 3.8.5 附带的旧版 `msvcp140d.dll` 导致启动异常，可用 [stage-windows.ps1](tools/build/stage-windows.ps1) 组装本机调试目录。该脚本保留原构建目录，用本机安装的 VS 2022 运行库启动游戏。

在项目根目录运行 `./tools/build/stage-windows.ps1 -BuildName JourneyWin64`，其中 `JourneyWin64` 对应 `build/` 下已编译的工程目录。若只更新了脚本和资源，可用 `-ResourceBuild` 指定同一引擎版本和配置下的新构建目录。输出目录已存在时，用 `-OutputName` 指定新目录。发布前另做 Release 构建和目标设备验收。

## 六、验收清单

### 日常自行验收

只核对与本次改动有关的项目，记录实际检查结果。

- [ ] 外围文件移位后，工程首页、策划索引、规范链接与离线工具路径一致，原有输入文件仍可定位。
- [ ] 游戏脚本和预制体分别位于 `assets/script/` 和 `assets/Prefabs/` 的功能子目录中，根目录无平铺文件。同一功能的目录命名一致。
- [ ] 主场景保持唯一。相关预制体的层级、组件、引用及事件完整，无丢失脚本或资源。
- [ ] 改动符合需求，已复查相关代码逻辑、资源路径、事件解绑和节点回收。

### 测试验收（仅在用户要求时按范围执行）

- [ ] 脚本诊断、场景和预制体依赖检查通过，运行日志无本次改动引入的错误。
- [ ] 重复进入和退出，节点与监听数量不持续增长。加载中途离开后，旧回调不会恢复已关闭的界面。
- [ ] 涉及原生兼容时，在目标原生平台构建并运行，验证画面、输入、音频和资源加载。仅完成网页预览时，标明原生端尚未验证。
