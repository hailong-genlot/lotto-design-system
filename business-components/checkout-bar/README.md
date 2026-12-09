# 结算栏

[业务组件索引](../../BUSINESS-COMPONENTS.md) · [浏览器示例](./example.html) · [Figma 结算栏](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=184-2966)

## 什么时候用

在选号完成后，用通栏汇总钱包余额和本次金额，并提供立即购买和加入购物车入口。

## 怎么用

引入 `base-components/tokens.css`、`base-components/buttons.css`、[checkout-bar.css](./checkout-bar.css)，以及 `base-components/buttons.js` 和 [checkout-bar.js](./checkout-bar.js)。复制示例中的 `lt-checkout` 结构，传入已格式化的钱包余额、合计标题和合计金额。金额口径由页面决定，Figma 示例显示 Total per draw。

给两个按钮保留 `data-checkout-action="buy"` 和 `data-checkout-action="add-to-cart"`。在结算栏或容器上监听 `lt:checkout-action`，从 `event.detail.action` 读取操作，再接入业务流程。可以沿用基础按钮的 `disabled` 和加载状态，请求进行中时暂停对应操作。

375 px 下第一行左右对齐余额和合计，第二行两个按钮平分宽度，示例高 156 px。768、1024、1440 px 为 108 px 高的横排，按钮组宽 312 px。示例按页面流放置。

## 待确认的设计值和接入项

待提供固定或吸底规则、钱包余额不足、空注单、购物车反馈和购买错误状态。计价、校验、扣款和购物车由页面接入。示例显示操作事件。
