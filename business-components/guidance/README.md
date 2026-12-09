# 引导模块

[业务组件索引](../../BUSINESS-COMPONENTS.md) · [浏览器示例](./example.html) · [Figma 引导模块](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=394-4724)

引入 `base-components/tokens.css`、`base-components/buttons.css`、`base-components/display.css` 和 [guidance.css](./guidance.css)。按钮交互状态沿用基础按钮。链接使用原生 `a` 元素，页面提供各自的目标地址。

## 玩法引导卡

### 什么时候用

在游戏详情页或选号区，引导第一次接触游戏的用户阅读玩法说明。

### 怎么用

复制 [玩法引导卡](./example.html#how-to-play) 的 `lt-how-to-play`，传入封面、标题和 How to play 链接。封面按卡片宽度裁切。375、768、1024、1440 px 的样例宽分别为 343、340、304、384 px，适用于独立区域或右侧栏。

## 资源链接卡

### 什么时候用

在游戏页的辅助区域集中入口，供用户查看负责任购彩、游戏规则、账户条款和扣款指南。

### 怎么用

复制 [资源链接卡](./example.html#resource-links) 的 `lt-resource-card`。每项沿用 `lt-list-item`，传入图标、标题和地址。整行可点击并用键盘聚焦。卡片使用和玩法引导卡相同的四档宽度，长标题可换行。

## 游戏推广条

### 什么时候用

在首页或游戏页中通栏推广一款游戏，使用标志、短文案和单个操作入口。

### 怎么用

复制 [游戏推广条](./example.html#game-promo) 的 `lt-game-promo`，传入标志、底纹、推广文案和链接。标志、底纹和动作按钮都可设 `hidden`。375 px 把按钮独占一行，768、1024、1440 px 把内容和按钮排在一行。Figma 四档高度分别为 172、160、192、240 px。

## 待确认的设计值和接入项

玩法和资源链接的正式地址待提供，示例把操作反馈显示在同一页。推广条只提供 Hot Picks 一组品牌素材与颜色，其他游戏推广需要对应的标志、底纹和品牌用色。
