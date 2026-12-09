# 头奖与倒计时

[返回业务组件索引](../../BUSINESS-COMPONENTS.md) · [打开浏览器示例](./example.html) · [Figma 头奖与倒计时](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=191-430)

引入 `base-components/tokens.css`、[jackpot-countdown.css](./jackpot-countdown.css) 和 [jackpot-countdown.js](./jackpot-countdown.js)，从示例复制所需结构。两个组件均按调用方给出的时间戳每秒更新。状态与文案由页面根据销售时限和开奖安排提供。

<a id="jackpot"></a>

## 头奖截票卡

### 什么时候用

在 Loto 游戏详情页首屏或 Game Hero 中，让用户在参与前看到头奖金额、截票时间、剩余时间和下期开奖日期。

### 怎么用

使用 [头奖截票卡样例](./example.html#jackpot) 的 `lt-jackpot`。传入头奖金额、截票的当地显示时间、截票的明确时间戳以及下期开奖日。Figma 卡体宽 424 px、高 338 px，顶部的时间标签向上突出 24 px，父容器需留出空间。

倒计时内标记 `data-countdown-unit="hours"`、`minutes`、`seconds`。小时显示总剩余小时数，例如 Figma 样例的 53 小时。

<a id="next-draw"></a>

## 下期开奖倒计时横幅

### 什么时候用

在游戏页或开奖信息区以横幅突出下一次开奖时间和剩余时间。

### 怎么用

使用 [下期开奖倒计时样例](./example.html#next-draw) 的 `lt-next-draw`。传入可读的开奖日期和时间，以及带时区的开奖时间戳。使用 `days`、`hours`、`minutes`、`seconds` 四个读数，小时按 24 小时进位。Figma 提供 1600 × 208 px 横向版本。

## 倒计时接入

- 在读数的外层加 `data-lt-countdown`。设置 `data-countdown-end` 可在页面加载时启动。时间戳使用带 UTC 偏移的 ISO 8601，例如 `2026-09-09T19:00:00+04:00`。静态样例可省略结束时间。
- 页面加载后可调用 `ltCountdown.start(element, timestamp)` 更新目标时间，也可调用 `ltCountdown.stop(element)` 停止更新。动态插入带时间戳的节点后可调用 `ltCountdown.init(container)`。
- 归零时保持 `00`，发出一次可冒泡的 `lt:countdown-expire`。销售关闭、刷新下一期或变更按钮状态由调用方处理。示例顶部可启动 10 秒的测试倒计时。

## 待确认的设计值

| 范围 | 待确认 | 示例处理 |
| --- | --- | --- |
| 响应式 | 两类组件只有一个 Figma 尺寸。窄屏断点、内边距及字体待提供。 | 头奖卡随可用宽度收缩。横幅空间不足时换行，窄屏沿用已有文字层级。 |
| 到期与数据 | 截票与开奖的实际时间戳、时区、头奖金额、到期和延迟开奖的视觉状态待提供。 | 首屏保留 Figma 文案和读数。测试倒计时使用独立的临时结束时间，归零时在样例区域提示。 |
