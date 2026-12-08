# 游隙 PLAYGAP · 第三部分：CSS 样式与响应式布局

## 一、项目概览

- **项目**：游隙 PLAYGAP · 游戏推荐网站
- **阶段**：前端开发课程实训 · 第三部分：CSS 样式与响应式布局
- **基础**：沿用第二部分完成的 5 个语义化 HTML 页面
- **页面**：首页 / 游戏库 / 游戏详情 / 编辑推荐 / 关于与投稿
- **技术**：原生 HTML5 + CSS3 + JavaScript（ES6），无框架、无构建步骤
- **视觉方向**：纸感编辑风；墨色蓝 + 纸白 + 柿子橙；宋体标题 + 黑体正文
- **推荐机制**：编辑策展 + 用户主动筛选；**不做个性化推荐**

> 本阶段完成全站样式、组件复用、交互状态与响应式适配，并输出桌面端 / 移动端全页截图。HTML 结构沿用 Part 2，仅更新了样式表引用。

---

## 二、如何查看

直接双击 **`index.html`** 即可离线浏览，全部页面使用相对路径。

```text
part3/
├── index.html
├── library.html
├── game-detail.html
├── features.html
├── about.html
├── css/
│   ├── tokens.css          设计令牌：颜色、字体、间距、圆角、阴影、动效
│   ├── base.css            全局重置、盒模型、基础排版、容器、可访问性
│   ├── components.css      按钮、导航、页脚、卡片、标签、表格、表单、FAQ
│   ├── pages.css           首页、游戏库、详情、编辑推荐、关于的页面布局
│   └── responsive.css      1024 / 768 / 560 / 380 媒体查询
├── js/                     沿用 Part 2：数据、导航、筛选、详情、表单
├── images/                 沿用 Part 2：原创 SVG 封面、专题、图标
├── screenshots/
│   ├── desktop/            5 页桌面端全页截图（1440 px）
│   ├── mobile/             5 页移动端全页截图（390 px）
│   ├── desktop-overview.png
│   ├── mobile-overview.png
│   └── README.md
├── 版权与素材来源.md
└── README.md
```

---

## 三、CSS 架构

样式按“令牌 → 基础 → 组件 → 页面 → 响应式”分层，避免把所有规则堆在一个文件里。

| 文件 | 职责 | 典型内容 |
| --- | --- | --- |
| `tokens.css` | 设计令牌 | `--color-*`、`--text-*`、`--space-*`、`--radius-*`、断点、动效 |
| `base.css` | 全局基础 | `box-sizing`、默认 margin 重置、字体、容器、跳转链接、工具类 |
| `components.css` | 可复用组件 | 按钮、导航、页脚、卡片、标签、表格、筛选、表单、FAQ |
| `pages.css` | 页面级布局 | Hero、游戏库双栏、详情页、专题、关于页 |
| `responsive.css` | 响应式 | 平板 / 手机 / 窄屏断点，移动导航与单列布局 |

### 1. 全局重置与盒模型

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

