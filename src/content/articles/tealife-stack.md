---
title: Tealife 的构成与技术栈
description: 拿《新电脑》做个实验，看看一篇 Markdown 是怎么跑到首页、文章列表和 RSS 里的。
pubDate: 2026-11-06
updatedDate: 2026-12-22
category: 开发笔记
series: Tealife 指南
seriesOrder: 3
tags: ['Astro', '技术栈', 'blog']
---

我装了一台有 32 个物理核心、128GB 内存和两张独立显卡的工作站，然后用它打开 nano，写了一篇[《新电脑》](/articles/new-computer/)。

假如你在首页看过它，点进 Articles 又看了一遍，订阅了 RSS，打开订阅器，还是它。

那么，从我在 nano 里按下 Ctrl + O，到你在浏览器里看到那张乱七八糟的电脑桌，中间到底发生了些什么？

## 骨架：Astro 与几个页面

先说个扫兴的事实。按下 Ctrl + O，确认文件名，文件就保存了。到此为止。哪怕你现在把网页刷新一万次，也看不到我刚写的东西。

还得构建和发布。Tealife 用的是 Astro 7，页面写在 `src/pages/` 里，构建命令是 `pnpm build`。构建完，打开 `dist/`，你就能找到这些东西：

```text
dist/
├── index.html
├── articles/
│   ├── index.html
│   └── new-computer/
│       └── index.html
└── rss.xml
```

当然，我只列了和这篇文章有关的几项。还有[摄影](/photography/)、[动态](/moments/)、[友链](/friends/)和其他文章，以及一大堆名字长得莫名其妙的图片、字体和样式文件。

四个地方都能找到《新电脑》。好在我只写了一遍。

## 内容：Markdown 进来，HTML 出去

打开 `src/content/articles/new-computer.md`，最上面有两行 `---`，中间夹着标题、摘要、日期、分类和封面路径。这几行叫 frontmatter。下面才轮到我抱怨内存涨价。

Astro 把这个目录里的文章读进 `articles` 集合，按 `src/content.config.ts` 里的规则检查字段。接下来，各个页面用 `getCollection('articles')` 取出自己需要的东西：

- 首页按发布日期从新到旧取五篇。第一篇单独放，有封面就把封面放在右边。剩下的按日期分组，同一天不用写四遍。
- [文章列表](/articles/)取全部文章，显示日期、分类、标题和摘要。
- 文章页调用 `render()`，把正文交给 `ArticleLayout` 排版。二级和三级标题加起来至少有两个时，页面会把它们做成目录。
- `src/pages/rss.xml.ts` 取标题、链接、发布日期和摘要，写进订阅源。订阅器里没有我那十张照片，倒也不必怀疑它坏了。

所以，如果我把「我装了一台奇怪的电脑」改成「我装了一台正常的电脑」，只改 `description` 就够了。至于读者看完以后信不信，那是另外一回事。

Markdown 由 `@astrojs/markdown-remark` 的 unified 处理器解析。代码高亮用 Shiki，数学公式由 `remark-math` 识别，再交给 `rehype-katex` 排版。想看看它们到底能折腾出些什么，可以去读[《文章格式与写作说明》](/articles/markdown-guide/)。我在那里放了个卡尔曼滤波器。

## 画面：浅灰、壁纸与毛玻璃

早先我把名片、日历和文章一起摆在壁纸上，面板后面加了毛玻璃。结果是，找了一张自己喜欢的壁纸，又花了不少心思让自己看不清它。

现在首屏的俄文题字下面还留着一层浅灰色遮罩。往下滚，遮罩跟着题字一起走，下面的壁纸固定不动。最新文章、往期文章和摄影各占一块象牙白的底，空隙里能直接看到原图。桌面用横图，手机竖着拿的时候用另一张。

`src/styles/global.css` 里可以找到这些颜色。背景是浅灰 `#e7e7e7`，面板是象牙白 `#f7f6ef`，正文是深灰 `#3b3c38`。薄荷绿 `#b9deca` 和浅鲑粉 `#efc2b0` 只占很小一块。要是想改文章的行距，去找 `src/styles/prose.css`。

