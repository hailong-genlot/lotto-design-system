# 开奖结果

[返回业务组件索引](../../BUSINESS-COMPONENTS.md) · [打开浏览器示例](./example.html) · [Figma 开奖结果](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=191-431)

从 [example.html](./example.html) 复制所需结构，保留类名和数据属性。CSS 依赖 `base-components/tokens.css`、`base-components/buttons.css`、[号码球 CSS](../number-ball/number-ball.css) 和 [draw-results.css](./draw-results.css)。带日历或分页的结构还需引入 `forms.css/js`、`navigation.css/js` 和 `base-components/buttons.js`，按示例顺序加载 [draw-results.js](./draw-results.js)。静态 Powerball 卡可通过 HTML 配置。

| Figma 结构 | 375 px | 768 px | 1024 px | 1440 px |
| --- | --- | --- | --- | --- |
| 单款游戏开奖 | 日期与号码分行，44 px 球 | 日期与号码分行，44 px 球 | 横排，64 px 球 | 横排，76 px 球 |
| 往期开奖归档 | 筛选两行，简洁分页 | 筛选一行，页码分页 | 同 768 | 同 768 |
| 最新开奖总览 | 纵排，44 px 球 | 两行，56 px 球 | 两行，56 px 球 | 横排，56 px 球 |
| Powerball 开奖卡 | 343 px 宽，上下排，36 px 球 | 704 px 宽，横排，44 px 球 | 640 px 宽，横排，44 px 球 | 600 px 宽，横排，44 px 球 |

<a id="draw-detail"></a>

## 单款游戏开奖（开奖结果 1）

### 什么时候用

在一款游戏的开奖详情中查看指定期次，支持查看相邻期次，也可用日历查某天。

### 怎么用

复制 [单款游戏开奖示例](./example.html#draw-detail) 的 `lt-draw-detail`。调用 `ltDrawResults.setDetail(element, draws, initialDate)`，为每期传入 `{ id, date, numbers }`。使用 ISO 日期 `YYYY-MM-DD`，号码传入数组。可用 `initialDate` 指定期次。首次接入默认展示最新一期，更新数据时保留仍有效的当前期次。

左右按钮只在已有期次范围内切换，校验时以列表顺序为准。选择无记录日期时保留上一次开奖结果，可用 `data-draw-status` 提示。使用基础日期选择器的 `data-min`、`data-max`、`data-month` 控制日历范围与初始月份。

<a id="draw-history"></a>

## 往期开奖归档（开奖结果 2）

### 什么时候用

需要按游戏和日期范围筛选多期结果，并按月份分组分页浏览。

### 怎么用

复制 [往期开奖示例](./example.html#draw-history) 的 `lt-draw-history`。调用 `ltDrawResults.setHistory(element, draws)`，每条记录提供 `{ game, name, date, numbers, logo? }`。按最新日期排序，切换筛选时回到第一页。日期区间包含两端，空的游戏筛选值代表全部游戏。示例每页五期，通过 `data-page-size` 配置。

保留 `data-history-row` 和 `data-history-pagination` 模板。结果通过基础分页器切换，375 px 使用简洁分页。筛选日期后可通过可选的 `data-history-clear` 清除区间，未命中时显示 `data-history-empty`。

<a id="history-card"></a>

## 开奖历史列表卡片

### 什么时候用

在按月分组的开奖历史中，用一张卡显示一期的游戏名称、开奖日和号码。

### 怎么用

使用 `lt-history-card`，可复制 [列表卡片模板](./example.html#history-card) 或调用 `ltDrawResults.createHistoryCard(template, draw)`。标识框为 56 × 56 px。Loto 默认采用 Figma 的圆徽和 44 px 暖色号码，其余游戏可通过 `logo` 传入标识。窄屏时号码区在下一行，可横向滚动查看超出可用宽度的号码。

归档标题、月份和游戏名使用 `--lt-color-text-primary`，开奖日期使用 `--lt-color-text-secondary`。Loto 暖色号码球引用 Figma 的 Lotto&plus 注单底色和号码文字样式映射。 [颜色样式对照](../../FOUNDATIONS.md#figma-颜色-styles-对应关系)

<a id="draw-summary"></a>

## 最新开奖总览（开奖结果 3）

### 什么时候用

在首页或结果中心集中展示 Loto、Loto Plus 和 Loto Vert 的最新一期，提供号码核对与详情入口。

### 怎么用

复制 [总览示例](./example.html#draw-summary) 的 `lt-draw-summary`。使用 `data-summary-choice` 声明游戏选项，通过 `ltDrawResults.setSummary(element, byGame)` 按选项的 `value` 传入期号、日期、号码、标识和两条业务链接。

```js
ltDrawResults.setSummary(element, {
  loto: {
    name: "Loto",
    id: "2468",
    date: "2024-08-23",
    numbers: [7, 12, 25, 29, 33, 40],
    logo: "./loto-results.svg",
    checkHref: "/check-numbers",
    detailsHref: "/draws/2468"
  }
});
```

原生单选控件支持鼠标、触控和键盘切换。无数据的选项保留禁用状态。未提供的操作链接以禁用态显示。

<a id="powerball"></a>

## Powerball 开奖卡（开奖结果 4）

### 什么时候用

在首页或 Powerball 页面独立展示最近一期常规号和特别号，并提供中奖查询入口。

### 怎么用

复制 [Powerball 样例](./example.html#powerball) 的 `lt-powerball-result`。传入游戏标识、常规号码、特别号码、可选角标和查询链接。特别号使用 `lt-powerball-result__bonus`，需要角标时保留 `lt-powerball-result__badge`。常规号与特别号分别使用 Figma 的黑底和红黑渐变。示例复选框仅用于检查角标的开关。

`Last result:` 使用「颜色/文字/主要」（`--lt-color-text-primary`），兑奖区沿用 Powerball 深蓝底色和反色文字。 [Figma Powerball 开奖卡](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=410-6051)

## 待确认的设计值与规则

| 范围 | 待确认 | 示例处理 |
| --- | --- | --- |
| 四种结构 | 设计只提供四组视口样例。区间切换点、加载、空状态和异常状态的视觉，以及状态切换动画待确认。 | 以 768、1024、1440 px 为布局区间下限，空状态使用普通提示。 |
| 单款开奖与历史归档 | 日历弹层与清除按钮的独立业务样式、无开奖日期的规则、远程分页与正式归档数据待提供。 | 复用基础日历、按钮和分页。日期无命中时保留原期次，历史列表使用本地样例数据筛选。 |
| 游戏外观与路由 | Figma 只给出 Loto 选中的完整总览和 Loto 历史样例。Loto Plus、Loto Vert 的正式结果样式、品牌色与核对、详情、中奖查询路由待提供。 | 示范切换时复用已有品牌 SVG 和通用号码样式。演示链接只播报操作，真实路由由调用方提供。 |
| 实际开奖数据 | 设计仅展示少量样本，正式期号和号码由业务数据源提供。 | 保留首屏设计数据，另用样例记录验证筛选、分页和切换。 |
