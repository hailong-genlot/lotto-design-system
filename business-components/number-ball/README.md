# 号码球

[返回业务组件索引](../../BUSINESS-COMPONENTS.md) · [打开浏览器示例](./example.html) · [Figma 号码球](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=184-2957)

## 什么时候用

用于 Loto 类选号区、投注行、票券和开奖结果。用户需要直接选号码时用 44 px，空间有限的票券或结果行可用 32 px。开奖结果中更大的号码和品牌色由各结果组件控制。

## 怎么用

先引入 `base-components/tokens.css`，再引入 [number-ball.css](./number-ball.css)。需要交互时加载 [number-ball.js](./number-ball.js)。

| 类型 | 类名 | 字体 |
| --- | --- | --- |
| 44 × 44 px | `lt-number-ball` | 正文 / 默认-强调 |
| 32 × 32 px | `lt-number-ball lt-number-ball--compact` | 正文 / 小号-强调 |

| Figma 状态 | 展示元素 | 交互元素 |
| --- | --- | --- |
| Default | 直接使用 `lt-number-ball` | `aria-pressed="false"` |
| Selected | `data-state="selected"` | `aria-pressed="true"` |
| Drawn | `data-state="drawn"` | 用 `li` 或 `span` 展示 |
| Disabled | `data-state="disabled"` | 原生 `disabled` |

将可选号码放入带 `data-lt-number-picker` 的区域，使用原生 `button`、可见的号码文字和 `data-number`。点击、Enter、空格切换选中状态。组件发出可取消的 `lt:number-change`，其中 `detail` 包含 `number`、`selected` 和这次变更后的 `values`。调用 `preventDefault()` 可阻止选中状态更新。显示前导零时直接传入字符串。

```html
<div class="lt-number-balls" role="group" aria-label="选择号码" data-lt-number-picker>
  <button class="lt-number-ball" type="button" data-number="02" aria-pressed="false">02</button>
  <button class="lt-number-ball" type="button" data-number="03" aria-pressed="false" disabled>03</button>
</div>
```

## 待确认的设计值

Figma 只定义四种静态外观。独立的悬停、按下、聚焦动效，以及游戏号码范围、最多可选数量和选满后的界面规则待提供。示例使用现有聚焦颜色，并通过可取消事件把选号限制交给调用方。
