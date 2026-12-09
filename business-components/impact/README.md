# Our Impact 公益模块

[业务组件索引](../../BUSINESS-COMPONENTS.md) · [浏览器示例](./example.html) · [Figma 公益模块](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=485-5905)

## 什么时候用

在首页或公益页面介绍彩票支持的社区项目，并在配图上突出某个项目和关键数字。

## 怎么用

引入 `base-components/tokens.css`、`base-components/buttons.css`、`base-components/display.css` 和 [impact.css](./impact.css)，加载基础 `base-components/buttons.js` 和 `base-components/display.js`。复制 `lt-impact`，传入标题、简介和 Discover Our Impact 链接。为每个 `data-carousel-slide` 传入图片及替代文字、指标、项目名称、统计周期和详情链接。浮层采用 `lt-impact__figure`，随媒体区宽度居中。

为可选分页按钮配置与项目数一致的 `data-slide-to`，从 1 开始。点击或用键盘切换项目时，图片和浮层一起更新。单项目时分页自动隐藏。组件在 375 和 768 px 采用上下结构，在 1024 和 1440 px 使用图文双栏。四档示例尺寸依次为 343 × 502、704 × 733、960 × 424、1200 × 496 px。页面使用自己的版心留白。

## 待确认的设计值和接入项

Figma 仅包含一张体育公益图和一组统计。其余三张的图片、指标、统计来源、正式链接及是否自动播放待提供。浏览器示例重复这组素材来验证分页和键盘操作，页面采用手动切换。
