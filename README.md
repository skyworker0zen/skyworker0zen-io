# 客製化照片拼圖｜官方介紹頁

這是一個純靜態商品介紹頁面，透過 GitHub Pages 部署於：
https://skyworker0zen.github.io/skyworker0zen-io/

## 檔案結構

```text
.
├── index.html          # 頁面內容與 SEO / 社群分享標籤
├── css/
│   └── styles.css      # 配色變數、排版樣式與 RWD
├── js/
│   └── main.js         # 賣場連結設定、FAQ 展開、燈箱預覽與捲動淡入
└── images/
    ├── hero.jpg        # 首屏成品實拍圖（1200×1600）
    └── guide.jpg       # 製作流程圖解海報（864×1152）
```

## 日常維護方式

- **更換賣場連結**：修改 `js/main.js` 最上方的 `MALL_URL`（建議同步更新 `index.html` 中 5 個 `data-buy-link` 的預設 `href`，兼顧 SEO 與無 JS 環境）。
- **更換商品圖片**：直接覆蓋 `images/hero.jpg` 或 `images/guide.jpg`；若尺寸比例不同，請同步調整 `index.html` 對應 `<img>` 的 `width` 與 `height`。
- **調整配色或字體**：修改 `css/styles.css` 最上方的 `:root` 變數區。
- **修改文案或 FAQ**：直接編輯 `index.html` 對應區塊即可，不需重新打包或編譯。
