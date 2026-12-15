<p align="center">
  <img src=".github/assets/logo.webp" width="80" height="80" alt="Tealife" />
</p>

<h1 align="center">Tealife</h1>

<p align="center">
  PR1TEA 的个人博客 · Photography, moments &amp; writing<br />
  <a href="https://blog.pr1tea.org/">访问博客</a> ·
  <a href="https://blog.pr1tea.org/rss.xml">RSS</a> ·
  <a href="#本地运行">本地运行</a> ·
  <a href="#部署">部署</a> ·
  <a href="#english">English</a>
</p>

起初是看了许多 BVE Trainsim 线路作者的个人博客，也想有一个自己的。于是便有了 Tealife。

这里放我拍的照片，记几件不值得单独写成文章的小事，也留些篇幅给需要慢慢整理的文字。至于为什么叫 PR1TEA，写在了[《薄荷茶》](src/content/articles/mint-tea.md)里。

## 预览

<p align="center">
  <a href=".github/assets/screenshots/home.webp"><img src=".github/assets/screenshots/home.webp" width="76%" alt="桌面首页：壁纸上的俄文题字和 RSS、GitHub、邮箱入口" /></a>
  <a href=".github/assets/screenshots/mobile.webp"><img src=".github/assets/screenshots/mobile.webp" width="22%" alt="手机首页：竖屏壁纸与分行排列的链接" /></a>
</p>

|                                                    首页下半页 · Recent posts                                                    |                                                   摄影 · Photography                                                    |
| :-----------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------: |
| [![个人名片、当月日历和最近的文章](.github/assets/screenshots/home-content.webp)](.github/assets/screenshots/home-content.webp) | [![海边、街道和电车的摄影集](.github/assets/screenshots/photography.webp)](.github/assets/screenshots/photography.webp) |
|                                                     **文章列表 · Articles**                                                     |                                                 **文章内页 · Reading**                                                  |
|         [![按日期排列的文章与摘要](.github/assets/screenshots/articles.webp)](.github/assets/screenshots/articles.webp)         |  [![文章标题、系列、标签和自动目录](.github/assets/screenshots/article.webp)](.github/assets/screenshots/article.webp)  |

## 本地运行

Tealife 用 Astro 7 和 TypeScript 构建。文章和动态都是 Markdown 文件，照片也放在仓库里。构建时生成静态页面和 RSS，无需数据库或管理后台。

使用 Node.js `>=22.23.4` 和 pnpm `10.33.0`。项目的 [`.npmrc`](.npmrc) 指定了 Node.js `24.11.1`。

```bash
pnpm install
pnpm dev
```

| 命令                | 用途                                             |
| ------------------- | ------------------------------------------------ |
| `pnpm check`        | 检查 Astro 和 TypeScript                         |
| `pnpm build`        | 生成 `dist/`，包括页面、优化后的图片和 `rss.xml` |
| `pnpm preview`      | 在本地预览上一次构建的结果                       |
| `pnpm format:check` | 检查排版，不改写文件                             |

