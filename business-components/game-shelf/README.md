# 游戏货架

返回 [业务组件索引](../../BUSINESS-COMPONENTS.md)。

直接打开 [example.html](./example.html)，可浏览六种货架及其卡片，并试用筛选、排序和轮播。按视口宽度 **375、768、1024、1440 px** 检查 Figma 的四组样例。项目中的资源均使用本地相对路径。 [Figma 游戏货架](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=191-429)

## 接入

从示例复制所需货架的 HTML。保留 CSS 类名和相应的 `data-*` 属性，将文案、媒体和链接替换为页面数据。下面的路径相对于本目录。

```html
<link rel="stylesheet" href="../../base-components/tokens.css">
<link rel="stylesheet" href="../../base-components/buttons.css">
<link rel="stylesheet" href="../../base-components/forms.css">
<link rel="stylesheet" href="../../base-components/display.css">
<link rel="stylesheet" href="./game-shelf.css">
<script src="../../base-components/buttons.js" defer></script>
<script src="../../base-components/forms.js" defer></script>
<script src="./game-shelf.js" defer></script>
```

样式复用 Montserrat、语义颜色、尺寸 Token、按钮、标签、排序选择器和现成 SVG。游戏品牌色、封面裁切和轮播缩放来自货架图层，放在组件局部样式。组件打开时自动初始化，动态插入整组货架后可调用 `ltGameShelf.init(container)`。`example.css` 和 `example.js` 只用于本地演示。

Figma 的尺寸为视口样例。示例以 768、1024、1440 px 作为对应布局区间下限，较窄视口使用 375 px 的布局规则并按可用宽度收缩。页面容器在四个样例视口依次提供 343、704、960、1200 px 内容宽度。

| 结构 | 375 px | 768 px | 1024 px | 1440 px |
| --- | --- | --- | --- | --- |
| 开奖游戏网格 | 1 列 | 2 列 | 4 列 | 4 列 |
| 开奖游戏聚焦轮播 | 376 px 高视窗 | 同左 | 同左 | 同左 |
| 即开游戏目录 | 1 列 | 2 列 | 3 列 | 4 列 |
| 即开游戏筛选结果 | 1 列 | 2 列 | 3 列 | 4 列 |
| 玩法详情网格 | 1 列，卡内纵排 | 2 列，卡内纵排 | 2 列，卡内纵排 | 2 列，卡内横排 |
| 即开游戏推荐 | 主推在上，分类 2 列 | 主推在上，分类 4 列 | 主推与分类并排，分类 2 列 | 同左 |

<a id="draw-grid"></a>

## 开奖游戏网格（货架 1）

### 什么时候用

