# 音频、配音与重听

**检索词** 音效、音频、BGM、配乐、音乐、语音、旁白、静音、历史回放、重听、音量、FFmpeg、VigilSound、JourneyAudio、cues

[音效设计](../../../requirements/09_audio/nywm_Audio.md)目前仅有标题，[策划索引](../../../requirements/README.md)标为待补充。查交互规则看[对话系统](../../../requirements/04_dialogue/nywm_DialogueSystem.md)第三至六节，查游戏音频导出流程看[工程开发规范的资源更新](../../../nywm_Engineering.md#资源更新)。新音效的音色、时长和混音目标若无明确出处，应列为待定。

## 改动会影响什么

| 任务 | 阅读与复查 |
| --- | --- |
| 改台词或标点 | 遵守[故事必读顺序](01_story.md)。先确定场次、实际说话人、玩家当时知道的称呼和演出时点。涉及配音制作或游戏实装时，再核对母版台词、切点、导出索引以及现场和历史的播放。 |
| 静音、配音缺失或加载迟到 | 依[对话专题](04_dialogue.md)保留已显示的文字和必要动作。配音不可用时按阅读节奏推进，迟到结果不得推动下一页。区分“没有配置配音”与“已配置但没加载成功”。 |
| 单句重听或跨章回放 | 重听保留文字和进度，不再发放物品或触发演出。回放保留当时称呼，仅可访问该存档已发生的记录。开关历史时核对配音、演出和自动计时能否从断点恢复。 |
| 调整战斗提示或场景音 | 核对[战斗规则](05_combat.md)的起手与判定、[场景设计](03_scenes.md)的动作时点。关键提示在静音时仍须可辨。 |

## 当前实现与导出

- [VigilSound.speak](../../../assets/script/audio/VigilSound.ts)去掉换行后以台词文本查片段和时长。改标点可能导致查找落空，同句异人也不能仅凭文字判定归属。对话设计第九节区分现状与后续建议。
- [JourneyAudio](../../../assets/script/audio/JourneyAudio.ts)处理配乐、语音、音效及异步加载。查换句、离页、暂停后迟到的资源时，关注旧请求的持有者是否已关闭。面向原生平台沿用引擎音频接口。
- 配音母版在 `assets/VigilVoices.json`。从根目录运行 `npm --prefix tools run audio` 时，[配音导出工具](../../../tools/audio/export-audio.cjs)通过 FFmpeg 生成配乐、逐句片段、`assets/resources/sound/cues.json` 和导出签名。参数音效另由[音效导出工具](../../../tools/audio/export-effects.cjs)和 `npm --prefix tools run effects` 更新。知识索引维护无需执行这两条导出命令。
- [开发记录](99_records.md)中的声线想法、按键和曲目参考只供追溯。回答实装问题需查现有代码和资源，未试听或未运行的表现不能写成已验证。
