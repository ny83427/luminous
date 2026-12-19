# Luminous

*A Novel of the Church of the East in Tang China* — the English edition of 景 (https://github.com/ny83427/jing), by Lao Tie and Claude.

景教在唐朝的沉浮。本仓库是长篇历史小说《景》的英译版，书名 *Luminous*。中文原版见 `ny83427/jing`。

## 目录结构（与 jing 一一对应）

| Luminous | jing | 内容 |
|---|---|---|
| `text/` | `正文/` | 英译正文，一章一个文件。文件名格式「三位序号-Vol卷号-Ch章号-英文章名.md」，序号与中文版相同：序章 000，尾声 087，附录 089–098，后记 099，附录十一起接在后记之后（100–105）。 |
| `working/` | `工作文件/` | 翻译工作文件：`toc.md`（书名、三部、卷名、章名中英对照）、`names.md`（人名地名术语英译表）、`translation-notes.md`（译法通则与待作者决定的问题）。 |
| `references/` | `参考资料/` | 参考资料。中文原始资料留在 jing，不重复存放；英译附录一至五已涵盖其内容。 |
| `cover/` | `封面/` | 英文版封面：总封面 `Main.jpg`，三部封面 `Vol1–3.jpg`；`cover/source/` 是 PNG 原图（1680×2380）。 |
| `tools/cover/` | `工具/封面设计/` | 封面生成脚本 `make_covers.py`，在中文版 `final_main.html` 的画面上换成英文字。 |
| `images/` | `图片/` | 正文插图（与中文版相同；附录十二的八幅地图为英文版重新生成的 `Appendix12-*.svg`）。 |
| `maps/` | `地图/` | 附录十二地图：SVG、两倍分辨率 PNG 与交互版地图集 `Luminous_Atlas.html`（网站上是 `atlas.html`）。 |
| `tools/maps/` | `工具/地图/` | 地图生成脚本（`bash tools/maps/make.sh`），由中文版改写，标注换成英文；章节检索读中文正文。 |
| `interactive/` | `互动/` | 附录十三、十四的三维场景源码（MapLibre、Three.js），界面与数据已译成英文；生成网站时复制到 `docs/interactive/`。 |
| `trailer/` | `预告片/` | 英文版预告片 `Luminous_trailer.mp4`（48 秒，1920×1080）。 |
| `tools/trailer/` | `工具/预告片/` | 预告片生成脚本 `trailer.py`（画面）与 `sound.py`（配乐），由中文版改写，字幕换成英文。 |
| `tools/site/` | `工具/build_site.py`、`工具/site/` | 阅读网站生成脚本 `build_site.py` 与 `style.css`、`app.js`、`interactive.css`、`interactive.js`（三维附录的全窗口外壳），版式与中文版相同，界面改英文。 |
| `docs/` | `docs/` | GitHub Pages 阅读网站（由 `tools/site/build_site.py` 生成，勿手改）。 |
| `CHANGELOG.md` | `修改记录.md` | 每一版改了什么，按时间倒序。 |

## 全书结构

LUMINOUS — three books, twelve volumes, eighty-six chapters.

- Prologue: Unearthed
- **Book One: ALAHA** (the book of Yisi, 755–765): Vol. 1 Guo Ziyi · Vol. 2 Li Guangbi · Vol. 3 The Pamir Road · Vol. 4 Xiangji Temple · Vol. 5 Chang'an · Vol. 6 The Shuofang Army
- **Book Two: MESSIAH** (the book of Jingjing, 765–818): Vol. 7 Water and Lamp · Vol. 8 The Daqin Monastery · Vol. 9 The Translation Hall
- **Book Three: WIND** (the book of the believers, 818–850): Vol. 10 Morning Praises · Vol. 11 Huichang · Vol. 12 Jade Gate
- Epilogue: The Steppe
- Appendices 1–16 · Afterword

逐章英文章名见 `working/toc.md`。

## 翻译进度

- 全书已译完：序章、第 1–86 章、尾声、附录一至十六、后记。2026-12 按中文版 `2551e74..bf6c7df` 同步：新增第五十一章《德默特》，原第五十一章起顺延一章（尾声 087），多章重译或小改，新增附录十二至十六（地图、两个三维附录、三威蒙度赞、唐人饭食），计划与记录见 `working/sync-plan-2026-12.md`。2026-11-27 按中文版第二轮修改（85 章）重译序章、第 34、37、52–85 章与尾声，新增附录十一，附录一、六、七、八同步。2026-11-25 按中文版大改后的新稿（84 章）把第 28 章至尾声全部重译，附录一、七、八、九与后记同步更新；各章末注明据中文哪一版译出。
- 阅读网站：https://ny83427.github.io/luminous/ （需在仓库 Settings → Pages 选 `main` 分支 `/docs` 目录）。
- 重新生成网站：`python3 tools/site/build_site.py`；重新生成预告片：`cd tools/trailer && python3 trailer.py && python3 sound.py`，再按 `tools/trailer/README.md` 说明合成。

## 版本约定

与中文版相同：

- 每章文末一行标注版本号、最后修改时间（美国中部时间）和状态；英译版另注明所据的中文版本，如 `v0.1 (translated from Chinese v0.5)`。
- 中文版某章改版后，英译跟着重译或修订，版本号加 0.1。
- 每次提交都在提交说明和 `CHANGELOG.md` 里写明改了哪些章、改了什么、为什么改。
