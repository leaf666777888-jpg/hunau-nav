# 湘农导航：湖南农业大学常用网站导航设计规格

- 日期：2026-12-15
- 状态：待用户确认
- 项目目录：`hunau-nav/`（独立 Git 仓库，不影响父工作区）

## 1. 目标与背景

为湖南农业大学师生、考生和访客提供一个**一页式常用官网导航**：打开就能看到学校官网、教务、招生、校园服务与各学院入口，并可在中文与英文之间一键切换。

这份网站同时作为课程作业交付物，作业要求包括：个人独立制作、使用 Git 做版本管理并至少包含 2 次有意义的提交、部署到公网并提供可访问链接。

**已确认的成功标准**

1. 内容以湖南农业大学相关官方站点为主，链接可点击、可打开。
2. 中文 / English 切换即时生效，切换后页面所有可见文案均为所选语言，并记住用户选择。
3. 页面简洁、排版清晰，桌面和手机均可正常使用，不做花哨的大图、动画或弹窗。
4. 独立 Git 仓库中至少有 2 次有意义的网站提交（基础版 → 功能增强）。
5. 部署到 GitHub Pages，获得一个任何人可直接打开的公网 URL；部署时用户授权一次 GitHub 账号。

## 2. 用户与使用场景

- **在校生**：找信息门户、办事大厅、教务系统、图书馆、邮箱等常用入口。
- **考生与家长**：找本科招生、研究生招生、国际学生招生及学校概况。
- **教职工与访客**：找职能部门、学院官网、档案馆、采购招标、校友会等。
- **英文使用者或需要英文界面的用户**：切换到英文后浏览同一套官方站点，英文站名与说明可读。

## 3. 范围

### 3.1 本次包含

- 56 个官网链接，分 6 类：常用直达、学校概况、教学科研、招生就业、校园服务、院系导航。
- 中文 / English 切换，首次访问按浏览器语言判断，手动切换后写入 `localStorage`。
- 站名/说明搜索（跨语言匹配，大小写不敏感）与分类筛选。
- 响应式布局、键盘可操作、焦点样式、跳转主内容链接、`prefers-reduced-motion` 适配。
- 纯静态站点，无框架、无构建步骤、无外部字体/图标/统计脚本。
- Git 多提交演进；Node 单元测试；Edge 无头浏览器端到端检查；GitHub Pages 部署和上线后验证。

### 3.2 本次不包含

- 不提供登录、表单提交、后台管理或数据库。
- 不抓取/缓存官网内容，不做站内搜索代理。
- 不提供暗色主题、多套皮肤、用户账号、评论、统计埋点。
- 不使用学校官方校徽/校名标准字图片，不把本站包装成官方站点。
- 不申请自定义域名，使用 GitHub Pages 默认地址。
- 不接入 GitHub Actions 自动部署流程；直接在 GitHub Pages 设置从 `main` 根目录发布。

## 4. 内容与信息架构

### 4.1 页面结构（自上而下）

1. **顶端栏**：品牌标记（“农”字印章）+ 品牌名 + 语言切换按钮组。
2. **首屏**：标题、引导语、搜索框；右侧一张绿色信息卡，显示收录官网数、分类数、最近核对时间（2026.12）。
3. **网站目录**：目录标题、结果计数、分类筛选按钮组、按分类分组的结果卡片。
4. **页脚**：品牌、非官方声明、数据来源链接、核对日期、版权行。

没有首页大图或英雄图库。视觉重心是标题、搜索框和第一屏就能看到的直达链接。

### 4.2 分类与数量（固定顺序）

| id | 中文名 | 英文名 | 图标 | 数量 |
| --- | --- | --- | --- | --- |
| `quick` | 常用直达 | Quick Access | 闪电 | 6 |
| `about` | 学校概况 | About HUNAU | 建筑 | 6 |
| `academics` | 教学科研 | Academics & Research | 书本 | 6 |
| `admissions` | 招生就业 | Admissions & Careers | 学士帽 | 5 |
| `services` | 校园服务 | Campus Services | 爱心 | 9 |
| `schools` | 院系导航 | Schools | 院校建筑 | 24 |

总计 56 个链接。每个链接只属于一个分类，不重复收录；国际交流与合作处与国际教育学院共用一个官网，因此合并为“校园服务”中的一张卡片，不再在院系中重复出现；中药资源学院暂无独立官网，不收录。

### 4.3 链接清单（中文名 → URL）

**常用直达（6）**

| 中文名 | URL | 说明 |
| --- | --- | --- |
| 信息门户 | https://portal.hunau.edu.cn/ | 统一身份认证入口，汇集校内常用应用。 |
| 办事大厅 | https://ehall.hunau.edu.cn/ | 在线办理各项校园业务。 |
| 教务系统 | http://jwxt.hunau.edu.cn/sso.jsp | 选课、查成绩与查看课表。该站仅支持 HTTP，沿用学校官网公布地址。 |
| 图书馆 | https://lib.hunau.edu.cn/ | 馆藏检索、电子资源与借阅服务。 |
| 农大邮箱 | https://mail.hunau.edu.cn/ | 师生邮箱登录入口。 |
| 办公系统 | https://oa.hunau.edu.cn/ | 校内协同办公与公文处理。 |

