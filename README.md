# 游隙 PLAYGAP · 第四部分：基础交互、测试与部署

## 线上访问

**Orkestr 公网访问**：<https://playgap.orkestr.run/>  
**GitHub Pages**：<https://vinniejxx.github.io/playgap/>  
**GitHub 仓库**：<https://github.com/vinniejxx/playgap>

> 直接打开任意线上地址即可浏览。桌面端与移动端使用同一套响应式页面；移动端右上角为汉堡菜单，向下滚动后右下角出现返回顶部按钮。
>
> 如当前网络无法直连 `orkestr.run`，可开启系统代理 / VPN 后访问 Orkestr 地址，或使用 GitHub Pages 备用入口。

---

## 一、项目概览

- **项目**：游隙 PLAYGAP · 游戏推荐网站
- **阶段**：前端开发课程实训 · 第四部分
- **页面**：首页 / 游戏库 / 游戏详情 / 编辑推荐 / 关于与投稿（5 页）
- **技术**：原生 HTML5 + CSS3 + JavaScript（ES6），无框架、无构建步骤
- **交互**：移动端汉堡菜单、返回顶部、表单非空校验与提交提示
- **数据**：12 款原创虚构游戏、4 个固定专题、3 位虚构编辑
- **推荐机制**：固定编辑策展 + 用户主动筛选；**不做个性化推荐**

---

## 二、本阶段新增交互

### 1. 移动端汉堡菜单

- 位置：`js/main.js` + 各页 `.nav-toggle` 结构
- 点击展开 / 收起；三横线图标切换为 X，文字“菜单 / 收起”
- 同步更新 `aria-expanded`、`aria-label`
- 点击导航链接、按 `Esc`、点击菜单外部都会自动收起
- 窗口宽度恢复桌面端时自动关闭
- 390 px 下展开截图：`tests/screenshots/mobile-nav-open.png`

### 2. 返回顶部

- 位置：各页 `<button class="back-to-top">` + `js/main.js`
- 页面滚动超过 480 px 时出现，回到顶部后隐藏
- 点击平滑滚动到顶部；尊重 `prefers-reduced-motion`
- 44 × 44 px 触控区域；`aria-label="返回顶部"`
- 截图：`tests/screenshots/back-to-top.png`

### 3. 表单非空校验与提交提示

- 位置：`about.html` 投稿表单 + `js/about.js`
- 校验称呼、邮箱、具体内容、同意勾选；邮箱校验格式
- 错误字段显示内联提示、红色描边、`aria-invalid`，并聚焦第一个错误
- 提交成功后显示“校验通过，正在打开邮件客户端…”，按钮暂时禁用防止重复提交
- 无后端：通过 `mailto:` 生成邮件，不存储任何数据
- 截图：`tests/screenshots/form-validation.png`、`form-success.png`

### 4. 保留的已有交互

- 游戏库：搜索、四类筛选、排序、加载更多、空状态、URL 同步
- 游戏详情：按 `?id=` 渲染 12 款游戏、同主题推荐
- 编辑推荐：4 个专题锚点
- 响应式导航与网格 / 列表布局

---

## 三、测试记录

完整测试文档：[`tests/测试记录.md`](tests/测试记录.md)

| 测试项 | 结果 |
| --- | --- |
| 汉堡菜单展开 / 收起 / Esc / 链接关闭 | 通过 |
| 返回顶部显示 / 点击 / 隐藏 | 通过 |
| 空表单校验、4 个错误提示、聚焦首个错误 | 通过 |
| 填写完整后的成功提示与防重复提交 | 通过 |
| 5 页链接检查 | 55 个唯一 URL，0 错误 |
| 样式 / 图片 / 脚本路径 | 5 张样式表全部加载，0 损坏图片 |
| 控制台异常 / 网络失败 | 0 |
| 1440 / 768 / 390 响应式 | 无横向溢出 |
| GitHub Pages 线上页面 | 5 页全部 HTTP 200 |
| GitHub Pages 关键资源 | 样式 / JS / SVG 全部 200 |
| Orkestr 线上页面 | 5 页全部 HTTP 200 |
| Orkestr 关键资源 | 5 张样式表 / JS / SVG 全部 200 |

