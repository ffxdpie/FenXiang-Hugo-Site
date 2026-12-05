+++
date = '2026-12-05T15:33:08+08:00'
draft = false
title = 'B站批量取消关注'
categories:
  - "教程"
tags:
  - "B站"
cover:
    image: "https://raw.githubusercontent.com/ffxdpie/blog/main/fx/image-20250525225810163.png"
    alt: "B站批量取消关注"
    relative: false
+++
#### 一、打开网页版个人中心关注列表

１、选中想要取关的分组列表，默认全部关注列表
 ２、拉到页面底部，选中最后一页

#### 二、打开F12进入开发者模式

1、切换到控制台
 2、输入下面代码，按回车，page是你要取消的列表总页数，自己改

```js
var page = 100;
for (var i = 0; i < page; i++) {
    setTimeout(function() {
        var list = $(".be-dropdown-item:contains('取消关注')");
        list.each(function(j, item) {
            setTimeout(function() {
                item.click();
                console.log('取消关注');
                if (j == list.length - 1) {
                    $(".be-pager-prev").click();
                    console.log('上一页')
                }
            }, j * 1000);
        });
    }, i * 25000);
};
```

**不建议改小时间间隔，速度过快接口会报错**
 **会自动翻页，一开始最后一页不满20个人，会等满25秒**

作者：远在远方的风yzyfdf
链接：https://www.jianshu.com/p/74a0f5d1ec6b
来源：简书