**学校概况（6）**

| 中文名 | URL | 说明 |
| --- | --- | --- |
| 学校主页 | https://www.hunau.edu.cn/ | 学校新闻、通知公告与总体介绍。 |
| 学校简介 | https://www.hunau.edu.cn/zjnd/ndjj/ | 了解学校历史、办学定位与基本情况。 |
| 机构设置 | https://www.hunau.edu.cn/jgsz/ | 查看党政管理机构、直属单位与教学机构。 |
| 现任领导 | https://www.hunau.edu.cn/zjnd/ldbz/ | 学校现任领导成员信息。 |
| 信息公开 | https://xxgk.hunau.edu.cn/ | 学校信息公开专栏，查阅公开事项。 |
| 英文官网 | https://en.hunau.edu.cn/ | 学校英文官网，提供英文概况与留学信息。 |

**教学科研（6）**

| 中文名 | URL | 说明 |
| --- | --- | --- |
| 教务处 | http://jwc.hunau.edu.cn/ | 本科教学管理、通知与教务服务。该站 HTTPS 证书已过期，沿用学校官网公布的 HTTP 地址。 |
| 研究生院 | https://yjsy.hunau.edu.cn/ | 研究生教育管理、培养与学位工作。 |
| 科学技术处 | https://kjc.hunau.edu.cn/ | 科研项目、成果管理与科技服务信息。 |
| 社会科学处 | https://skc.hunau.edu.cn/ | 人文社会科学研究管理与项目信息。 |
| 社会服务处 | https://xczx.hunau.edu.cn/ | 乡村振兴、社会服务与校地合作信息。 |
| 通识教育中心 | https://gec.hunau.edu.cn/ | 通识课程与综合素质教育信息。 |

**招生就业（5）**

| 中文名 | URL | 说明 |
| --- | --- | --- |
| 本科招生网 | https://zs.hunau.edu.cn/ | 本科招生章程、计划、专业介绍与录取查询。 |
| 研究生招生 | https://yjsy.hunau.edu.cn/yjszs/ | 硕士、博士及同等学力研究生招生信息。 |
| 就业信息网 | https://jy.hunau.edu.cn/ | 招聘信息、宣讲会与就业指导服务。 |
| 创新创业与就业指导处 | https://jc.hunau.edu.cn/ | 创新创业项目、就业指导与双创学院信息。 |
| 国际学生招生 | https://en.hunau.edu.cn/admissions/ | 面向国际学生的英文招生与申请信息。 |

**校园服务（9）**

| 中文名 | URL | 说明 |
| --- | --- | --- |
| 学生工作部 | https://swol.hunau.edu.cn/ | 学生管理、资助服务与国防教育信息。 |
| 校团委 | https://xnqn.hunau.edu.cn/ | 校团委工作动态、第二课堂与团学活动。 |
| 校工会 | https://gh.hunau.edu.cn/ | 教职工权益、福利与工会活动信息。 |
| 档案馆 | https://dag.hunau.edu.cn/ | 校史档案与档案查询服务。 |
| 后勤保障中心 | https://houqin.hunau.edu.cn/ | 餐饮、宿舍、物业与校园后勤服务。 |
| 信息与网络中心 | https://inc.hunau.edu.cn/ | 校园网络、信息系统与信息化服务。 |
| 采购与招标中心 | https://tpd.hunau.edu.cn/ | 招标公告、采购信息与结果公示。 |
| 校友事务与发展联络办公室 | https://xy.hunau.edu.cn/ | 校友动态、校友组织与联络服务。 |
| 国际交流与合作处（国际教育学院） | https://ied.hunau.edu.cn/ | 国际合作、港澳台事务、留学生教育与交流项目。 |

**院系导航（24）**

