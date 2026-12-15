# Python 十题练

离线安卓 Python 与机器学习知识练习应用。仓库当前版本 **1.23（versionCode 28）**；安装包显示名称为“Python 复习”，界面为“十题手账”。

## 下载安装

- 最新安装包：[Releases · Python 十题练](https://github.com/yongestar/python-ten-quiz/releases/latest)
- 当前正式版：`Python-Ten-Quiz-v1.23.apk`
- 系统要求：Android 7.0（API 24）及以上，使用系统 Android System WebView。
- 1.23 安装包大小 7,728,662 字节，SHA-256：`CB04D67722E88AEB03A4915EFABF460BAEDDDE84C83E90F5690ED79B6792795F`，已做 APK v2 / v3 签名。
- 官方安装包使用项目维护者的签名密钥。不同签名不能覆盖安装，请先备份或按需卸载旧版；卸载或清除应用数据会丢失本机学习记录。

## 首页动态插画

![首页透明底小猫手绘动画](assets/cat-loop.gif)

首页静态小猫已替换为透明底循环 GIF：保留奶油色蜡笔手绘、深蓝轮廓和手账场景，小猫眨眼、轻摆尾巴；纸底改为透明索引，直接显示应用纸色 `#faf9f5`。动画由 Seedance 2.0 Fast 基于用户原有小猫插画生成候选，经用户确认采用后做本地透明化与重新编码，不包含音轨。详见 [AI_USAGE.md](AI_USAGE.md) 与 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## 功能

- 首页提供“重点题库”“基础题库”和“错题库”；两个题库入口直接进入对应题库的当日十题，不再使用旧的“每日复习”入口。
- 每日十题去重抽题、当天首次提交后固定题组；可续做当天的练习，补入已有错题时按既有规则限量。重点题库 120 道，基础题库 20,000 道；大量基础题为数据或代码变式，不代表同等数量的独立知识点。
- 答题后内联显示解析；未作答时显示可拖动的“正确／错误”对撞条，作答后该位置变为唯一的下一动作按钮（下一题、返回错题库或去日历打卡）。
- 答对／答错有本地音效；选错项有红色外框，答错后有短促的四带信号撕裂故障特效；系统减弱动效时不播放这些运动反馈。
- 答错自动进入错题库，可专项重答；重答正确后从错题库移除并显示碎纸，重答错误继续保留。答完当天第十题后自动记录当天并进入打卡日历。
- 题库、解析、界面、字体、图标与音效全部随应用离线分发。Android WebView 禁止网络加载；没有网络权限、AI 接口、账号或 API Key 配置。

## 本地预览与检查

需要 Node.js；预览推荐 Python 3，无需安装 npm 依赖。

```sh
node check.cjs
node check-daily-diversity.cjs
python -m http.server 8000 --directory assets
```

打开 `http://localhost:8000/` 可看浏览器预览；它与安卓本机学习记录相互独立。两个 Node 检查覆盖题库规模、每日抽题与去重、错题归集和重答移除、重复提交、第十题打卡，以及当前界面关键交互、正确／错误按钮位置、音效映射、故障特效样式与透明 GIF 标志位。浏览器无头验证与自动检查不等于实体设备验证或病毒扫描。

## 从源码构建 APK

需要 Windows PowerShell、Node.js、JDK 17+ 和 Android SDK：`platforms/android-35`、`build-tools/35.0.0`。请从官方渠道安装这些工具。

```powershell
./build.ps1 -JavaHome '<JDK目录>' -SdkRoot '<Android SDK目录>'
```

脚本会用 `assets/design.js` 中已选字体读取 `font-source`，校验字体哈希与 SIL OFL 许可后生成 `assets/fonts/journal-fonts.css`，再编译 `src/Main.java` 并打包 `output/Python-Ten-Quiz-unsigned.apk`。仓库不包含签名密钥或密码；公开脚本只产生未签名包，需要用自己的密钥签名后才能安装，不能覆盖官方签名版。

## 目录

| 路径 | 用途 |
|---|---|
| `assets/index.html`、`screens.js`、`ui.js`、`study.js`、`feedback.js` | 离线界面、抽题、答题、错题库、日历与音频反馈 |
| `assets/banks.js`、`templates.js`、`design.js` | 题库、题面模板和已编译的界面配置 |
| `assets/*.css`、`assets/fonts/` | 界面样式、已嵌入字体与许可证 |
| `assets/cat-loop.gif` | 首页透明底动态小猫（正式资源） |
| `src/Main.java` | 安卓 WebView 容器，禁止网络与外部导航 |
| `res/`、`AndroidManifest.xml` | 图标、应用配置、版本与离线权限 |
| `font-source/`、`embed-fonts.cjs` | 当前选定字体的原始 TTF、哈希清单与嵌入脚本 |
| `build.ps1`、`check*.cjs` | 公开未签名构建与本地检查 |
| `CHANGELOG.md`、`AI_USAGE.md`、`THIRD_PARTY_NOTICES.md` | 更新说明、AI 使用记录与第三方资源声明 |

仓库只保留当前正式界面实际引用的源码和资源。旧版模板、过时音频、旧测试入口、仅设计工作台使用的文件、研究原稿、SDK、签名材料、缓存以及尚未获准接入的 3D 印章样机不随源码仓库发布。Releases 中的官方 1.23 APK 是既有已签名成品，功能与仓库当前版本一致；旧版安装包不再作为下载提供，正式下载以 Releases 中的当前版本为准。

## 数据、AI 与责任边界

- 学习记录仅保存在设备本地；项目没有云端同步。
- 题库由原材料知识点改编，部分基础题为变式；不保证每题绝对正确或适用于正式考试，重要内容请以教材、规范和人工复核为准。
- 小猫动画是经用户确认后采用的 AI 辅助生成与本地图像处理成果；生成工具、用途、修改和未验证项记在 [AI_USAGE.md](AI_USAGE.md)。
- 本仓库公开不授予项目自有代码与题库的开源许可证；第三方字体、图标和音效按各自许可证使用，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
- 发布检查基于本机自动化检查、无头 Edge 渲染与 APK 签名／封包核对；未在实体 Android 设备上完成安装、触控、音效响度或性能验证，也未做全面版权与杀毒审查。