首页或游戏入口区只有少量固定的开奖游戏，用户需要同时比较开奖时间与本期奖金。版面需要左右浏览时使用[开奖游戏聚焦轮播](#focus-carousel)。

### 怎么用

复制 [网格示例](./example.html#draw-grid)。容器使用 `lt-game-shelf--draw-grid`，页头接收标题和全部游戏的导航链接。将[开奖游戏卡](#draw-card)放入 `lt-game-shelf__grid`。Figma 示例使用四张卡，卡片按视口换行。

<a id="focus-carousel"></a>

## 开奖游戏聚焦轮播（货架 2）

### 什么时候用

开奖游戏较多、版面有限，需要突出一款游戏并保留相邻卡片的浏览线索。

### 怎么用

复制 [轮播示例](./example.html#focus-carousel)。给组件加 `data-lt-shelf-carousel`，在 `data-shelf-track` 里放带 `data-shelf-slide` 的[开奖游戏卡](#draw-card)。`data-shelf-index` 是从 1 开始的初始位置。每张卡可用 `data-shelf-label` 提供切换播报名称。

- 上一项和下一项按钮使用 `data-shelf-step="-1"` 和 `data-shelf-step="1"`。指示点用 `data-shelf-to` 对应卡片序号。将两组控件容器标记为 `data-shelf-carousel-controls`，键盘可用左右方向键切换。
- 当前卡为 298.92 px 宽，相邻卡为 282 px 宽。当前页指示点以 `aria-current="true"` 表达，只有当前卡参与键盘导航。示例默认显示第 2 项，采用手动循环切换。

<a id="instant-catalog"></a>

## 即开游戏目录（货架 3）

### 什么时候用

需要按分类浏览即开游戏，同时展示封面、最高奖金、赔率和参与价格。

### 怎么用

复制 [目录示例](./example.html#instant-catalog)。根元素添加 `data-lt-shelf-catalog`。分类按钮使用 `data-shelf-category`，`all` 表示全部，其余值匹配卡片的 `data-shelf-game-category`。卡片可用空格声明多个分类。

- 以 `aria-pressed="true"` 指定初选分类，也可调用 `ltGameShelf.setCategory(shelf, category)`。按需提供 `data-shelf-empty` 的结果提示。
- 将[即开游戏信息卡](#instant-card)放入 `lt-game-shelf__grid`。分类列表和游戏归类由业务数据提供。

<a id="instant-results"></a>

## 即开游戏筛选结果（货架 4）

### 什么时候用

即开游戏已有筛选条件，用户希望查看命中数量、清除条件、按价格排序并快速比较封面卡。

### 怎么用

复制 [筛选结果示例](./example.html#instant-results)。根元素用 `data-lt-shelf-results`，把[即开游戏封面卡](#instant-tile)作为 `data-shelf-results` 的直接子元素。工具栏复用基础选择器，给原生 `select` 加 `data-shelf-sort`。使用 `price-desc`、`price-asc` 和卡片的数值 `data-price` 进行价格排序。

- `data-shelf-count` 和 `data-shelf-clear` 的文本模板用 `{count}` 插入总数与筛选条件数。可选的 `data-shelf-empty` 在无结果时显示。
- 使用 `ltGameShelf.setFilters(shelf, { format: "scratch", band: "standard" })` 按卡片的 `data-format`、`data-band` 匹配。键名对应卡片的 `dataset`，多个条件全部满足才会命中。
- 清除时发出可取消的 `lt:shelf-clear` 事件，携带原筛选条件。业务可用事件同步外部筛选器，也可通过 `preventDefault()` 接管操作。

<a id="game-details"></a>

## 玩法详情网格（货架 5）

### 什么时候用

用于全部游戏或玩法介绍页，让用户在参与前比较玩法、参与价格、开奖安排或竞猜截止时间。

### 怎么用

复制 [玩法网格示例](./example.html#game-details)。将[玩法详情卡](#detail-card)放入 `lt-game-shelf__grid`。传入每款游戏的品牌、玩法信息及两个入口。玩法摘要和入口文字随卡片内容提供。

<a id="featured"></a>

## 即开游戏推荐（货架 6）

### 什么时候用

在首页或即开游戏专区推广当前主推游戏，并导向全部即开游戏和各个分类。

### 怎么用

复制 [推荐示例](./example.html#featured)。提供货架标题、简介、全部游戏的链接和带海报的主推项。每个 `data-shelf-slide` 包含游戏名称、简介、海报及带价格的游玩链接。分类链接使用 `lt-game-shelf__category`，传入分类名称、插图和路由。

- 使用与货架 2 相同的上一张、下一张、指示点和方向键契约。暂停按钮使用 `data-shelf-toggle`，可通过 `data-resume-label` 指定恢复文案。
- 业务给出间隔后，在轮播容器设置 `data-autoplay-ms`，或调用 `ltGameShelf.setAutoplayInterval(carousel, ms)`。间隔为空或为 0 时手动切换。开启后按用户的减少动态效果偏好、鼠标悬停、焦点、页面可见性及暂停状态暂停自动切换。
- 示例的“推荐轮播间隔”输入框可临时开启自动轮播，再试用暂停与恢复。三个示例位置均复用 Figma 唯一提供的 Super Pud Shot 主推内容。

<a id="draw-card"></a>

## 开奖游戏卡

### 什么时候用

在开奖游戏网格和聚焦轮播里提供单款游戏的快速入口。

### 怎么用

使用 [开奖卡 HTML](./example.html#draw-grid) 中的 `lt-game-card` 结构，提供开奖提示、带可访问名称的游戏标识、奖金、奖池标签及参与链接。Figma 的基础卡为 282 × 339.5 px，实际列宽由货架决定。轮播当前项还可给出 `lt-game-card__focus-logo` 的对应尺寸素材。

<a id="instant-card"></a>

## 即开游戏信息卡

### 什么时候用

在即开游戏目录里让用户看封面和赔率，并可直接点击带价格的游玩入口。

### 怎么用

使用 [目录卡 HTML](./example.html#instant-catalog) 中的 `lt-instant-card`，传入封面、游戏名、最高奖金、赔率、价格和游玩路由。Figma 主件为 301 × 444 px，货架内宽度由网格决定。封面区高 196 px，游戏名保留两行。显示新品时使用 `lt-tag lt-instant-card__tag`。

<a id="instant-tile"></a>

## 即开游戏封面卡

### 什么时候用

需要在筛选结果中密集展示封面、价格和最高奖金，并提供更多操作入口。

### 怎么用

使用 [封面卡 HTML](./example.html#instant-results) 中的 `lt-instant-tile`。封面区以 282∶158 缩放，底栏高 44 px。传入封面、游戏名、显示价格及最高奖金。新品角标可省略。Stroke of Luck 示例的图片裁切来自原始素材表，其他封面使用常规 `lt-instant-tile__image`。

更多按钮用 `data-shelf-game-more` 提供游戏标识，点击后发出 `lt:game-more` 事件，包含 `gameId` 和触发按钮 `trigger`。调用方可接入自己的操作面板。

<a id="detail-card"></a>

## 玩法详情卡

### 什么时候用

需要在一张卡里同时放品牌、奖池、玩法介绍和参与资料，适用于开奖游戏和体育竞猜。

### 怎么用

使用 [详情卡 HTML](./example.html#game-details) 中的 `lt-game-detail-card`，基类对应 Loto。通过 `--vert`、`--football`、`--hot-picks` 对应其余三种品牌外观。传入开奖或截止提示、Logo、奖金、玩法摘要、信息键值和参与、详情链接。开奖游戏提供「下次开奖 / 参与价格 / 开奖日」，Football Pools 提供「竞猜截止 / 参与价格 / 奖级」。标准横版为 588 × 322 px。

## 待确认的设计值与规则

| 范围 | 待确认 | 示例处理 |
| --- | --- | --- |
| 六种货架 | Figma 仅给出四个尺寸样例。区间切换点、其他主题、货架自身悬停或禁用视觉、加载与空状态样式待设计。 | 采用上述视口区间。控件沿用基础组件可用状态，空结果使用普通提示文字。 |
| 货架 2、6 | 原型连线、首尾规则、动画时长及曲线、拖拽及滑动规则待确认。货架 6 的默认自动播放间隔及恢复图标待提供。 | 手动循环、无额外过渡动画。自动播放按调用方提供的间隔启动。暂停和恢复共用 Figma 的暂停按钮外观，状态和文案随操作切换。 |
| 货架 3 | 375 px 样例出现两个 “Scratch cards”，较宽样例出现 “Match & reveal” 和 “Arcade”。正式移动端分类清单与顺序待确认。 | 375 px 示例保留重复文案，两项均调用同一个分类，示例范围内用媒体查询显示对应分类。 |
| 货架 3、4 | 最高奖金和赔率使用 `{amount}`、`{ratio}`。货架 4 的完整排序选项、更多操作内容及展开样式待提供。375 px 结果样例显示四张卡，计数仍为八。 | 保留占位文字。示例增加反向价格排序来测试排序，更多按钮仅触发事件。移动端示例遵循 Figma 的卡片数量，组件本身显示调用方传入并命中的全部结果。 |
| 货架 6 | 另外两个主推项的海报、文案和价格待提供。 | 示例复用唯一提供的主推项，三项的序号可通过切换状态及操作反馈检查。 |
| 业务数据 | 游戏及分类路由、可玩状态、真实奖池、赔率和价格由业务提供。 | Play、详情、更多操作及分类路由显示本地示例反馈。站内 “See all games” 和 “View all Instant Win Games” 跳到对应示例区域。 |