| 中文名 | 英文名 | URL |
| --- | --- | --- |
| 农学院 | School of Agronomy | https://nxy.hunau.edu.cn/ |
| 园艺学院 | School of Horticulture | https://yyyl.hunau.edu.cn/ |
| 植物保护学院 | School of Plant Protection | https://zbxy.hunau.edu.cn/ |
| 生物科学技术学院 | School of Biological Science & Technology | https://sky.hunau.edu.cn/ |
| 资源学院 | School of Resources | https://zyxy.hunau.edu.cn/ |
| 环境与生态学院 | School of Environment & Ecology | https://hjst.hunau.edu.cn/ |
| 动物科学技术学院 | School of Animal Science & Technology | https://ansci.hunau.edu.cn/ |
| 动物医学院 | School of Veterinary Medicine | https://dwyxy.hunau.edu.cn/ |
| 水产学院 | School of Fisheries | https://scxy.hunau.edu.cn/ |
| 食品科学技术学院 | School of Food Science & Technology | https://spkj.hunau.edu.cn/ |
| 机电工程学院 | School of Mechanical & Electrical Engineering | https://gxy.hunau.edu.cn/ |
| 人工智能学院 | School of Artificial Intelligence | https://xky.hunau.edu.cn/ |
| 化学与材料科学学院 | School of Chemistry & Materials Science | https://sci.hunau.edu.cn/ |
| 水利与土木工程学院 | School of Water Conservancy & Civil Engineering | https://sltm.hunau.edu.cn/ |
| 风景园林与艺术设计学院 | School of Landscape Architecture & Art Design | https://design.hunau.edu.cn/ |
| 湘江卓越工程师学院 | Xiangjiang College of Excellence Engineers | https://zygcs.hunau.edu.cn/ |
| 马克思主义学院 | School of Marxism | https://mksxy.hunau.edu.cn/ |
| 经济学院 | School of Economics | https://eco.hunau.edu.cn/ |
| 公共管理与法学学院 | School of Public Administration & Law | https://gfxy.hunau.edu.cn/ |
| 商学院 | School of Business | https://buc.hunau.edu.cn/ |
| 教育学院 | School of Education | https://jyxy.hunau.edu.cn/ |
| 人文与外语学院 | School of Humanities & Foreign Languages | https://flc.hunau.edu.cn/ |
| 体育学院 | School of Physical Education | https://tiyi.hunau.edu.cn/ |
| 继续教育学院 | School of Continuing Education | https://jjxy.hunau.edu.cn/ |

**院系卡片说明**：中文统一为“学院官网”，英文统一为“Official school website”。卡片标题使用上表中文名/英文名。

英文站名与说明是为本站导航制作的工作翻译，不是学校官方译名；页脚的非官方声明覆盖这一点。每个链接的完整中英文名称与说明以 `assets/data.js` 为准，中文名称均来自学校官网机构设置/直属单位/教学机构页面及对应官网。

### 4.4 链接核对

- 来源页：学校主页、`https://www.hunau.edu.cn/jgsz/znbm/`、`/jgsz/zsdw/`、`/jgsz/qtzz/`、`/jgsz/xysz/` 及招生网等官网公开页面。
- 2026-12-15 逐条检测：教务处 HTTPS 证书已过期，教务系统未启用 HTTPS，因此两者使用学校官网公布的 HTTP 地址（均返回 200）；其余 54 个链接均以 HTTPS 返回 200。最终实现时在 README 记录核对结果。

## 5. 视觉方向

**关键词**：纸感、田野绿、克制、像一张排版干净的校园公告页。

- **色彩**
  - 纸色背景 `#f4f0e6`，卡片/面板 `#fbf9f3`，墨色文字 `#1d2b23`，次级文字 `#5c6a60`。
  - 主色深绿 `#1d5139`，深绿悬停 `#153f2c`，浅绿底 `#e4ecdf`，金色点缀 `#b38a4f`，细线 `#d7d1c1`。
  - 主色用于标题强调、筛选激活态、主信息卡和焦点环；金色只做小面积点缀（印章边线、标签短线），不抢内容。
- **字体**
  - 中文标题：`"Noto Serif SC", "Songti SC", "STSong", "SimSun", serif`；英文标题：`Georgia, "Times New Roman", serif`。
  - 正文：`"Noto Sans SC", "Microsoft YaHei", "PingFang SC", system-ui, sans-serif`。
  - 全部使用系统字体，不加载 Web Font。
- **布局**
  - 容器最大宽度 1120px，左右留白 24px（手机 18px）。
  - 顶端栏高约 64px，白/纸色半透明，底部细线，不吸顶。
  - 首屏两栏：左侧标题/引导语/搜索框，右侧约 340px 的绿色信息卡；在 ≤ 900px 时上下堆叠，信息卡变为三列横排。
  - 卡片桌面三列（`minmax(290px, 1fr)`），院系卡片为更紧凑的四列（`minmax(220px, 1fr)`）；≤ 900px 两列，≤ 640px 单列；院系紧凑卡片在手机仍单列。卡片为整块可点击区域，带 1px 边框、10px 圆角，悬停时边框转绿、轻微上浮 2px；焦点时用 2px 金色/绿色外环。
- **装饰**
  - 首屏背景叠加非常淡的横纵细线网格，不干扰文字。
  - 信息卡右下角一个大号、低对比度的“农”字作为水印；卡片内三条数据用衬线大数字。
  - 品牌“农”字方章、一个小叶片/圆点细节；不使用官方校徽图片。
- **动效**
  - 仅颜色、边框、轻微位移过渡（160ms）；`prefers-reduced-motion: reduce` 时全部取消。无入场动画、视差、轮播。

## 6. 交互规格

### 6.1 语言切换

