# Tickets 列表

[返回业务组件索引](../../BUSINESS-COMPONENTS.md) · [打开浏览器示例](./example.html) · [Figma Tickets 列表](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=184-2967)

引入 `base-components/tokens.css`、`base-components/buttons.css`、`base-components/display.css`、[号码球 CSS](../number-ball/number-ball.css) 和 [tickets-list.css](./tickets-list.css)，加载 `base-components/buttons.js` 和 [tickets-list.js](./tickets-list.js)。组件复用紧凑号码球、错误色标签、图标按钮和现有 SVG。Hotpicks 摘要使用 Figma 提供的独立标志。

<a id="tickets-list"></a>

## Tickets 列表与票券摘要

### 什么时候用

用于「我的彩票」或购票历史。收起时快速核对游戏、首注号码、购票日期、总金额和结果，展开后查看购票和逐注明细。

### 怎么用

从 [折叠态](./example.html#collapsed) 或 [展开态](./example.html#expanded) 复制 `lt-ticket`，可在 `lt-tickets` 中重复放置。为每张票券填写游戏名称、品牌标志、首注号码、剩余注数、日期、总金额和结果。摘要的彩色标签文本来自业务数据。

- 切换按钮加 `data-ticket-toggle`，通过 `aria-controls` 配对同卡片内唯一的详情 ID。初始折叠时设置 `aria-expanded="false"`，并给详情加 `hidden`。初始展开使用 `aria-expanded="true"`，同时让详情可见。
- 点击或键盘操作切换按钮时，其箭头、可访问状态与详情显示同步更新。多个票券可独立展开。375、768 px 展开时把购票日期和总额移到详情区。

<a id="purchase-information"></a>

## 购票信息

### 什么时候用

在票券详情中集中核对票券编号、购票日期、开奖日期和总投注金额。

### 怎么用

复制 [购票信息示例](./example.html#purchase-information) 的 `lt-ticket-purchase`，用 `dl` 填入四个字段。图标框和背景使用通用 Token，日期建议使用带 `datetime` 的 `time`。1024、1440 px 显示四项横排，768 px 允许最后一项换行，375 px 样例逐项堆叠。

<a id="selection-lines"></a>

## 票券投注行

### 什么时候用

在展开的票券里核对每一注的号码、投注额和开奖结果。

### 怎么用

复制 [逐注明细示例](./example.html#selection-lines) 的表头和 `lt-ticket-line` 行结构。每行传入行号、号码列表、已格式化的金额，以及带结果文案的基础标签。1024、1440 px 使用四列表头，375、768 px 每注先展示行号、金额和结果，再放号码。状态示例使用 Figma 已有的 No win 浅红标签。

## 待确认的设计值与业务规则

Figma 只提供 Hotpicks 和 No win 的样例。其他游戏票券、待开奖、中奖和退款状态的正式视觉、无票券和加载样式，以及同一页是否只允许展开一张票券待确认。样例保持同一票券可自由折叠或展开，票券与结果数据由调用方提供。768 px 原型的切换按钮跨接到了 375 px 变体，浏览器切换时会保持当前视口的布局。
