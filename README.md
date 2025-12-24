# B2B Order Working View

這是一個使用 React + TypeScript + Vite 建置的專案。

## 專案設定與安裝

### 1. 安裝依賴
請確保您已經安裝 Node.js environment。
在專案根目錄執行以下指令來安裝所有必要的套件：

```bash
npm install
```

### 2. 開發模式
啟動本地開發伺服器：

```bash
npm run dev
```

### 3. 建置專案
編譯生產環境版本：

```bash
npm run build
```

## GitHub Action 自動部署

本專案已設定 GitHub Action，當程式碼推送到 `main` 或 `master` 分支時，會自動執行建置並部署到 GitHub Pages。

### 設定步驟：
1. 確保 repository setting 中的 Pages 選項，Source 設定為 `gh-pages` branch。
2. 推送程式碼到 GitHub。
3. 等待 Action 執行完成。

## 專案結構
- `.github/workflows`: CI/CD 設定檔
- `src`: 原始程式碼
- `dist`: 建置輸出目錄 (由 build 產生)

## 注意事項
- 請勿將敏感資訊 (如 API Key) 直接寫入程式碼或是 commit 上去，請使用環境變數或 Secret。
- `.gitignore` 已設定排除 `node_modules`, `dist`, `.env` 等檔案。