- 顶端栏右侧为分段按钮：`中文` 与 `English`，同一时间只有一个处于 `aria-pressed="true"`。按钮各自带 `lang` 属性。
- **初始语言** `resolveLanguage(stored, browserLanguage)`：
  1. `stored` 严格等于 `"zh"` 或 `"en"` → 使用它；
  2. 否则读取浏览器语言并转小写，以 `"zh"` 开头 → `"zh"`；
  3. 浏览器语言为空/无法获取 → `"zh"`；
  4. 其他情况 → `"en"`。
- `localStorage` 键：`hunau-nav-lang`。只在用户点击语言按钮后写入；初始化时读取失败（隐私模式/禁用存储）不报错，退回浏览器语言判断。
- 点击后更新状态并一次性重渲染：页面静态文案、`<html lang>`（中文 `zh-CN`，英文 `en`）、`document.title`、`meta[name="description"]`、搜索框占位符与无障碍标签、分类筛选按钮名称与计数、已选分类/搜索框保留、目录标题、结果计数、结果卡片名称/说明、页脚。焦点留在被点击的语言按钮上。
- 搜索中的关键词不因切换语言而清空；因为它同时匹配中英文字段，切换后结果范围保持不变。

### 6.2 搜索

- 输入框位于首屏；`input` 事件即时过滤，无需回车；表单提交阻止默认跳转。
- 规范化 `normalizeQuery`：`String(value).normalize("NFKC").trim().toLowerCase()`。
- 每个站点的可匹配字段：`name.zh`、`name.en`、`desc.zh`、`desc.en`。查询字符串规范化后作为子串匹配任一字段（字段也做同样的规范化）；空查询不限制结果。
- 输入框有内容时显示清除按钮（`×`，带中英文 `aria-label`）；点击后清空输入、关闭清除按钮、焦点回到输入框并刷新结果。按 `Escape` 也清空。
- 输入框使用 `type="search"`，但隐藏浏览器原生清除按钮，统一使用自定义清除按钮，避免双按钮。

### 6.3 分类筛选

- 分类按钮固定顺序：`全部` + 6 个分类。每个按钮显示名称与数量徽标（数量由数据计算，不硬编码）；`全部` 的数量等于站点总数。
- 点击分类后 `aria-pressed` 只在该按钮为 `true`；筛选区使用 `role="group"` 并有可翻译的 `aria-label`。
- 分类与搜索叠加生效：先按分类过滤，再按关键词过滤。
- 筛选按钮若因重渲染被替换，需要把键盘焦点恢复到同一分类按钮；分类按钮均通过 Tab 键顺序到达，不额外实现方向键漫游。

### 6.4 结果展示

- 结果按分类顺序分组；只渲染有结果的分类分组。每组有分类标题、分类简介、结果数量以及卡片网格。
- 目录标题：选中具体分类时为该分类名；`全部` + 有关键词时为“搜索结果 / Search results”；`全部` + 无关键词时为“全部网站 / All websites”。
- 结果计数（`role="status"`、`aria-live="polite"`）：无关键词时显示“共 N 个网站 / Websites: N”；有关键词时显示“找到 N 个结果 / Results: N”。
- 空状态：显示“没有找到匹配的网站”标题与一行提示；提供“清空搜索”（保留当前分类）和“查看全部网站”（分类与搜索都重置）两个按钮。两者都能通过键盘操作，图标不承载唯一语义。
- 首屏信息卡统计：收录官网数 = 数据总数，分类数 = 分类数，最近核对时间 = `2026.12`（来自数据文件）。

### 6.5 链接行为

- 所有外链都在新标签页打开：`target="_blank"` + `rel="noopener noreferrer"`。
- 卡片内包含视觉隐藏的“（在新窗口打开）/ (opens in a new tab)”文本，供读屏用户识别；外链箭头图标 `aria-hidden="true"`。
- 每张卡片是单个 `<a>`，内部只用短语内容（`span`），不嵌标题或按钮；页面标题层级为 `h1 → h2 → h3`。

## 7. 无障碍与健壮性

- 语义结构：`header`、`main`、`nav`（或带 role 的筛选组）、`section`、`footer`；每个 section 有可访问名称；顶部提供“跳到网站列表 / Skip to website list”链接，获得焦点时可见。
- 所有按钮/输入框有可访问名称；语言切换组和筛选组有名称；可见焦点环（`:focus-visible`）对比度足够。
- 正文对比度 ≥ 4.5:1；不使用仅靠颜色区分状态（激活按钮同时有背景/文字变化及 `aria-pressed`）。
- 尊重减少动效偏好；页面缩放到 200% 不出现横向滚动；分类按钮在窄屏可横向滚动，不挤压换行成多行。
- 没有 JavaScript 时，`<noscript>` 给出中文提示与学校官网直达链接。
- 数据缺失或字段为空时，应用应安全跳过该条/显示占位，不因单条坏数据导致整页空白；数据完整性测试会在构建期发现这类问题。
- 不向页面注入未经转义的数据：应用通过 DOM API 与 `textContent` 生成内容，不使用 `innerHTML` 拼接站点数据。