body { margin: 0; }
ul, ol { margin: 0; padding: 0; list-style: none; }
img { display: block; max-width: 100%; height: auto; }
```

统一 `border-box`，避免 padding 把卡片和输入框撑破；图片默认不溢出容器。

### 2. CSS 自定义属性

主题色、字体、字号、间距、圆角、阴影、动效全部来自 `:root`：

```css
:root {
  --color-ink-900: #1C242B;
  --color-paper-50: #FAF6EE;
  --color-accent-600: #B84A2C;
  --color-moss-700: #3E5F4E;
  --font-display: "Noto Serif SC", "Songti SC", serif;
  --font-sans: "Noto Sans SC", "Microsoft YaHei", sans-serif;
  --space-5: 1.5rem;
  --radius-lg: 1rem;
  --shadow-2: 0 8px 24px rgb(28 36 43 / 0.06);
}
```

组件只引用变量，不重复写十六进制色值；改主题只需改 `tokens.css`。

### 3. Flex 与 Grid 的分工

**Flex（一维排列）**

- `.header-inner`：Logo、导航、菜单按钮两端对齐；
- `.site-nav ul`：导航项横向排列；
- `.hero-actions` / `.chip-list` / `.tag-list` / `.form-actions`：按钮、标签、表单操作换行；
- `.feature-card`：封面 + 文字 + 按钮的水平卡片；
- `.method-list` / `.footer-bottom`：行内信息排列。

**Grid（二维网格）**

- `.hero-grid`：文案 / 主视觉 7:5 分栏；
- `.library-layout`：筛选栏 + 结果区双栏；
- `.game-grid`：3 列游戏卡片；
- `.theme-grid`：3 列专题卡片；
- `.related-grid`：3 列同主题卡片；
- `.principles` / `.method-steps`：3 / 4 列信息卡；
- `.footer-grid`：品牌 / 导航 / 声明三栏。

### 4. 盒模型、间距、圆角、阴影

- 间距采用 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 阶梯；
- 卡片圆角 12–16 px，按钮 8 px，标签胶囊 999 px；
- 默认 1 px 纸色描边，阴影只用于悬停、吸顶筛选和封面；
- 卡片悬停：上移 2–4 px + `--shadow-2`，不改变布局。

### 5. 链接与按钮状态

```css
.button {
  transition: background-color .16s, border-color .16s,
              transform .16s, box-shadow .16s;
}
.button:hover { transform: translateY(-1px); }
.button--primary:hover { background: #9C3B22; }
```

- 主按钮：柿子橙底 + 白字 + 轻微暖色阴影；
- 次按钮：描边 + 纸白底；
- 导航：下划线从左侧展开，当前页固定显示；
- 卡片封面：悬停 1.025–1.035 倍缩放；
- 文本链接：下划线从 0 到 100% 展开。

### 6. 图片自适应

```css
img {
  display: block;
  max-width: 100%;
  height: auto;
  object-fit: cover;
}

.hero-figure img { aspect-ratio: 16 / 10; }
.game-card__media img { aspect-ratio: 3 / 2; }
.game-cover img { aspect-ratio: 3 / 4; }
.theme-card img { aspect-ratio: 3 / 2; }
```

图片始终限制在容器内，使用固定比例避免布局抖动；详情封面、卡片封面、专题图各自保持比例。

### 7. 媒体查询

| 断点 | 主要变化 |
| --- | --- |
| `max-width: 1024px` | Hero / 关于页变单列；游戏库侧栏 220 px；游戏卡 2 列；专题 2 列 |
| `max-width: 768px` | 导航折叠为抽屉；游戏库变单列；筛选表单 2 列；详情封面与信息堆叠 |
| `max-width: 560px` | 筛选 1 列、复选 2 列；游戏卡 1 列；相关推荐横向小卡；关于表单 1 列 |
| `max-width: 380px` | 进一步收窄容器与按钮内边距；相关推荐改回上下结构 |

移动导航通过 `aria-expanded` / `.is-open` 控制，`Esc` 可关闭；`prefers-reduced-motion` 下关闭过渡与关键帧。

### 8. 公共组件复用

- `.button` / `.button--primary` / `.button--secondary` / `.button--ghost`
- `.site-header` / `.site-nav` / `.footer-*`
- `.game-card`、`.theme-card`、`.feature-card`
- `.chip`、`.tag`、`.data-table`
- `.filters`、`.field`、`.input`、`.select`、`.textarea`
- `.faq`、`.empty-state`、`.breadcrumb`

---

## 四、页面截图

### 桌面端 / 1440 px

| 页面 | 截图 |
| --- | --- |
| 首页 | [`screenshots/desktop/01-index.png`](screenshots/desktop/01-index.png) |
| 游戏库 | [`screenshots/desktop/02-library.png`](screenshots/desktop/02-library.png) |
| 游戏详情 | [`screenshots/desktop/03-game-detail.png`](screenshots/desktop/03-game-detail.png) |
| 编辑推荐 | [`screenshots/desktop/04-features.png`](screenshots/desktop/04-features.png) |
| 关于与投稿 | [`screenshots/desktop/05-about.png`](screenshots/desktop/05-about.png) |
| 总览 | [`screenshots/desktop-overview.png`](screenshots/desktop-overview.png) |

![桌面端效果总览](screenshots/desktop-overview.png)

### 移动端 / 390 px

| 页面 | 截图 |
| --- | --- |
| 首页 | [`screenshots/mobile/01-index.png`](screenshots/mobile/01-index.png) |
| 游戏库 | [`screenshots/mobile/02-library.png`](screenshots/mobile/02-library.png) |
| 游戏详情 | [`screenshots/mobile/03-game-detail.png`](screenshots/mobile/03-game-detail.png) |
| 编辑推荐 | [`screenshots/mobile/04-features.png`](screenshots/mobile/04-features.png) |
| 关于与投稿 | [`screenshots/mobile/05-about.png`](screenshots/mobile/05-about.png) |
| 总览 | [`screenshots/mobile-overview.png`](screenshots/mobile-overview.png) |

![移动端效果总览](screenshots/mobile-overview.png)

> 全页截图为 1440 / 390 CSS 像素宽度，1x PNG；截图中将粘性头部临时改为静态，避免长截图重复出现固定元素；实际浏览时头部为 sticky。

---

## 五、验收自检

| 验收要点 | 对应实现 | 状态 |
| --- | --- | --- |
| 全局重置 | `base.css` 统一 `box-sizing`、margin、列表、图片 | 通过 |
| 主题变量 | `tokens.css` 颜色 / 字体 / 间距 / 圆角 / 阴影 | 通过 |
| Flex 布局 | 导航、Hero 操作区、标签、水平卡片、页脚信息 | 通过 |
| Grid 布局 | Hero、游戏库、卡片网格、专题、详情、关于 | 通过 |
| 盒模型 / 间距 / 圆角 / 阴影 | 统一间距阶梯、12–16 px 卡片圆角、悬停阴影 | 通过 |
| hover / transition | 按钮、导航、卡片、封面、文本链接 | 通过 |
| 图片自适应 | `max-width: 100%` + `aspect-ratio` + `object-fit` | 通过 |
| 移动端适配 | 4 个断点；390 px 无横向溢出 | 通过 |
| 公共样式复用 | 组件按 `components.css` 拆分 | 通过 |
| 截图交付 | 5 桌面 + 5 移动 + 2 总览 | 通过 |

---

## 六、与 Part 2 的关系

- **HTML 结构**：沿用 Part 2 的 5 个语义化页面，仅把 `style.css` 替换为分层样式文件。
- **JS 功能**：筛选、排序、加载更多、详情渲染、移动导航、表单均保留。
- **内容与素材**：12 款原创虚构游戏、4 个专题、3 位编辑、原创 SVG 与文案。
- **非个性化**：固定编辑位 + 主动筛选；无登录、无画像、无浏览记录。

---

## 七、素材版权

- 图片、图标、文案、数据均为项目作者原创，未使用真实游戏封面或第三方图库。
- 图片 / 文案 / 数据：CC BY-NC-SA 4.0（非商业课程使用）；代码：课程学习用途。
- 详细说明见 [`版权与素材来源.md`](版权与素材来源.md)。