数据文件：

- [`tests/test-results.json`](tests/test-results.json)
- [`tests/http-links.json`](tests/http-links.json)
- [`tests/deploy-check.json`](tests/deploy-check.json)
- [`tests/orkestr-check.json`](tests/orkestr-check.json)

---

## 四、部署说明

### 两个公网入口

| 平台 | 地址 | 说明 |
| --- | --- | --- |
| **Orkestr** | <https://playgap.orkestr.run/> | 通过 Orkestr Console 创建项目并部署；项目名 `playgap` |
| GitHub Pages | <https://vinniejxx.github.io/playgap/> | 仓库 `vinniejxx/playgap`，`main` 分支根目录 |

### Orkestr 部署

- 控制台：<https://console.orkestr.eu/dashboard>
- 项目：`playgap`
- 构建来源：`https://github.com/vinniejxx/playgap.git`，`main` 分支
- 公开域名：`playgap.orkestr.run`
- 部署流程：`orkestr init` → `orkestr deploy .`
- 最近一次部署：2026-12-08，构建、健康检查、证书全部通过
- 验证记录：[`tests/orkestr-check.json`](tests/orkestr-check.json)

### GitHub Pages 部署

| 项目 | 内容 |
| --- | --- |
| 仓库 | `vinniejxx/playgap` |
| 分支 | `main` |
| 发布目录 | 仓库根目录 `/` |
| 线上地址 | <https://vinniejxx.github.io/playgap/> |
| `.nojekyll` | 已添加，避免 Jekyll 处理静态资源 |

更新方式：

```bash
git add .
git commit -m "update: 修改说明"
git push origin main
```

推送后 GitHub Pages 自动重新构建；如使用 Orkestr，再执行：

```bash
orkestr deploy .
```

---

## 五、目录结构

```text
part4/
├── index.html
├── library.html
├── game-detail.html
├── features.html
├── about.html
├── .nojekyll
├── css/
│   ├── tokens.css
│   ├── base.css
│   ├── components.css
│   ├── pages.css
│   └── responsive.css
├── js/
│   ├── data.js
│   ├── main.js
│   ├── library.js
│   ├── detail.js
│   └── about.js
├── images/                     原创 SVG 素材
├── screenshots/                桌面端 / 移动端整页截图
├── tests/
│   ├── 测试记录.md
│   ├── test-results.json
│   ├── http-links.json
│   ├── deploy-check.json
│   ├── orkestr-check.json
│   └── screenshots/            交互状态截图
├── README.md
└── 版权与素材来源.md
```

---

## 六、本地运行

直接双击 `index.html` 即可离线浏览。

如需模拟线上环境：

```bash
python -m http.server 8000
# 访问 http://localhost:8000/
```

---

## 七、交互实现要点

### 汉堡菜单

```js
function setNav(open) {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  toggleText.textContent = open ? '收起' : '菜单';
}
```

### 返回顶部

```js
window.addEventListener('scroll', () => {
  topButton.classList.toggle('is-visible', window.scrollY > 480);
}, { passive: true });
```

### 表单校验

```js
if (!name.trim()) setError('name', '请输入你的称呼。');
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  setError('email', '邮箱格式不正确，请检查后重试。');
}
```

---

## 八、说明

- 所有游戏、编辑、文案均为课程项目原创虚构示例，不对应现实作品或人物。
- 图片、图标为原创 SVG；字体使用系统 Noto Sans / Serif SC，不随项目打包。
- 表单为课程演示，不连接后端，不存储或上传用户填写内容。
- 详细版权说明见 [`版权与素材来源.md`](版权与素材来源.md)。
