# Offline tools

[English](https://technology1521.github.io/) · [简体中文](https://technology1521.github.io/zh/) · [MIT license](LICENSE)

A bilingual collection of local-first browser tools and reproducible examples. Each guide starts with a small fictional input you can inspect. The catalogue has no external dependencies, analytics or service worker.

[![Tool illustrations including a record made from Git dates and an event timeline](share/collection.png)](https://technology1521.github.io/)

| Try a tool | Work through an example |
| --- | --- |
| [Commit Vinyl](https://technology1521.github.io/commit-vinyl/) | [A New Year commit and two calendars](https://technology1521.github.io/notes/year-in-git/) |
| [Stream Tape](https://technology1521.github.io/stream-tape/) | [The 820 ms pause](https://technology1521.github.io/notes/sse-timing/) |
| [Hueprint](https://technology1521.github.io/hueprint/) | [Keep a color when changing photos](https://technology1521.github.io/notes/lock-a-color/) |
| [Rowshift](https://technology1521.github.io/rowshift/) | [Compare inventory across two stores](https://technology1521.github.io/notes/compare-csv-by-key/) |
| [Subtitle Loom](https://technology1521.github.io/subtitle-loom/) | [Two lines to correct subtitle drift](https://technology1521.github.io/notes/subtitle-drift/) |
| [Prompt Race](https://technology1521.github.io/prompt-race/) | [Two runs with the same score](https://technology1521.github.io/notes/same-score/) |
| [Shape Merge](https://technology1521.github.io/shape-merge/) | [Optional fields and explicit nulls](https://technology1521.github.io/notes/optional-or-null/) |

## Run the catalogue locally

Open `index.html` or `zh/index.html`. The guides and illustrations work offline. Links to individual projects open their own sites. Download a tool's HTML file before going offline if you want to use it too.

Use Node.js 22 or newer to edit this site. No packages are needed. Update `catalogue.mjs` for a listing, `notes.mjs` for a guide and `build.mjs` for the layout. The art and social cards are static assets.

```sh
node build.mjs
node build.mjs --check
node --test test.mjs
```

The generator writes both languages, canonical links, alternate links and the sitemap. A guide should include a result the reader can verify and a limit of the method.

## 中文说明

浏览器打开 `zh/index.html` 即可离线读案例。各款工具在独立项目中维护，点击「离线 HTML」下载后可以单独运行。所有案例使用模拟数据。反馈时请提供简短的虚构样例、期望结果和实际结果。
