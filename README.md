# CS329Z · Engineering AI Agents

[在线阅读](https://vanisfor.github.io/CS329-Learning/) · [课程目录](docs/index.md) · [Lecture 05 源代码](https://github.com/cs329z/lecture5-frameworks)

非官方中文笔记，收录 15 讲共 1335 页。原课件归 Stanford CS329Z 授课团队及相应权利人所有。中文算例为学习补充。08、10、14、16 未提供。Notebook 分析基于静态阅读。

使用 Node.js 24，执行 npm ci 后运行 npm run dev。本地检查用 npm run build 和 npm run preview。推送 main 后由 GitHub Actions 发布到 Pages。

中文精讲位于 docs/lectures，逐页 Markdown 位于 docs/slides，页图位于 docs/public/slides。新增讲次时使用两位编号并更新 docs/index.md。侧栏自动读取讲次文件的首行标题。课件转录使用 Poppler 的 pdftotext -layout，图像用 pdftoppm 渲染后转为 WebP。提取文字可能丢失连字或公式，请对照页图。

## 逐页精读

从课程目录点击讲名进入双栏阅读。左右方向键翻页，输入页码按回车跳转，点击图片放大，按 Esc 返回。每一页均可用地址栏链接分享，例如 [第 5 讲第 109 页](https://vanisfor.github.io/CS329-Learning/slides/05.html#p109)。

每份 docs/slides/NN.md 的 pages 与页图数量一致。按 p1 至 pN 编号的具名插槽中，第一段说明本页要点，第二段是相邻主题共享的背景，折叠区保留自动提取原文。图像路径由 SlideReader.vue 按讲次与页码生成。
