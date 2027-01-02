# 第一章 · 圣所分层地图

[打开离线审看页](./preview.html) · [圣所素材清单](../../../nywm_ArtManifest.md#圣所) · [在用庭院记录](../README.md) · [地图交付规范](../../../../requirements/02_maps/nywm_MapDesign.md#地图实装素材交付)

**v02 待审，尚未接入游戏。** 打开审看页后可切换守夜、报晓和清晨。单击地图，把十九移到最近的可行走位置。滚轮缩放，拖动查看，右侧逐件控制图层。「仅看地表」可检查抽走建筑和物件后的地面。

## 交付规格

候选输出位于本目录的 `drafts/v02/`。同一批文件配套使用。只需沿用当前圣所舞台时取兼容底图，按物件控制时取 `runtime/` 内的四个文件。

| 编号 | 输出 | 规格与用途 |
| --- | --- | --- |
| `SC_CH01_SANCTUARY_GROUND` | `runtime/ground.png` | 1536 × 1024 不透明地表，含固定台地、石阶、院墙和西侧乡路 |
| `SC_CH01_SANCTUARY_PROPS` | `runtime/objects.png` | 2048 × 800 RGBA 图集。5 个建筑与背景层、22 个物件、9 个光效。实体外沿按目标网格收边，光效及投影保留透明度 |
| `SC_CH01_SANCTUARY_ATLAS` | `runtime/objects.plist` | 与图集同目录，帧名对应 `sprites[].id`。也可由工程按矩形直接取图 |
| `SC_CH01_SANCTUARY_MAP` | `runtime/map.json` | 地表、图集、图层次序、锚点、物件占地、通行带、寻路拐点、时段、现有演出引用 |
| `SC_CH01_SANCTUARY_TERRAIN` | `court.png` | 1536 × 1024，中心锚点 (0.5, 0.5)。供既有 Terrain 使用。已合成固定建筑与陈设，保留原工程人物、灯火、文书与马车的绘制位置 |

`watch.png`、`bell.png`、`morning.png` 是从导出文件重组的三种时段效果，`walk.png` 为 1280 × 720 取景。审看页读取 `preview-data.js` 与 `scale.png`。后者仅取 [cast.png](../../../../assets/resources/sanctuary/cast.png) 中十九静立首帧与桌面文具，分别为第 0、27 行第 0 列。人物已随护甲 v11 更新为开盔静立首帧，可见高 95 px。站姿只用于核对像素比例，画面不还原整段演出。以上审看文件均不进入运行目录。

## 制作依据

- [圣所设计图](../../../../requirements/02_maps/chapter01/current/01-圣所.png)仅作构图与地标依据。按[场景规范](../../../../requirements/03_scenes/nywm_SceneDesign.md)和[美术规范](../../../../requirements/00_art/nywm_ArtGeneration.md)另画。v02 导出不读取预览图或现用 `court.png`。
- 以[十九](../../../../requirements/08_characters/sprites/xix.png)第一格原始站姿为参照，画布 128 × 128，脚点 (64, 105)。用[原像素工具](../../../../tools/characters/pixels.js)及[披风色板](../../../../tools/characters/figures.js)的蓝灰铁、铜金、皮革和暗红色阶。另补石材、枯叶和苔色，保留角色原有文件。按[装备图鉴](../../../../requirements/06_items/atlas/nywm_EquipmentAtlas_Pixel.png)核对材质和深色轮廓。
- 内置 ImageGen 制作[教堂造型草案](./source/concept.png)、[第一轮台地](./source/terrace.png)与以下五张独立母稿。教堂保留日轮、右钟楼和左右翼，细画瓦沿、麦穗、窗棂与石墙。旧地表的砖格、中央圆纹和外扩阶栏已弃用。按工程坐标重排后，统一石板尺度与阶栏方向。
- 实际导出读取[石阶和庭院](./source/paving.png)、[院后果林](./source/orchard.png)、[主殿](./source/nave.png)、[侧廊与建筑散件](./source/cloister.png)、[家具与粮车](./source/furnishings.png)。[像素绘制](../../../../tools/art/sanctuary/layers/studio.cjs)和[分层排布](../../../../tools/art/sanctuary/layers/compose.cjs)控制色板、透明边、灯架、方垫、蜡封、接地阴影及光照。单独调整母稿后须核对切片边界，不能改变已绑定的门槛与落脚点。

## 导出与接入

从项目根目录运行 `node tools/art/sanctuary/layers/export.cjs`。使用工程已有的 `@napi-rs/canvas` 依赖，缺少工具依赖时按[工程说明](../../../../nywm_Engineering.md#资源更新)准备。此次本机用 Node 24 与已安装的画布库 0.1.100 生成。脚本只写本组候选输出。首次取回仓库时，如本地缺少已忽略的 `drafts/v02/`，运行该命令后再打开审看页。

**现有舞台兼容路径**　选用后通过[现用庭院源图](../court.png)及[圣所导出工具](../../../../tools/art/sanctuary/pack.cjs)更新运行副本。保持原 UUID 和 [Terrain](../../../../assets/Prefabs/map/sanctuary/Sanctuary.prefab) 引用。兼容图不包含手车、方垫、时段遮罩或可控光效。当前 [SC_CH01_SANCTUARY_COURT](../../../nywm_ArtManifest.md#圣所) 仍为 `301679a`，原路径和导出流程保持不变。

**分层接入**　按地图左上角原点、向右向下为正，每单位一个圣所原图像素，常规镜头 1 倍。最近邻采样，保持原图集尺寸和透明边距。使用 [JourneyAssets](../../../../assets/script/resource/JourneyAssets.ts) 加载纹理时按 `rect = [x, y, w, h]` 取帧，也可由图集按帧名取用。使用图层版时关闭兼容整图。当前舞台不会主动读取试作 JSON，采用分层交付需绑定相应资源。

| 字段 | 约定 |
| --- | --- |
| `at`、`pivot`、`anchor` | 切片左上角、切片内锚点、地图锚点，前两者相加为第三者 |
| `node`、`cocosAnchor` | 相对圣所中心的节点坐标 (x − 768, 512 − y) 和换算为左下原点的归一化锚点 |
| `sprites`、`parent`、`sortY` | 按数组顺序重组。parent 是显隐依赖，摆放均用地图绝对位置。需要与角色比较前后时使用落地基线，门上挂件与主体共用排序。保留 [舞台脚本](../../../../assets/script/map/sanctuary/SanctuaryStage.ts) 管理的 Objects 池，静态散件单独挂载 |
| `feet`、`walkable`、`corners` | 矩形为左、上、右、下。物件占地单独记录，通行判定以[剧情控制器](../../../../assets/script/chapter/sanctuary/SanctuaryStory.ts)的 7 个脚点通行带及 6 个拐点为准。台阶只从顶层平台绕向右廊 |
| `targets` | 石阶 (822, 552) 供定位，廊下 (1225, 458) 触发半径 42，院门 (221, 782) 触发半径 37。演出离场终点 (125, 837) 在可走范围外 |
| `tints`、`alpha` | 依次为守夜、报晓、清晨。先叠地表、建筑和物件，再乘时段颜色。光效另叠。夜间树影遮住巢内，天亮才看清。光效为静态切片，现有 Firelight 动态灯火与相应光效择一 |
| `references`、`hideOn` | 保留原脚本上的文具、告示、灰布册和押粮车。Coach 出现时收起手车。方垫按演出进度显示。灰布册不得常驻石阶 |

## 本轮复核

回读地表、图集、JSON 和图集索引，按导出的裁切矩形重组昼夜画面，在原尺寸和 1280 × 720 取景核对十九与石阶、祭火、右廊和院门的关系。已核对脚点通行带、物件占地与三个定位点。未启动游戏、导入 Creator 或更改预制体，实际寻路、动态遮挡及平台性能尚未实测。候选稿没有覆盖已接入的工程版本。

## 生成记录

<details>
<summary>展开本版提示词与原始输入</summary>

### 像素重绘

以上母图补绘未采用。新版本只对照十九的原帧及其色板，圣所预览仅作方位参考。内置 ImageGen 的新建筑造型探索仅以放大后的十九为输入。

> Use case: stylized-concept. 2D pixel art building sprite for a top down medieval RPG. The single attached image is a scale-up of our playable knight Nineteen. Use only his highly legible genuine retro pixel grid, dark inky stepped outlines, few flat colors, cool blue-gray metal, copper and ochre, maroon and parchment accents as art direction. Draw NO characters. Design a fresh, authoritative, beautiful medieval stone sanctuary front, one standalone building on a transparent background. A broad symmetrical west front facing straight towards us with central tall deeply recessed open round arch black entrance and a carved radial eight-rayed gold SUN MEDALLION inside a round gable oculus overhead, buttresses, tall narrow amber lancet windows, little courses of pale weathered limestone, dark teal-blue slate rooftops with staggered hand-pixelled tiles, one squat square campanile rising to the right with an empty shadowed arch. Broad low side wings recede to each side. Broad rectilinear footprint, horizontal base line, no three-quarter rotation, overhead front elevation that shows the roofs as in a 16-bit JRPG. Only chapel from ground line to finial, occupying full canvas. Width to height 1.75, building wider than high, landscape composition. No stairs, no ground, no grass, no flags, no hanging banners or lanterns, no visible doors, no flames, no bell, no trees, no background, no text, no crosses. Need transparency all around the outline. Soft directional light from upper left, cool lilac deep shadows and ivory illuminated planes; spare moss muted ochre. Make the shapes with stepped blocks of flat colours, precise handmade pixel clusters. Imagine 450x260 native art scaled up with nearest neighbor. No anti-aliasing, no geometric vector art, no painted gradients, no excessive surface noise. The hero would be about one sixth the height of the building. Sole input image is palette and character scale reference only.

### v02 庭院重绘

第一版地表和石阶透视与画面效果退回。新版仅用教堂造型草案和十九原始站姿放大图作为风格基准。内置 ImageGen。

> Use case: stylized-concept. Create a gorgeous NEW game-ready ground layer for an authentic hand-placed pixel-art RPG. Reference 1 is a cutout of our chapel. Reference 2 is a highly zoomed-in 78-pixel tall knight. Match their pixel clusters, rich contours, color ramps and detail. The chapel and knight will be placed as SEPARATE sprites later, so draw NEITHER of them now. Output just a beautiful EMPTY TERRACED COURTYARD MAP, horizontal 3:2 image, 1536x1024. No sky. True elevated top-down orthographic pixel art as in a meticulously crafted 16-bit fantasy overhead game. North straight up; the bases of all walls form ONE rectangular plan, all left and right perimeter walls parallel to the screen's verticals, horizontal lines exactly horizontal, no convergence, no diagonally tilted stage, no vanishing point. 
> SPATIAL PLAN: Middle of the picture, ONE flight of shallow worn stone steps facing the viewer, front on. Stair is wide, from 28% to 73% of canvas width, with 7 or 8 clear treads between 46% and 58% of canvas height. Both side edges perfectly parallel, not splayed. Each edge has a beautiful thick stepped stone cheek wall, with square end posts capped in blue-grey stone and a small bronze sun rosette. From top of steps, a big physically level raised pale flagstone platform extends flat upwards into the far upper third (where the separate chapel sprite will go). The upper terrace crosses to the right edge. A low, weathered stone retaining wall continues across to either side of the flight. Stairs land flush on a broad level lower courtyard occupying lower half, quiet low contrast, largest open space in front of steps. Lower courtyard ends at a low half-ruined horizontal stone wall along bottom edge. West boundary wall at x=12% with a wide OPEN GAP centered at y=76%, flanked by sturdy short squared piers, winding dirt track leaves through that gap toward left edge. No wooden doors, no lights. Eastern boundary at x=97%. No obstacles in the square.
> ART: Evocative, elegant fantasy pixel art. An artisan's weathered old flagstone floor of interlocking limestone pavers in irregular sizes, some big slabs, small patches of repairs, restrained subtle colors in painterly PIXEL CLUSTERS of cool smoky grays, dusty lilacs and warm ash grey; raised edges catching pale morning light, mossy recesses, little russet leaves blown along the edges. Not a regular grid. A long diagonal band of early morning light through bare trees, soft dappled pixel cast shadows ONLY at the sides, keep center legible. Autumn trees with dark crooked trunks, accents of burnt sienna leaf clusters, distant abandoned fields with curving furrows and broken split rail fence in left margin, drifts of faded ochre grass, rocks, tumbled stonework and olive vines fringing the outside. Foreground branches gently frame corners. Hint of morning frost. Warm umbers against muted blues. Excellent environmental storytelling, rich but quiet floor. Highly finished vintage fantasy JRPG game background. No scenic props, NO large floor emblem, NO decorative circular patterns, NO text or grid. No buildings whatsoever, no columns on the platform. Crisp, intentional pixel art, no soft photorealism, never vector graphics.

### v02 主殿细化

内置 ImageGen，采用初版教堂造型和十九原始站姿放大图，保留大形，细化砌石、瓦面和门楣。

> Use case: precise-object-edit. Produce a fully painted production-ready, TRANSPARENT sprite asset for a vintage overhead fantasy pixel RPG. Reference 1 is our accepted temple design and target. Reference 2 is a zoomed in pixel sprite to match, exclude him from the drawing. Enrich the first sprite with intricate, restrained architectural detailing while closely maintaining the ORIGINAL SILHOUETTE, geometry, proportions and the beautiful pixel art style. Width approximately 1.8 times height. Full building visible, no cropping, 3% transparent padding. Keep the central golden sun medallion, central gable, amber lancets, vaulted shadowed open portal, exactly one bell tower rising on the RIGHT, large blue slate roof with small orderly individual shingles, two low side wings. Refine so a player appreciates craft at 800x440 pixels. Add nuanced, individual blocks of weathered, lightly chipped ivory limestone, darker gray-blue shadow sides, beveled edges on arch voussoirs, carved stepped buttresses, copper caps, small accents of moss, a subtle stone carved wheat frieze, delicate glints of early morning cold light on tile edges. Deep burgundy and gold fine sunburst in gilded stained glass at center, thin amber lancet windows. Subtle age, slight wear, sparse lichen at the base. Authentic high-end JRPG pixel art, selective dark outline, deliberate crisp block shading without smudge. Use the SAME straight-on elevated orthographic view, visible rooftops, horizontal straight level baseline, exactly parallel vertical wall edges, no perspective convergence. Include a few visible stone floor tiles receding into shadow inside the recessed central open archway. IMPORTANT leave the bell tower recess EMPTY, and the portal fully OPEN and empty. Empty plain stone piers to either side of central portal for hanging separate banners. We add all doors, bell, banners, lamps, brazier, flags and characters as separate sprites in engine. NO ground or staircase in this asset. No text, no logo, no cross. Transparent background around entire asset, no drop shadow. Masterpiece custom-made architectural pixel sprite.

### v02 廊柱与金属件

内置 ImageGen，教堂造型和十九站姿作为参照，独立物件透明输出。

> Use case: stylized-concept. A props sheet of separate premium handmade pixel art sprites for a medieval RPG. TRANSPARENT background, nothing connecting different objects, allow ample transparent margin around every sprite for individual slicing. Reference 1 sets the exact architecture, ivory and gray limestone, blue slate tiles, warm amber-red copper, ink contours and game art style. The knight in reference 2 sets pixel style only. Do NOT draw him. Use straight-on north-up elevated orthographic view, no isometric rotation. One landscape canvas 3:2 with this precise layout.
> TOP HALF one isolated long, straight horizontal medieval cloister arcade, 4 equal OPEN round arches across and 5 stone pillars beneath a single handsome long low dark teal slate roof. Warm ivory ashlar limestone, shaded chipped bevels, elegant carved capitals and hints of faded green ivy and gold sun ornaments on the frieze. Four open arches are transparent see-through, NO wall behind the columns. No ground or base floor, columns end at same baseline. The arcade is as wide as possible, centered across upper half of canvas. No tower.
> LOWER HALF a single well-separated row of 6 distinct smaller standalone objects, floating with large clear space between every item, each wholly contained with transparent margin and same light. From left to right: (1) ONE long dark burgundy swallowtail hanging banner with a golden radiant sun motif, ornate gold border and fringe on a bronze rod. (2) A heavy golden bronze bell with a dark clapper, face on. (3) A tall OPEN LEFT wooden door leaf of a big round church entrance, warm dark oak with beautifully detailed horizontal iron straps and iron ring, shown at an angle attached to an invisible left jamb, top higher on left curving down towards right. (4) Its matching symmetrical right door leaf. (5) A single small dark ornate unlit hanging bronze lantern with warm amber panes. (6) An unlit medieval bronze standing brazier basin with three metal legs containing just coal. All drawn as individual GAME SPRITES. Strict pixel art, no smoothing. Use deep shadow outlines, precise pixel edge highlights, dark blue iron, maroon and rich copper in controlled harmonies. No people, no text, no stairs, no scene, no background, no labels, no explanatory material, no grid lines.

### v02 院内散件

内置 ImageGen，以本版地面和十九放大站姿为参照。

> Use case: stylized-concept. Isolated sprites on TRANSPARENT background. Generate one landscape 3:2 SPRITE ATLAS. Matched to the NEW court environment in image 1 (reference only, not a background); image 2 zoom of knight for pixel scale and palette only. Hand-placed detail, perfect high-end vintage pixel-art medieval RPG sprites. Cool ink edge, warm upper left highlights, carefully separated flat colors, readable at 1/6 size, stepped outlines, no antialiasing. No shadows on ground, no people, no text, no grid, no background. All objects drawn from the SAME front overhead elevated orthographic perspective showing top surfaces. Layout: EXACTLY SIX isolated sprites in 3 equal columns by 2 rows, each centered in its own cell. Room between and padding at every edge, no clipping, no overlapping. 
> Upper left: one stout wooden registration table, front elevation with visible flat top of timeworn honey oak planks, empty bare tabletop and four sturdy legs and stretcher. 
> Upper center: group of three tied tan linen grain sacks, grain bulging at sides, stitched repairs.
> Upper right: two small wooden cargo crates and one round barrel with dark blue iron hoops.
> Lower left: little antique empty hand-drawn two-wheeled hay cart with oak plank bed and spoked wagon wheels, tongue with parallel handles pointing left. No horse.
> Lower center: a single rustic iron-strapped wooden gate leaf in open position extending diagonally away to the LEFT, thick oak planks and leftward-pointing broad iron bands, visible hinge on the right side. Free standing, no stone posts. 
> Lower right: a slim tall bronze lantern on a wooden bracket with a warm amber glass pane, flame out. 
> Meticulously finished with consistent pixel clusters and soft age, rich detail, strong charcoal outlines. Keep all sprites on their own separated islands. No terrain under them.

### v02 院后果林

内置 ImageGen，以本版地面为底，只取庭院上方的果林和远田。

> Use case: precise-object-edit. Image is the new pixel-game map ground. This is a supplemental woodland backdrop plate for the upper third. Keep EXACT visual style, elevated top down angle, left tree and courtyard side walls. Replace the top 31 percent of the empty terrace with a small strip of abandoned medieval orchard behind a low broken retaining wall, no sky. Orchard extends from x=185 to x=1490 along the top, wall ends at about y=280. Bare gnarled autumn trees with small patches of burnt red and amber leaves, distant fallow ochre fields with curved furrows behind trees, broken fence segments, fallen brown leaves, frost-tipped grass, soft blue smoky layers farther away. Keep some open space and golden autumn morning light falling through. In the section near 76% of width, leave a clearly visible dark bare branch against a light field with a small empty twig nest in its fork. No people, no birds, no buildings, no new props. Preserve everything from the stairs down. Fine pixel art with visible clusters, warm side lighting and cool muted shadows. Same 3:2 game map framing.

### v02 石阶与铺地细修

内置 ImageGen，在已按工程坐标排好的新版独立地表上统一露台和前庭的石板尺度，保留院门和石阶相对位置。

> Use case: precise-object-edit. This is a clean GROUND PLATE for a top-down orthographic pixel art adventure game. Do a careful art cleanup pass on this exact asset. Same 1536 by 1024 landscape 3:2, exact alignment locked. Retain the beautiful worn flagstones, the autumn leaves, the muted gold frost, subtle warm late morning light from upper left with complementary blue violet shadows, aged vines, soft weathering. Aim for truly crafted pixel art with stepped color clusters rather than blur, slight ink edges, comparable in quality to classic hand drawn pixel RPGs. Fix only the inconsistent sizes of paving stones on upper and lower levels and the distorted branches at the very top. Use the same scale of weathered, varied limestone pavers above and below. Fix the seven central steps so they are beautifully legible in a restrained way. 6 or 7 stone stair treads. Make the chips on their lips and delicate edges readable, plant a handful of little dried ochre leaves in corners. Leave a low contrast quiet central surface; no floor motifs. The side rails and two short pillars should be straight, perfectly parallel, not splayed; preserve both small sun carvings. Maintain stair location: left and right insides x=475 and x=1100, back edge y=500 and front edge y=600. The stairs are VERY wide across horizontally and cover less than one tenth of the image vertically, exactly where they are now. Do not narrow them. Retain all walls and open western exit where they are (left opening center y=780). The two terraces remain EMPTY with absolutely no buildings, no furniture, no props, no characters. NO grid, NO new paths, NO text, NO UI, NO banners. Screen aligned edges of walls, no perspective distortion. Avoid noticeable layout changes. Preserve the screen-vertical side walls and gently trickling light on both stone terraces.

</details>

<details>
<summary>展开早期探索记录（未采用）</summary>

早期仅对照旧庭院做补绘，以下各图均已退回，未进入 v02。

### v01 地表补绘

内置 ImageGen，以 `../court.png` 为编辑对象。只取被拆走的建筑和散件下方需要的补绘部分，地形与通行坐标以原庭院为准。

> Use case: precise-object-edit. Image 1 (court.png) is the edit target for the clean ground layer of an actual top-down 2D medieval pixel RPG. Preserve its exact orthographic perspective, same light, sharp pixel clusters, ground level and palette. 1536 x 1024 landscape 3:2 canvas. REMOVE the whole chapel and attached right arcade including roof, pillars, furnishings, bell and all vertical architecture in the upper part of the image. Replace their footprint with an EMPTY elevated stone paved terrace of simple weathered square stone slabs, with a continuous line of dry orchard and low brush, late autumn bare plum trees with sparse copper leaves behind the terrace across the top edge. Keep the existing long central stone staircase, its original width and exact alignment (from x 430 to x 1150, top step y 475 to bottom y 596) leading up to the empty platform. Keep the original low stone perimeter walls on left, front and right and original open gate posts in the same place but remove wooden gate leaves. Keep the stone floor and ochre scattered leaves and outside winding road where they are. Remove EVERY loose prop on the floor including sacks, crates, barrel, wheelbarrow, cart, tables, desk, lamps, doors and their shadows, continue the natural paving underneath. No people. No cemetery, no altar, no columns on terrace, no circular patterns, no diagram, no grid overlays, no labels. This is a clean empty outdoor map plate ready for an artist to place buildings on top. Edge-to-edge detailed pixel art, crisp tile edges, overcast even cool light. Preserve original framing exactly.

### v01 侧廊远景

内置 ImageGen，以 `../court.png` 为材质参照，补绘第一道拱洞内的树杈和空鸟窝。原廊柱轮廓保留。

> Use case: precise-object-edit. Input is the sanctuary courtyard for art direction and light. Draw ONE square 1:1 detail sprite background in the same finely crafted medieval RPG pixel-art style, a tight close-up view of the bare orchard seen THROUGH an opening of its right arcade. Render ONLY the landscape visible through the opening, no framing architecture, no arch or windows at all, no people. A single dark gnarled leafless tree trunk coming in from bottom left and bending upward with a forked slender branch reaching diagonally toward upper right. A small, unmistakable empty cupped woven straw bird nest at the fork, center of nest at 55% across and 47% down. Nest spans a fifth of picture width; the inside visible, hollow, no eggs, no birds. A handful of rust-red autumn leaves, background distant muted cool blue-grey frost, bands of rolling furrowed hills, misty layered trees, pale dawn behind it. Silhouette clearly readable from afar against light. Restrained, gloomy, no direct sun. No grass in front of nest. Crisp expressive clusters of flat colors, dark outlines, clearly stepped pixel-art edges, fine highlights in straw and bark. Avoid painterly blur or photo textures, avoid blue sky. Think of a square 96 by 96 pixel tile, enlarged nearest neighbour. No text, no UI or border.

### v01 建筑补绘

内置 ImageGen，以 `../court.png` 为编辑对象，补出门扇、旗帜、钟、火盆、灯、木桌背后的墙体、柱脚与地面。

> Use case: precise-object-edit. Image 1, court.png, is our edit target. Preserve this pixel art game map exactly pixel-aligned at 1536 by 1024 landscape 3:2, unchanged roofline, stairs, arcade arches and columns, position, scale and lighting. This is an inpainting pass for a game. Erase only detachable components from the building. Remove BOTH red hanging banners including their rods and tassels, filling in plain stone bricks in their place. Remove both main wooden church door leaves, keeping the exact archway fully open. Erase the brazier bowl and candles and stands inside the dark recess of the entrance, revealing unoccupied stone paving and an empty interior (same dim light). Remove the bronze bell from its stone tower, leaving a dark empty arched recess. Remove the wooden writing desk and both small hanging lanterns from under the right arcade, replacing their previous positions with clean stone wall, pillar and paving. Keep all four arches. Preserve the golden sun medallions, windows and rays, tower, main stairs and all surrounding buildings. No new imagery. Exact high detail pixel art in the same muted autumn palette. No new doors, no light sources, no people or text.

</details>
