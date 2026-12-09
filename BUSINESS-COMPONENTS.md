# iLottery 官网业务组件索引

可复用的官网业务组件按组件存放在 `business-components/`，各目录包含实现、用法和本地示例。基础组件的接入方式见 [基础组件索引](./FOUNDATIONS.md#基础组件索引)。

## 游戏货架

打开 [游戏货架示例](./business-components/game-shelf/example.html) 查看六种货架在四个视口尺寸下的布局，并试用筛选、排序和轮播。

| 组件 | 用途 |
| --- | --- |
| [开奖游戏网格（货架 1）](./business-components/game-shelf/README.md#draw-grid) | 在首页或游戏入口区平铺少量开奖游戏，便于比较开奖提示和奖金。 |
| [开奖游戏聚焦轮播（货架 2）](./business-components/game-shelf/README.md#focus-carousel) | 在有限宽度内突出当前开奖游戏，并通过相邻卡片引导浏览。 |
| [即开游戏目录（货架 3）](./business-components/game-shelf/README.md#instant-catalog) | 按类别浏览即开游戏，并比较最高奖金、赔率和价格。 |
| [即开游戏筛选结果（货架 4）](./business-components/game-shelf/README.md#instant-results) | 展示筛选结果总数、排序工具和便于快速比价的封面卡。 |
| [玩法详情网格（货架 5）](./business-components/game-shelf/README.md#game-details) | 在全部游戏或玩法介绍页集中展示玩法摘要、参与信息和详情入口。 |
| [即开游戏推荐（货架 6）](./business-components/game-shelf/README.md#featured) | 在首页或即开游戏专区同时展示主推游戏和分类入口。 |
| [开奖游戏卡](./business-components/game-shelf/README.md#draw-card) | 在开奖货架上显示开奖提示、游戏标识、奖金及参与入口。 |
| [即开游戏信息卡](./business-components/game-shelf/README.md#instant-card) | 在目录中展示含封面、状态、奖金、赔率和带价按钮的一款即开游戏。 |
| [即开游戏封面卡](./business-components/game-shelf/README.md#instant-tile) | 在密集筛选结果中以封面与底栏集中展示单款游戏的关键信息。 |
| [玩法详情卡](./business-components/game-shelf/README.md#detail-card) | 用品牌面板和玩法信息面板介绍一款开奖或体育竞猜游戏。 |

## 号码、头奖与开奖

| 组件 | 用途 |
| --- | --- |
| [号码球](./business-components/number-ball/README.md) | 在选号区、票券和结果中显示号码及其选中、已开出或禁用状态。 |
| [头奖截票卡](./business-components/jackpot-countdown/README.md#jackpot) | 在游戏详情首屏同时展示头奖、截票时间、剩余购票时间和下期开奖日。 |
| [下期开奖倒计时横幅](./business-components/jackpot-countdown/README.md#next-draw) | 在横向信息区突出下一期开奖时间及其剩余天、时、分、秒。 |
| [单款游戏开奖（开奖结果 1）](./business-components/draw-results/README.md#draw-detail) | 查阅指定游戏某一期的开奖号码，并通过日期或相邻期按钮切期。 |
| [往期开奖归档（开奖结果 2）](./business-components/draw-results/README.md#draw-history) | 按游戏和日期范围筛选往期开奖记录，并按月份分组分页浏览。 |
| [最新开奖总览（开奖结果 3）](./business-components/draw-results/README.md#draw-summary) | 在首页或结果中心切换游戏，查看最新一期结果和核对入口。 |
| [Powerball 开奖卡（开奖结果 4）](./business-components/draw-results/README.md#powerball) | 独立展示 Powerball 常规号、特别号及中奖查询入口。 [Figma 组件](https://www.figma.com/design/oWpEF1ZPrWQYbXGfpAjTAR/?node-id=410-6051) |
| [开奖历史列表卡片](./business-components/draw-results/README.md#history-card) | 在归档列表里展示一期游戏标识、开奖日期和开奖号码。 |
| [奖级明细](./business-components/prize-breakdown/README.md) | 在单期开奖详情中按命中号码数展示中奖人数、单注奖金或滚存。 |

## 选号及票券

| 组件 | 用途 |
| --- | --- |
| [选号面板](./business-components/number-picker/README.md#number-picker) | 在 Loto 选号区手选或机选号码，并暂存、添加和编辑投注行。 |
| [Play settings](./business-components/number-picker/README.md#play-settings) | 配置下一条投注的购买方式、附加 Loto Plus 和参与期数。 |
| [投注行](./business-components/number-picker/README.md#your-lines) | 展示一注选中的号码和金额，并提供编辑与清除入口。 |
| [Tickets 列表](./business-components/tickets-list/README.md#tickets-list) | 在购票历史中浏览 Hotpicks 票券摘要，并按需展开核对。 |
| [购票信息](./business-components/tickets-list/README.md#purchase-information) | 汇总票券编号、购票时间、开奖日期和总投注金额。 |
| [票券投注行](./business-components/tickets-list/README.md#selection-lines) | 逐注列出已购号码、投注金额及开奖结果。 |
| [结算栏](./business-components/checkout-bar/README.md) | 在选号后汇总余额和投注金额，并提供立即购买与加入购物车入口。 |

## 首屏、引导与推广

| 组件 | 用途 |
| --- | --- |
| [Home Hero](./business-components/hero/README.md#home-hero) | 在首页首屏展示主视觉、标题和操作入口，并支持多张内容轮播。 |
| [Game Hero](./business-components/hero/README.md#game-hero) | 在单款游戏详情首屏展示游戏信息、操作入口和可选头奖倒计时。 |
| [玩法引导卡](./business-components/guidance/README.md#玩法引导卡) | 在游戏页或选号区引导新玩家阅读玩法说明。 |
| [资源链接卡](./business-components/guidance/README.md#资源链接卡) | 集中提供游戏规则、负责任购彩、账户条款和扣款指南。 |
| [游戏推广条](./business-components/guidance/README.md#游戏推广条) | 在首页或游戏页用通栏推广单款游戏并提供操作入口。 |
| [App 下载模块](./business-components/app-download/README.md) | 展示应用商店入口、手机界面、应用指标和主要功能。 |
| [Our Impact 公益模块](./business-components/impact/README.md) | 用公益项目配图和统计卡展示社区投入，并提供项目切换。 |

## 业务流程测试

从 [业务流程测试首页](./demos/index.html) 进入各流程。

[iLottery 首页 Demo](./demos/home-demo.html) 组合系统导航、Home Hero、开奖游戏网格、最新开奖总览、即开票筛选结果货架、游戏推广条和公益模块。可以切换首屏内容、查阅四款游戏的开奖号码、浏览对应开奖详情，或按名称、价格筛选即开票。游戏、开奖和公益数据用于本地演示。

[iLottery 开奖结果 Demo](./demos/draw-results-demo.html) 组合单款开奖、奖级明细和往期归档。可切换四款游戏查看最新一期、按游戏和日期筛选历史记录，并打开对应期次查看号码和奖级。数据为本地演示数据。

[充值提现 Demo](./demos/wallet-demo.html) 可在本地体验钱包操作。确认页可模拟成功、失败或处理中，页面右上角的 Reset demo 可恢复示例数据。

[个人中心首页 Demo](./demos/account-demo.html) 汇总钱包、待开奖彩票和最近交易。从首页进入钱包并返回时，同一浏览器标签页会保留本次的模拟余额和交易记录。

[交易记录 Demo](./demos/transactions-demo.html) 可从个人中心的 Transactions 或 View all 进入。可组合筛选交易类型与状态，点击任一记录查看详情。
