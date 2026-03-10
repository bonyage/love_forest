# Love Forest Figma 搭建规格（MCP-ready 首批 3 屏）

- 文档日期：2026-03-08
- 目标页面：`开始共建森林`、`绑定成功`、`森林主页`
- 目标输出：一份适合 Figma Dev Mode / MCP / 后续微信小程序开发的结构化设计文件

## 1. 目标与边界

这份规格不是把 Nano Banana 截图机械描一遍，而是把这 3 个页面重建成可开发的 Figma 文件：

1. 业务 UI 全部可编辑：文本、按钮、卡片、tab、列表、弹层、底部导航。
2. 重复元素全部组件化：后续页面继续复用，不再散画。
3. 场景型 3D 插画先保留为图片资产：森林岛、情侣人物、紫藤树、烟花光点。
4. 装饰层与业务层分离：AI 在 MCP 中只需要“猜业务结构”，不需要“猜哪一团光是按钮”。

## 2. Figma 文件结构

建议新建以下页面：

1. `00 Foundations`
2. `01 Assets`
3. `02 Components`
4. `10 Screens`
5. `90 References`

使用规则：

1. 原始截图全部放在 `90 References`。
2. 每张截图复制一份到对应正式页面底部，透明度降到 `20%~25%` 并锁定。
3. 正式可编辑页面只放在 `10 Screens`。

## 3. 统一设计基线

### 3.1 Frame 规则

- 设计基准：`375 x 812`
- 命名格式：`LF/Screen/<PageName>`
- 根 Frame：不开 Auto Layout，便于放背景和装饰图
- 内容层：单独一个 `Content` frame，开启纵向 Auto Layout
- 底部导航：单独一个绝对定位 frame，固定在底部

### 3.2 布局约束

- 页面左右内容安全边距：`24`
- 大区块垂直间距：`20 / 24 / 28`
- 卡片内部边距：`20`
- 按钮高度：
  - 主按钮：`56`
  - 次按钮：`56`
  - 小按钮：`40`
- 底部导航高度：`96`

### 3.3 颜色变量

在 `00 Foundations` 中创建 Variables Collection：`LF / Core`

- `color/bg/forest = #0D4A39`
- `color/bg/forest-deep = #08382D`
- `color/surface/primary = #FFFFFF`
- `color/text/primary = #1E2B26`
- `color/text/secondary = #6C746F`
- `color/text/inverse = #FFFFFF`
- `color/accent/purple = #9B68FF`
- `color/accent/purple-deep = #7A4DFF`
- `color/accent/pink = #F39AD8`
- `color/accent/gold = #E7C57D`
- `color/accent/green = #67C96E`
- `color/accent/green-deep = #3FA454`
- `color/stroke/soft = #DECDF6`
- `color/stroke/soft-dark = #B78EFF`
- `color/icon/muted = #292629`
- `color/glow/purple = #A877FF`

### 3.4 渐变变量

- `gradient/cta/main = linear(90deg, #7A5CFF -> #F291D6)`
- `gradient/tab/fab = linear(135deg, #8E63FF -> #E59CDC)`
- `gradient/pill/success = linear(90deg, #7DDB7C -> #47B95F)`
- `gradient/glow/purple = radial(#C9A4FF 0%, rgba(201,164,255,0) 70%)`

### 3.5 圆角与阴影

- `radius/card = 24`
- `radius/button = 28`
- `radius/pill = 999`
- `radius/input-card = 22`
- `shadow/card = 0 8 24 rgba(0,0,0,0.12)`
- `shadow/glow-button = 0 0 28 rgba(155,104,255,0.38)`
- `shadow/glow-purple = 0 0 24 rgba(168,119,255,0.28)`

### 3.6 文字样式

优先用变量和 Text Styles，命名统一：

- `LF/Display/H1 = 48 / 700`
- `LF/Heading/H2 = 28 / 700`
- `LF/Heading/H3 = 22 / 700`
- `LF/Title/L = 20 / 600`
- `LF/Body/L = 18 / 500`
- `LF/Body/M = 16 / 500`
- `LF/Body/S = 14 / 500`
- `LF/Caption = 12 / 500`
- `LF/Button/L = 18 / 700`
- `LF/Button/M = 16 / 700`