`pnpm dev` 和 `pnpm preview` 只运行 Astro。要在本地测试 Anubis 风格的验证页，请看[部署](#部署)。

## 写内容

在 [`src/content/articles/`](src/content/articles/) 新建 `first-post.md`，就有了 `/articles/first-post/`。下面是一篇完整的最小示例：

```markdown
---
title: '电车经过的时候'
description: '在松山市站等车时拍的一张照片。'
pubDate: 2026-11-06
category: '摄影'
---

原本想拍站台，按下快门的时候，电车刚好进站。
```

- 标题由页面生成。正文中至少有两个二级或三级标题（`##`、`###`）时，页面会自动显示目录。
- 可选字段有 `updatedDate`、`series`、`seriesOrder`、`tags`、`cover` 和 `coverAlt`。封面和正文图片都可以用相对路径。
- 支持 GFM 表格、Shiki 代码高亮和 KaTeX 公式。详见[文章格式与写作说明](src/content/articles/markdown-guide.md)和[字段定义](src/content.config.ts)。

| 想做什么           | 从哪里开始                                                                                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 发一条动态         | 在 [`src/content/moments/`](src/content/moments/) 新建 Markdown 文件，头部只需 `pubDate`。                                                                    |
| 加照片             | 将 AVIF、JPG、JPEG、PNG 或 WebP 放入 [`images/photography/`](images/photography/)。相册按文件名自然排序，如 `P1`、`P2`、`P10`。                               |
| 改站名、导航或名片 | 编辑 [site.ts](src/config/site.ts) 和 [profile.ts](src/config/profile.ts)。                                                                                   |
| 加友链             | 编辑 [friendsconfig.ts](src/config/friendsconfig.ts)。`weight` 越大越靠前，`enabled: false` 隐藏条目。另见[友链示例](src/content/articles/friends-guide.md)。 |
| 调整外观           | [global.css](src/styles/global.css) 管理颜色、字体和容器，[prose.css](src/styles/prose.css) 管理文章与动态的正文排版。                                        |

首页有桌面和竖屏两张壁纸。暖白的纸面、墨绿的题字和页眉下的双线，借了一点旧画报的样子。日期和日历上的星期日用朱红标出。标题用系统衬线字体，正文用 Inter 和 Noto Sans SC，日期与代码用 JetBrains Mono。

## 部署

<details>
<summary>Cloudflare Workers、首次部署与本地验证</summary>

Tealife 通过 **Cloudflare Workers + Workers Assets** 部署。`blog.pr1tea.org` 是 Worker `pr1teablog` 的自定义域。

```bash
pnpm build
pnpm exec wrangler deploy
```

`wrangler.jsonc` 将 `./dist` 作为静态资源目录，并设置：

- `assets.run_worker_first = true`：先运行 `src/worker.ts`。
- `assets.binding = "ASSETS"`：Worker 通过 `env.ASSETS.fetch()` 读取静态资源。

首次部署时，如果 Worker 还只有静态资产（没有 `main`），Cloudflare 不允许添加运行时 secret。先执行上面的 `wrangler deploy` 部署脚本，再运行：

```bash
pnpm exec wrangler secret put ANUBIS_SECRET
```

部署脚本后、设置 secret 前，站点会返回 503；设置完成后立即恢复。也可以 push 触发首次构建，然后在 Worker 的 Settings → Variables and Secrets 添加 secret。

`ANUBIS_SECRET` 是 Worker 的运行时 secret，只需设置一次；之后 Git push 触发的自动构建不会清除它。不要把它写进 `wrangler.jsonc`，也不要只放在构建变量里。

本地测试 PoW 门禁：

```bash
cp .dev.vars.example .dev.vars
# 修改 .dev.vars 中的 ANUBIS_SECRET
pnpm exec wrangler dev
```

`POW_DIFFICULTY` 可选，默认 `4`。`/rss.xml`、`/robots.txt`、`/_astro/*`、`/images/*` 与搜索引擎 bot 默认放行。

部署前请在 `src/config/site.ts` 中填写：

- `SITE.url`：正式网址，建议使用自定义域名作为 canonical。
- `SITE.description`：站点描述，用于 meta description 与 RSS。

如果 `SITE.url` 留空，RSS 中的文章链接可能会是相对路径。`.npmrc` 还配置了 Node 下载镜像；如果构建时下载 Node 停滞，可以检查该镜像设置。

</details>

## 授权与联系

- **代码**：[GNU GPL v3.0](LICENSE)（GPL-3.0-only）。
- **文章、动态与原创摄影作品**：不因代码采用 GPL 而自动适用 GPL；未经同意请勿转载或重用。
- **第三方素材与依赖**：遵循各自授权。技术栈图标来自 [Simple Icons](https://simpleicons.org/)（CC0 1.0），商标归各自所有者所有。
- **Anubis 吉祥物**：插画由 [CELPHASE](https://bsky.app/profile/celphase.bsky.social) 创作，按 MIT 许可使用；详见[授权说明](public/anubis/ATTRIBUTIONS.txt)。

Tealife / Copyright (C) 2026 PR1TEA · [GitHub](https://github.com/PR1TEA) · [PR1TEA@icloud.com](mailto:PR1TEA@icloud.com)

---

## English

Tealife is [PR1TEA’s personal blog](https://blog.pr1tea.org/). I started it after reading the personal sites of people who build routes for BVE Trainsim. It’s where I keep photographs, short notes, and the occasional longer piece. [The story behind the name](src/content/articles/mint-tea.md) is in Chinese.

[Desktop and mobile previews](#预览) · [RSS](https://blog.pr1tea.org/rss.xml) · [Deployment](#deployment)

### Run locally

Use Node.js `>=22.23.4` and pnpm `10.33.0`. The project pins Node.js `24.11.1` in [`.npmrc`](.npmrc).

```bash
pnpm install
pnpm dev
```

Run `pnpm check` for Astro and TypeScript diagnostics. `pnpm build` generates static HTML, optimized images, and RSS in `dist/`. Run `pnpm preview` to serve that build locally. Neither Astro command runs the Worker.

### Writing and configuration

- **Articles:** Add a Markdown file to [`src/content/articles/`](src/content/articles/) with `title`, `description`, `pubDate`, and `category`. See the [minimal example](#写内容), [schema](src/content.config.ts), and [writing guide](src/content/articles/markdown-guide.md). Two or more `##` or `###` headings produce a table of contents. GFM tables, Shiki highlighting, and KaTeX math are supported.
- **Moments:** Add a Markdown file to [`src/content/moments/`](src/content/moments/) with just `pubDate` in the frontmatter.
- **Photography:** Drop AVIF, JPEG, PNG, or WebP files into [`images/photography/`](images/photography/). Files are sorted naturally by name (`P1`, `P2`, `P10`).
- **Site and links:** Edit [site.ts](src/config/site.ts), [profile.ts](src/config/profile.ts), or [friendsconfig.ts](src/config/friendsconfig.ts). Friend links with higher `weight` appear first. Set `enabled: false` to hide one.
- **Styles:** [global.css](src/styles/global.css) defines the palette, typography, and containers. [prose.css](src/styles/prose.css) styles the body of articles and moments.

### Deployment

<details>
<summary>Cloudflare Workers, first deployment, and local testing</summary>

Tealife is deployed as a **Cloudflare Worker with Workers Assets**. `blog.pr1tea.org` is a custom domain on the `pr1teablog` Worker.

```bash
pnpm build
pnpm exec wrangler deploy
```

`wrangler.jsonc` serves `./dist` as static assets and sets:

- `assets.run_worker_first = true`: run `src/worker.ts` before assets.
- `assets.binding = "ASSETS"`: the Worker reads assets with `env.ASSETS.fetch()`.

On the first deploy, if the Worker currently has only static assets (no `main`), Cloudflare will not allow runtime secrets. Run the `wrangler deploy` step above first, then:

```bash
pnpm exec wrangler secret put ANUBIS_SECRET
```

The site returns 503 between deploying the script and setting the secret; it recovers immediately after. Alternatively, push to trigger the first build, then add the secret in the Worker's Settings → Variables and Secrets.

`ANUBIS_SECRET` is a Worker runtime secret. Set it once; later Git-push builds will not remove it. Do not put it in `wrangler.jsonc` or only in build-time variables.

To test the PoW gate locally:

```bash
cp .dev.vars.example .dev.vars
# set ANUBIS_SECRET in .dev.vars
pnpm exec wrangler dev
```

`POW_DIFFICULTY` is optional and defaults to `4`. `/rss.xml`, `/robots.txt`, `/_astro/*`, `/images/*`, and search engine bots pass through without a challenge.

Before deploying, set these in `src/config/site.ts`:

- `SITE.url`: the production URL, preferably a custom domain used as the canonical URL.
- `SITE.description`: the site description used for the meta description and RSS.

If `SITE.url` is empty, RSS item links may be relative. `.npmrc` also configures a Node download mirror; if installs stall during deployment, check that mirror setting.

</details>

### License

The code is licensed under [GPL-3.0-only](LICENSE). Articles, moments, and original photographs are **not** covered by the code license. Please ask before reusing them.

Third-party assets retain their own licenses. Technology icons come from [Simple Icons](https://simpleicons.org/) (CC0 1.0). The Anubis mascot was drawn by [CELPHASE](https://bsky.app/profile/celphase.bsky.social) and is used under the [MIT license](public/anubis/ATTRIBUTIONS.txt).
