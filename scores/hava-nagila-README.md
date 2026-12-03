# Hava Nagila / הבה נגילה / 让我们欢乐

这是一个 36 小节的 NeonScore 电子编曲模板，基于传统希伯来/以色列民歌 **Hava Nagila**。

## 基本信息

| 项目 | 内容 |
| --- | --- |
| 曲式 | 2 小节前奏 + A 8 + A' 8 + B 8 + A 8 + 2 小节尾奏 |
| 长度 | 36 小节 / 约 70 秒 |
| 速度 | 124 BPM |
| 拍号 | 4/4 |
| 调性 | A 小调 |
| 风格 | Dreamwave / Klezmer 电子配器 |
| 音轨 | 6 轨 / 1,256 音符 |

## 音轨

| 轨道 | 音色 | 作用 |
| --- | --- | --- |
| 主旋律（长笛/单簧管风） | `softFlute` | Hava Nagila 主旋律 |
| 玻璃琶音 | `glassArp` | 和弦琶音 |
| 模拟低音 | `analogBass` | 低音 |
| 暖色铺底 | `warmPad` | 和弦铺底 |
| 门限鼓组 | `gated80s` | 80s 门限鼓 |
| 八度副旋律 | `crystalLead` | A' 段的高八度点缀 |

## 和弦

- A 段：`Am | E7 | Am | E7 | Am | Dm | E7 | Am`
- B 段：`Am | Am | Dm | Dm | Am | Am | E7 | Am`

## 旋律来源

- 曲名：**Hava Nagila**（希伯来语：הבה נגילה，“让我们欢乐”）
- 类型：传统希伯来/以色列民歌
- 旋律常被归于 **Abraham Zvi Idelsohn**（1918 年记谱/发表）
- 参考 ABC 记谱：[abcnotation.com — Hava Nagila](https://abcnotation.com/tunePage?a=trillian.mit.edu/~jc/music/abc/Contra/KC/KF_B/0018)
- 本工程是 4/4、A 小调的简化电子编曲，不是对某一版录音的逐音复刻。

## 文件

- `hava-nagila.nst`：可直接用 VSCode / 记事本修改的文本谱模板
- `hava-nagila-neonscore.json`：完整工程（音色、和弦、效果）
- `hava-nagila.mid`：导出的 MIDI

`.nst` 里的 `chords` 行是阅读用的注释；实际和弦保存在工程 JSON。谱面本身已经写出了铺底和琶音音符，所以导入 NST 不会丢声部；如果要保留可重新生成的和弦标记，请用工程 JSON。

## 修改建议

1. 先在 `.nst` 里改主旋律，或直接在钢琴卷帘拖动音符；
2. 换 `softFlute` 为 `squareHero` / `neonSaw` 可以得到更合成器的音色；
3. 把鼓组从 `gated80s` 换成 `studio84` 或 `tape` 可以改变年代感；
4. 调整 `swing`（当前 8）可以改变 Hora 的律动；
5. 导出 WAV 前先试听，确认铺底与琶音不会盖住主旋律。
