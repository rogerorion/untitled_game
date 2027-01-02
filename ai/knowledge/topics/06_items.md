# 道具、装备与物件交接

**检索词** 道具、装备、物品库、行囊、背包、腰带、负重、防护、损坏、维修、破甲、临时武器、战利品、配装、证物、交接、图鉴、W05、劈柴斧

查一件物品时，先确定**编号、持有人、时点与路线**。例如 A01 能查到铜徽的通用属性，问十九过闸后还能否出示原徽，还要看粮船驶向哪一边。档案包含后文信息。涉及叙事先按[故事专题](01_story.md)完整回读必读原文。

## 哪份原文决定什么

| 问题 | 先查 | 需要再核对的条件 |
| --- | --- | --- |
| 叫什么，有多重，怎么用 | [完整物品库](../../../requirements/06_items/nywm_ItemCatalog.md)的编号行 | 常见来源不保证该处可以拾取。伤害、重量、用时等是首轮调校值 |
| 这个人通常带什么 | [十九与各组织装备配置](../../../requirements/06_items/nywm_OrganizationLoadouts.md)的职责行和现场行动表 | 「防／重」按全新、未装油、弹药未射出计算。剧情交接与实际消耗优先于默认配置 |
| 此刻谁拿着，玩家知道什么 | [人物物件交接](../../../requirements/06_items/nywm_CharacterItems.md#nineteen)、[各路线检查](../../../requirements/06_items/nywm_CharacterItems.md#routes)与当章剧本 | [大纲](../../../requirements/01_story/overview/nywm_Story.md)定路线，[章节规范第四、六节](../../../requirements/01_story/overview/nywm_ChapterStoryDesign.md)定揭示与衔接。未相认前只展示可见特征，原文有实质冲突时列出分歧 |
| 能否装备、交出、收缴、修理 | [道具与装备系统](../../../requirements/06_items/nywm_ItemSystem.md) | 核身体、占手、工具和授权。会用同款盾不代表学会马丁的锁剑。设计验收项不能当作实机结论 |
| 怎样画、怎样显示 | [全项目美术规范](../../../requirements/00_art/nywm_ArtGeneration.md)、[装备美术规范](../../../requirements/06_items/nywm_EquipmentArt.md)和[定稿像素图鉴](../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png) | 旧版图鉴只留档。单件图标与状态角标分开，图鉴只供离线对照。图标换成穿戴部件时，先看[活动部件与配装的区别](../../../requirements/06_items/nywm_EquipmentArt.md#穿到人物身上怎样检查)，换装还要查[角色美术规范](../../../requirements/08_characters/nywm_CharacterArt.md) |

## 从取得到离场

1. **一件实物只在一处。** 依[归属规则](../../../requirements/06_items/nywm_ItemSystem.md#owner)先核接收位置，转移成功后扣原处。普通物资仅同款、同状态、同归属可合并。证物出示后还在，交付后只留去向。见过的底册和口头约定不能从物品栏取出。包在一起的文书可拆开交付。
2. **先核双手和地图。** [手持规则](../../../requirements/06_items/nywm_ItemSystem.md#hands)允许佩剑入鞘，临时武器与盾不能塞进腰带或行囊。过夜、进连通房间、跨章不会自动清空手持。确认切图才把临时武器留在旧图出口可达侧，取消则不落地。[地图设计](../../../requirements/02_maps/nywm_MapDesign.md)中第一章末至第二章初仍在荒村，过西栅切村外图才变更。证物右肩片与临时武器分开处理。
3. **收纳与使用。** [行囊和腰带](../../../requirements/06_items/nywm_ItemSystem.md#bag)规定三格腰带，普通行囊初始 16 格为建议。战中只用已备物资，不能翻包补带。满包仍可接收独立重要物品。按[生效时机](../../../requirements/06_items/nywm_ItemSystem.md#use)扣一次，包扎完成前受击不扣，射出的箭不追回。装弩只转移备战弩矢，射出才减总数。
4. **战后先查剩余和去向。** [投降、逃走与战死](../../../requirements/06_items/nywm_ItemSystem.md#end)分别核对可收缴军械、实际遗落、仍在场的物资。借还、昏倒和固定交接不会开启普通搜身。[检查点](../../../requirements/06_items/nywm_ItemSystem.md#review)要一起还原人物、落点、损坏、余油、弹药和已完成的交接。

## 数值和动作怎样联动

- [六部位与战斗负重](../../../requirements/06_items/nywm_ItemSystem.md#load)按头、身、手、足、披风、饰物算有效防护。穿戴、随身武器与盾、腰带、备战弹药计全重，行囊计三成，独立重要物品不计重。盾影响正面格挡消耗。用[成长属性](../../../requirements/07_growth/nywm_GrowthSystem.md#attributes)算力量与敏捷，再核[战斗规则](../../../requirements/05_combat/nywm_FightSystem.md)的破绽与操作时机。
- [损坏与维修](../../../requirements/06_items/nywm_ItemSystem.md#repair)区分完好、受损、破损。指定破甲直接命中先按原防护算本击，再降指定部位至多一级。挡住、弹开或避开均不伤甲。破损穿戴失去防护，卸下前仍计全重。按[工具](../../../requirements/06_items/nywm_ItemCatalog.md#tools)和[材料](../../../requirements/06_items/nywm_ItemCatalog.md#mat)查维修条件，剧情保管物不能拆料。
- **调整 W05 劈柴斧的重量时**，从[物品库 W05](../../../requirements/06_items/nywm_ItemCatalog.md#w05)查单件值，到[沿途人物](../../../requirements/06_items/nywm_OrganizationLoadouts.md#locals)按持斧人的 B02、F03 与手持 W05 合计。由全重规则可推得，其他条件不变时斧重增减多少，总负重就增减多少。还应对照定稿图鉴的重量标注。若仅改重量，[荒村交接表](../../../requirements/06_items/nywm_CharacterItems.md#early)提及的左肩受击和捎信依据仍成立。若改的是起手或破甲效果，另查[第一章第七场](../../../requirements/01_story/chapter01/nywm_Chapter01.md)和[第二章第三场](../../../requirements/01_story/chapter02/nywm_Chapter02.md)的修甲衔接。

## 容易混淆的物件

| 查什么 | 重点档案 |
| --- | --- |
| 同款凭证、兵器与借还 | [日冠铜徽](../entities/items/A01.md)、[十九的佩剑](../entities/items/W01.md)、[劈柴斧](../entities/items/W05.md)、[马丁的旧方盾](../entities/items/W09.md)、[钝长剑](../entities/items/W17.md)、[黑短剑](../entities/items/W18.md) |
| 荒村、渡口与山堡的见闻 | [提梁油灯](../entities/items/T01.md)、[小鞋](../entities/items/Q07.md)、[右肩片](../entities/items/Q08.md)、[麦种小袋](../entities/items/Q06.md) |
| 本人留存、代送与交差 | [功绩簿](../entities/items/Q02.md)、[待核册](../entities/items/Q03.md)、[本次追捕令](../entities/items/Q04.md)、[旧卷](../entities/items/Q05.md)、[役债底册](../entities/items/Q10.md) |
| 家书、见证、接应与分支 | [旧回执](../entities/items/Q01.md)、[未寄的纸边](../entities/items/Q12.md)、[刻名石拓本](../entities/items/Q16.md)、[卖身契书](../entities/items/Q32.md)、[各村旗边与合旗](../entities/items/Q38.md) |
