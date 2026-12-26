# 项目约定

> **本文件是本项目的强制约定，在此仓库内工作的所有 AI 代理都必须遵守。**
>
> 动手前先读完本文档；与代码、注释、版本号有关的操作一律按此执行。
> 用户当次的具体指令与本文档冲突时，以当次指令为准，并在完成后说明冲突点。
> 本文档未覆盖的情况遵循三条原则：改动最小、不做未要求的变更、改完自检。

## 目录

| 位置 | 存放内容 |
| --- | --- |
| 根目录 | `index.html`、`manifest.json`、`README.md`、`LICENSE`、`NOTICE`、`AGENTS.md` |
| `js/` | 全部脚本：`early.js`（首帧前置）、`i18n.js`（六语种字典）、`preset-icons.js`（预置图标数据）、`core.js` / `engines.js` / `media.js` / `custom-select.js`（基础模块）、`app-*.js`（按功能划分的页面逻辑：设置、主题、壁纸、备份与布局、快速链接、弹窗与联想、搜索工具）、`background.js`（搜索联想代理 Service Worker）、`mcu.js`（Material Color Utilities，第三方，不改） |
| `img/` | 图标、壁纸、界面图片 |
| `_locales/` | 多语言文案 |
| `docs/` | 文档与信息文件：`README_EN.md`、`legal/`（隐私政策及历史许可证）、`pics/`（截图）、`get/`（商店下载图） |

`docs/` 只放文档类内容。脚本、图片等运行所需文件不得放入 `docs/`，新增脚本一律加入 `js/`，并在 `index.html` 中以 `js/…` 引用。

## 注释

只说明「当前是什么」。不写改动史、理由论证、主观评价、口语。

**不要写**

| 类型 | 例子 |
| --- | --- |
| 改动史 | 「原来是 X」「取代 Y」「原纯黑 #000000」 |
| 理由论证 | 「不用 X，因为…」「否则会…」「之所以…」 |
| 主观评价 | 「太弱」「看不清」「看得出是按钮」 |
| 口语 | 「这里」「顺手」「滚一下又弹回来」——改用书面语（「此处」） |
| 细节罗列 | 代码本身已能看出的状态值、属性清单 |

**可以写**

必要时用一句话说明结构约束，例如：

```css
/* 纯平风格：无描边，1px 透明边框占位以维持尺寸（content-box） */
```

**示例**

```css
/* 反例 */
/* 关闭态底色。不用 --btn-secondary-bg(#EEEEEE)：与页面背景 #f7f7f7 只差 9 级亮度，太弱 */

/* 正例 */
/* 关闭态底色 */
```

## 改注释的注意事项

行内注释与属性同行，**不能按整行替换**，否则会连属性一起删掉：

```css
--accent-foreground-rest: #262320;   /* 强调色 */
```

批量改注释后应校验变量数量与取值，避免静默丢失定义。

## 颜色系统

颜色分三层，改动时必须遵守。

**① CSS 变量**（`index.html` 的 `:root` 与 `:root[data-theme="dark"]`）

界面所有会被动态取色影响的颜色都定义为变量，浅色/深色各一套。写样式时只用 `var(--x)`，不要内联色值。

**② 动态取色映射**（`js/app-theme.js` 的 `mdBuildVarText`）

开启动态取色后，上述变量由该函数按 Material 3 角色重新赋值。**新增颜色变量时必须同步在此映射**，否则开启取色后该处颜色不跟随。

映射用的角色要与变量语义对应：

| 用途 | 角色 |
| --- | --- |
| 页面底色 | `surface` |
| 卡片、浮层、弹窗底色 | `surfaceContainerLow` / `surfaceContainerHigh` |
| 悬停加深 | `surfaceContainerHigh` / `surfaceContainerHighest` |
| 文字 | `onSurface` / `onSurfaceVariant` |
| 描边 | `outlineVariant` / `outline` |
| 需要半透明叠加 | `c('onSurface') + <两位十六进制 alpha>` |

半透明叠加用 `c(角色) + 'XX'` 拼成 8 位色值，不要写成固定 `rgba()`，否则取色后不带配色色相。

**③ 允许内联硬编码的情形**

- 遮罩、阴影、光晕（`rgba(0, 0, 0, x)`）
- 与配色无关的黑白示意（如主题预览缩略图）
- 色板预设种子值（`data-seed`）
- 变量自身的默认值

除上述之外，任何界面颜色都不应内联 `rgba()` 或十六进制。

## 图标

界面内联图标统一使用 **Material Symbols Rounded**（描边风格：`FILL 0`、`wght 400`、`GRAD 0`、`opsz 24`，`viewBox="0 -960 960 960"`），以 `fill="currentColor"` 跟随文本颜色。

新增图标时优先复用项目已有路径；面板与菜单行内常规尺寸为 `18×18`，顶栏按钮为 `24×24`。

## 单行控件文字居中

为避免 CJK 与拉丁混排在不同缩放下基线偏下，新增或修改单行控件（按钮、链接、下拉项、菜单项、标签、药丸、单行标题等）时按以下规则处理；优先复用已有控件类（`.btn`、`.ui-link`、`.marquee-inner`、`.setting-label-group`、`.setting-tag` 等）。

**① `text-box` 与 `1px` 顶部补偿**

