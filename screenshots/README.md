# Part 3 效果截图

本目录是「游隙 PLAYGAP」第三部分的桌面端与移动端全页截图。

## 目录

```text
screenshots/
├── desktop/
│   ├── 01-index.png
│   ├── 02-library.png
│   ├── 03-game-detail.png
│   ├── 04-features.png
│   └── 05-about.png
├── mobile/
│   ├── 01-index.png
│   ├── 02-library.png
│   ├── 03-game-detail.png
│   ├── 04-features.png
│   └── 05-about.png
├── desktop-overview.png
├── mobile-overview.png
└── README.md
```

## 截图规格

| 类型 | 视口 | 格式 | 说明 |
| --- | --- | --- | --- |
| 桌面端 | 1440 × 900 | PNG 全页 | 5 页；页面高度随内容变化 |
| 移动端 | 390 × 844 | PNG 全页 | 5 页；iPhone 12/13/14 的逻辑宽度 |
| 桌面总览 | 1540 × 1420 | PNG | 5 页首屏缩略图 + 页面标签 |
| 移动总览 | 1360 × 820 | PNG | 5 页首屏缩略图 + 页面标签 |

## 说明

- 截图通过 Chromium 的 `Page.captureScreenshot` 全页模式生成，截图前强制加载懒加载图片，避免出现空白封面。
- 为避免长截图中 sticky 头部重复出现，截图时将 `.site-header` 临时设为 `position: static`，`.skip-link` 隐藏；实际浏览时头部为 sticky，跳转链接仍可用。
- 移动端截图宽度为 390 CSS 像素，用于验证常见手机宽度下的单列布局、导航折叠和图片自适应。
- 原始站点入口：`../index.html`。

## 快速查看

- [桌面端首页](desktop/01-index.png)
- [桌面端游戏库](desktop/02-library.png)
- [移动端首页](mobile/01-index.png)
- [移动端游戏库](mobile/02-library.png)
- [桌面总览](desktop-overview.png)
- [移动总览](mobile-overview.png)
