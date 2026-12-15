# 第三方资源与素材来源

本说明用于列明公开仓库内第三方资源的来源与许可，不为项目自有代码、题库或手绘插画另行授予开源许可证，也不构成对所有内容的全球版权、商标或 AI 生成物可版权性保证。

## 字体

当前嵌入正式界面的字体为 **Caveat**（拉丁手写）、**Long Cang／龙藏体**（中文手写）与 **Roboto Mono**（代码等宽）。对应 TTF 保存在 `font-source/`，字体清单记录哈希；嵌入形式为 `assets/fonts/journal-fonts.css` 中的数据 URI。三项均按 SIL Open Font License 1.1 随附许可原文：

- `assets/fonts/caveat-OFL.txt`
- `assets/fonts/longcang-OFL.txt`
- `assets/fonts/robotomono-OFL.txt`

界面中的字体是设计用替代字体，不应误称为 Arial、楷体或其他系统字体。未在当前嵌入 CSS 中使用的候选字体及其许可文本不再随公开源码清单发布。

## 图标与音效

- 若界面／模板中保留 Lucide／Feather 图标路径，适用 `assets/Lucide-LICENSE.txt` 中的 ISC 及所列 Feather 图标的 MIT 许可；该文件随仓库保留。
- 本地反馈音效包含 Kenney 的 UI SFX／Interface Sounds 资源，适用 `assets/LICENSE.txt` 与 `assets/Interface-license.txt` 记载的 CC0 条款。旧版未引用音频不再列入当前源码清单；正式版仅使用 `confirmation_001.ogg`、`back_001.ogg`、`drop_001.ogg`、`bong_001.ogg`、`click1.wav`。

## 首页动画与插画

- 原始奶油色蜡笔小猫、手账、蜡笔、纸飞机与星星构图来自用户提供的原有插画；本仓库以 `assets/cat-loop.gif` 发布其动态版本。
- 动画候选由 AI 视频模型生成（MXAPI 的 Seedance 2.0 Fast，说明见 `AI_USAGE.md`），经项目所有者确认采用；随后用本地规则图像处理改为透明底 GIF，未使用第三方图库、素材包或音频。该 GIF 是生成式 AI 的派生输出，公开传播与商业使用的权利状态需发布者自行判断，本项目不作绝对保证。

## 题库与其他文本

`assets/banks.js`、`templates.js`、`design.js` 等包含项目维护者提供／允许改编的知识点、题目变式与界面配置，不声称每题原创、无争议或考试权威。引用教材、论文或网页的内容应以原始来源和适用授权为准；本项目未随仓库分发研究原稿或第三方付费资料。
