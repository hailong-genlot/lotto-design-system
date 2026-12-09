# 选号面板

[返回业务组件索引](../../BUSINESS-COMPONENTS.md) · [打开浏览器示例](./example.html) · [Figma 选号面板](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=184-2964)

引入 `base-components/tokens.css`、按钮、表单和导航 CSS，再引入 [号码球 CSS](../number-ball/number-ball.css) 与 [number-picker.css](./number-picker.css)。按示例加载 `base-components/buttons.js`、`base-components/forms.js`、`number-ball.js` 和 [number-picker.js](./number-picker.js)。样例内的号码、价格和投注行均为本地数据。

| 视口 | 选号区 | Play settings | 工具和投注行 |
| --- | --- | --- | --- |
| 375 px | 6 列，44 px 号码 | 在选号下方 | 在设置下方 |
| 768 px | 6 列，44 px 号码 | 在选号右侧 | 另起一行，占整栏 |
| 1024 px | 10 列，44 px 号码 | 右侧 354 px | 在左侧选号下方 |
| 1440 px | 10 列，56 px 号码 | 右侧 354 px | 在左侧选号下方 |

<a id="number-picker"></a>

## 选号面板

### 什么时候用

在 Loto 选号区手选或机选本注号码，配置购买方式、附加玩法和期数，再加入当前投注行列表。

### 怎么用

复制 [选号面板示例](./example.html#number-picker) 的结构。在页面 DOM 与基础脚本就绪后，调用 `ltNumberPicker.init(element, options)` 并传入：

- `numbers` 和 `selectionSize` 指定号码池和单注所需数量。样例保留 Figma 的 1–40 和每注 6 个。
- `selection`、`lines` 与 `activeLine` 分别初始化当前选中的号码、已有投注行和可选的高亮行。行记录包括 `{ numbers, mode, plus, draws, price }`。初始高亮行索引从 0 开始。
- `priceFor(line)` 接收待添加或更新的行并返回已格式化的金额文案。示例按 `(30 + 可选附加费 20) × 期数` 显示，正式价格由调用方提供。

点击号码或使用 Enter、空格修改本注。达到上限后组件提示并保留已选号码。Quick Pick 从传入的号码池随机取不重复的号码。Clear 清空当前选择。Save 发出 `lt:pick-save`，携带当前号码及购买设置。调用方可以监听此事件接入收藏。示例显示一条本地反馈。

<a id="play-settings"></a>

## Play settings

### 什么时候用

配置当前草稿的购买方式、是否附加 Loto Plus 和参加期数。可以随选号面板使用，也可以独立检查。

### 怎么用

复制 [独立设置示例](./example.html#play-settings)，给同一设置里的两个购买方式选项使用相同的 `name`，多实例之间使用不同的 `name` 和元素 ID。面板会初始化其内部设置，独立使用时调用 `ltNumberPicker.initSettings(element)`。返回的控制器提供 `read()` 和 `write({ mode, plus, draws })`。有效变更发出 `lt:play-settings-change`，无效期数时事件数据为 `null`。

期数使用 `min="1" step="1" required` 的数字输入。×1、×2、×4、×8 与输入框同步，手输的值匹配预设时会高亮。空值、0、负数和小数进入现有 Number / Error 状态。设置在添加或更新投注行时写入该行。

<a id="your-lines"></a>

## 投注行

### 什么时候用

在选号面板底部集中显示已暂存的选注、金额和编辑入口。

### 怎么用

保留 [投注行模板](./example.html#your-lines) 中的 `data-pick-row` 及各字段。选号面板使用该模板展示投注行，并复用紧凑号码球的浅底蓝字样式。Edit 将该注号码和设置载入选号区，Update line 写回原行。行内 Clear 移除该行，Clear all 清空列表。可以通过 `ltNumberPicker.getLines(element)` 读取快照，或监听 `lt:pick-lines-change`。

## 待确认的设计值与业务规则

| 范围 | 待确认 | 示例处理 |
| --- | --- | --- |
| 期数和金额 | 最大期数、正式单价、订阅计价和付款规则待提供。 | 只校验期数是至少为 1 的安全整数。价格使用调用方函数。 |
| 收藏和编辑 | Save 的持久化方式、收藏后的视觉、编辑确认文案及投注行上限待提供。 | Save 发出事件。编辑时沿用主按钮并显示 Update line。 |
| 校验和响应式 | 未选满、选满、空列表的正式反馈视觉，以及四档之间的断点待确认。 | 使用本地文字提示和基础控件错误状态。以 768、1024、1440 px 为布局区间下限。 |