## 8. 技术方案

### 8.1 总体

纯静态站点，无框架、无打包步骤、无运行时依赖。浏览器以原生 ES Modules 加载 `assets/app.js`，由 `data.js` 提供内容、`i18n.js` 提供界面文案、`core.js` 提供纯函数逻辑。任何静态服务器（本地 `python -m http.server`、GitHub Pages）均可直接托管。

**为什么不用框架**：内容只有 56 个链接和两个交互（搜索、筛选），引入构建工具会增加作业检查成本；纯 HTML/CSS/JS 更容易直接阅读和提交作业要求。

**为什么采用分组 + 筛选而不是每个分类单独页面**：一个入口就能搜、能切，不用维护多份页面；56 条数据用数组集中管理。

### 8.2 文件结构

```
hunau-nav/
├── index.html                     # 静态骨架、SVG 图标 sprite、模板/noscript
├── styles.css                     # 全部样式与响应式
├── assets/
│   ├── data.js                    # categories、sites、meta
│   ├── i18n.js                    # 界面文案 UI（zh/en）
│   ├── core.js                    # 纯函数：语言/搜索/统计
│   ├── app.js                     # DOM 渲染、事件、持久化
│   └── favicon.svg                # 绿色“农”字站点图标
├── tests/
│   ├── core.test.js
│   ├── data.test.js
│   ├── i18n.test.js
│   └── e2e.mjs                   # Playwright-core 驱动已安装的 Edge
├── package.json                   # type=module；test、test:e2e 脚本；playwright-core 仅 devDependency
├── pnpm-lock.yaml
├── .gitignore
├── .nojekyll                      # 让 GitHub Pages 直接原样发布静态文件
├── README.md                      # 本地预览、测试、链接清单与部署说明
└── docs/superpowers/
    ├── specs/2026-12-15-hunau-nav-design.md
    └── plans/2026-12-15-hunau-nav.md
```

### 8.3 数据模块 `assets/data.js`

导出命名常量：

```js
export const LAST_VERIFIED = "2026-12-15";
export const LAST_VERIFIED_LABEL = "2026.12";
export const categories = [
  { id: "quick", name: { zh: "常用直达", en: "Quick Access" },
    blurb: { zh: "…", en: "…" }, icon: "icon-bolt" },
  // 其余 5 个分类，顺序同上表
];
export const sites = [
  {
    id: "portal",
    category: "quick",
    name: { zh: "信息门户", en: "Information Portal" },
    desc: { zh: "…", en: "…" },
    url: "https://portal.hunau.edu.cn/",
  },
  // 其余 55 个站点
];
```

- `id` 全站唯一、使用小写短横线；`category` 必须存在于 categories；`icon` 必须是 SVG sprite 中的图标 id。
- 站点数组顺序即同一分类内的展示顺序；分类顺序即分组顺序。
- 每个 `name.zh / name.en / desc.zh / desc.en` 均为非空字符串。
- 所有 URL 使用 `http:` 或 `https:`；56 个 URL 互不重复。

### 8.4 界面文案 `assets/i18n.js`

导出 `UI = { zh: {...}, en: {...} }` 与 `getUi(lang)`。`getUi` 只接受 `"zh"`/`"en"`，其他值回退到 `"zh"`。键集合在 zh/en 之间完全一致，值均为非空字符串，不包含 HTML；`{n}`、`{date}` 为占位符，由 `app.js` 替换。界面文案固定如下（含页面标题与 meta 描述）：