正文里的西文用 IBM Plex Sans，中文用 Noto Sans SC，日期和代码用 IBM Plex Mono。标题用系统里的衬线字体。至于公式，还是让 KaTeX 自己处理吧。

## 小互动：日历与复制

点一下首页 Articles 旁边的日期，能看到这个月的日历。它用的是你设备上的本地时间。假如你在月底看到的月份和我不一样，有可能我们只是没住在同一个时区。

文章的发布日期则按 UTC 取年月日。要是我写了 `2026-12-15`，总不能因为你换了个地方看博客，我就提前一天把电脑装好了。

首屏的 RSS 和邮箱按钮会往剪贴板里写入订阅地址和邮箱地址。GitHub 那个按钮比较老实，点了就去 GitHub。

## 图片与资料

《新电脑》的十张照片放在 `src/content/articles/images/new-computer/`。其中 `P10.avif` 写在 `cover` 里，另外九张写在正文里。假如我在正文开头再插一次 `P10.avif`，你就得连续看两遍我的电脑桌。

[摄影集](/photography/)是另一回事。照片放在 `images/photography/`，`src/utils/photos.ts` 按文件名自然排序，所以 `P2` 在 `P10` 前面。首页那三张小图也从这里取。文章配图不会因为我碰巧给它们起了同样的名字就跑进相册。

站名和导航在 `src/config/site.ts`，头像和个人签名在 `src/config/profile.ts`。想加个朋友，改 `src/config/friendsconfig.ts` 就行，[这里有个例子](/articles/friends-guide/)。

## 部署：从 GitHub 到 Cloudflare Workers

我把《新电脑》推送到 GitHub 的 `PR1TEA/Tealife` 仓库以后，Cloudflare 就开始从 `main` 分支构建和部署。那次一共花了 1 分 20 秒。至于装这台电脑花了多久，还是别问了。

`blog.pr1tea.org` 是我给 `pr1teablog` 绑的自定义域名。Astro 把文章、照片和字体都放在 `dist/` 里，`wrangler.jsonc` 告诉 Cloudflare 去哪里找它们。你打开 `/articles/new-computer/` 时，拿到的就是构建时写好的 HTML。

## 那只猫还在算什么

我在 kernel.org 上见过 Anubis，觉得有意思，也想给自己的博客装一个。

最早我写了个 Cloudflare Worker，拦在静态文件前面。你想看我花了 1999 块钱买的显卡，得先借我一点 CPU。浏览器要反复换数字，直到算出的 SHA-256 摘要以四个零开头。平均得试 65,536 次。

后来我发现，显卡是我买的，电费却要你出。更麻烦的是，碰到不会跑 JavaScript 的阅读工具，它连显卡的照片都看不见。

现在我把题目搬到了页面下方的小卡片里。浏览器另开一个 Web Worker 算题，找到开头两个零就收工，平均试 256 次。你可以看看这回运气怎么样，也可以按 Esc。算了 1.5 秒还没找到，我就当它今天请假了。

这个 Web Worker 跑在你的浏览器里。关掉 JavaScript，猫就不来了，文章还在。浏览器会在本地记住见过它的时间，接下来 30 天里，你可以放心地多看几遍我的电脑桌。

`/rss.xml` 由 Astro 在构建时生成，不要求订阅器去做那道题。订阅源用 `SITE.url` 给每篇文章拼出完整网址，这样从阅读器里点开《新电脑》，就能直接看到我的电脑桌。自己部署时，记得把它改成带协议的完整站点地址。

## 为什么是这些选择

写到这里，估计有人要问了。你不是说自己只想写个博客吗？

是啊。

好在我要写下一篇文章的时候，并不需要记住上面这些东西。新建一个文本文件，写几行开头，剩下的时间就可以拿来琢磨，怎么解释我为什么给一张显卡绑了两个机箱风扇。

这件事比配置 Astro 难多了。
