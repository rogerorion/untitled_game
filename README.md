# 无题 · untitled

第一章《十九》的主线、可选阅读和行囊物件见 [untitled_01.md](untitled_01.md)。

在 Cocos Creator 3.8.5 中打开 `assets/ChapterOne.scene` 并点击浏览器预览。场景的 `Canvas/PilgrimRoad` 挂载了 `ChapterOne`，运行时才会绘制地图。编辑器静态视图不显示地图。

双击根目录下的 `untitled.html` 可以离线试玩。这个文件将相同的游戏逻辑、网页绘制代码和图片打包在一起，可以独立运行。正式 Cocos 构建分别在 `build/VigilDesktop` 与 `build/VigilMobile`，通过静态 HTTP 服务访问相应目录。移动端建议横屏。

## 操作

| 动作 | 键盘 | 鼠标或触屏 |
| --- | --- | --- |
| 移动 | WASD 或方向键，可组合斜走，按下即可中断寻路 | 点击地面或拖动左侧摇杆 |
| 前往任务点 | E | 点金色菱形或「前往」 |
| 交互、推进对话 | E 或 Enter | 点交互提示或对话框 |
| 挥剑 | J | 战斗时点敌人或「挥剑」 |
| 闪避 | 空格或 K | 点「闪避」 |
| 查看物件 | B 打开或关闭，左右方向键或 A、D 选择 | 点头像或「行囊」，再点物件 |
| 重听当前台词或物件说明 | R | 点对话框左侧图标或行囊中选中的物件 |
| 暂停、静音 | Esc、M | 点右上角图标 |

靠近路牌、祭坛侧石后可读额外文字。战斗中留意草叉落地的停顿，红色区域表示即将突刺的位置。抓住破绽靠近挥剑，或者横向闪避后反击。挥剑消耗 35 点体力，闪避消耗 25 点。战败可在麦垛前重试。进度保存在本次运行中，重新载入会从标题开始。

## 中文配音

第一章共 30 段中文 AI 配音，含 23 页主线、3 处可选阅读和 4 件行囊物品。十九的独白与应答、书记官的点名、老农的嘱托分别使用男声。女旁白朗读场景描写、拾取说明、告示和行囊文字。打开行囊或切换物件时自动朗读，翻页或关闭行囊时停止上一句。按 M 或点右上角扬声器可切换静音。

运行时使用 `assets/resources/VigilVoices.json` 中的 MP3 和时间表，无需在线语音服务。音频按完整的「说话人｜正文」匹配，修改文案后未匹配的页面自动保留字幕。原始录音和剪辑清单保留在本机忽略版本控制的 `local/VigilOriginals` 中，不随游戏发布。可运行 `py -3 tools/voice-bank.py` 重新剪辑，再重新打包。发布或预览游戏不需要此步骤。

## 项目结构

- `assets/PilgrimMap.ts` 绘制俯视地图、装饰和碰撞范围。原始素材使用 16 像素图块、32 像素角色帧。地面缓存与按脚底坐标排序的物件分开绘制。
- `assets/Chapter.ts` 管理剧情、寻路、战斗、拾取与流程。章节在村街三人起身时结束。
- `assets/VigilView.ts` 负责角色动画、像素画面与中文界面。`WebInput.ts` 处理网页输入，`VigilSound.ts` 用 Web Audio 生成钟声和战斗音效。
- `assets/ChapterOne.ts` 从 Cocos resources 中载入原图，将网页画布作为动态纹理显示。此实现面向 Web Desktop 和 Web Mobile。
- `assets/resources/vigil` 包含从项目提供的「俯视RPG成套素材」中选取的 18 张 PNG。原素材目录无需随游戏一起提供。

## 修改后验证

在项目根目录运行以下命令。脚本使用 Node.js 和 TypeScript。若 TypeScript 未安装在当前项目中，可在命令末尾传入 Cocos 引擎自带的 `node_modules/typescript` 绝对目录。

```sh
node tools/check-chapter.cjs
node tools/pack.cjs
```

第一条命令检查配音与字幕匹配、行囊朗读、章节推进、战败重试、闪避、遗物和寻路。第二条重新生成离线试玩文件。Cocos 正式发布包需通过 Creator 构建面板重新构建，勾选 ChapterOne 为启动场景。
