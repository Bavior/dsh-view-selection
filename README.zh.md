# 设计风格挑选器 · `dsh-view-selection`

一个 DeepSeek Harness（DSH）界面插件：在左侧边栏增加一个「设计风格挑选器」页面，
可浏览 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)
的全部 **134 个设计风格**，查看每个风格的预览图，并阅读、复制或下载对应的 `DESIGN.md`
（文件随插件离线内置，另提供可直接发给 AI 的指令）。

![DSH 侧边栏中的设计风格挑选器页面（选中 Claude）](assets/screenshot-1.png)

![DSH 侧边栏中的设计风格挑选器页面（选中 DeepSeek）](assets/screenshot-2.png)

*DSH 侧边栏中的设计风格挑选器：左侧浏览 134 个风格，右侧查看预览并复制或下载
对应的 `DESIGN.md`。*

![Anthropic 风格预览图](previews/anthropic.svg)

*上图是插件根据该风格 `DESIGN.md` 中的设计参数生成的 134 张风格预览卡片之一，
它是风格预览，不是 DSH 界面截图。*

## 功能

- **侧边栏入口** — 点击调色盘图标「设计风格挑选器 / Design Style Picker」即可随时打开。
- **134 个风格、12 个分类** — 风格列表（名称、slug、简介、分类）内嵌在客户端模块中，
  浏览和筛选无需联网。
- **搜索** — 按风格名称、slug、简介或分类名实时过滤。
- **并排对比** — 最多选 2 个风格加入对比（卡片上的「+」开关或详情面板「加入对比」），
  点击「开始对比」后，右侧并排展示两套预览图、分类标签、简介以及从各自 `DESIGN.md`
  解析出的色板；支持交换位置、替换（再点一张卡片）、移除、清空对比和返回详情，
  搜索或切换分类时已选对比保持不变；窄窗口下两栏自动堆叠。
- **风格预览** — 点击卡片打开详情面板，显示由本地宿主路由
  `/design-style-picker/preview?slug=<slug>` 提供的 SVG 预览图（配色、字体、按钮与组件示例）；
  该路由需要已登录的 DSH 会话，且只接受已知 slug。
- **离线内置 DESIGN.md** — 全部 134 份上游 `DESIGN.md` 随插件存放在
  `design-md/<slug>/DESIGN.md`，由本地宿主路由
  `/design-style-picker/content?slug=<slug>` 提供（鉴权与 slug 规则同预览）；复制与下载无需联网。
- **复制正文 / 复制给 AI 的指令** — 一键复制完整 `DESIGN.md`，或复制“请遵循以下设计规范…… + 正文”
  的固定模板（随页面语言变化），可直接发给 AI 助手让页面按该风格实现或改造；详情区仍保留 GitHub 原始链接。
- **下载 DESIGN.md** — 直接保存内置文件，不再依赖 `raw.githubusercontent.com`；若宿主端是旧版、
  没有 content 路由，会自动回退到上游原始文件。
- **清晰的交互反馈** — 复制成功/失败均有 toast 提示；剪贴板不可用时弹出手动复制框并自动选中全文。
- **不藏状态** — 页面不读取、不修改项目文件，也不保存“当前风格”。

## 环境要求与安装

- 需要 DSH 运行时 `0.3.0-rc.3` 及之后的 0.3.x，或 `0.4.0-rc.1` 及之后的 0.4.x
  （`engines.dsh: ^0.3.0-rc.3 || ^0.4.0-rc.1`）。已在 DSH NEXT 2.0.29-next
  的 DSH `0.3.0-rc.3`、DSH `0.4.0-rc.1` 以及最新 DSH `0.4.0-rc.2`
  （DSH NEXT 2.0.32-next）上运行；0.4 的接口兼容性也依据官方
  `0.3.0-rc.3 → 0.4.0-rc.2` 升级指南核对。`^0.4.0-rc.1` 范围已包含
  `0.4.0-rc.2` 及之后的 0.4.x 正式版本。
