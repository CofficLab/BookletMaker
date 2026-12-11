# 营销素材

## README 插图

README 顶部的横幅同样用 HTML/CSS 复刻界面，再由无头 Chrome 截图：

- `src/readme/en.html`、`src/readme/zh.html` — 两种语言的页面（左侧文案、Mac 窗口、iPhone）
- `src/shared/readme.css` — 横幅版式与 Mac 窗口/iPhone 叠放样式；界面复用 `src/shared/mockups.js`
- `ReadmeImages/render.sh` — 渲染脚本，输出到 `marketing/docs/`：

| 文件 | 用于 |
| --- | --- |
| `docs/readme-preview-en.webp` | [README.md](../README.md) |
| `docs/readme-preview-zh.webp` | [README_zh.md](../README_zh.md) |

页面按 1400 × 700 的 CSS 画布排版，渲染时以 2 倍缩放截图为 2800 × 1400 的 PNG，再转码为 WebP（`cwebp -q 90`，缺失时回退 `sips`）。

```sh
cd marketing/ReadmeImages
./render.sh
```

依赖 Google Chrome。

## App Store 截图

海报源文件位于 `src/`（静态 HTML/CSS 复刻界面），`AppStoreScreenshots/render.sh` 用无头 Chrome 将其截图为 App Store 宣传图。macOS、iPhone、iPad、visionOS 四个平台，支持英文、简体中文、繁体中文、日文、韩文、德文、法文、西班牙文八种语言，每种 5 张，首张为无设备的核心功能主视觉：

0. `00-hero` PDF → 拼版 → 折成小册子（无设备截图）
1. `01-booklet` 折叠装订（页面序列）
2. `02-split` 按页拆分
3. `03-merge` 按序合并
4. `04-inspector` PDF 检查器

### 输出目录与尺寸

| 目录 | 平台 | 尺寸 | App Store Connect 槽位 |
| --- | --- | --- | --- |
| `mac-<lang>/` | Mac | 2880 × 1800 | Mac 桌面 |
| `iphone-<lang>/` | iPhone | 1290 × 2796 | iPhone 6.7″ |
| `ipad-<lang>/` | iPad | 2064 × 2752 | iPad 13″ |
| `vision-<lang>/` | visionOS | 3840 × 2160 | Apple Vision Pro |

`<lang>` 为 `en`、`hans`、`hant`、`ja`、`ko`、`de`、`fr`、`es` 之一。每个目录内为 `00-hero.png` … `04-inspector.png`。

页面按 960 × 600（mac）、645 × 1398（iphone）、1032 × 1376（ipad）、1920 × 1080（vision）的 CSS 画布排版，分别以 3 倍、2 倍、2 倍、2 倍缩放输出。所有图片为 8-bit RGB、无 Alpha 通道。输出目录已加入 `.gitignore`，需要时本地渲染。

### 渲染

```sh
cd marketing/AppStoreScreenshots
./render.sh
```

依赖 Google Chrome。

### 源文件（`src/`）

- `src/<lang>/<platform>/` — 各语言 × 平台的海报页面（`platform` 为 `mac` / `iphone` / `ipad` / `vision`），文件名对应上述 5 张
- `src/shared/poster.css` — 各语言、各平台共用的海报样式与身份色
- `src/shared/packs.js` — 界面文案按语言存放在 `PACKS`（`en` / `hans` / `hant` / `ja` / `ko` / `de` / `fr` / `es`），含工具栏、设置项与按钮；`copy` 为每张海报的徽标、标题与副文案
- `src/shared/mockups.js` — 界面模拟器：Mac 窗口、iPhone、visionOS 窗口，以及 `renderHeader()` / `renderBookletMaker()` / `renderHero()` 组装函数
- `src/assets/bookletmaker-icon.png` — 应用图标（品牌行）。矢量源为 `bookletmaker-icon.svg`，改图标后运行 `scripts/render-app-icon.sh` 重新生成 AppIcon 全尺寸、`BookletMaker.icns` 与本图（macOS 圆角版由脚本派生）

新增一张海报：在各语言的 `src/<lang>/<platform>/` 下添加同名 HTML，并把文件名加进 `AppStoreScreenshots/render.sh` 的 `posters` 数组。

## App Store 元数据

`AppStoreMetadata/` 存放各语言的商店文案（名称、副标题、关键词、宣传文本、描述与截图规格），八种语言各一份：[zh-Hans.md](AppStoreMetadata/zh-Hans.md)、[en.md](AppStoreMetadata/en.md)、[zh-Hant.md](AppStoreMetadata/zh-Hant.md)、[ja.md](AppStoreMetadata/ja.md)、[ko.md](AppStoreMetadata/ko.md)、[de.md](AppStoreMetadata/de.md)、[fr.md](AppStoreMetadata/fr.md)、[es.md](AppStoreMetadata/es.md)。
