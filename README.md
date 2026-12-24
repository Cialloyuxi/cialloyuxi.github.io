# Yuxi 的个人博客

[打开主页](https://cialloyuxi.github.io/) · [星夜花窗](https://cialloyuxi.github.io/tree.html) · [Test · 旋轮线实验](https://cialloyuxi.github.io/test.html)

HTML、CSS 和 JavaScript 静态站点。GitHub Pages 从 main 分支根目录发布。双击 index.html 可在本地预览。

## 新增一篇文章

打开 [posts.js](posts.js)，在 `entries: [` 下一行插入一个对象，保留末尾的逗号。修改示例中的日期、标题和正文，提交到 main 分支。每篇文章使用唯一的英文短名作为 id，发布后保留原来的 id，旧链接就能继续访问。

```js
{
  id: 'first-trip', title: '旅行笔记', date: '2026-12-25',
  category: '旅行经历', tags: ['散步', '冬天'],
  summary: '在这里写一句摘要。',
  body: ['第一段。', '第二段。']
},
```

- 每篇文章选一个栏目，可以有多个标签。栏目和标签由文章自动汇总，日期较新的排在前面。同一天按列表顺序展示。
- 在 categories 中列出希望固定显示的栏目。没有文章的栏目也会显示。给文章填写新栏目名会自动新增栏目。
- body 中每个字符串是一段纯文本。文章地址示例为 `https://cialloyuxi.github.io/#post/first-trip`。
- 封面可选。上传图片后在对象中加入 `cover: 'photo.webp',`。宽幅图片更适合首页。
- 添加独立项目时，把 HTML 和资源一起上传，使用 `url: 'project.html',` 代替 body。可参考 Test 条目。
- 网站和仓库均为公开状态。上传前请检查照片、位置和个人信息。

## 文件

- index.html、journal.css、journal.js 为主页、索引和文章模板。飘雪开关的状态仅保存在访客的浏览器里。
- test.html 和 roulette.js 为旋轮线实验。tree.html 为独立贺卡，#notes 打开圣诞树创作手记。
- 圣诞树灵感来自 [slandarer 的 MATLAB 圣诞树系列](https://gitee.com/slandarer/matlab---XMAS)。
