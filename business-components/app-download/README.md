# App 下载模块

[业务组件索引](../../BUSINESS-COMPONENTS.md) · [浏览器示例](./example.html) · [Figma 下载模块](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=424-5889)

## 什么时候用

在首页中下部或 App 下载页集中展示官方商店入口、应用预览、评分和功能。

## 怎么用

引入 `base-components/tokens.css` 和 [app-download.css](./app-download.css)。复制示例中的 `lt-app-download`，传入标题、介绍、商店链接、手机画面、指标和功能列表。商店入口用 Figma 对应视口的徽标资源及带可识别名称的 `a` 元素。指标使用 `dl`，功能使用 `ul`。

375 px 单列，商店徽标高 44 px，手机图排在底部。768、1024、1440 px 文案在左、手机图在右，徽标分别高 48、52、56 px。功能区在 1440 px 横排四项，其余视口使用两列。示例整区高度依次是 810、569、521、639 px。

## 待确认的设计值和接入项

App Store 和 Google Play 正式地址、地区限制、应用指标口径和更新时间待提供。样例保留 Figma 文案和手机界面，徽标链接指向本地操作反馈。
