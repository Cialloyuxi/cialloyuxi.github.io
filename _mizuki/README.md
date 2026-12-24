# Yuxi 的个人博客

基于 [Mizuki](https://github.com/matsuzaka-yuki/Mizuki/tree/14da4262d8aa1d93dc8cff11705f14918ed7369f) 9.0 定制的中文博客。保留原项目授权和第三方声明。修改包含站点配置、内容、资源、导航、个人卡片、飘雪、归档和构建检查。

## 写作

- 使用 Node 24 和 pnpm 11。进入本目录后执行 `pnpm install`、`pnpm dev`。使用本地文章，保持 `ENABLE_CONTENT_SYNC=false`。
- 每篇文章在 `src/content/posts/` 中对应一个 Markdown 文件，参考现有文件或运行 `pnpm new-post -- my-note`。在文章头填写标题、日期、栏目和标签。
- 摄影日记可在 `public/images/` 中添加照片，用 `![说明](/images/name.webp)` 引用。上传前自行确认是否公开位置等照片信息。
- 个人简介页在 `src/content/spec/about.md`，弹窗在 `src/layouts/Layout.astro` 的 profileCard 中。侧栏近况在 `src/config/announcementConfig.ts`。
- 作品清单在 `src/data/projects.ts`，独立互动页和附件在 `public/`。
- 本地验证运行 `pnpm build`，再运行 `pnpm preview`。Vercel 使用项目目录的 vercel.json 构建并发布 dist。

正式站点为 [cialloyuxi.vercel.app](https://cialloyuxi.vercel.app/)。GitHub 仓库内，Vercel 使用 main 分支的 `_mizuki` 目录。旧版 GitHub Pages 保留在根目录，两者发布内容独立。
