# CreditLedger 免费 TASL 署名工具（Gate A）

> 一个**单文件、纯前端、零依赖、零外网请求**的英文小工具：输入每条素材的 Title / Author / Source / License，实时生成可直接粘贴的 TASL 署名，支持复制、`.txt` / `.json` 导出与本地自动保存。它是 [CreditLedger 片尾账本提案](../../05_extension产品/proposal.md) 中 Gate A 的免费引流工具。

| 项目 | 说明 |
|---|---|
| 版本 | 1.0（2027-01-01，Gate A 首版） |
| 形态 | `index.html` 单文件（HTML + 内联 CSS + 内联 JS），无后端、无构建、无第三方字体/脚本/图片 |
| 界面语言 | 英文（面向海外创作者）；README 中文 |
| 当前状态 | **仅本地可用**：未注册账号、未部署上线、未买域名、未接 waitlist/统计、未收集任何数据 |
| 测试 | Playwright 自动化 85/85 通过，含桌面、移动端与 `file://` 直接打开（详见[第 8 节](#8-自动化测试)） |

![桌面端工作区](test/screenshots/02-desktop-workspace.png)

---

## 1. 怎么本地打开

**方式 A（最简单）**：直接双击 `index.html`。已在 Windows 的 Chromium 161 上实测 `file://` 下复制、下载、localStorage 均正常。

**方式 B（可选，本地静态服务器）**：

```powershell
cd "C:\Users\孙云龙\Desktop\deepseek\AI接活调研\apify_project\12_creditledger_gateA\tasl-tool"
python -m http.server 8080
# 浏览器打开 http://localhost:8080/
```

- 不需要 `npm install`、打包、编译或联网。
- 建议使用较新的 Chrome / Edge / Firefox / Safari 桌面版；移动端可正常查看与操作，但浏览器对下载、剪贴板的支持因系统而异。
- 页面**不加载任何外部资源**，也不请求生成的许可链接；Creative Commons 许可 URL 只作为纯文本写入署名/JSON。

---

## 2. 功能清单

- **多条素材卡片**：首次打开预置 3 条示例；`Add asset` / `Add another asset` 新增；每条可删除，删除与清空均可 `Undo`（约 7 秒内）。
- **每条字段**
  - `Title`（标题）、`Author`（作者）、`Source URL`（来源链接；缺失协议会自动补 `https://`，只作纯文本，不会访问或变成可点击外链）、`License`（许可）
  - `Asset type`（Photo / Video / Music / Illustration / Font / 3D model / Other）——决定 `Photo by` / `Video by` / `Font by` 等名词
  - `Source name`（可选；留空时从 URL 自动识别站点名）
  - `Changes`（可选；如 cropped to 16:9, color graded，用于标注改动）
  - `Custom license`（仅当 License 选 `Custom…` 时出现，可自由填写）
- **许可下拉（17 项 + 1 个占位项）**
  - `CC0 1.0 (Public Domain Dedication)`、`CC BY 4.0`、`CC BY-SA 4.0`、`CC BY-NC 4.0`、`CC BY-ND 4.0`、`CC BY-NC-SA 4.0`、`CC BY-NC-ND 4.0`
  - 3.0 版本：`CC BY 3.0`、`CC BY-SA 3.0`、`CC BY-NC 3.0`、`CC BY-ND 3.0`、`CC BY-NC-SA 3.0`、`CC BY-NC-ND 3.0`
  - `Public Domain`、`Own Work`、`Paid License`、`Custom…`
- **许可措辞与提示**：按许可生成不同句式；每张卡片底部显示简短提示（如 “Attribution required.”、“Non-commercial use only.”、“Adaptations must use the same license.”、“No attribution required — credit is still good practice.”）。
- **三种输出风格**：`Credit line`（默认，贴近需求示例）、`TASL fields`（严格四段）、`Detailed`（带许可链接、来源与改动声明的正式句）。
- **实时预览**：任一字段改变，右侧深色预览卡立即更新；逐条复制按钮 + `Copy all credits`；成功有 toast 提示（失败会提示手动复制）。
- **导出**
  - `Download .txt` → `creditledger-credits.txt`（当前风格的逐行文本 + 末尾换行，UTF-8 无 BOM）
  - `Download .json` → `creditledger-credits.json`（结构化字段 + `attribution` + `missing`，2 空格缩进）
- **清空/恢复**：`Clear all` 清空并持久化空状态；空状态提供 `Load 3 sample assets` 重新载入示例。
- **本地自动保存**：输入即存 `localStorage`，刷新后保留条目、编辑内容与所选输出风格；清空后刷新不会自动回填示例。
- **响应式**：桌面为「编辑区 + 吸顶预览」双栏；≤1040px 改为单栏；≤560px 表单单列。390px 视口实测无横向溢出。
- **可访问性细节**：label 关联、键盘可操作、删除/撤销后焦点回到合理控件、toast 使用 `aria-live`、尊重 `prefers-reduced-motion`。
- **品牌与说明内容**：Hero 卖点、TASL 四字母讲解、三条 “Good to know”、隐私说明、CreditLedger “Coming soon” 页脚（均无死链、无假数据/假背书）。

---

## 3. 署名措辞规则

### 3.1 三种输出风格

同一条素材（Forest / Jane Doe / Wikimedia Commons / CC BY 4.0）：

| 风格 | 输出 |
|---|---|
| **Credit line**（默认） | `Forest — Photo by Jane Doe, CC BY 4.0, via Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Forest.jpg)` |
| **TASL fields** | `Forest — Jane Doe — Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Forest.jpg) — CC BY 4.0` |
| **Detailed** | `“Forest” by Jane Doe — licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Source: Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Forest.jpg).` |

- **Credit line** 模板：`{Title} — {Photo|Video|Music|Illustration|Font|3D model|Work} by {Author}, {License}`，有来源时追加 `, via {Source name} ({URL})`；有改动时追加 `. Modified: {Changes}.`。
- **TASL fields** 严格按 Title — Author — Source — License；有改动时追加 ` — Modified: {Changes}`（不改动则不加句号）。
- **Detailed** 按许可生成完整句式，并带许可链接；有来源/改动时追加 `Source: …` / `Changes: …`。

### 3.2 不同许可的措辞

| 许可类别 | Credit line / TASL fields 中的许可字段 | Detailed 中的句式（省略来源与改动部分） |
|---|---|---|
| CC BY / BY-SA / BY-NC / BY-ND 及组合（4.0 / 3.0） | `CC BY 4.0` 等原标签 | `— licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).` |
| CC0 1.0 | `CC0 1.0` | `— dedicated to the public domain under CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/).` |
| Public Domain | `Public Domain` | `— in the public domain.` |
| Own Work | `Own Work` | `— the creator’s own work.` |
| Paid License | `Paid License` | `— used under a paid license.` |
| Custom…（已填文本） | 用户填写的文本（如 `SIL Open Font License 1.1`） | `— used under {用户文本}.` |
| Custom…（未填文本） | `Custom license` | `— used under a custom license that still needs to be specified.` |
| 尚未选择许可 | `License not specified` | `— no license specified.` |

卡片提示语为简化摘要（例如 SA 只写 “Adaptations must use the same license.”，未展开 4.0 的兼容许可细节）；**这不是法律意见**，正式发布前请核对原始许可条款。

### 3.3 缺失字段

工具不会编造信息；缺失时：

- 预览用明确占位符：`Untitled`、`Unknown author`、`License not specified`、`Custom license`、字段风格下 `Unknown source`；Credit line / Detailed 在无来源时省略来源段。
- 预览条目下方出现黄色警告，如 `Missing: Title, Author, Source URL, License` 或 `Missing: Custom license text`。
- JSON 的 `missing` 数组（字段键：`title`、`author`、`sourceUrl`、`license`、`customLicense`）会列出缺失项，便于后续脚本校验。

### 3.4 来源识别与 URL 规范化

- `unsplash.com/photos/abc123` 这类缺协议链接会自动补 `https://`；`//` 开头补 `https:`。
- `Source name` 留空时，按域名识别：Wikimedia Commons、Wikipedia、Unsplash、Pexels、Pixabay、Flickr、Vimeo、YouTube、Freesound、Google Fonts、Mixkit、SoundCloud、Internet Archive；其他域名显示去掉 `www.` 的主机名。**手填 Source name 永远优先**。
- URL 只参与文本生成与导出，页面不会访问它；不抓网页、不下载素材、不解析 EXIF/元数据。

---

## 4. 操作、复制与导出

- **复制**：`Copy all credits` 复制当前风格的全部行（单换行分隔，无末尾换行）；每条右侧图标只复制该条。使用 `navigator.clipboard.writeText`；不可用时回退到 `document.execCommand('copy')`。成功 toast 显示 “Copied N credits to clipboard” / “Credit copied to clipboard”；失败 toast 会提示改为选中文本手动复制。
- **剪贴板与平台差异**：Chromium 在 Windows 上读回剪贴板时会把换行规范成 CRLF，这是系统读回行为；测试对 CRLF/LF 做了归一化后逐字比对。已在 `file://` 与 `http://127.0.0.1` 实测。
- **`.txt`**：当前风格的逐行文本，行间 `\n`，文件末尾补一个 `\n`；UTF-8 无 BOM。
- **`.json`** 结构示例（实际导出为 2 空格缩进；`exportedAt` 为 UTC ISO 时间）：

```json
{
  "generator": "CreditLedger TASL Generator",
  "version": 1,
  "exportedAt": "2027-01-01T03:00:00.000Z",
  "style": "credit",
  "count": 3,
  "credits": [
    {
      "title": "Forest",
      "type": "photo",
      "author": "Jane Doe",
      "source": { "name": "Wikimedia Commons", "url": "https://commons.wikimedia.org/wiki/File:Forest.jpg" },
      "license": { "id": "cc-by-4.0", "label": "CC BY 4.0", "url": "https://creativecommons.org/licenses/by/4.0/" },
      "changes": "",
      "attribution": "Forest — Photo by Jane Doe, CC BY 4.0, via Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Forest.jpg)",
      "missing": []
    }
  ]
}
```

JSON 字段说明：

- `style` 与每条 `attribution` 都跟随导出时选择的输出风格（`credit` / `fields` / `detailed`）。
- `source.name` 是自动识别或手填的来源名；`source.url` 是规范化后的 URL（缺协议会补 `https://`）。
- `license`：内置许可为 `{id, label, url}`；`Custom…` 为 `{id: "custom", label: 用户文本或 "Custom license", url: null}`；未选许可为 `{id: "unspecified", label: "License not specified", url: null}`。
- `missing`：缺失字段键数组；完整条目为 `[]`。
- `title` / `author` / `changes` 为清理后的用户输入（空值保留为空字符串，不会在 JSON 中编造）；`attribution` 中才会出现占位符。

---

## 5. 示例数据（注意：虚构占位）

首次打开时预置 3 条**为演示格式而虚构的示例**，界面空状态也提供一键恢复：

| # | 类型 | Title | Author | Source（自动识别） | License | 额外的 Changes |
|---|---|---|---|---|---|---|
| 1 | Photo | Forest | Jane Doe | Wikimedia Commons（`commons.wikimedia.org`） | CC BY 4.0 | — |
| 2 | Video | Neon City Nights | Alex Rivera | Vimeo（`vimeo.com`） | CC BY-SA 4.0 | Trimmed to 0:12, color graded |
| 3 | Music | Ambient Loop 03 | Mika Tanaka | Freesound（`freesound.org`） | CC0 1.0 | — |

> **请勿把示例当真实署名发布。** 作者与标题是为展示格式编造的，URL 只是看似合理的占位链接（可能指向不存在的文件或他人的真实作品）。正式使用时请替换为真实来源与作者，或先清空再录入。

默认 Credit line 输出（与测试契约一致）：

```text
Forest — Photo by Jane Doe, CC BY 4.0, via Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Forest.jpg)
Neon City Nights — Video by Alex Rivera, CC BY-SA 4.0, via Vimeo (https://vimeo.com/123456789). Modified: Trimmed to 0:12, color graded.
Ambient Loop 03 — Music by Mika Tanaka, CC0 1.0, via Freesound (https://freesound.org/people/mikatanaka/sounds/123456/)
```

---

## 6. 本地存储与隐私

- `localStorage` 键：`creditledger.tasl.v1`；内容：`{ version: 1, style, assets: [...] }`，每次输入/增删/清空/切换风格/撤销后写入。每条资产保存 id、type、title、author、sourceUrl、sourceName、license、customLicense、changes。
- 首次加载会把 3 条示例写入该键；`Clear all` 会写入空数组，所以刷新保持为空；空状态下 `Load 3 sample assets` 会重新写入 3 条。
- **file:// 与不同域名的存储互相独立**（例如 `file://` 与 `http://localhost:8080` 不共享草稿）；换路径/换浏览器/无痕窗口/清理站点数据都会看不到旧草稿，导出文件才是可携带的备份。
- 存储不可用（如浏览器禁用站点数据）时，页面显示 “Storage unavailable — export to keep a copy”，其余功能仍可用但不持久化。
- 页面**无第三方脚本、无外部字体、无远程图片、无接口请求、无 Cookie、无统计**；经自动化测试确认仅请求自身静态文件。页面内 `og:` 元标签仅用于将来部署后的分享预览，不产生请求。
- 若将来上线时增加托管方统计、waitlist 或表单，必须同步更新页面上的 “No third-party scripts / No tracking scripts” 与隐私说明，并明确收集了什么。

---

## 7. 已知限制

- **不验证许可**：工具只格式化你输入的 TASL 信息，不判断素材实际是否适用该许可，也不构成法律意见。
- **不自动读取素材**：不解析图片/视频文件、不读取 EXIF、不抓取来源页面、不下载素材；来源名来自手工输入或有限域名映射。
- **无后端/无账号/无云同步/无多项目**：所有数据停留在当前浏览器；没有团队协作、历史版本或自动备份。
- **导出仅 `.txt` / `.json`**：不含 CSV、Markdown、HTML、PDF；没有批量导入。这些是未来（如 Pro）方向，本轮未实现。
- **许可提示为简化摘要**：NC / ND / SA 等细节以原始许可全文为准；不同司法辖区与具体使用场景可能有差异。
- **浏览器差异**：完整自动化在 Chromium 161 上完成；Safari、Firefox、移动端浏览器未逐一实测，剪贴板权限与 `<a download>` 行为可能有差异；失败时按 toast 提示手动复制。剪贴板 API 需要安全上下文（`file://`、`https://`、`http://localhost` 属安全上下文；普通 HTTP 部署可能退化到回退路径）。
- **文本长度**：标题、作者、URL、来源名、自定义许可、改动分别限长 160 / 140 / 600 / 120 / 180 / 220 字符（输入框 `maxlength`）；极端长文本仍可能让预览换行较多（`overflow-wrap:anywhere` 保证不撑破布局）。
- **响应式验证范围**：实测 1440×1000 与 390×844，未逐一验证 320px 级超窄屏与横屏；页面设置了最小宽度 300px。
- **示例数据是占位**，见第 5 节。
- **界面仅英文**；没有中文切换。

---

## 8. 自动化测试

| 文件 | 说明 |
|---|---|
| [`test/test_tasl_tool.py`](test/test_tasl_tool.py) | Playwright（Python）端到端测试脚本；独立运行、随机空闲端口、不影响其他服务 |
| [`test/test-report.json`](test/test-report.json) | 机器可读结果：85 项检查全部通过、环境、逐项状态与截图清单 |
| [`test/test-run.log`](test/test-run.log) | 最近一次运行的完整控制台输出 |
| [`test/screenshots/`](test/screenshots/) | 8 张结果截图（桌面 5 张 + 移动 3 张） |

### 运行方式

```powershell
cd "C:\Users\孙云龙\Desktop\deepseek\AI接活调研\apify_project\12_creditledger_gateA\tasl-tool"
# 仅首次需要：
python -m pip install playwright
python -m playwright install chromium
# 运行测试：
D:\python.exe test\test_tasl_tool.py     # 本机已装好的 Python 3.12 + Playwright 1.66.1
# 或通用写法：python test/test_tasl_tool.py
```

- 本轮实机环境：Windows 11、Python 3.12.10、Playwright 1.66.1、Chromium 161.0.8219.4（headless）；**85 / 85 通过**。
- 脚本会在 `127.0.0.1` 上绑定 **随机空闲端口**（每次不同；最近一次见 `test-report.json` 的 `environment.testServer`，且脚本校验不等于 9223）提供本目录静态文件，仅用于获得可授权的剪贴板上下文；**无外网访问**。
- 另建全新 browser context 以 `file://` 方式打开，用于验证“双击 index.html”场景（复制、下载、localStorage 保留）。
- 每次运行会重写 `test-report.json` 与截图目录中的同名截图；`test-run.log` 由运行者重定向保存（本轮用 `Tee-Object` 写入）。测试不会修改 `index.html`。

### 覆盖内容（85 项）

1. **打开与首屏**：标题、H1、TASL 四字母、3 条示例、计数、默认文本逐字、初始许可提示、首次写入 localStorage、7 种素材类型与 8 个必需许可选项存在。
2. **三种输出风格**：`credit` / `fields` / `detailed` 在样例与新增条目上的逐字预期。
3. **添加**：顶部与底部按钮新增；空白条目占位符与 `Missing:` 警告；新增后焦点在新 Title 输入框。
4. **填充/措辞**：无协议 URL 自动补 `https://`；自动识别 Unsplash / Google Fonts；CC BY-NC、Paid License、Public Domain、Own Work、Custom 的 Credit line 与 Detailed 句式与提示语；`Custom…` 显示/隐藏自定义输入框、未填时的 `Missing: Custom license text`、切换后自定义文本不丢失；类型标签联动；Font by 措辞。
5. **删除/撤销**：删除条目、预览与计数同步、toast 带 Undo、Undo 恢复内容、撤销后焦点回到恢复条目的 Title。
6. **剪贴板**：单条复制与 Copy all 都读取**真实系统剪贴板**逐字校验（Windows CRLF 归一化）；对应 toast 文案与 Undo 按钮的显隐正确。
7. **导出**：`.txt` 文件名/内容/末尾换行/无 BOM；`.json` 文件名、顶层结构、`exportedAt` ISO 合法、5 条 credits 逐字段比对（自动来源名、URL 规范化、自定义许可、`missing` 为空）；风格切换后剪贴板、`.txt`、`.json` 跟随当前风格。
8. **持久化**：编辑标题 + 选 `fields` 后刷新，保留 5 条、标题与风格；主动清空后刷新保持为空（localStorage `assets: []`）；空状态载入示例恢复 3 条并写入存储。
9. **清空/撤销**：`Clear all` 后空状态、计数 0、复制/导出/清空按钮禁用、toast 带 Undo；Undo 恢复 5 条与焦点。
10. **无外网依赖与错误**：桌面流程无 `console.error`、无未捕获异常；所有请求仅为自身静态文件（无外部请求）。移动端与 `file://` 同样检查错误。
11. **移动端**：390×844 下样例正确、无横向溢出（全页与滚动到预览后）、3 张截图。
12. **`file://`**：页面正常打开、剪贴板内容一致、`.txt` 下载内容正确、localStorage 刷新保留、无错误、仅本地请求。

### 结果截图

| 截图 | 内容 |
|---|---|
| [01-desktop-full.png](test/screenshots/01-desktop-full.png) | 1440px 首屏全页：Hero、3 条样例、TASL 讲解、隐私条、页脚 |
| [02-desktop-workspace.png](test/screenshots/02-desktop-workspace.png) | 添加两条新素材后的工作区（5 条；含自定义许可与 CC BY-NC） |
| [03-desktop-copied-toast.png](test/screenshots/03-desktop-copied-toast.png) | `Copy all credits` 成功后的 toast（Copied 5 credits to clipboard） |
| [04-desktop-tasl-fields.png](test/screenshots/04-desktop-tasl-fields.png) | 切换为 TASL fields 风格后的预览 |
| [05-desktop-empty.png](test/screenshots/05-desktop-empty.png) | `Clear all` 后的空状态、禁用按钮与 Undo toast |
| [06-mobile-full.png](test/screenshots/06-mobile-full.png) | 390px 移动端全页（3 条样例） |
| [07-mobile-editor.png](test/screenshots/07-mobile-editor.png) | 移动端编辑区（单列字段） |
| [08-mobile-preview.png](test/screenshots/08-mobile-preview.png) | 移动端预览卡与复制/导出按钮 |

---

## 9. 以后部署（本轮未执行）

> 当前**没有**创建 GitHub / Cloudflare 账号，**没有**推送仓库，**没有**任何线上 URL；以下仅在 Gate A 通过、需要公开链接时再执行。建议部署时只上传 `index.html`（8 张截图与测试脚本无需上线；若要上线 `test/` 也可，纯静态无副作用）。

### 方案 A：GitHub Pages（免费子域名）

1. 把 `index.html` 放进一个仓库：可独立仓库根目录，或放在已有仓库的 `tasl/` 目录（保留文件名 `index.html`）。
2. 推到 GitHub 后，仓库 **Settings → Pages → Build and deployment** 选 **Deploy from a branch**，选 `main` 分支与相应目录（根目录 `/` 或 `/tasl`）。
3. 等待 Pages 发布，得到 `https://<用户名>.github.io/<仓库名>/`（或 `…/<仓库名>/tasl/`）。无需构建命令。
4. 可选：在 Pages 设置里绑定自定义域名（需要 DNS 配置；本轮未买域名）。
5. 注意：**Creem 个人 KYC 要求自有域名**（据提案，免费子域名不被接受）——GitHub Pages 免费子域名只适合 Gate A 引流，不应假称可完成收款审核。

### 方案 B：Cloudflare Pages（免费子域名）

1. 登录 Cloudflare Dashboard → **Workers & Pages → Create → Pages**。
2. 两种方式任选：
   - **Direct Upload（直接上传）**：上传包含 `index.html` 的 `tasl-tool` 文件夹（或只含 `index.html` 的文件夹），无需 Git；适合本轮这种无构建单页。
   - **连接 Git 仓库**：Framework preset 选 **None**，Build command 留空，Output directory 填 `tasl-tool`（若仓库根为 `12_creditledger_gateA`）或 `.`（若仓库根就是本工具目录）。
3. 部署完成得到 `https://<项目名>.pages.dev`；可绑定自定义域名。
4. 不需要环境变量、Functions、Workers 或后端。

### 上线前检查与接入建议

- **HTTPS 复测**：绑定正式域名后重跑一次复制、两种下载、localStorage 与移动端溢出检查（本地 HTTPS/`localhost` 行为不能 100% 代表公网域名）。
- **接入落地页**：同目录的 `../landing/`（由另一任务负责）可在 Hero 或页脚加入 “Try the free TASL generator” 按钮，链接到本工具（建议独立路径 `/tasl/` 或子域名，便于未来统计点击）。本工具右上角品牌与页脚已带 CreditLedger “Coming soon”，目前无扩展商店链接（尚未上架，不应放假链接）。
- **Waitlist**：本轮约束为无后端、无账号、不收集数据，因此**没有**邮箱表单；将来若加收集，请用合规表单服务并在页面与落地页同步隐私说明（当前页面关于 “No sign-up / No uploads / No third-party scripts” 的文案需相应更新或限定范围）。
- **分析统计**：若上线后想量 Gate A（访问、复制、下载次数），需要接入统计并向用户披露；当前 “No tracking scripts” 依赖“页面自身不含追踪脚本”的事实，接入前请改文案。
- **元信息**：若公开分享，建议补 `og:image`、正式 `og:url`、站点 `favicon.ico` 路径与 `Privacy` 页面（当前为内联 SVG favicon、无 OG 图）。
- **发布素材**：本工具可配合 1440px 桌面与 390px 移动截图做小红书/B站演示；截图中的示例必须说明是演示数据。

---

## 10. 本轮未做的事（边界）

- 没有注册任何账号、没有申请邮箱列表、没有部署、没有购买域名、没有接入支付/Creem、没有创建 Chrome 扩展 manifest 或打包。
- 没有修改 `tasl-tool/` 以外的任何文件（也未删除任何已有文件；只清理了自己生成的临时冒烟截图）。
- 没有做 CSV/Markdown/HTML/PDF 导出、浏览器扩展右键抓取、许可条款自动校验、AI 生成（符合零资金、无需 API key 的约束）。
- 没有用户访谈、发布与推广；这些由 Gate A 其他任务/负责人推进。工具本身只承担「免费 TASL 生成器」这一环：用真实可用的小工具承接搜索/内容流量，验证是否有人愿意留下或为更完整的 CreditLedger 付费。