- 无构建步骤，无运行时 npm 依赖。

从 GitHub 安装（纯源码安装）：

```bash
dsh plugin --profile desktop add github:Bavior/dsh-view-selection
```

Web profile 把 `--profile` 换成 `web`。也可以在 DSH 客户端的插件安装界面填入同一个
GitHub 地址（仓库的 `package.json` 声明了 `dsh.bundle`，并附带 `cordis.patch.yml`）。
如果客户端要求启用该 bundle，请启用；提示需要重启/重载时照做。

安装成功后，左侧边栏会多出这个入口。

## 使用步骤

1. 在左侧边栏点击调色盘图标「设计风格挑选器 / Design Style Picker」。
2. 用分类标签或搜索框缩小范围。
3. 点击一张风格卡片，右侧详情面板会显示名称、slug、分类、简介和预览图。
4. 点击「复制正文 / Copy DESIGN.md」复制完整正文，或点击「复制给 AI 的指令 / Copy AI prompt」
   复制带指令的版本；「复制链接 / Copy link」复制原始地址，「下载 DESIGN.md / Download」保存内置文件。
5. 想对比两个风格时，在两张卡片上点「+」开关（或在详情面板点「加入对比」），再点「开始对比」。
   对比视图里可用「交换位置」「替换」（再点一张卡片）、「移除」「清空对比」或「返回详情」；
   处于「替换」状态时按 `Esc` 可取消。
6. 把指令贴给 AI 助手、把 `DESIGN.md` 放进项目根目录，或使用原始链接，三种方式都会应用同一风格。

## 文件结构

| 路径 | 作用 |
| --- | --- |
| `client.js` | 浏览器端模块：注册主页面与侧边栏入口，内嵌 134 条风格数据、样式与交互逻辑。 |
| `index.js` | 宿主端模块：注册只读的 `/design-style-picker/preview` 路由（`previews/<slug>.svg`）与 `/design-style-picker/content` 路由（`design-md/<slug>/DESIGN.md`）。 |
| `previews/` | 134 张 SVG 风格预览图，根据每个风格的 `DESIGN.md` 设计参数生成。 |
| `design-md/` | 134 份上游 `DESIGN.md`（`design-md/<slug>/DESIGN.md`），随插件离线内置。 |
| `cordis.patch.yml` | 本插件插入的 bundle 记录（`dsh-view-selection:design-style-picker`）。 |
| `locale/` | 页面标题与描述资源（中 / 英）。 |
| `icon.svg`、`assets/icon-180.png` | 插件图标与插件市场图标。 |
| `NOTICE.md` | 第三方署名与上游 MIT 许可证。 |

## 数据、网络与限制

- 风格名称、slug、简介、分类以及生成预览图所用的设计参数来自
  [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)
  （MIT，Copyright (c) 2026 VoltAgent），详见 [NOTICE.md](NOTICE.md)。
- 插件**内置**全部 134 份上游 `DESIGN.md`（原样取自
  `https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/<slug>/DESIGN.md`），
  位于 `design-md/<slug>/DESIGN.md`；复制与下载均读取内置文件，原始链接仅保留作参考。
- 只有“复制链接”和兼容回退会访问网络：若宿主端为旧版本、没有 content 路由，正文请求会回退到
  `raw.githubusercontent.com`；回退失败时给出可读的错误提示。
- 预览卡片是根据每个 `DESIGN.md` 的颜色 / 字体 / 圆角等参数生成的示意插图；少数上游风格缺少
  机器可读的 front matter，会使用尽力而为的回退样式。预览图不是原网站的像素级截图。
- 无统计、无遥测、无后台请求。

## 许可证

MIT — Copyright (c) 2026 Bavior。上游数据与预览参数：MIT — Copyright (c) 2026 VoltAgent。
详见 [LICENSE](LICENSE) 与 [NOTICE.md](NOTICE.md)。

English documentation: [README.md](README.md)。