| 键 | 中文 | 英文 |
| --- | --- | --- |
| `pageTitle` | 湘农导航｜湖南农业大学常用网站导航 | HUNAU Links \| Hunan Agricultural University Website Directory |
| `pageDescription` | 湖南农业大学常用官方网站导航，收录学校主页、教务、招生、图书馆、校园服务与各学院官网。 | A simple directory of official Hunan Agricultural University websites, including academic affairs, admissions, the library, campus services and schools. |
| `skipLink` | 跳到网站列表 | Skip to website list |
| `brand` | 湘农导航 | HUNAU Links |
| `brandSub` | HUNAU LINKS | CAMPUS DIRECTORY |
| `langGroup` | 语言选择 | Language |
| `eyebrow` | 湘农 · 校园导航 | HUNAU · CAMPUS DIRECTORY |
| `heroLine1` | 湖南农业大学 | Hunan Agricultural University |
| `heroLine2` | 常用网站导航 | Website Directory |
| `lead` | 把学校常用的官方网站、教学科研、招生就业和校园服务入口整理在一处，打开就能用。 | One place to find HUNAU's official websites — from academic affairs and admissions to campus services. |
| `searchLabel` | 搜索网站 | Search websites |
| `searchPlaceholder` | 搜索网站，如：图书馆、招生 | Search sites, e.g. Library, Admissions |
| `clearSearch` | 清空搜索 | Clear search |
| `panelLabel` | 站点概况 | Site facts |
| `statSites` | 收录官网 | Official sites |
| `statCats` | 网站分类 | Categories |
| `statUpdated` | 最近核对 | Link check |
| `directoryEyebrow` | 网站目录 | DIRECTORY |
| `allSites` | 全部网站 | All websites |
| `searchResults` | 搜索结果 | Search results |
| `filterGroup` | 网站分类 | Categories |
| `filterAll` | 全部 | All |
| `resultTotal` | 共 {n} 个网站 | Websites: {n} |
| `resultFound` | 找到 {n} 个结果 | Results: {n} |
| `groupCount` | {n} 个 | {n} |
| `opensInNewTab` | （在新窗口打开） | (opens in a new tab) |
| `emptyTitle` | 没有找到匹配的网站 | No matching websites |
| `emptyBody` | 换个关键词试试，或清空搜索查看全部。 | Try a different keyword, or clear the search to see everything. |
| `emptyClear` | 清空搜索 | Clear search |
| `emptyAll` | 查看全部网站 | View all websites |
| `footerTagline` | 湖南农业大学常用网站导航 | A simple directory of HUNAU websites |
| `footerNote` | 本站为学习用途的导航页面，非湖南农业大学官方站点；链接整理自学校官网与公开页面。 | This is an unofficial, study-purpose directory. Links are collected from HUNAU's official website and public pages. |
| `footerSourcePrefix` | 数据来源： | Source: |
| `footerSourceLink` | 湖南农业大学官网 · 机构设置 | HUNAU official website · Organization |
| `footerChecked` | 链接核对：{date} | Links checked: {date} |
| `footerRights` | © 2026 湘农导航 · 非官方网站 | © 2026 HUNAU Links · Unofficial website |

`<noscript>` 内容直接写在 `index.html` 中，不通过 `i18n.js` 获取。

### 8.4.1 图标与按钮语义

- 语言切换组：`role="group"` + `aria-label` 取 `UI[lang].langGroup`；按钮为静态 HTML，`id` 分别为 `lang-zh`、`lang-en`，可见文字固定为“中文”和“English”，各自带 `lang="zh-CN"` / `lang="en"`；当前语言按钮 `aria-pressed="true"`，另一个为 `false`。
- 筛选组：`role="group"` + `aria-label` 取 `UI[lang].filterGroup`；按钮 `data-category` 为 `"all"` 或分类 id；激活态由 `aria-pressed` 与 `.is-active` 类同时表达。
- 搜索框 `aria-label` 取 `UI[lang].searchLabel`；`placeholder` 取 `UI[lang].searchPlaceholder`；清除按钮 `aria-label` 取 `UI[lang].clearSearch`，用 `hidden` 属性控制显隐。
- 首屏信息卡 `<aside>` 的 `aria-label` 取 `UI[lang].panelLabel`；页脚来源链接通过 `data-i18n` 更新为 `UI[lang].footerSourceLink`。

### 8.5 纯函数 `assets/core.js`

```js
export function resolveLanguage(stored, browserLanguage) // -> "zh" | "en"
export function normalizeQuery(value)                  // -> string（NFKC + trim + 小写）
export function filterSites(sites, { category = "all", query = "" } = {}) // -> Site[]
export function getCategoryCounts(sites, categories)  // -> { all: number, [categoryId]: number }
```

- `resolveLanguage`：按 6.1 规则；不访问 DOM/存储。
- `filterSites`：不修改入参；`category` 为 `"all"` 时不过滤分类，否则仅保留 `site.category === category`；`query` 规范化后非空时，匹配 `name` 与 `desc` 的 zh/en 四个字段（字段用同一规范化），任一包含即命中。无匹配返回 `[]`。
- `getCategoryCounts`：返回新对象，包含 `all` 及 categories 中每个 id（没有站点则为 0）。

### 8.6 应用 `assets/app.js`

- 启动：读取 `localStorage["hunau-nav-lang"]`（try/catch）→ `resolveLanguage` → 设置 `state = { lang, category: "all", query: "" }`。
- `applyLanguage()`：写入 `document.documentElement.lang`、`dataset.lang`，更新 title、meta description，填充带 `data-i18n` 的静态节点、更新按钮 `aria-label`/`aria-pressed`、更新搜索占位符，调用筛选与结果渲染。
- 渲染函数：`renderFilters()`、`renderGroups()`、`renderEmpty()`；通过 `createElement`/`textContent`/`cloneNode` 构建节点。
- 事件：语言按钮点击（写存储并切换）、搜索 `input`（更新 query，切换清除按钮，更新清除按钮 aria-label，渲染结果与计数）、清除按钮/Escape、搜索表单 submit 阻止默认、分类按钮点击。
- 不在渲染站点卡片时重新创建搜索框/语言按钮，保证输入焦点与语言按钮焦点稳定。搜索只重渲染目录标题/计数/结果区，不重建筛选按钮；分类切换更新按钮 `aria-pressed` 并用相同分类 id 对应节点，保持键盘焦点。
- 语言切换时重建筛选按钮后，如果原焦点在筛选组内，将焦点还给相同分类的按钮。