- `text-box` 不可继承且仅对块级容器（`block` / `inline-block`）生效，对 `flex` / `inline-flex` 容器内的裸文本无效。
- **纯文本单行控件**：使用 `display: inline-block; align-content: center; text-box: trim-both cap alphabetic;`，并增加 `1px` 顶部内边距（固定高度控件写 `padding: 1px <x> 0`，自撑高控件在原上下内边距基础上将 `padding-top` 增加 `1px`），以补偿 CJK 字形与拉丁升部相对 `cap` 线的上偏。
- **图文混排控件**：外层保持 `flex` / `inline-flex` 与 `align-items: center`，将 `text-box: trim-both cap alphabetic; padding-top: 1px;` 写在文字子 `<span>` 上。
- 脚本切换 `.btn` 等控件显隐时恢复 `style.display = ''`，不得写死 `'inline-flex'` 覆盖块级居中。

**② 横向溢出裁切与防切字**

- 应用 `text-box: trim-both cap alphabetic` 后，CJK 字形上下笔画会超出盒边界。上下内边距不足（`< 5px`）的单行裁切容器不得使用 `overflow: hidden`，须改用 `overflow-x: clip; overflow-y: visible;`（在 Flex 容器内同步设 `min-width: 0`）。
- 使用横向 `mask-image` 柔化边缘时（如 `.is-overflowing`），配合 `padding-block: 6px; margin-block: -6px;` 预留纵向蒙版余量。

**③ 不适用范围**

- **原生 `<input>` / `<textarea>`**：不得使用 `text-box: trim-both cap alphabetic`（内部编辑区会纵向上下裁切字形），改用 `padding-bottom: 1px` 补偿。
- **多行正文段落**（如 `.setting-desc`、`.modal-text`、`.about-desc`、`.tooltip-content` 正文）：不使用 `text-box`。

## 键盘导航与焦点

新增或改动交互控件、浮层、面板及弹窗时，必须遵守以下键盘与焦点约定：

**① 全局 Tab 顺序与起点**

- `#inner` 保持 `pointer-events: none`，仅对交互区（`#search-container`、`.quicklink-item`）恢复 `pointer-events: auto`，确保点击任意空白背景后按 `Tab` 统一从顶栏开始（设置 → 搜索框 → 快速链接组 → 添加按钮）。
- 搜索框外层 `#fakebox` 参与 Tab（`tabindex="0"`），内层 `#search-input` 设 `tabindex="-1"`；Tab 选中搜索框保持默认外观，按 `Enter` 进入输入态，再按 `Tab` 跳到下一元素；页面默认态（无元素获焦、无浮层展开、搜索框可见）直接按 `Enter` 进入输入态。

**② 方向键与 Esc 分层**

| 区域 | 导航键 | 确认 / 关闭 |
| --- | --- | --- |
| 顶栏按钮（`#settings`） | — | `Enter` / `Space` 展开或收起设置面板 |
| 设置面板（含二级页） | `↑` / `↓` 按行循环切换；同行多控件（分段卡、色板、组合行、引擎列表行、带提示图标行）用 `←` / `→` 切换 | `Enter` / `Space` 激活或切换；`Esc` 二级页退回主页，主页收起并归还焦点 |
| 自定义下拉（`.custom-select-display`） | 面板内 `↑` / `↓` 留给行切换；展开后 `↑` / `↓` 切选项 | `Enter` / `Space` 展开与确认；`Esc` 仅收起下拉并归还焦点，不穿透到底层面板或弹窗 |
| 右键菜单（`.context-menu`） | `↑` / `↓` 在可见项间循环并聚焦 | `Enter` / `Space` 触发；`Esc` 收起 |
| 快速链接区（`#quicklinks`） | 快捷链接采用 roving tabindex，仅由 `←` / `→` / `↑` / `↓` 切换；`Tab` 直达添加按钮，再按 `Tab` 跳至下一组 | `Enter` 打开链接；添加按钮支持 `Enter` / `Space` |
| 滑块（`input[type="range"]`） | 保留 `←` / `→` 调值，`↑` / `↓` 切到上下条目 | — |
| 搜索建议 / 搜索工具菜单 / 配置操作列表 | `↑` / `↓` 切项 | `Enter` 执行；`Esc` 关闭 |

**③ 可聚焦性与焦点保持**

- 非原生交互元素（自定义下拉触发器、布局预设卡等）必须提供 `tabindex="0"`、对应 `role` 与键盘激活逻辑。
- 置灰禁用项（`.disabled`）必须同步设 `inert` 或 `tabIndex = -1` 移出 Tab 与方向键序列，不得仅靠 `pointer-events: none` 屏蔽鼠标。
- 切换二级页或收起浮层时，必须将焦点移入目标页（如返回按钮）或归还给触发入口，避免原节点隐藏后焦点掉回 `body`。
- 模态弹窗（`.modal-overlay.active`）打开时，焦点锁定在最顶层弹窗内部循环，不得通过 `Tab` / `Shift+Tab` 遍历弹窗外部元素。
- 焦点框（`:focus-visible`）不得与控件底色融合；开关（`.switch`）使用外偏移 `outline-offset: 2px`。

## 版本号

`manifest.version` 只接受 1–4 段纯数字，带后缀会被商店拒绝，因此拆成两个字段：

```json
"version": "1.8.8",            // 纯数字，供安装与更新判断
"version_name": "1.8.8-Beta1"  // 展示用，可带后缀
```

其余位置统一带后缀（如 `1.8.8-Beta1`）：

| 位置 | 说明 |
| --- | --- |
| `js/core.js` 的 `APP_VERSION` | 一处 |
| `js/i18n.js` 六语种 `litever` / `liteverDate` | 版本与更新日期分两项，日期取发布当天 |
| `index.html` 关于弹窗版本行 | 与 `litever` / `liteverDate` 同格式 |

替换时注意：

- `index.html` 与 `js/core.js` 的 Logo `<path>` 数据里含形如 `1.8.1`、`1.8.2` 的绘图坐标，不能按版本号替换
- 逐文件断言出现次数后再替换，避免误伤
