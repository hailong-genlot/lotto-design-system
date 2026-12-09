# Lotto Design System

这是用来提升 iLottery 相关产品 **HTML Demo 输出质量与规范性**的参考项目。它提供可直接在浏览器运行的 HTML、CSS 和原生 JavaScript 示例，让不同 Demo 可以沿用一致的配色、排版、组件状态和交互方式。仓库里的 Design Token、基础组件和业务模块是面向 Demo 的参考实现，可按页面目标组合和调整。

## 使用场景

把这个仓库和你的页面需求或现有 HTML 一起提供给 AI，让它先读组件索引，再参考对应的浏览器示例。下面两段可以直接改成你的提示词。

### 从需求生成新 Demo

> 用这个仓库生成一个 iLottery 游戏列表 Demo。先读 `FOUNDATIONS.md` 和 `BUSINESS-COMPONENTS.md`，参考游戏货架示例，复用现有游戏卡、筛选器和按钮，沿用其 HTML 结构、CSS 类和交互属性。用模拟数据填充列表，输出一个可在浏览器直接打开的页面，检查桌面和移动端的布局。

### 统一已有 HTML 的视觉样式

> 把这份已有的游戏列表 HTML 调整为项目示例的视觉风格。保留现有文案、数据、链接和筛选行为。先引入 `base-components/tokens.css`，把文字、背景、边框、间距和圆角改为对应的 Token，再按索引复用按钮、输入框和游戏卡的样式。若要调整组件结构，检查现有事件绑定是否仍然有效。

## 自定义主题和游戏素材

**色彩主题由使用者定义。** 可以把品牌色板或一组主色、强调色和中性色交给 AI，让它按用途为整套 Design Token 重新生成颜色变量。请它更新 `base-components/tokens.css` 中的基础色板和语义颜色映射，保留现有变量名，并补齐背景、文字、边框、悬停、按下、禁用和反馈状态的色值。引用这些变量的组件会随主题更新。主题只用于单个 Demo 时，也可以让 AI 输出一份主题 CSS，仅在该页面的 `tokens.css` 后加载。换色后可核对文字与背景的对比度、焦点状态，以及组件局部的品牌色。 [颜色样式对照](./FOUNDATIONS.md#figma-颜色-styles-对应关系) · [Token 检查页](./base-components/tokens-preview.html)

**游戏素材是可替换的占位内容。** 当前示例中的游戏标识、封面、票面和主视觉用于展示布局与交互。可以提供目标产品的素材，让 AI 替换 HTML 中的 `src`、`srcset` 或脚本中的素材路径，同时更新游戏名和替代文本，并检查图片比例与移动端裁切。 [游戏货架示例](./business-components/game-shelf/example.html) · [Hero 示例](./business-components/hero/example.html)

## 快速开始

从 GitHub 克隆仓库或下载并解压 ZIP，然后在浏览器中打开根目录的 `index.html`。组件和 Token 可直接预览，无需安装 npm 依赖或执行构建。

体验个人中心、充值提现和交易记录时，可在项目根目录运行以下命令。同一个浏览器标签页可在页面之间保留本次模拟交易状态。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

需要 Python 3。Windows 可使用 `py -3 -m http.server 8000 --bind 127.0.0.1`。启动后打开 `http://127.0.0.1:8000/demos/`，在终端按 `Ctrl+C` 停止服务。

## 项目入口

| 入口 | 内容 |
| --- | --- |
| [组件检查](./index.html) | 在浏览器查看组件状态和独立交互。 |
| [业务流程 Demo](./demos/index.html) | 查看官网首页、开奖结果、个人中心、充值提现和交易记录的页面组合。 |
| [Design Token 与基础组件索引](./FOUNDATIONS.md) | 查阅 `base-components/` 下的 Token、基础组件、使用示例和 Figma 对照。 |
| [业务组件索引](./BUSINESS-COMPONENTS.md) | 查阅 `business-components/` 下的可复用模块及接入方式。 |

`.html` 链接指向仓库内的文件。交互预览请在本地浏览器打开。
