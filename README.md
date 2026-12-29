# 洪崖洞 · A City of Light

[打开在线三维场景](https://ryoukuu-k.github.io/HongyaNight/) · [观看 72 秒短片](https://ryoukuu-k.github.io/HongyaNight/film.mp4)

[![嘉陵江上的洪崖洞夜景与千厮门大桥](docs/preview.jpg)](https://ryoukuu-k.github.io/HongyaNight/)

使用 Three.js 和 WebGL 2 程序化构建重庆洪崖洞、嘉陵江和千厮门大桥。场景包含错层吊脚楼、实时水面反射、行人、车流、江轮与远处的山城夜景。建筑位置、尺度和夜间照明有艺术处理。

## 游览

建议使用开启硬件加速的 Chrome 或 Edge。拖动旋转视角，滚轮或双指缩放，按 0 复位缩放。底栏提供四个主要机位，“更多”可选择街巷和步行路线。按 G 登桥、V 切换实景同角机位、H 隐藏界面。

点击右上角“看影片”，自然播完即可接手片尾的三维视角。提前关闭影片会回到原视角。

## 本地运行

下载本仓库并解压，直接打开 docs/index.html 即可离线游览。保留同目录的 film.mp4 可使用影片入口。

## 构建

安装 Node.js 和 npm，在仓库根目录运行以下命令。

~~~sh
npm ci
npm run web
~~~

生成的 docs/index.html 与 docs/film.mp4 一起部署。GitHub Pages 从 main 分支的 docs 目录发布。修改源码后，请重新构建并提交更新后的页面。

npm run build 会生成独立版洪崖洞.html，使用上一级目录的原始高清影片。npm test 用 Chrome 测试独立版。详见[工程说明](说明.md)和[实景依据](实景依据.md)。

## 目录与许可

- src 包含建模、材质、灯光、相机和交互代码。
- media 包含电影版运镜、着色器、合成和验证工具。公开仓库提供完成混音的网页版影片，未附独立音轨母带和本机字体。运行网页无需这些文件。
- 本项目原创代码按 [MIT](LICENSE) 开源。Three.js 沿用[原许可](licenses/THREE-LICENSE)。影片、配乐和展示图片不在代码许可范围内。
