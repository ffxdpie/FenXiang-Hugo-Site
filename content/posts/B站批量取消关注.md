---
date: 2026-12-05T15:33:08+08:00
lastmod: 2026-12-05T15:58:02+08:00
draft: false
title: "B站批量取消关注"
author: "Fen Xiang"
description: "使用浏览器开发者工具批量取消哔哩哔哩关注列表中的账号，并说明操作风险与注意事项。"
summary: "在浏览器控制台执行脚本，按页批量取消关注。请先备份关注列表并保持较长操作间隔。"
showToc: true
TocOpen: false
categories:
  - "教程"
tags:
  - "B站"
cover:
  image: "https://raw.githubusercontent.com/ffxdpie/blog/main/fx/image-20250525225810163.png"
  alt: "B站批量取消关注"
  relative: false
---

## 适用范围

本文适用于哔哩哔哩网页版关注列表。脚本依赖页面中的元素和 jQuery，因此页面改版后可能失效。

> 批量取消关注不可恢复，请先确认分组和账号，避免误操作。

## 操作步骤

1. 登录哔哩哔哩网页版。
2. 打开个人中心的关注列表。
3. 选择需要处理的分组，默认使用“全部关注”。
4. 翻到关注列表的最后一页。
5. 按 `F12` 打开开发者工具，切换到控制台。

先在控制台粘贴以下代码，并把 `page` 修改为实际页数：

```js
var page = 100;

for (var i = 0; i < page; i++) {
  setTimeout(function () {
    var list = $(".be-dropdown-item:contains('取消关注')");

    list.each(function (j, item) {
      setTimeout(function () {
        item.click();
        console.log("取消关注");

        if (j === list.length - 1) {
          $(".be-pager-prev").click();
          console.log("上一页");
        }
      }, j * 1000);
    });
  }, i * 25000);
}
```

脚本会自动向上一页切换。开始时如果最后一页不足一整页，脚本仍会等待约 25 秒后继续执行。

## 注意事项

- 不建议缩短页面或账号之间的时间间隔，操作过快可能触发风控或接口报错。
- 执行前建议先少量测试，并确认只选择了目标分组。
- 不要在控制台粘贴来源不明的代码。
- 若页面提示登录失效、操作失败或接口异常，应停止执行并刷新页面。
- 页面结构发生变化后，请停止使用脚本，重新检查对应按钮和翻页元素。

## 原文参考

- 作者：远在远方的风 yzyfdf
- 原文：[简书文章](https://www.jianshu.com/p/74a0f5d1ecb)