如果中文显示效果不稳定，字体建议先用：

- 中文：`PingFang SC`
- 英文数字：`SF Pro`

## 4. 资产策略

在 `01 Assets` 中只保留大插画，不把它们和业务 UI 混在同一个 frame 中。

### 4.1 需要保留为图片资产

- `Asset/Hero/CouplePlatform`
- `Asset/Hero/CouplePlatformConfetti`
- `Asset/Forest/IslandMain`
- `Asset/Decor/GlowDots`
- `Asset/Decor/Confetti`
- `Asset/Decor/SideTrees`

### 4.2 需要重建为 Figma 图层

- 标题、副标题
- 所有白色卡片
- 所有主次按钮
- 成功状态 pill
- 所有 tab / segmented control
- 所有列表卡片
- 所有数据标签
- 底部 tab bar
- 中间加号 FAB

### 4.3 资产放置规则

1. 装饰和 3D 资产必须放在独立 `Artwork` frame。
2. 业务 UI 必须放在独立 `UI` frame。
3. 不要把文字直接画在图片上。
4. 所有插画资产命名必须语义化，不允许 `Image 24`。

## 5. 首批组件清单

在 `02 Components` 中先做这些组件，再搭页面：

1. `LF/StatusPill/Countdown`
2. `LF/StatusPill/Success`
3. `LF/Button/Primary`
4. `LF/Button/SecondaryOutline`
5. `LF/Button/PillSmall`
6. `LF/Card/InputAction`
7. `LF/Card/Info`
8. `LF/Card/Benefit`
9. `LF/Card/Record`
10. `LF/Tab/BottomNav`
11. `LF/Tab/BottomNavItem`
12. `LF/FAB/Add`
13. `LF/Segment/PositionTabs`
14. `LF/List/PendingRecord`

## 6. 页面一：开始共建森林

### 6.1 Screen 命名

- `LF/Screen/BindInit`

### 6.2 页面结构总览

```text
LF/Screen/BindInit
├─ BG
│  ├─ Background Base
│  ├─ Background Purple Glow Left
│  ├─ Background Purple Glow Right
│  └─ Glow Dots
├─ Artwork
│  └─ Hero Couple Platform
├─ UI
│  ├─ Content
│  │  ├─ Header
│  │  │  ├─ Title
│  │  │  └─ Subtitle
│  │  ├─ HeroSpacer
│  │  ├─ ActionCards Row
│  │  │  ├─ Card TogetherDate
│  │  │  └─ Card InviteWechat
│  │  ├─ PrimaryButton
│  │  └─ SecondaryButton
│  └─ BottomNav
└─ Reference Locked
```

### 6.3 逐层搭建

#### 1. 根 Frame

- 新建 `375 x 812` frame
- Fill 使用 `color/bg/forest`
- 打开 `Clip content`
- 命名：`LF/Screen/BindInit`

#### 2. BG

建立 `BG` frame，绝对定位，铺满全屏：

- `Background Base`
  - Fill: `color/bg/forest`
- `Background Purple Glow Left`
  - 椭圆，左上偏外侧
  - Fill: `gradient/glow/purple`
  - Opacity: `30%`
- `Background Purple Glow Right`
  - 椭圆，右上偏外侧
  - Fill: `gradient/glow/purple`
  - Opacity: `24%`
- `Glow Dots`
  - 如果没有独立素材，可先放轻微星点 png

#### 3. Artwork

- 放入 `Asset/Hero/CouplePlatform`
- 命名：`Hero Couple Platform`
- 居中，宽度约 `330~350`
- Y 位置放在标题下方，两张操作卡上方
- 这层单独存在，不放任何文字

#### 4. UI / Content

建立 `Content` frame：

- Auto Layout: Vertical
- Width: Fill container
- Padding: `28 top / 24 left-right / 0 bottom`
- Gap: `20`

`Header` frame：

