# Design Token 与基础组件索引

用于查找 Figma 样式映射、基础组件的接入方式、浏览器预览和待确认的设计值。组件实现、预览和本地字体位于 [base-components/](./base-components/)。

[项目介绍](./README.md) · [业务组件索引](./BUSINESS-COMPONENTS.md) · [组件检查](./index.html)

## Design Token

[Token 检查页](./base-components/tokens-preview.html) · [间距与圆角](#figma-variables-对应关系) · [颜色](#figma-颜色-styles-对应关系) · [文字](#figma-文字-styles-对应关系) · [阴影](#figma-效果-styles-对应关系) · [图标](#图标)

## 基础组件索引

| 组件 | 用途 |
| --- | --- |
| [Design Token 与 SVG](#接入) | 为组件提供共享颜色、排版、间距、圆角、阴影与图标资源。 |
| [按钮及按钮组](#按钮组件) | 表达导航、提交及其他操作，并提供不同尺寸、外观和状态。 |
| [表单控件](#表单组件) | 收集文本、选项和日期，并为输入提供验证和状态提示。 |
| [数据展示](#数据展示组件) | 使用标签、头像、列表项、折叠面板和基础轮播呈现内容。 |
| [导航](#导航组件) | 使用分页、标签页、面包屑与导航栏切换页面或内容。 |
| [反馈](#反馈组件) | 使用提醒、徽标、对话框和抽屉反馈状态或承载短流程。 |

## 接入

引入 [tokens.css](./base-components/tokens.css)，并保留其与 `base-components/fonts/` 的相对位置。通用图标由根目录的 `icons/` 提供。以下接入代码均以项目根目录的 HTML 页面为例。

```html
<link rel="stylesheet" href="./base-components/tokens.css">
<img src="./icons/search.svg" width="24" height="24" alt="">
```

组件 CSS 通过 `var()` 使用共享样式对应的语义 Token。间距和圆角直接使用 Figma 变量对应的基础 Token。

```css
.example {
  color: var(--lt-color-text-primary);
  background-color: var(--lt-color-surface-default);
  border: 1px solid var(--lt-color-border-default);
  font: var(--lt-font-body-default);
  padding: var(--lt-space-16);
  border-radius: var(--lt-radius-08);
  box-shadow: var(--lt-shadow-raised);
}
```

实心主操作的背景用 `--lt-color-action-primary-default`，前景用 `--lt-color-text-inverse`。这个搭配取自 Figma 的实心按钮默认状态。文字样式 Token 用于 CSS 的 `font` 简写，效果样式 Token 用于 `box-shadow`。

直接打开 [tokens-preview.html](./base-components/tokens-preview.html) 可查看浏览器加载后的 Token 名称和数值，以及色板、排版、间距、圆角、阴影和图标样例。页面顶部会显示加载检查结果。

## 按钮组件

直接打开 [buttons-preview.html](./base-components/buttons-preview.html) 查看「03 按钮」的 159 个变体，并在页面顶部试用鼠标、键盘和加载状态。组件通过三个静态文件接入。

```html
<link rel="stylesheet" href="./base-components/tokens.css">
<link rel="stylesheet" href="./base-components/buttons.css">
<script src="./base-components/buttons.js" defer></script>

<button type="button" class="lt-button lt-button--solid lt-button--medium" id="continue">
  <img class="lt-button__spinner" src="./icons/loader.svg" width="16" height="16" alt="">
  <span class="lt-button__label">Continue</span>
  <span class="lt-button__loading-label">Loading…</span>
  <img class="lt-button__icon" src="./icons/arrow-right.svg" width="16" height="16" alt="">
</button>
```

| Figma 类型 | 类型类名 | 尺寸 | 状态和形状 |
| --- | --- | --- | --- |
| 实心、描边、文字 | `lt-button--solid`、`lt-button--outline`、`lt-button--text` | 120 × 32、152 × 44、180 × 56 px | 默认、悬停、按下、聚焦、禁用、加载。默认圆角 8 px，`lt-button--pill` 为全圆角 |
| 链接 | `lt-button--link` | 同文字按钮尺寸 | 默认、悬停（含 1 px 下划线）、聚焦、禁用、加载 |
| 图标 | `lt-button--icon` | 32 × 32、36 × 36 px | 默认、悬停、禁用、加载。默认方形，`lt-button--circle` 为圆形，`lt-button--plain` 为简洁 |
| 按钮组 | `lt-button-group` | 沿用子按钮尺寸 | 2 或 3 个按钮，间距 8 px。默认横向，`lt-button-group--vertical` 为纵向 |

- 在 `lt-button` 和类型类名后加 `lt-button--small`、`lt-button--medium` 或 `lt-button--large`。文字标签放在 `lt-button__label`。前置图标用 `lt-button__icon lt-button__icon--leading`，后置图标用 `lt-button__icon`，图标按钮需要可读的 `aria-label`。
- 动作用原生 `<button>`，导航用带 `href` 的 `<a>`。禁用按钮用 `disabled`。禁用链接用 `<a role="link" aria-disabled="true">`，省略 `href`。按钮组可用 `role="group"` 和 `aria-label` 标识一组相关操作。
- 异步操作开始时调用 `ltButtons.setLoading(control, true)`，在 `finally` 调用 `ltButtons.setLoading(control, false)`。加载期间暂停点击或导航并保留按钮的焦点。可用 `lt-button__loading-label` 提供加载文案，省略时保留原文案。加载图标和普通图标都复用 `icons/` 下的 SVG，`buttons.js` 随状态用现有颜色 Token 着色。

中号实心按钮的 Figma 悬停样式是默认蓝色背景加亮蓝描边，小号和大号则是亮蓝背景。链接使用组件实际绑定的主操作颜色样式。[Figma 03 按钮](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=14-7085)

### 按钮待确认值

- 图标按钮的中号尺寸、按下和聚焦视觉，以及链接按钮独立的按下视觉，当前 Figma 组件集均未定义。图标按钮保留浏览器的键盘焦点提示。
- Figma 的独立「文字 / 链接」颜色样式仍为空值。本次链接按钮沿用其组件绑定的主操作色及对应悬停色。
- 加载图标有明确的 SVG、尺寸和颜色。当前按钮页未定义动画节奏，也未定义其他状态之间的过渡参数。示例按 Figma 静态状态显示。

## 表单组件

打开 [forms-preview.html](./base-components/forms-preview.html) 查看「04 表单」页的 76 个公开控件变体、内部菜单和日期单元格。页面顶部的交互表单可提交并查看实际的 `FormData`，也可测试键盘操作和重置。[Figma 04 表单](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=14-7086)

```html
<link rel="stylesheet" href="./base-components/tokens.css">
<link rel="stylesheet" href="./base-components/buttons.css">
<link rel="stylesheet" href="./base-components/forms.css">
<script src="./base-components/buttons.js" defer></script>
<script src="./base-components/forms.js" defer></script>

<div class="lt-field" data-lt-input>
  <label class="lt-field__label" for="email">电子邮箱</label>
  <div class="lt-field__control">
    <input class="lt-field__input" id="email" name="email" type="email"
      autocomplete="email" required aria-describedby="email-error">
  </div>
  <p class="lt-field__error" id="email-error" data-field-error hidden>请输入有效的邮箱地址。</p>
</div>
```

| Figma 类型 | 尺寸与变体 |
| --- | --- |
| 输入框 | 320 × 48 px。文本、密码、邮箱和数字分别支持默认、悬停、错误、禁用、只读 |
| 多行输入框 | 320 × 112 px，沿用输入框的五种状态 |
| 选择器 | 320 × 48 px。单选和多选各有默认、悬停、展开、错误、禁用。下拉菜单支持普通、可搜索和无结果 |
| 搜索框 | 320 × 48 px。默认、悬停、加载、错误和禁用，可配置清除按钮。下拉菜单内的搜索框高 40 px |
| 单选框、复选框 | 行尺寸分别为 200 × 32、220 × 32 px，标记均为 20 × 20 px。支持悬停、聚焦和禁用，复选框另有半选 |
| 开关 | 44 × 24 px，滑块 20 × 20 px。开启和关闭各有默认、悬停、聚焦和禁用 |
| 日期选择器 | 320 × 48 px。单日和范围各有默认、展开、错误和禁用，日期单元格为 36 × 36 px |

- 输入框用原生 `input` 或 `textarea`。用 `disabled`、`readonly` 表达状态，文本辅助说明用 `lt-field__hint`。错误样式由 `aria-invalid="true"` 触发，并用 `aria-describedby` 关联错误文案。配置 `data-field-error` 可接入原生校验事件。密码切换用 `data-password-toggle`，数字步进用 `data-step="up"` 和 `data-step="down"`。
- 搜索框把 `data-lt-search` 放在包含输入框的控制层。提供 `data-clear` 按钮即可按输入值显示清除操作。设置控制层的 `aria-busy="true"` 可显示 `lt-field__spinner`。
- 选择器把 `data-lt-select` 放在包含原生 `select` 的容器上。选项、禁用、`multiple` 和 `required` 来自原生元素，提交仍使用其 `name` 和选项值。可用 `data-searchable="false"` 显示普通菜单。
- 单选、复选和开关使用原生输入控件。单选组共享 `name`，开关使用 `type="checkbox" role="switch"`。复选框的 `data-indeterminate` 设置初始半选，交互后由浏览器更新选中状态。
- 日期容器使用 `data-lt-date`。按钮需有唯一 `id`、`data-date-trigger` 和一个或两个 `data-date-text`。为每个日期提供一个带 `name` 的 `type="hidden" data-date-value`。点击 Apply 写入 ISO 日期 `YYYY-MM-DD`，Cancel 或 Esc 保留上次确认值。范围的两个端点按日期排序。可按业务配置 `data-min` 和 `data-max`，也可用 `data-month` 指定初始月份。按钮组、月份导航和确认操作复用已有按钮类名。
- 表单组件会自动初始化文档。动态插入的控件可调用 `ltForms.init(container)`。输入框和弹层沿用 320 px 设计宽度，窄容器中按可用宽度收缩。
- 已填写并可见的文字、数字、选择项及日期使用「正文 / 默认」Token `--lt-font-body-default`，字号 16 px、行高 24 px、字重 400。密码隐藏时用划线眼睛，掩码圆点使用「正文 / 中号-强调」Token `--lt-font-body-medium-emphasis`，字号 18 px、行高 26 px、字重 700。密码明文状态用普通眼睛。

### 表单待确认值

- Figma 页只有表中的尺寸。输入、搜索和选择器的 Hover 变体已绑定聚焦边框和阴影，本次也把这套视觉用于键盘聚焦。日期选择器的独立闭合悬停样式仍待确认。
- 原型中没有定义验证规则、选项数量限制、日期可选范围规则或手输日期的行为。示例使用原生邮箱及必填校验，日期通过日历选择，可选范围由调用方提供。
- 加载图标已有 SVG 和尺寸。加载动画的节奏、状态过渡参数及多选标签溢出的视觉规则待确认。当前标签保留 48 px 控件高度并可横向滚动。

## 数据展示组件

打开 [display-preview.html](./base-components/display-preview.html) 查看标签、头像、列表项、折叠面板和轮播图。五类组件取自同一文件的「05 数据展示」。[Figma 05 数据展示](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=14-7087)

```html
<link rel="stylesheet" href="./base-components/tokens.css">
<link rel="stylesheet" href="./base-components/buttons.css">
<link rel="stylesheet" href="./base-components/display.css">
<script src="./base-components/buttons.js" defer></script>
<script src="./base-components/display.js" defer></script>
```

| 组件 | Figma 尺寸和状态 | 接入 |
| --- | --- | --- |
| 标签 | 24 px 高。中性、主要、成功、警告、危险、信息各有浅色填充和描边 | `lt-tag` 为中性浅色，追加语义或 `lt-tag--outline`。可选的 12 px 关闭图标使用 `data-tag-remove` |
| 头像 | 32、40、56 px。首字母、图标、图片各有圆形和方形 | `lt-avatar` 为小号圆形，使用 `lt-avatar--medium`、`lt-avatar--large` 或 `lt-avatar--square` 切换。图片型加 `lt-avatar--image` 并使用 `lt-avatar__image` |
| 列表项 | 560 px 宽。紧凑行 64 px，详细行及加载骨架 88 px | 使用 `lt-list-item`、`lt-list-item--detailed` 或 `lt-list-item--skeleton`。操作行使用原生按钮及 `disabled`，前置图标、辅助信息和尾部图标可省略 |
| 折叠面板 | 宽 560 px。标题行 64 px，展开样例总高 148 px，正文高度随内容变化 | 使用 `details.lt-accordion` 和 `summary.lt-accordion__summary`，用 `open` 设置初始展开 |
| 轮播图 | XL 样例为 1200 × 360 px。三个位置各有默认和加载态 | `data-lt-carousel` 包含 `data-carousel-slide` 媒体项。用 `data-slide-step` 和 `data-slide-to` 绑定箭头和指示器，用 `data-state="loading"` 设置初始加载态 |

- 关闭标签时会先发出可取消的 `lt:tag-dismiss` 事件。调用方可以据此同步数据。
- 图片头像的独立示例使用 Figma 导出的三张默认原图。调用方可配置 `data-lt-avatar` 和 `data-avatar-fallback`，提供自己的图片加载失败内容。
- 轮播支持按钮、指示器和方向键切换。调用方可通过 `ltDisplay.setCarouselSlide(element, 序号)` 和 `ltDisplay.setCarouselLoading(element, 布尔值)` 更新状态。动态插入后可调用 `ltDisplay.init(container)`。
- 轮播的 `data-controls="false"` 可隐藏切换控件，`data-caption="false"` 可隐藏图片插槽内的占位文字。真实图片由调用方放入媒体项。

### 数据展示待确认值

- Figma 已定义默认头像原图和占位背景。真实业务头像、失败回退视觉及列表点击后的业务目标由调用方提供。
- 列表项的额外悬停样式，以及折叠面板的动效和同组互斥规则待定义。示例使用浏览器键盘焦点及可独立开合的原生面板。
- 轮播控制的首尾策略、自动播放、手势、切换和加载动画，及其他断点的尺寸待定义。示例供手动循环切换，窄屏时按示例宽高比收缩并保留控件空间。
- 轮播主件有标题及描述的属性，现行变体只展示「图片」插槽的文字。独立标题和描述的可见布局待补充。

## 导航组件

打开 [navigation-preview.html](./base-components/navigation-preview.html) 查看分页、标签页、面包屑、系统导航栏和个人中心导航栏的 37 个组件集变体。五类组件位于同一文件的「06 导航」。[Figma 06 导航](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=14-7088)

```html
<link rel="stylesheet" href="./base-components/tokens.css">
<link rel="stylesheet" href="./base-components/buttons.css">
<link rel="stylesheet" href="./base-components/feedback.css">
<link rel="stylesheet" href="./base-components/display.css">
<link rel="stylesheet" href="./base-components/navigation.css">
<script src="./base-components/buttons.js" defer></script>
<script src="./base-components/display.js" defer></script>
<script src="./base-components/navigation.js" defer></script>
```

| 组件 | Figma 尺寸和状态 | 接入 |
| --- | --- | --- |
| 分页 | 页码式 640 × 40 px，简洁式 440 × 40 px。各有首页、中间页、末页和禁用态 | 使用 `lt-pagination`，简洁式追加 `lt-pagination--simple`。配置 `data-lt-pagination`、`data-total`、`data-page-size` 和 `data-page`，整组禁用加 `data-disabled` |
| 标签页 | 下划线、胶囊、分段。各有 2、3、5 项。单个标签 128 × 40 px，含默认、悬停、选中、禁用，支持前置图标和徽标 | `data-lt-tabs` 下使用 `lt-tablist`、相应外观类和 `lt-tab`。原生按钮用 `role="tab"`、`aria-controls` 和 `aria-selected` 关联内容面板 |
| 面包屑 | 2 至 5 级，各有完整和折叠版本，路径项高 24 px | 用 `ol.lt-crumbs` 包裹路径链接，当前页加 `aria-current="page"`。折叠样式用 `data-crumb-toggle` 配合 `data-crumb-collapsed hidden` 标记中间层级 |
| 系统导航栏 | 顶部 1440 × 100 px，内区 1200 px。侧栏 320 × 736 px。各有蓝底、白底和两种登录状态 | 使用 `lt-system-nav--top` 或 `lt-system-nav--sidebar`，蓝底加 `lt-system-nav--solid`。顶部用不同的登录区 HTML 表达会话状态 |
| 个人中心导航栏 | 1440、1024、768 px 对应 300 × 752、256 × 720、240 × 688 px 的侧栏。375 px 展示 343 × 56 px 的工具条和展开浮层 | 侧栏用 `lt-account-nav` 和 `data-breakpoint`，移动入口用 `lt-account-mobile` 和 `data-lt-account-menu`。触发按钮使用 `data-account-toggle` 和 `aria-controls` 关联浮层 |

- 页码分页的省略位使用 Figma 导出的 `assets/navigation/pagination-ellipsis.svg`。
- 三种标签页的选中态文字均使用「正文 / 默认-强调」Token，字号 16 px、行高 24 px、字重 700。
- 分页的上一页和下一页按钮分别使用 `data-page-action="previous"` 和 `data-page-action="next"`。使用 `data-page-numbers` 或 `data-page-label` 显示页码，统计区可用 `data-page-summary`。换页会发出可取消的 `lt:page-change` 事件，携带 `page` 和 `pageSize`。
- 标签页支持左右方向键、Home、End，自动跳过禁用项。面包屑的省略号可以展开中间层级。个人中心的两个移动浮层互斥，支持点击外部关闭和 Esc 关闭并返回触发按钮。
- 站点导航使用带 `href` 的链接和 `aria-current="page"` 标识当前路由。示例使用 `data-nav-selection` 和 `data-nav-item` 按钮切换选中态，并发出 `lt:nav-select`。动态插入组件后可调用 `ltNavigation.init(container)`。
- 将个人中心侧栏和移动工具条作为 `lt-account-responsive` 的直接子元素，可按视口切换。实现采用 1440、1024、768 px 作为设计样例的区间下限，低于 768 px 使用移动工具条。
- 组件复用按钮、徽标、头像和通用 SVG。Figma 的 Lotto 字标、特殊通知与账户图标、认证图标及邀请礼物原图位于 `assets/navigation/`。系统导航栏的悬停和选中使用原型中的 180 ms ease-out。

### 导航待确认值

- **分页**。Figma 只展示首页、第 2 页、末页和禁用样例。其他页的页码窗口及数据加载状态待确认。示例保持首末页可达，并按总条数更新统计。
- **标签页和面包屑**。标签内容区样式、面包屑省略项展开后的视觉待确认。检查页提供可切换的示例内容区和内联展开。
- **系统与个人中心导航栏**。系统顶部导航的窄屏布局、真实路由与账户操作待确认。Figma 提供个人中心的四个宽度样例和移动浮层样式。区间切换、键盘和浮层关闭行为采用上述实现规则。

## 反馈组件

打开 [feedback-preview.html](./base-components/feedback-preview.html) 查看通知提醒、徽标、确认对话框和三种位置的抽屉。示例里的抽屉复用表单选择器，可实际选择并应用筛选项。[Figma 07 反馈](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=14-7089)

```html
<link rel="stylesheet" href="./base-components/tokens.css">
<link rel="stylesheet" href="./base-components/buttons.css">
<link rel="stylesheet" href="./base-components/forms.css">
<link rel="stylesheet" href="./base-components/feedback.css">
<script src="./base-components/buttons.js" defer></script>
<script src="./base-components/forms.js" defer></script>
<script src="./base-components/feedback.js" defer></script>
```

| Figma 组件 | 尺寸和变体 | 接入 |
| --- | --- | --- |
| 通知提醒 | 右上角最大宽 384 px、顶部居中最大宽 560 px，均距顶 24 px | 用 `lt-notice-region` 定位，居中加 `lt-notice-region--center`。把唯一 `id` 放在 `lt-notice` 上，触发器用 `data-lt-show-notice="id"`，关闭按钮用 `data-lt-dismiss-notice` |
| 徽标 | 数字徽标高 20 px，随数字加宽，圆点为 8 × 8 px。主色、危险和中性各有两种形态 | 使用 `lt-badge`，圆点加 `lt-badge--dot`，危险加 `lt-badge--danger`，中性加 `lt-badge--neutral`。图标旁用 `lt-badge-anchor`，标题旁用 `lt-badge-label` |
| 确认对话框 | 宽 480 px，内容自适应高度，12 px 圆角 | 使用 `dialog.lt-feedback-dialog.lt-modal`，内部可用 `form method="dialog"` 和按钮 `value` 区分取消与确认 |
| 抽屉 | 居中宽 480 px，内容自适应高度。左右抽屉宽 400 px、与视口等高 | 使用 `dialog.lt-feedback-dialog.lt-drawer`。侧边加 `lt-drawer--left` 或 `lt-drawer--right`，内容放在 `lt-drawer__body` |

- 通知标题和说明使用 HTML 内容，关闭按钮与操作区可用 `hidden` 控制。由业务处理操作按钮的点击。`ltFeedback.showNotice(element)` 和 `ltFeedback.hideNotice(element)` 也可在代码中调用。通知打开时通过状态区播报。
- 对话框和抽屉的触发器用 `data-lt-open-dialog="id"`，或调用 `ltFeedback.openDialog(element)`。原生 `dialog` 处理模态焦点和 Esc，关闭时焦点返回触发器。用于业务流程时，在 `close` 事件读取 `returnValue` 与表单值。
- 抽屉可用 `hidden` 控制说明、关闭按钮和底部操作，也可替换内容。移动端需要保留可点按的关闭途径。抽屉内的选择器展开时随内容滚动，窄屏时面板按可用宽度收缩。示例中的额外筛选项用于演示交互，业务选项由调用方提供。
- 数字和圆点徽标的无障碍名称应表达实际含义，比如“8 条未读”或“有新消息”。如果外层按钮已经包含同一含义，可将徽标设为装饰。

### 反馈待确认值

- 通知的自动消失时长、同时显示数量、堆叠间距及队列规则，以及其他通知语义的视觉变体。示例按手动关闭演示，每次试用一个位置。
- 徽标的零值显示规则和数字上限，包含是否缩写为 `99+`。
- 点击遮罩关闭规则、进出场动效和断点下的独立尺寸。当前模态通过显式操作或 Esc 关闭，面板在窄屏时收缩。

## 数据来源与主题

颜色、文字和阴影来自 Figma 本地共享 Styles。间距和圆角来自 Figma Variables 的「默认」模式。设计值以「00 设计令牌」及组件实际引用的共享样式为准。CSS 使用 `--lt-` 前缀。颜色基础值在 CSS 中按值去重，语义名称对应 Figma 样式。颜色使用 Figma 规范的 sRGB HEX，并保留遮罩透明度。固定行高使用 `px`，Figma 的 `Auto` 使用 CSS 的 `normal`。[Figma 设计令牌](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=14-7083)

默认值位于 `:root`。Figma 变量集合当前仅有「默认」模式。

`base-components/tokens.css` 从同目录下的 `fonts/` 加载 Montserrat Latin 可变字体。浏览器按覆盖字符使用本地字体文件，其余字符交给系统无衬线字体。[Montserrat OFL 许可证](./base-components/fonts/OFL-montserrat.txt)

## Figma Variables 对应关系

| Figma 变量 | CSS 变量 | 默认值 |
| --- | --- | --- |
| 间距/00 | `--lt-space-00` | `0px` |
| 间距/02 | `--lt-space-02` | `2px` |
| 间距/04 | `--lt-space-04` | `4px` |
| 间距/06 | `--lt-space-06` | `6px` |
| 间距/08 | `--lt-space-08` | `8px` |
| 间距/12 | `--lt-space-12` | `12px` |
| 间距/16 | `--lt-space-16` | `16px` |
| 间距/24 | `--lt-space-24` | `24px` |
| 间距/32 | `--lt-space-32` | `32px` |
| 间距/40 | `--lt-space-40` | `40px` |
| 间距/48 | `--lt-space-48` | `48px` |
| 间距/64 | `--lt-space-64` | `64px` |
| 圆角/00 | `--lt-radius-00` | `0px` |
| 圆角/04 | `--lt-radius-04` | `4px` |
| 圆角/06 | `--lt-radius-06` | `6px` |
| 圆角/08 | `--lt-radius-08` | `8px` |
| 圆角/12 | `--lt-radius-12` | `12px` |
| 圆角/16 | `--lt-radius-16` | `16px` |
| 圆角/24 | `--lt-radius-24` | `24px` |
| 圆角/全圆角 | `--lt-radius-full` | `999px` |

## Figma 颜色 Styles 对应关系

检查页按 Figma 规范图的顺序展示操作色、文字色、表面色、边框色、遮罩色和功能色，并列出业务组件使用的共享游戏颜色样式。

CSS 中 `--lt-palette-*` 保存基础色值，组件使用 `--lt-color-*` 表达颜色用途。比如 `--lt-color-text-inverse` 与 `--lt-color-surface-default` 均引用 `--lt-palette-white`。更新共享色值时改一次，单独调整某个用途时改该用途的引用。检查页直接读取浏览器解析后的值。

| Figma 颜色样式 | CSS 语义变量 | sRGB 值 |
| --- | --- | --- |
| 颜色/操作/主要/默认 | `--lt-color-action-primary-default` | `#1C5FDB` |
| 颜色/操作/主要/悬停 | `--lt-color-action-primary-hover` | `#0A63FF` |
| 颜色/操作/主要/按下 | `--lt-color-action-primary-pressed` | `#124CB8` |
| 颜色/操作/主要/禁用 | `--lt-color-action-primary-disabled` | `#E2E8F0` |
| 颜色/操作/弱操作/默认 | `--lt-color-action-subtle-default` | `#EAF0FC` |
| 颜色/文字/主要 | `--lt-color-text-primary` | `#2E2E2E` |
| 颜色/文字/次要 | `--lt-color-text-secondary` | `#787878` |
| 颜色/文字/辅助 | `--lt-color-text-muted` | `#A6A6A6` |
| 颜色/文字/反色 | `--lt-color-text-inverse` | `#FFFFFF` |
| 颜色/文字/禁用 | `--lt-color-text-disabled` | `#A6A6A6` |
| 颜色/表面/页面 | `--lt-color-surface-page` | `#F8FAFC` |
| 颜色/表面/默认 | `--lt-color-surface-default` | `#FFFFFF` |
| 颜色/表面/弱化 | `--lt-color-surface-muted` | `#F1F5F9` |
| 颜色/表面/悬停 | `--lt-color-surface-hover` | `#EDF2FA` |
| 颜色/表面/选中 | `--lt-color-surface-selected` | `#E8EFFB` |
| 颜色/表面/禁用 | `--lt-color-surface-disabled` | `#E2E8F0` |
| 颜色/边框/默认 | `--lt-color-border-default` | `#CBD5E1` |
| 颜色/边框/弱化 | `--lt-color-border-muted` | `#E2E8F0` |
| 颜色/边框/聚焦 | `--lt-color-border-focus` | `#3B6AD8` |
| 颜色/遮罩/深色 | `--lt-color-mask-dark` | `rgb(15 23 42 / 30%)` |
| 颜色/遮罩/浅色 | `--lt-color-mask-light` | `rgb(255 255 255 / 60%)` |
| 颜色/功能色/信息/背景 | `--lt-color-feedback-info-background` | `#EFF6FF` |
| 颜色/功能色/信息/前景 | `--lt-color-feedback-info-foreground` | `#2563EB` |
| 颜色/功能色/成功/背景 | `--lt-color-feedback-success-background` | `#F0FDF4` |
| 颜色/功能色/成功/前景 | `--lt-color-feedback-success-foreground` | `#15803D` |
| 颜色/功能色/警告/背景 | `--lt-color-feedback-warning-background` | `#FFFBEB` |
| 颜色/功能色/警告/前景 | `--lt-color-feedback-warning-foreground` | `#B45309` |
| 颜色/功能色/错误/背景 | `--lt-color-feedback-error-background` | `#FEF2F2` |
| 颜色/功能色/错误/前景 | `--lt-color-feedback-error-foreground` | `#DC2626` |
| 颜色/游戏/Lotto&plus/选号/注单底色 | `--lt-color-game-lotto-and-plus-ticket-background` | `#F8C9C4` |
| 颜色/游戏/Lotto&plus/选号/号码文字 | `--lt-color-game-lotto-and-plus-number-text` | `#82251E` |

下表为官网业务组件使用的品牌颜色。品牌文字和品牌主色共用同一个基础色值。

| Figma 组件用途 | CSS 语义变量 | sRGB 值 |
| --- | --- | --- |
| 品牌主色，Game Hero 和公益模块 | `--lt-color-brand-primary` | `#00205B` |
| 品牌文字，结算、头奖和公益模块 | `--lt-color-text-brand` | `#00205B` |
| 品牌浅表面，公益详情箭头 | `--lt-color-brand-primary-light` | `#F7FAFF` |
| 品牌强调，下载评分和公益背景 | `--lt-color-brand-highlight` | `#FFCF00` |
| Hot Picks 推广条背景 | `--lt-color-game-hot-picks-promo` | `#FAA41A` |

## Figma 文字 Styles 对应关系

所有文字样式均使用 Montserrat，字距为 0。使用样式时如需覆盖继承的字距，可明确设置 `letter-spacing: 0`。

| Figma 文字样式 | CSS 语义变量 | 字号 | 行高 | 字重 |
| --- | --- | --- | --- | --- |
| 标题/Hero | `--lt-font-heading-hero` | 56 px | 72 px | 700 |
| 标题/H1 | `--lt-font-heading-h1` | 52 px | 64 px | 700 |
| 标题/H2 | `--lt-font-heading-h2` | 40 px | 52 px | 700 |
| 标题/H3 | `--lt-font-heading-h3` | 40 px | 52 px | 700 |
| 标题/H4 | `--lt-font-heading-h4` | 36 px | 48 px | 700 |
| 标题/H5 | `--lt-font-heading-h5` | 26 px | 36 px | 700 |
| 标题/H6 | `--lt-font-heading-h6` | 24 px | 32 px | 700 |
| 标题/H7 | `--lt-font-heading-h7` | 22 px | 34 px | 700 |
| 正文/大号 | `--lt-font-body-large` | 20 px | 30 px | 400 |
| 正文/中号-强调 | `--lt-font-body-medium-emphasis` | 18 px | 26 px | 700 |
| 正文/中号 | `--lt-font-body-medium` | 18 px | 26 px | 400 |
| 正文/默认-强调 | `--lt-font-body-default-emphasis` | 16 px | 24 px | 700 |
| 正文/默认 | `--lt-font-body-default` | 16 px | 24 px | 400 |
| 正文/小号-强调 | `--lt-font-body-small-emphasis` | 14 px | 22 px | 600 |
| 正文/小号 | `--lt-font-body-small` | 14 px | 22 px | 400 |
| 正文/辅助-强调 | `--lt-font-body-caption-emphasis` | 12 px | Auto → `normal` | 600 |
| 正文/辅助 | `--lt-font-body-caption` | 12 px | Auto → `normal` | 400 |
| 正文/超小 | `--lt-font-body-extra-small` | 11 px | Auto → `normal` | 400 |
| 数据/特大 | `--lt-font-data-extra-large` | 32 px | 42 px | 800 |

## Figma 效果 Styles 对应关系

| Figma 效果样式 | CSS 语义变量 | box-shadow 值 |
| --- | --- | --- |
| 效果/浮起 | `--lt-shadow-raised` | `0px 2px 8px 0px rgb(5.9% 9% 16.5% / 8%)` |
| 效果/浮层 | `--lt-shadow-overlay` | `0px 8px 24px 0px rgb(5.9% 9% 16.5% / 12%)` |
| 效果/聚焦 | `--lt-shadow-focus` | `0px 0px 0px 3px rgb(23.1% 41.6% 84.7% / 20%)` |

## 图标

`icons/` 中的 SVG 来自 Figma 的 73 个 Lucide 主组件，原始画布为 24 × 24。装饰图标用 `alt=""`，单独承载含义的图标用可读的 `alt`。[Figma 图标目录](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-7702) · [Lucide 和 Feather 许可证](./icons/LICENSE.txt)

| Figma 主组件 | SVG 文件名 |
| --- | --- |
| [图标/首页](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-385) | `home.svg` |
| [图标/应用分类](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-392) | `app-grid.svg` |
| [图标/喜爱](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-396) | `heart.svg` |
| [图标/收藏](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-400) | `bookmark.svg` |
| [图标/通知](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-405) | `bell.svg` |
| [图标/客服](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-409) | `headset.svg` |
| [图标/消息](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-413) | `message.svg` |
| [图标/帮助](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-419) | `help.svg` |
| [图标/语言](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-425) | `globe.svg` |
| [图标/隐藏](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-432) | `eye-off.svg` |
| [图标/复制](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-437) | `copy.svg` |
| [图标/分享](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-445) | `share.svg` |
| [图标/刷新](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-452) | `refresh.svg` |
| [图标/删除](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-460) | `trash.svg` |
| [图标/筛选](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-472) | `filter.svg` |
| [图标/加载](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=125-39) | `loader.svg` |
| [图标/向右箭头](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-709) | `arrow-right.svg` |
| [图标/向右展开](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-713) | `chevron-right.svg` |
| [图标/向左展开](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-715) | `chevron-left.svg` |
| [图标/向下展开](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-717) | `chevron-down.svg` |
| [图标/向上展开](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-719) | `chevron-up.svg` |
| [图标/搜索](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-721) | `search.svg` |
| [图标/关闭](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-724) | `close.svg` |
| [图标/勾选](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-726) | `check.svg` |
| [图标/减号](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-728) | `minus.svg` |
| [图标/加号](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-730) | `plus.svg` |
| [图标/日历](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=129-83) | `calendar.svg` |
| [图标/显示](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-735) | `eye.svg` |
| [图标/信息](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-738) | `info.svg` |
| [图标/警告](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-741) | `warning.svg` |
| [图标/错误](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-744) | `error.svg` |
| [图标/更多](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-754) | `more.svg` |
| [图标/排序](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=7-760) | `sort.svg` |
| [图标/钱包](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-120) | `wallet.svg` |
| [图标/现金](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-126) | `cash.svg` |
| [图标/金币](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-133) | `coins.svg` |
| [图标/银行卡](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-139) | `credit-card.svg` |
| [图标/银行](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-148) | `bank.svg` |
| [图标/金额](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-154) | `amount.svg` |
| [图标/充值](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-160) | `deposit.svg` |
| [图标/提现](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-166) | `withdraw.svg` |
| [图标/转账](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-173) | `transfer.svg` |
| [图标/交易明细](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-180) | `transaction-details.svg` |
| [图标/交易记录](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-186) | `transaction-history.svg` |
| [图标/奖金](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-192) | `prize.svg` |
| [图标/个人中心](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-198) | `profile.svg` |
| [图标/用户群组](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-204) | `users.svg` |
| [图标/注册用户](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-211) | `user-plus.svg` |
| [图标/设置](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-216) | `settings.svg` |
| [图标/登录](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-222) | `log-in.svg` |
| [图标/退出登录](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-228) | `log-out.svg` |
| [图标/密码锁](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-234) | `lock.svg` |
| [图标/密钥](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-239) | `key.svg` |
| [图标/安全验证](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-244) | `security-check.svg` |
| [图标/指纹](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-256) | `fingerprint.svg` |
| [图标/礼物](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-263) | `gift.svg` |
| [图标/优惠券](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-270) | `coupon.svg` |
| [图标/折扣](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-277) | `discount.svg` |
| [图标/标签](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-282) | `tag.svg` |
| [图标/标签组](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-288) | `tags.svg` |
| [图标/已兑券](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-293) | `redeemed-coupon.svg` |
| [图标/每日签到](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-301) | `daily-check-in.svg` |
| [图标/会员](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-306) | `membership.svg` |
| [图标/游戏](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-314) | `game.svg` |
| [图标/彩票](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-321) | `lottery-ticket.svg` |
| [图标/随机骰子](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-330) | `random-dice.svg` |
| [图标/骰子](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-339) | `dice.svg` |
| [图标/奖杯](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-348) | `trophy.svg` |
| [图标/奖牌](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-357) | `medal.svg` |
| [图标/目标](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-363) | `target.svg` |
| [图标/惊喜](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-370) | `surprise.svg` |
| [图标/热门](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-374) | `hot.svg` |
| [图标/幸运](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/ilottery-UI%E5%9F%BA%E7%A1%80%E7%BB%84%E4%BB%B6%E5%BA%93?node-id=55-380) | `lucky.svg` |

## 待确认的设计值

- 文字链接色 `颜色/文字/链接`。
- 强调和禁用边框 `颜色/边框/强调`、`颜色/边框/禁用`。
- 次要操作的默认、悬停、按下、禁用，以及弱操作的悬停和按下。以上九项在 Figma 中均为空值样式。
- 成功、警告、错误和信息目前各有一个共用前景色。功能色 Styles 的描述将独立的文字、图标和边框色标为待确认。
- 完整地区配色和深色模式仍待定义。
