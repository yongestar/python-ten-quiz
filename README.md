# Python 十题练

离线安卓 Python 与机器学习知识练习应用。当前源码版本为 1.16（versionCode 21），安装名称沿用“Python 复习”，页面为“十题手账”。

## 功能
- 每日十题，基础题库与重点题库可选，最多混入两道已有错题。
- 本地共 20,120 道题，重点题 120 道；大量基础题为数据或代码变式，不代表同等数量的知识点。
- 答题反馈、解析、错题复习、每日打卡和进度持久化。
- 当前版本完全离线，无 AI 接口、无 API Key 配置；不要与旧版八题练的 DeepSeek 功能混淆。
- 已嵌入字体，附带字体、图标与音效的原始许可证。

## 本地预览与检查
需要已安装 Node.js 与 Python 3，无需安装 npm 依赖。

```sh
node check.cjs
python -m http.server 8000 --directory assets
```

打开 http://localhost:8000 。浏览器预览与安卓的学习记录相互独立。安卓需要 Android 7.0 或更新版本及系统 WebView。

## 构建 APK
需要 JDK 17+ 和 Android SDK（platforms/android-35、build-tools/35.0.0），由用户从官方渠道安装。PowerShell：

```powershell
./build.ps1 -JavaHome '<JDK目录>' -SdkRoot '<Android SDK目录>'
```

生成 `output/Python-Ten-Quiz-unsigned.apk`，需使用自己的签名密钥签名后才能安装。个人发行签名与密码不在仓库中；不同签名不能覆盖安装原版。生成包为未签名包，不会自动创建或读取任何个人密钥。

## 目录
- assets/：离线题库、交互、样式、嵌入字体和音效。
- src/Main.java：安卓 WebView 容器，禁止网络加载。
- res/、AndroidManifest.xml：安卓图标和应用配置。
- check.cjs：题库、十题提交逻辑、错题与打卡检查。

## 数据与限制
学习记录保存在设备本地；卸载或清除应用数据会丢失记录。浏览器版只用于预览。原始 PDF、notebook、研究数据、设计工作台、SDK、签名、旧安装包与缓存未随仓库发布。源代码中的学习题由原材料知识点改编，需要使用者审核；不保证每道题正确。

本次发布检查不等于实体设备验证或病毒扫描。字体保留已有设计选择，不声称它们就是 Arial 或楷体。

## 权利与第三方资源
本仓库公开不等于授予开源许可：项目自有代码与题库暂未指定开源许可证。第三方资源按其原许可证使用，见 THIRD_PARTY_NOTICES.md。发布者仍需确认学习资料改编内容的公开传播权利。
