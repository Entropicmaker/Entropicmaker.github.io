# Linzii 的地理小站 · 阅读框架

[桌面日景](previews/harbor-home-1440.png) · [桌面夜景](previews/harbor-dark-1440.png) · [手机日景](previews/harbor-home-390.png) · [手机夜景](previews/harbor-dark-390.png) · [搜索](previews/harbor-search-1440.png) · [文章](previews/harbor-article-1440.png) · [读到一半](previews/harbor-reading-1440.png)

## 阅读入口

| 入口 | 怎么用 | 内容来源 |
| --- | --- | --- |
| 首页 | 看标题和一句摘要，点整行打开 | 按发布日期倒序取前 6 篇，摘要取自文章的 `description` |
| 文章 | 按主题浏览，自动隐藏空分类，原有分类链接仍可打开 | 全部文章按主分类分组 |
| 归档 | 按年份找旧文 | 全部文章按年份分组 |
| 关于 | 看作者简介、GitHub 和 RSS | `src/pages/about/index.astro` |
| 搜索 | 点搜索或按 `/`，从正文返回时保留关键词和页码 | Pagefind 和静态文章索引，中文和带标点的词按字面匹配 |

当前栏目有「地理科学」和「阅读笔记」。阅读笔记保留原有的 `daily` 分类标识。标签从文章目录或文末进入。项目有内容后，主导航会自动显示入口。

## 排版和交互

首页和目录最宽 960px，文章正文最宽 750px。手机列表先显示标题和摘要，日期与分类放在下一行。目录至少有 4 项且屏宽达到 1100px 时，默认在右侧展开，显示阅读百分比并突出当前小节。小屏可以从文首展开目录。禁用脚本仍能阅读正文、浏览目录和使用普通链接。

终端元素集中在站标、光标、提示符和等宽日期。正文用中文系统字体。标题、图注、备注、按钮和独立短句省去句末句号，正文按原稿排版。

## 城市背景

[日景全图](previews/harbor-city-day.png) · [夜景全图](previews/harbor-city-night.png)

首页的日景与夜景使用同一套 864 × 176 像素坐标，城市、列车和前景分层。右上角切换主题时列车继续行驶。图片右下角可以暂停。系统开启减少动态效果或浏览器禁用脚本时，画面静止。搜索和文章页面使用纯色背景。

| 图层 | 日景 | 夜景 |
| --- | --- | --- |
| 天空 | 浅青 `#B4D3D6` 和奶油色积云 `#FCF1D3` | 近黑 `#010207`，地平线附近带深蓝 |
| 建筑 | 远处粉紫，近处灰蓝，楼顶留暖色反光 | 墙面用墨蓝，玻璃幕墙用薄荷绿和白色 |
| 灯牌 | 以低对比度浅色为主 | 珊瑚红 `#FF6952`、薄荷绿 `#8AF4C4` 和冰蓝 `#8CF5FE` |

图层按参考图的色彩和明暗关系重新绘制，原图没有打包到站点。调整楼群时，留出左侧站名和社交链接的位置。在手机上，站名移到楼群上方，画面以中间的玻璃塔楼为中心裁切。

## 修改位置

- 站名、首页简介和导航在 `src/data/site.ts`，页面结构在 `src/pages/index.astro`
- 新文章放进 `src/content/posts/`，首页、目录、归档和标签页共用 `src/components/PostList.astro`
- 主题色和列表排版在 `src/styles/global.css`，导航、首页、正文分别在同目录的 `header.css`、`home.css`、`article.css`
- 像素画在 `public/harbor/`，分层和动画由 `src/components/WindowScene.astro` 控制。需要重新画图时，可将[绘图脚本](visual-history/harbor-source.tar.gz)解压到临时目录。安装项目依赖后，在项目根目录用 Node 运行解压后的 `harbor/street.cjs`，会重写六张 PNG
- 正文章节和目录文字由 `src/utils/remark-article-headings.mjs` 处理。变更 Markdown 插件后运行 `npx astro sync --force` 刷新缓存
