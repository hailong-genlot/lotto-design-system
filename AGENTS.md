# Lotto Design System 项目规则

1. **改页面前查组件索引。** 新增或修改页面前，先查根目录的 [业务组件索引](./BUSINESS-COMPONENTS.md) 和 [基础组件索引](./FOUNDATIONS.md#基础组件索引)，再读相关组件的用途、接入方式、待确认项和浏览器示例。优先复用现有结构、CSS 类名、SVG、原生 JavaScript 接口和组件变体。
2. **CSS 按语义引用颜色 Token。** 先查 [颜色样式对照](./FOUNDATIONS.md#figma-颜色-styles-对应关系) 和 [tokens.css](./base-components/tokens.css)。标题、游戏名等主要文字用 `--lt-color-text-primary`，开奖日期等次要文字用 `--lt-color-text-secondary`。背景、边框和状态色也用 `var()` 引用对应的语义 Token。已使用的 Figma 共享游戏颜色若缺少 CSS 映射，在 `base-components/tokens.css` 补齐，并更新颜色对照和 [Token 检查页](./base-components/tokens-preview.html)。
3. **Figma 图层引用实际共享样式。** 编辑前先核对当前文件的文字和颜色样式，按用途链接到图层。现有资产无法满足高频复用需求时才新增共享样式或变量。低频用色、组件专用品牌色和渐变可用局部值。变量只承载基础、高频的值，须被在用样式直接或通过别名链引用。沿用现有的命名和分类，确保样式与变量的语义及数值一致。
4. **组件检查与业务流程测试分开存放。** 可复用业务组件存放在 `business-components/`，其样例从 [组件检查](./index.html) 进入，用于查看结构、状态和独立交互。完整业务流程的测试页面及其专用资源放在 `demos/`，从 [业务流程测试](./demos/index.html) 进入。
5. **交付前核对引用与入口。** 修改共享样式或变量前检查影响范围，交付前核对样式引用和资产用途，清理本次产生的闲置资产。新增或修改可复用组件后，同步更新索引、用法和样例，并从正常入口验证。设计缺少值、状态或交互规则时，在组件文档里标明来源、缺口和调用方需要提供的配置。