### 8.7 HTML 与 CSS 约束

- `index.html` 中 CSS 仅通过 `<link rel="stylesheet" href="styles.css">` 引入，脚本仅通过 `<script type="module" src="assets/app.js">` 引入；favicon 使用 `assets/favicon.svg`。
- SVG sprite 内联在 `index.html` 顶部（`aria-hidden="true"` 的隐藏容器），包含 `icon-bolt / icon-building / icon-book / icon-cap / icon-heart / icon-school / icon-search / icon-x / icon-arrow`。
- 主要 DOM 锚点 id：`top`、`main`、`directory`、`directory-title`、`result-count`、`filters`、`results`、`search-form`、`search-input`、`search-clear`、`stat-sites`、`stat-cats`、`stat-updated`。
- 断点：`max-width: 900px`（首屏堆叠、卡片两列）、`max-width: 640px`（卡片单列、边距 18px、分类按钮横向滚动、页脚堆叠）。桌面容器 1120px。
- 卡片使用整卡链接与 44px 最小点击高度；按钮最小高度 40px（筛选胶囊 36px 但含足够内边距，触控目标在手机端 ≥ 40px）。

## 9. 测试与验收

### 9.1 自动化单元测试（`node --test`）

- `tests/core.test.js`
  - `resolveLanguage`：已存合法值优先；`zh-CN`/`zh` → zh；`en-US`/`fr` → en；空值/`undefined` → zh；非法存储值回退浏览器语言。
  - `normalizeQuery`：前后空格、大小写、全角字母/数字经 NFKC 归一；非字符串安全。
  - `filterSites`：分类过滤、关键词过滤、分类+关键词交集、英文词在中文界面数据中也能匹配、中文词匹配英文数据中的中文名、空查询、无结果、不改动入参数组。
  - `getCategoryCounts`：总数与各分类数量正确，空分类返回 0，分类 id 齐全。
- `tests/data.test.js`
  - 共 56 个站点，六类数量分别为 6/6/6/5/9/24；`id` 唯一；URL 唯一、协议合法；中英文名称/说明非空；每类的 `icon` 以 `icon-` 开头；`LAST_VERIFIED` 格式为 `YYYY-MM-DD`。
  - 站点分类均存在；`getCategoryCounts` 与固定数量一致。
- `tests/i18n.test.js`
  - zh/en 键集合一致且与 8.4 表中的 36 个键完全对应；所有值为去空白后非空的字符串；`getUi("zh")`、`getUi("en")` 返回对应字典，`getUi("fr")` 回退到中文；`{n}` 与 `{date}` 占位符只出现在约定的键中。
- `tests/e2e.mjs`（Playwright-core + 本机 Edge，服务由脚本临时启动）
  1. 以 `zh-CN` 语言启动（`localStorage` 清空）：页面标题为中文、共渲染 56 张卡片、统计数字为 56/6、`html lang=zh-CN`、语言按钮“中文”为 `aria-pressed=true`。
  2. 点击 English：标题变英文、卡片变为英文名称（如“Library”）、`html lang=en`、搜索占位符为英文；刷新页面后仍为英文（localStorage 生效）。
  3. 搜索 `library`：只出现包含 “Library” 的卡片，英文计数为 `Results: 1`；点击清除后恢复 56 张且计数为 `Websites: 56`。
  4. 搜索 `招生`：结果中至少包含“本科招生网”“研究生招生”“国际学生招生”；切换到 English 后结果仍存在且标题为英文。
  5. 搜索不存在的词（如 `zzzz-no-result`）：出现空状态；点击“Clear search”恢复该分类下结果。
  6. 点击“Schools”分类：只显示 24 张卡片，按钮 `aria-pressed` 正确；刷新后仍为英文但分类回到全部（不持久化筛选）。
  7. 移动端视口 390×844：无横向溢出（`scrollWidth <= clientWidth`），至少看到搜索框与首张卡片；截图保存到 `reports/`（不提交到仓库，或提交截图仅作交付附件——实现时以不污染仓库为准）。
  8. 回到无搜索、无分类筛选的全部结果状态后，每个卡片 `href` 为合法 http/https，`target=_blank` 且 `rel` 同时包含 `noopener` 与 `noreferrer`；共 56 个唯一链接。
- 浏览器控制台无报错（监听 `pageerror` 与 `console.error`）。

### 9.2 手动/脚本检查

- 逐条链接 HTTP 状态检查（脚本可放 `scripts/` 或仅在执行时运行），2026-12-15 已预先核对；部署后对线上站再执行一次页面级检查。
- 桌面（1440×1000）与手机（390×844）截图，人工检查排版、溢出、按钮状态与可读性。
- 键盘走查：Tab 顺序经过跳过链接、品牌、语言按钮、搜索、清除按钮、筛选按钮、卡片；焦点环可见；Enter 可触发；Escape 清空搜索。
- Lighthouse 不是硬性验收项，但应保持：无阻塞资源、无外部请求、语义标签齐全。

