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

我本来是去找 BVE Trainsim 线路的。

许多线路作者都有自己的博客。有人把作品放在 GitHub，有人丢个网盘链接了事。线路是找到了，可是看了半天别人的博客，我也想要一个。

于是便有了 Tealife。

我在这里放些自己拍的照片，偶尔写几句动态。要是有件事三两句话解释不清楚，比如我花了 1999 块钱买的专业显卡，怎么就被我拿去显示字符了，那就单独写一篇[《新电脑》](src/content/articles/new-computer.md)。

至于 PR1TEA 是怎么来的，见[《薄荷茶》](src/content/articles/mint-tea.md)。

## 预览

<p align="center">
  <a href=".github/assets/screenshots/home.webp"><img src=".github/assets/screenshots/home.webp" width="76%" alt="桌面首页：壁纸上的俄文题字和 RSS、GitHub、邮箱入口" /></a>
  <a href=".github/assets/screenshots/mobile.webp"><img src=".github/assets/screenshots/mobile.webp" width="22%" alt="手机首页：竖屏壁纸与分行排列的链接" /></a>
</p>

|                                                            首页下半页 · Recent posts                                                            |                                                   摄影 · Photography                                                    |
| :---------------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------: |
| [![个人介绍、最新文章、按日期分组的文章和摄影入口](.github/assets/screenshots/home-content.webp)](.github/assets/screenshots/home-content.webp) | [![海边、街道和电车的摄影集](.github/assets/screenshots/photography.webp)](.github/assets/screenshots/photography.webp) |
|                                                             **文章列表 · Articles**                                                             |                                                 **文章内页 · Reading**                                                  |
|                 [![按日期排列的文章与摘要](.github/assets/screenshots/articles.webp)](.github/assets/screenshots/articles.webp)                 |  [![文章标题、系列、标签和自动目录](.github/assets/screenshots/article.webp)](.github/assets/screenshots/article.webp)  |

[手机上往下滑](.github/assets/screenshots/mobile-content.webp)还能看到最新一篇文章的封面。点 Articles 旁边的日期就能打开日历。

## 本地运行

把仓库拉下来，文章、动态和照片就都在你硬盘上了。没有数据库，也没有管理后台。

Tealife 用 Astro 7 和 TypeScript 写成。项目要求 Node.js `>=22.23.4`，使用 pnpm `10.33.0`。[`.npmrc`](.npmrc) 指定的 Node.js 版本是 `24.11.1`。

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

我写[《新电脑》](src/content/articles/new-computer.md)用的是 nano。你当然可以用别的编辑器。

比如在 [`src/content/articles/`](src/content/articles/) 里新建一个 `first-post.md`，把下面这几行放进去，保存。打开本地开发服务器的 `/articles/first-post/`，就能读到这篇短得有些过分的文章了。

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

正文里的西文和数字用 IBM Plex Sans，中文用 Noto Sans SC，日期和代码用 IBM Plex Mono。字体随站点一起提供。标题用系统衬线字体，所以你在自己电脑上看到的「新电脑」三个字，可能和截图里长得不太一样。

<details>
<summary>页面用色：常用色名、十六进制色值和 HSL 色相</summary>

色名是近似的，实际取色以 [CSS 变量](src/styles/global.css) 为准。色相角按 sRGB 换算，保留一位小数。浅灰的三个通道数值相等，没有可定义的色相。

| 常用色名 | sRGB      | 色相 H | 用在哪里                         |
| -------- | --------- | ------ | -------------------------------- |
| 浅灰     | `#E7E7E7` | 无     | 页面底色                         |
| 象牙白   | `#F7F6EF` | 52.5°  | 内容面板、代码底色               |
| 炭灰     | `#32342F` | 84.0°  | 标题、按钮文字                   |
| 深灰     | `#3B3C38` | 75.0°  | 正文                             |
| 鼠灰     | `#60615A` | 68.6°  | 摘要、次要文字                   |
| 浅暖灰   | `#CECEC3` | 60.0°  | 分隔线                           |
| 暖灰     | `#A3A498` | 65.0°  | 面板边框                         |
| 灰绿     | `#406858` | 156.0° | 日期、正文链接、焦点轮廓         |
| 薄荷绿   | `#B9DECA` | 147.6° | GitHub、全部文章、选中文字的底色 |
| 浅鲑粉   | `#EFC2B0` | 17.1°  | RSS、最新文章标记、日历中的今天  |
| 红棕     | `#875345` | 12.7°  | 日历中的星期日                   |

</details>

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

要在本地试一下验证页，不必先部署到 Cloudflare。在项目根目录运行以下命令。如果已经有了 `.dev.vars`，就跳过复制那一步。

```bash
cp .dev.vars.example .dev.vars
# 修改 .dev.vars 中的 ANUBIS_SECRET
pnpm build
pnpm exec wrangler dev
```

`POW_DIFFICULTY` 可选，默认为 `4`。配置好密钥后，访问 `/rss.xml`、`/robots.txt`、`/_astro/*`、`/images/*` 不需要验证。Worker 也会放行名单里的爬虫，按 User-Agent 匹配。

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

I went looking for BVE Trainsim routes and ended up wanting a blog of my own. A lot of the people who make those routes have one. [Tealife](https://blog.pr1tea.org/) is mine.

I post photographs, short notes, and the occasional long explanation of how I ended up using a workstation GPU to [display a text console](src/content/articles/new-computer.md). If you’re wondering where the name PR1TEA came from, [I wrote about that too](src/content/articles/mint-tea.md). Both posts are in Chinese.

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

To test the challenge locally, skip the deploy step. Only copy the example if you don’t already have a `.dev.vars` file.

```bash
cp .dev.vars.example .dev.vars
# set ANUBIS_SECRET in .dev.vars
pnpm build
pnpm exec wrangler dev
```

`POW_DIFFICULTY` is optional and defaults to `4`. With the secret configured, `/rss.xml`, `/robots.txt`, `/_astro/*`, `/images/*`, and requests matching the User-Agent allowlist pass through without a challenge.

Before deploying, set these in `src/config/site.ts`:

- `SITE.url`: the production URL, preferably a custom domain used as the canonical URL.
- `SITE.description`: the site description used for the meta description and RSS.

If `SITE.url` is empty, RSS item links may be relative. `.npmrc` also configures a Node download mirror; if installs stall during deployment, check that mirror setting.

</details>

### License

The code is licensed under [GPL-3.0-only](LICENSE). Articles, moments, and original photographs are **not** covered by the code license. Please ask before reusing them.

Third-party assets retain their own licenses. Technology icons come from [Simple Icons](https://simpleicons.org/) (CC0 1.0). The Anubis mascot was drawn by [CELPHASE](https://bsky.app/profile/celphase.bsky.social) and is used under the [MIT license](public/anubis/ATTRIBUTIONS.txt).
