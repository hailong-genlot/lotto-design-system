# Hero

[业务组件索引](../../BUSINESS-COMPONENTS.md) · [浏览器示例](./example.html) · [Figma Hero](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=340-4437)

| 视口 | Home Hero 高度 | Game Hero 高度 | 头奖位置 |
| --- | ---: | ---: | --- |
| 375 px | 480 px | 729 px | 主视觉下方 |
| 768 px | 544 px | 512 px | 右侧，宽 340 px |
| 1024 px | 600 px | 552 px | 右侧，宽 376 px |
| 1440 px | 700 px | 630 px | 右侧，宽 400 px |

高度以 Figma 示例文案为准。Game Hero 的移动端主视觉高 316 px。

## Home Hero

### 什么时候用

用于官网首页首屏，通过主标题、主视觉和一个操作入口展示品牌主张、主推游戏或活动。

### 怎么用

引入 `base-components/tokens.css`、`base-components/buttons.css`、`base-components/display.css` 和 [hero.css](./hero.css)，再依次加载 `base-components/buttons.js`、`base-components/display.js`、[hero.js](./hero.js)。复制 [Home Hero](./example.html#home-hero) 的结构，为每张幻灯片传入主视觉、标题和可选按钮链接。

轮播使用基础轮播的 `data-carousel-slide`、`data-slide-to`、`data-slide-step`。分页从 1 开始，箭头循环切页，在控制区可使用左右方向键。单张时基础轮播自动隐藏控件，也可在根节点用 `data-controls="false"` 隐藏。配置正数 `data-autoplay-ms` 并提供 `data-hero-autoplay` 按钮后，可暂停和恢复自动播放。聚焦或悬停在组件内时暂停计时。开启减少动态效果的浏览器从暂停开始。动态插入组件时依次调用 `ltDisplay.init(element)` 和 `ltHomeHero.init(element)`。

## Game Hero

### 什么时候用

用于单款游戏详情页首屏，展示游戏标识、主视觉和 Results、About 等入口，可同时显示头奖、截票和开奖信息。

### 怎么用

复制 [Game Hero](./example.html#game-hero) 的结构，引入基础按钮、[头奖与倒计时组件](../jackpot-countdown/README.md#jackpot)和 [hero.css](./hero.css)。填写游戏名称或标题、响应式标志、主视觉和操作链接。用 `hidden` 隐藏可选的 All games、标志、按钮组或头奖区。

头奖沿用 `lt-jackpot` 结构和 `ltCountdown`。用 `data-countdown-end` 传入带时区的 ISO 截票时间，显示金额、截票时刻和下次开奖日期。示例的相对倒计时以打开页面的时刻起算。正式截票时间和下次开奖日期由调用方按游戏数据提供。

## 待确认的设计值和接入项

Home Hero 仅有一套轮播素材。示例重复此素材以演示三档分页，并使用 8 秒的示例间隔。其余素材、播放间隔、暂停后的图标样式、轮播过渡和按钮正式地址待提供。Game Hero 提供 Hotpicks 主视觉与标志，其他游戏素材、停售后样式及按钮正式地址由业务方补齐。