- Auto Layout: Vertical
- Gap: `10`
- 包含：
  - `Title`
    - 文案：`开始共建森林`
    - Style: `LF/Display/H1`
    - Color: `color/text/inverse`
    - Alignment: center
  - `Subtitle`
    - 文案：`记录每一个美好瞬间，见证爱情成长`
    - Style: `LF/Body/L`
    - Color: `rgba(255,255,255,0.78)`
    - Alignment: center

`HeroSpacer`

- 高度约 `360`
- 作用：给绝对定位的 hero 留视觉空间
- 自身不显示内容

`ActionCards Row`

- Auto Layout: Horizontal
- Gap: `16`
- 子项等宽

卡片 1：`Card TogetherDate`

- 使用组件：`LF/Card/InputAction`
- 建议尺寸：`155 x 154`
- 内部图层：

```text
Card TogetherDate
├─ IconWrap
│  └─ Calendar Icon
├─ Title
├─ Value Row
│  ├─ Date Value
│  └─ Chevron Down
```

- 标题：`在一起日期`
- 值：`2024年2月14日`

卡片 2：`Card InviteWechat`

```text
Card InviteWechat
├─ IconWrap
│  └─ Wechat Icon
└─ Title
```

- 标题：`邀请微信好友`

#### 5. CTA 区

`PrimaryButton`

- 组件：`LF/Button/Primary`
- 文案：`发起绑定`
- 宽度：Fill
- 高度：`56`
- Fill: `gradient/cta/main`
- Shadow: `shadow/glow-button`

`SecondaryButton`

- 组件：`LF/Button/SecondaryOutline`
- 文案：`先体验单人森林`
- 宽度：Fill
- 高度：`56`
- 背景透明
- 描边 `2px`，颜色 `color/stroke/soft-dark`

#### 6. BottomNav

底部导航单独绝对定位，不进入 `Content`。

```text
BottomNav
├─ Surface
├─ Item Forest
├─ Item Timeline
├─ FAB Add
├─ Item Species
└─ Item Profile
```

- 高度：`96`
- Surface fill：白色
- 顶部可加 1px 浅灰描边
- 中间 `FAB Add` 做成独立组件实例

### 6.4 需要组件化的部分

- `LF/Card/InputAction`
- `LF/Button/Primary`
- `LF/Button/SecondaryOutline`
- `LF/Tab/BottomNav`

### 6.5 这一页的开发友好注释

在 Figma 注释中明确：

1. `在一起日期` 为日期选择器入口，不是输入框。
2. `邀请微信好友` 为分享/邀请动作入口。
3. 底部导航与全局保持一致。
4. Hero 为图片资产，不参与动态布局。

## 7. 页面二：绑定成功

### 7.1 Screen 命名

- `LF/Screen/BindSuccess`

### 7.2 页面结构总览

```text
LF/Screen/BindSuccess
├─ BG
│  ├─ Background Base
│  ├─ Glow Dots
│  └─ Confetti
├─ Artwork
│  └─ Hero Couple Platform Confetti
├─ UI
│  └─ Content
│     ├─ HeroSpacer
│     ├─ SuccessPill
│     ├─ SuccessHeadline
│     ├─ CoupleInfoCard
│     ├─ BenefitCard
│     └─ PrimaryButton
└─ Reference Locked
```

### 7.3 逐层搭建

#### 1. BG 与 Artwork

- 背景沿用 `BindInit`
- 额外加入 `Confetti`
- Hero 更换为 `Asset/Hero/CouplePlatformConfetti`

#### 2. Content

- Auto Layout: Vertical
- Padding: `40 top / 24 left-right / 24 bottom`
- Gap: `18`

`HeroSpacer`

- 高度：`330~350`
- 为上半区插画留白

`SuccessPill`

使用组件：`LF/StatusPill/Success`

```text
SuccessPill
├─ Surface
├─ Check Icon Circle
└─ Label
```

- 文案：`绑定成功！`
- Fill：`gradient/pill/success`
- 水平居中

`SuccessHeadline`

- 文案：`你们的专属森林已开启`
- 颜色：`color/accent/gold`
- Style：`LF/Heading/H2`
- Alignment：center

#### 3. CoupleInfoCard

使用组件：`LF/Card/Info`

