# 奖级明细

[返回业务组件索引](../../BUSINESS-COMPONENTS.md) · [打开浏览器示例](./example.html) · [Figma 奖级明细](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=191-432)

## 什么时候用

在单期开奖详情中，接在该期开奖号码下方，按命中号码数展示各奖级的中奖人数、单注奖金或滚存状态。

## 怎么用

先引入 `base-components/tokens.css`，再引入 [prize-breakdown.css](./prize-breakdown.css)。复制示例中的 `lt-prize-breakdown`，保留标题关联和表格的行列标题。每行对应一个奖级，依次传入命中条件、中奖人数和已格式化的奖金或滚存文案。Figma 提供四行示例，行数由实际数据决定。

四组视口均为三列。375 px 样例采用两行表头，高 68 px。768、1024、1440 px 的表头高 46 px。四行数据时，375 px 卡片高 366 px，其余样例高 344 px。组件复用基础文字、主操作蓝、反色文字和默认表面 Token。

## 待确认的设计值

Figma 给出静态奖级表。加载、无数据、部分开奖结果及其他兑奖状态的样式待提供。奖级、中奖人数、金额、币种和滚存文案由调用方提供。
