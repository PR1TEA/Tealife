---
title: 如何新增友链
description: 在 friendsconfig.ts 新增、排序与隐藏友链的步骤；不需要修改 Friends 页面。
pubDate: 2026-11-06
updatedDate: 2026-12-16
category: 使用说明
series: Tealife 指南
seriesOrder: 2
tags: ['Friends', '友链', '教学']
---

如果你只是想在 [Friends](/friends/) 里加个友链，打开 `src/config/friendsconfig.ts`，照着里面的「鼠子」再写一份，把名字、头像、简介和网址换掉就行了。

当然，记得把原来那份留着。不然加完一位朋友，朋友的数量倒是一点没变。

## 设定档位置

```text
src/config/friendsconfig.ts
```

打开以后先别急着改。上面的 `interface FriendLink` 是写给 TypeScript 看的，告诉它一条友链里应该有些什么。往下翻，找到 `export const friendsConfig: FriendLink[] = [`，朋友们都在这对方括号里。

## 栏位定义

| 字段      | 类型     | 必填 | 怎么填                                                  |
| --------- | -------- | ---- | ------------------------------------------------------- |
| `title`   | string   | 是   | 你希望显示的名字，可以用对方的昵称或站名。              |
| `imgurl`  | string   | 是   | 头像的图片地址。用对方网站的图标（favicon）也行。       |
| `desc`    | string   | 是   | 写在名字下面的那句简介。                                |
| `siteurl` | string   | 是   | 对方的网站地址，点卡片就去这里。                        |
| `tags`    | string[] | 否   | 留给自己整理用的标签，可以省略或写 `[]`，页面上看不到。 |
| `weight`  | number   | 否   | 数字越大，排得越靠前。不填按 `0` 算。                   |
| `enabled` | boolean  | 否   | 不填就显示，写 `false` 暂时隐藏。                       |

## 新增一位朋友

把下面这段放进 `friendsConfig` 数组，接在上一位朋友的 `},` 后面、最后的 `];` 前面。两条记录之间的逗号别漏了。

```ts
{
  title: '朋友名称',
  imgurl: 'https://example.com/avatar.png',
  desc: '一句简介',
  siteurl: 'https://example.com/',
  tags: ['Blog'],
  weight: 10,
  enabled: true,
}
```

把前四个字段换成朋友给你的资料，后三个不需要就删掉。最后的 `}` 后面也可以补个逗号，下次加人时就不用惦记这件事了。这里的 `example.com` 是举例用的，别指望它真的给你提供一个头像。

在项目根目录运行 `pnpm build`，再用 `pnpm preview` 打开本地预览。去 `/friends/` 看一眼头像，顺便点一下卡片。`imgurl` 和 `siteurl` 都是字符串，哪怕填反了，TypeScript 也不会觉得有什么不对。

## 显示规则

比如「鼠子」的 `weight` 是 `10`。新朋友也填 `10`，两个人就按数组里的先后顺序排。想把新朋友排在「鼠子」前面，填 `11` 就行。

假如对方换了域名，新地址还没告诉你，可以先把 `enabled` 改成 `false`，不用整段删掉。注意别加引号，页面只会过滤掉布尔值 `false`。等拿到新地址，改好 `siteurl`，再把 `enabled` 改回 `true` 或者删掉这一行。

剩下的每条记录都会显示成一张卡片，上面有头像、名字和简介。点卡片会在新标签页打开对方的网站。要是把所有人都藏起来，页面就只剩一句「目前还没有友链。」

## 不需要改的地方

`src/pages/friends/index.astro` 负责把这份名单排成卡片。至于导航栏里的 `Friends`，它来自 `src/config/site.ts` 里的 `SECTIONS`，指向的是整个友链页。

所以，哪怕明天多了十个朋友，改的也只有 `friendsconfig.ts`。改完重新构建就行。