```text
CoupleInfoCard
├─ Avatar Row
│  ├─ Avatar A
│  └─ Avatar B
├─ Couple Names
├─ Days Together
└─ Start Date
```

- 背景：白色
- 圆角：`24`
- 阴影：`shadow/card`
- 卡片建议宽度：`100%`
- 内边距：`24`
- 两个头像先允许用圆形占位，后续替换真实头像

文案建议：

- `小明 ❤️ 小红`
- `在一起 365 天`
- `开始日期: 2023年2月14日`

#### 4. BenefitCard

```text
BenefitCard
├─ Header Row
│  ├─ Medal Icon
│  └─ Title
└─ Benefit Grid
   ├─ Benefit Item 1
   ├─ Benefit Item 2
   ├─ Benefit Item 3
   └─ Benefit Item 4
```

`Benefit Item`

```text
Benefit Item
├─ Check Icon
└─ Label
```

- 标题：`已解锁共建模式`
- 4 个权益：
  - `共同种植森林`
  - `双人输入位置`
  - `解锁专属树种`
  - `记录日常提醒`

Grid 建议：

- 2 列
- 水平 gap `20`
- 垂直 gap `16`

#### 5. 主按钮

- 组件：`LF/Button/Primary`
- 文案：`进入我们的森林`

### 7.4 需要组件化的部分

- `LF/StatusPill/Success`
- `LF/Card/Info`
- `LF/Card/Benefit`
- `LF/Button/Primary`

### 7.5 开发友好注释

1. `CoupleInfoCard` 未来接真实头像、真实昵称、真实天数。
2. `BenefitCard` 是静态权益说明，不需要复杂交互。
3. 页面进入按钮点击后跳转森林主页。

## 8. 页面三：森林主页

### 8.1 Screen 命名

- `LF/Screen/ForestHome`

### 8.2 页面结构总览

```text
LF/Screen/ForestHome
├─ BG
│  ├─ Background Base
│  ├─ Side Purple Glow
│  └─ Glow Dots
├─ Artwork
│  └─ Forest Island Main
├─ UI
│  ├─ TopPill
│  ├─ ForestActionRow
│  ├─ BottomPanel
│  │  ├─ Panel Surface
│  │  ├─ PositionTabs
│  │  ├─ RecordCard
│  │  └─ FloatingActionMenu
│  └─ BottomNav
└─ Reference Locked
```

### 8.3 根页面布局原则

这一页不要用一个大纵向 Auto Layout 把所有东西串死。建议：

1. `Artwork` 独立绝对定位。
2. `TopPill` 绝对定位于顶部。
3. `ForestActionRow` 绝对定位于森林图下方。
4. `BottomPanel` 独立绝对定位，从底部向上托起。
5. `BottomNav` 固定底部。

这样后续适配拖拽态、弹出菜单、待确认卡更稳。

### 8.4 逐层搭建

#### 1. TopPill

使用组件：`LF/StatusPill/Countdown`

```text
TopPill
├─ Surface
├─ Label
└─ Optional Heart Emoji
```

- 文案：`已绑定 ❤️ 纪念日倒计时：100 天`
- 白描边、深绿半透明背景
- 水平居中
- 距顶部约 `22~28`

#### 2. Artwork / Forest Island Main

- 放入 `Asset/Forest/IslandMain`
- 命名：`Forest Island Main`
- 居中，宽度约 `360`
- 位置在倒计时条下方

如果只有整张截图，先裁成不含底部白色面板的独立 png，再放进 Assets。

#### 3. ForestActionRow

```text
ForestActionRow
├─ Button EventRecord
└─ Button QuickCheckin
```

- 组件：`LF/Button/PillSmall`
- 文案：
  - `事件记录`
  - `轻打卡`
- 放在森林插画下缘附近
- 左对齐布局

#### 4. BottomPanel

`BottomPanel` 是这一页最重要的结构层。

```text
BottomPanel
├─ Surface
├─ PositionTabs
├─ RecordList
│  └─ PendingRecord Card
└─ OverlayMenu
   ├─ Surface
   ├─ Menu Item EventRecord
   └─ Menu Item QuickCheckin
```

