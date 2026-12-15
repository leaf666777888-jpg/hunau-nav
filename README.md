# 湘农导航 · 湖南农业大学常用网站导航

一个简洁、克制、中英双语的静态导航页面，把湖南农业大学常用的官方站点整理在一处：学校概况、教学科研、招生就业、校园服务与各学院官网，打开就能点。

> 本站为学习用途的导航页面，**非湖南农业大学官方站点**。所有链接均整理自学校官网与公开页面，链接核对日期见下文。

## 在线地址

- **公网访问**：<https://leaf666777888-jpg.github.io/hunau-nav/>
- **GitHub 仓库**：<https://github.com/leaf666777888-jpg/hunau-nav>
- **部署状态**：GitHub Pages 已上线（`main` 分支根目录，构建状态 `built`，2026-12-15 验证）

## 预览

| 桌面端（中文） | 手机端（English） |
| --- | --- |
| ![桌面版页面](docs/screenshots/desktop.png) | ![手机版页面](docs/screenshots/mobile.png) |

## 功能

- **56 个官网链接，6 个分类**：常用直达、学校概况、教学科研、招生就业、校园服务、院系导航。
- **中文 / English 一键切换**：页面标题、说明、分类、卡片、页脚与无障碍标签全部切换；首次访问按浏览器语言判断，手动切换后写入 `localStorage` 记住选择。
- **跨语言搜索**：输入中文或英文都能搜索站点名称与说明，大小写、首尾空格、全角字符均可处理；输入即时过滤，支持清除按钮和 `Esc` 清空。
- **分类筛选**：分类按钮带数量徽标，可与搜索叠加；只展示有结果的分类分组。
- **空状态**：无匹配结果时提供“清空搜索”和“查看全部网站”两种恢复方式。
- **响应式**：桌面、平板、手机布局均已适配；筛选按钮在窄屏可横向滑动，不挤压页面。
- **无障碍**：语义化标题层级、跳转到目录链接、可见焦点样式、`aria-pressed` / `aria-live` 状态、视觉隐藏的外链提示、`prefers-reduced-motion` 适配。
- **零运行时依赖**：纯 HTML / CSS / 原生 JavaScript ES Modules；不使用框架、构建工具、外部字体、CDN 或统计脚本。

页面细节与设计决策见 [设计规格](docs/superpowers/specs/2026-12-15-hunau-nav-design.md) 和 [实现计划](docs/superpowers/plans/2026-12-15-hunau-nav.md)。

## 本地预览

站点没有构建步骤，用任意静态文件服务器即可：

```bash
cd hunau-nav
python -m http.server 4173
# 浏览器打开 http://127.0.0.1:4173/
```

也可以使用 `npx serve .` 或其他静态服务器。请通过 `http://` 打开，不要直接双击 `index.html`（浏览器会拦截 `file://` 下的 ES Modules）。

## 测试

环境要求：Node.js 24（测试脚本使用 Node 内置测试运行器与 `--test-isolation=none`）；端到端测试另需本机安装 Microsoft Edge（或其他 Chromium 浏览器，用 `EDGE_PATH` 指定路径）。

```bash
pnpm install           # 仅安装测试用 devDependency：playwright-core
pnpm test              # Node 单元测试：核心逻辑、56 条数据、中英双语文案
pnpm test:e2e          # 无头 Edge 端到端测试（本地起静态服务器，不访问外网）
pnpm run check:links   # 逐条 GET 检查 56 个官网链接（需要网络）
```

说明：

- `playwright-core` 只用于本地测试，网页运行时不加载任何 npm 依赖；不下载额外浏览器，直接驱动已安装的 Edge。若 Edge 不在默认位置，可设置 `EDGE_PATH`。
- E2E 会自动验证：56 张卡片、双语切换与刷新记忆、跨语言搜索、清除按钮 / Esc、分类筛选、空状态两种恢复路径、分类激活时切换语言、320 / 390 / 720px 宽度无横向溢出、外链属性与唯一性、控制台无错误；并在 `reports/` 生成截图（该目录已忽略，不提交）。
- 云服务器或 CI 没有 Edge 时，`pnpm test` 仍然可以独立运行。

### 最近一次验证结果（2026-12-15）

- 单元测试：**20 个通过，0 失败**（核心逻辑 10 + 数据完整性 6 + 界面文案 4）。
- E2E：**通过**，`pageerror` 与 `console.error` 为 0；390×844、320×844、720×500（约等于 1440×1000 在 200% 缩放下的布局宽度）均无横向溢出。
- 链接核对：**56 / 56 返回 HTTP 200**。
- 线上验收：公网页面返回 200；页面加载 56 张卡片；英文切换、Search `library` 得到 1 条结果、移动端布局正常、控制台错误为 0；抽查 5 个外链（信息门户、图书馆、本科招生网、教务处、农学院）均返回 200。

## 链接核对

链接来源为学校官网及公开页面：

- 学校主页：<https://www.hunau.edu.cn/>
- 机构设置：<https://www.hunau.edu.cn/jgsz/>，以及党政管理机构、直属单位、群团组织、教学机构等子页面
- 本科招生网、研究生院等业务官网