## 10. Git 演进与提交

独立仓库，默认分支 `main`。至少包含以下提交（提交信息为约定，允许微调但需保持 Conventional Commits 风格）：

1. `docs: add design spec for hunau-nav`（规格文档）
2. `docs: add implementation plan for hunau-nav`（实现计划）
3. `feat: build Chinese baseline for HUNAU website directory`（HTML/CSS/数据/图标/基础渲染与数据测试；中文基础版）
4. `feat: add Chinese-English language switching`（双语数据/界面、切换、持久化、语言逻辑测试）
5. `test: add browser smoke tests and docs`（或与功能提交合并；E2E、README、.nojekyll）
6. `feat: add search and category filters`（搜索、分类筛选、空状态、相应测试）
7. 部署成功后：`docs: add live GitHub Pages link`（更新 README 的公网地址与截图/验收记录）

**提交纪律**：每次提交只包含本次任务相关文件；提交前运行对应测试；不把 `node_modules/`、`reports/`、`*.tmp` 等临时产物提交进仓库。实际提交拆分可按实现顺序微调，但必须保证至少 2 次真实且有意义的网站代码/功能提交，且第一个网站提交是能直接打开的中文基础页面。

**提交身份**：仓库本地配置姓名“叶梓涵”和 GitHub noreply 邮箱；授权 GitHub 后如账号提供可用 noreply 邮箱，可在推送前调整。

## 11. 部署方案（GitHub Pages）

1. 准备本地仓库与网站，确认工作区干净、测试通过。
2. 获取/使用 GitHub 授权：本机没有 `gh` 时可下载官方 portable `gh` 到仓库外工具目录；执行设备码登录，由用户在浏览器中完成一次授权（推荐 scope：`repo`）。不向用户索取密码或令牌。
3. 创建公开仓库 `hunau-nav`，推送 `main` 分支。
4. 在仓库设置中启用 Pages：Source = Deploy from a branch，Branch = `main`，目录 = `/ (root)`；`.nojekyll` 已在根目录。
5. 等待 Pages 构建完成（轮询 Pages API 或打开 URL 检查），公网地址为 `https://<github-username>.github.io/hunau-nav/`。
6. 线上验收：HTTP 200、页面资源无 404、中英文切换与搜索可用、至少点击抽查 5 个外链；把公网 URL 写入 README 与最终交付说明，并附 1–2 张效果截图。

**失败与备选**：如果用户无法完成 GitHub 授权，或 Pages 暂不可用，则交付本地站点、仓库和可复现的部署说明，明确公网链接尚未生成，不伪造链接。如果 GitHub 账号用户名导致 URL 不确定，以创建后的实际链接为准（提交前确认用户名可用）。

## 12. 交付清单与验收定义

完成时至少交付：

- [ ] 可本地打开/托管的静态网站：`index.html`、`styles.css`、`assets/*`。
- [ ] 56 个已核对的官方链接，分 6 类；所有卡片新窗口打开并带 `noopener noreferrer`。
- [ ] 中文 / English 全量切换、记忆选择、首次按浏览器语言；切换后无残留中文/英文占位。
- [ ] 搜索（中英跨语言）、清除、Escape、分类筛选、空状态、结果计数均可用。
- [ ] 桌面与手机布局无横向溢出；键盘可完成全部操作；无控制台错误。
- [ ] 自动化测试通过（单元 + E2E）；链接核对记录写入 README。
- [ ] 独立 Git 仓库含规格、计划与至少 2 次有意义的网站功能提交。
- [ ] GitHub Pages 公网 URL 可访问，或明确记录未完成部署的原因与后续一步操作。
- [ ] 效果截图 1–2 张（桌面 + 手机），用于提交作业。
- [ ] 最终答复给出：公网 URL、GitHub 仓库地址、语言切换演示方式、Git 提交摘要、截图位置；README 同步记录。

## 13. 假设与风险

- **官方站点的可用性不由本站控制**：个别站点可能临时维护、限制校外访问或启用 HTTPS 较慢。采用“教务系统、教务处保留官网 HTTP 地址，其余用 HTTPS”的已核对地址；README 注明链接核对日期与 HTTP 原因即可，不试图绕过官网限制。
- **英文名称是工作翻译**：页脚注明非官方，避免误导；不声称是官方译名。
- **GitHub 授权需要用户参与**：这是在公网部署阶段唯一需要用户操作的环节；若用户不在场，无法完成公开部署。
- **无 Node/浏览器环境时**：本机已有 Node 24 与 Edge；GitHub Pages 本身不需要 Node。测试依赖 `playwright-core` 作为 devDependency，若安装失败，仍可运行纯 Node 单元测试并用 Edge 手动截图验证。
- **作业相似度/查重风险**：页面与文案为原创，不使用整站模板；若学校要求附过程说明，可用本仓库的提交历史与规格/计划文档。