属性：

- 背景白色
- 顶部圆角：`28`
- 阴影：`0 -8 24 rgba(0,0,0,0.08)`
- 从屏幕底部上浮
- 高度约占屏幕下半部分

#### 5. PositionTabs

使用组件：`LF/Segment/PositionTabs`

```text
PositionTabs
├─ Tab 每一位置
├─ Tab 全部
├─ Tab 我种的
├─ Tab TA种的
└─ Tab 待确认位置
```

规则：

- 第一项为高亮 pill 态
- 其余为文字态
- 可先做成单选变体组件

#### 6. RecordCard

使用组件：`LF/List/PendingRecord`

```text
PendingRecord Card
├─ Tree Thumb
├─ Text Block
│  ├─ Title
│  └─ Meta
└─ Optional Status Icon
```

文案示例：

- `待确认：`
- `（来自 TA 的轻打卡）`

卡片风格：

- 白底
- 圆角 `20`
- 轻阴影
- 左图右文结构

#### 7. FloatingActionMenu

这个菜单在你的图里是从中间 FAB 上方弹出的。

```text
FloatingActionMenu
├─ Surface
├─ Menu Item EventRecord
└─ Menu Item QuickCheckin
```

`Menu Item`

```text
Menu Item
├─ Icon
└─ Label
```

建议组件化为：

- `LF/Menu/FabPopup`
- `LF/Menu/FabPopupItem`

#### 8. BottomNav

沿用全局底部导航组件：

```text
BottomNav
├─ Surface
├─ Item Forest Active
├─ Item Timeline
├─ FAB Add Active
├─ Item Species
└─ Item Profile
```

Forest 为激活态：

- 图标与文案使用紫色高亮
- 其他为灰色

### 8.5 这一页需要额外补的局部组件

1. `LF/Menu/FabPopup`
2. `LF/Menu/FabPopupItem`
3. `LF/List/PendingRecord`
4. `LF/Segment/PositionTabs`
5. `LF/Button/PillSmall`

### 8.6 开发友好注释

在页面右侧注释区补这 5 条：

1. 森林主体插画先视为图片资产，后续如要做真实拖拽再拆热区。
2. `事件记录` 与 `轻打卡` 是两个独立动作入口。
3. 中间 `+` 会弹出 `FabPopup`，不是直接发帖。
4. `PositionTabs` 对应不同过滤状态。
5. `PendingRecord Card` 未来会绑定真实记录状态和树种缩略图。

## 9. 建模顺序建议

不要同时搭三页。按这个顺序最稳：

1. 先建 `Foundations`
2. 再建 `BottomNav`、`PrimaryButton`、`SecondaryButton`
3. 然后建 `InputActionCard`、`StatusPill`
4. 先完成 `BindInit`
5. 复制基础组件完成 `BindSuccess`
6. 最后做 `ForestHome`

原因：

1. `BindInit` 能抽出 CTA、卡片、底部导航三类基础组件。
2. `BindSuccess` 会复用按钮、卡片、状态 pill。
3. `ForestHome` 最复杂，放最后更省返工。

## 10. MCP-ready 检查清单

完成后，用这份清单自检：

1. 所有可交互元素都不是图片。
2. 所有重复元素都是组件实例。
3. 所有颜色来自变量，而不是临时手填。
4. 所有文字都有统一 Text Style。
5. 每个大图区都分成 `BG / Artwork / UI` 三层。
6. 图层命名没有 `Group`、`Rectangle`、`Frame 37` 这类默认名。
7. 业务注释已经标清：点击、弹层、跳转、过滤、状态。

## 11. 下一步建议

这 3 页搭完后，立刻补以下内容：

1. 给组件加变体：默认、按下、禁用、激活。
2. 给 `BottomNav` 和 `PositionTabs` 加状态说明。
3. 在 Figma 中把 `02 Components` 发布为本地 library。
4. 再继续做 `轻打卡弹窗`、`树种库`、`时间轴`。

到这一步，这份文件就已经满足 `Figma MCP -> AI IDE -> 微信小程序` 的首轮输入条件。