核对日期：**2026-12-15**。

需要说明的两条链接：

- **教务系统**：`http://jwxt.hunau.edu.cn/sso.jsp`，该站未启用 HTTPS，沿用学校官网公布的 HTTP 地址。
- **教务处**：`http://jwc.hunau.edu.cn/`，核对时其 HTTPS 证书已过期；HTTP 地址可正常打开，且学校官网首页同样通过 HTTP 链接到该站。

其余 54 个链接均为 HTTPS。部分校内系统（信息门户、办事大厅、办公系统、邮箱、教务系统等）可能需要登录，或仅在校园网环境可完整使用；这属于学校官网自身的访问策略。个别站点若临时维护或限制校外访问，可能短时无法打开，重新运行 `pnpm run check:links` 即可确认。

## 目录结构

```text
hunau-nav/
├── index.html                       # 页面骨架、内联 SVG 图标与 noscript
├── styles.css                       # 全部样式、响应式与减少动效适配
├── assets/
│   ├── app.js                       # DOM 渲染、语言切换、搜索与筛选事件
│   ├── core.js                      # 纯函数：语言解析、查询规范化、过滤、计数
│   ├── data.js                      # 6 个分类 + 56 个站点（中英文名称与说明）
│   ├── i18n.js                      # 36 条界面文案（zh / en）与 getUi
│   └── favicon.svg                  # 站点图标
├── scripts/
│   └── check-links.mjs              # 官网链接 HTTP 状态核对脚本
├── tests/
│   ├── core.test.js                 # 核心函数单元测试
│   ├── data.test.js                 # 数据完整性测试
│   ├── i18n.test.js                 # 双语文案完整性测试
│   └── e2e.mjs                      # Playwright-core + Edge 端到端测试
├── docs/
│   ├── screenshots/                 # 交付截图（桌面 / 手机）
│   └── superpowers/
│       ├── specs/                   # 设计规格
│       └── plans/                   # 实现计划
├── .gitignore
├── .nojekyll                        # 让 GitHub Pages 按原样发布文件
├── package.json
├── pnpm-lock.yaml
└── README.md
```

## 部署

站点部署在 **GitHub Pages**（`main` 分支根目录，已放置 `.nojekyll`，无需构建或 GitHub Actions）：

1. 在 GitHub 创建公开仓库并推送 `main`。
2. 仓库 **Settings → Pages**：Source 选 *Deploy from a branch*，Branch 选 `main`，目录选 `/ (root)`，保存。
3. 等待 Pages 构建完成后，访问 `https://<用户名>.github.io/hunau-nav/`。

### 当前部署记录（2026-12-15）

- 公开仓库：<https://github.com/leaf666777888-jpg/hunau-nav>（`Public`，默认分支 `main`）
- Pages 来源：`main` 分支 `/ (root)`，已放置 `.nojekyll`，构建状态 `built`
- 公网地址：<https://leaf666777888-jpg.github.io/hunau-nav/>（HTTP 200）
- 线上验收：56 张卡片、中英切换、`library` 搜索、移动端布局与 5 个外链抽查全部通过，浏览器控制台无错误

部署后如果再次更新代码，直接推送到 `main`，GitHub Pages 会自动重新发布。

## 内容维护

- 修改站点：编辑 `assets/data.js` 的 `sites`（每个站点需包含唯一的 `id`、`category`、双语 `name` / `desc` 与 `url`），然后运行 `pnpm test`、`pnpm test:e2e` 和 `pnpm run check:links`。
- 新增分类时同步更新 `categories`、`assets/i18n.js` 中相关文案与测试固定数量；分类图标 id 需存在于 `index.html` 的 SVG sprite 中。
- 搜索只匹配站点的中英文名称与说明；如需补充可搜索别名，可扩展 `core.js` 的 `matchesQuery` 与对应测试。
- **未收录站点**：中药资源学院暂无独立官网；国际交流与合作处与国际教育学院共用 `ied.hunau.edu.cn`，因此合并为一张卡片。
- 英文名称为本站导航制作的工作翻译，并非学校官方译名；页脚已注明非官方性质。

## Git 历史

仓库按功能演进逐步提交，可用 `git log --oneline` 查看：

```text
docs: add design spec for hunau-nav
docs: add implementation plan for hunau-nav
feat: build Chinese baseline for HUNAU website directory
feat: add Chinese-English language switching
feat: add search and category filters
fix: use official HTTP URL for academic affairs office
test: cover active-category language switch and narrow viewports
docs: add README, link checker and screenshots
docs: add live GitHub Pages link
fix: improve focus visibility and mobile search accessibility
```

每个功能提交都对应可运行的页面与通过的测试；规格与计划本身也纳入了版本管理。

## 声明

- 本仓库为课程作业/学习用途项目，不代表湖南农业大学官方；站名、校名仅用于标识学校官网入口。
- 页面不使用学校官方校徽、校名标准字图片；品牌“农”字印章为纯文本与 CSS 设计。
- 链接版权与内容归各官网所有；如学校相关部门认为某链接或表述需要调整，请以官方信息为准。
