# BEIJING · 2027

北京元旦私人旅行指南，覆盖 2026 年 12 月 31 日至 2027 年 1 月 3 日。使用 React、TypeScript、Vite 和浏览器本地存储。

## 运行

使用 Node.js 22.12 或更新版本。

```sh
npm ci
npm run dev
```

默认开发地址为 [http://localhost:5173](http://localhost:5173)。

```sh
npm run build
npm run preview
```

云端静态构建输出到 `dist-edgeone/`，上线前请阅读 [部署说明](DEPLOYMENT.md)。私人版用 `npm run build:private` 输出到 `dist/`，仅限本机。可以在 Finder 中双击其中的 `index.html`，并把同目录的图片与资源一起保留。本地文件和预览网址各有各的浏览器记录。

默认预览地址为 [http://localhost:4173](http://localhost:4173)。手机和电脑处于同一 Wi-Fi 时，可以用 `npm run preview -- --host 0.0.0.0` 在手机上打开终端列出的局域网地址。云端版本不注册离线缓存。地图与购票依赖网络。

## 修改旅行数据

| 文件 | 内容 |
| --- | --- |
| `src/trip-data.ts` | 旅行日期、高铁、酒店、餐饮总览、预算明细、准备清单 |
| `src/itinerary-data.ts` | 四天时间轴、故宫预约、环球影城项目、餐厅备选 |
| `src/dining-content.ts`、`src/dining-selection.ts` | 北京餐桌的菜品方案、参考资料、点菜记录 |
| `src/citywalk-data.ts`、`src/citywalk-images.ts` | DAY 04 步行路线、文化资料、可选项目及图片署名 |
| `src/palace-guide-data.ts` | 故宫五个章节、中轴线站点、建筑观察手册、延伸区域、核验来源 |
| `src/palace-guide-images.ts` | 故宫导览照片、图注和授权来源 |
| `src/editorial-stay-media.ts`、`src/editorial-food-media.ts` | 首页实景、菜式参考照片及授权来源 |
| `src/overview.tsx`、`src/overview.css` | 首页旅行封面、四日章节和专题排版 |
| `src/places-data.ts` | 地点名称、地址、营业状态、预算信息和导航搜索名 |
| `src/state.ts` | 本地状态与北京时间计算 |
| `src/styles.css` | 全局视觉、桌面和手机端布局 |

准备事项可在网页上勾选。要修改默认完成状态，在 `checklistGroups` 对应事项上修改 `done`。已保存的个人状态继续以当前浏览器中的记录为准。保留时间轴节点、项目和准备事项的 `id`，以维持已有进度的对应关系。

预算页和每日小计从 `budgetLines` 汇总。更新门票或其他预算时，修改对应条目的 `min`、`max` 和 `status`；实际花费请在网页的「实际消费」中录入，支持 CSV 导出。高铁和住宿金额从各自的价格来源计算。

勾选、备注、时间调整、Citywalk 选择、故宫导览进度、点菜和消费记录按浏览器及网址保存。开发预览与生产预览使用不同端口，各自拥有独立的本地记录。北京餐桌按餐厅同步最终实付，同一家餐厅再次同步会更新原有记录。

[照片来源与授权](photo-credits.md) · [字体授权](public/fonts/OFL-Cormorant-Garamond.txt)

## 环球影城现场助手

通过第二日行程或 `#itinerary/day-02/universal` 打开。七区、项目、来源及规则在 `src/universal.ts`，照片署名在 `src/universal-photos.ts`。营业和提前入园时间由用户根据官方信息填写，未录入时保持待确认。选中的提前开放项目仅代表本人核实的选择，常规开园后请切回常规游玩。融入原有 `beijing-winter-guide-v1` 存档的 `park` 字段保存区域、偏好、时间、标记、手记和个人级别。旧项目沿用 `completed` 中原来的键。

排队手记在 30 分钟后退出排序。停运、跳过、偏好和已体验需手动解除。元旦当天北京时间 16 时起显示取行李提醒，这个时刻只决定何时显示提醒。无自动定位或排队数据接口。

使用 Node 22.12 以上可执行下列规则测试。

```sh
node --experimental-strip-types --test tests/universal.test.mjs
```
