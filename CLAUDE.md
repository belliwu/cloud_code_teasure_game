# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 專案簡介

互動式寶藏盒遊戲（Interactive Treasure Box Game）：React + TypeScript + Vite 前端，搭配 Express + SQLite 後端。玩家點擊 3 個盒子尋找寶藏，找到寶藏得 $100，找到骷髏頭扣 $50。支援訪客模式與登入後儲存分數。

## 常用指令

```bash
npm install          # 安裝依賴
npm run dev          # 同時啟動前端 (port 3000) 與後端 (port 3001)
npm run dev:client   # 僅啟動 Vite 前端
npm run dev:server   # 僅啟動 Express 後端（nodemon）
npm run build        # 建置至 build/ 資料夾
```

無測試框架配置。

## 架構概覽

### 全端架構

這是前後端分離的全端應用：

- **前端**：Vite dev server（port 3000），所有 `/api/*` 請求透過 proxy 轉發至後端
- **後端**：Express server（port 3001），使用 Node.js 內建 SQLite（`node:sqlite`）
- **資料庫**：`database.sqlite`（根目錄，執行時自動建立）
- **開發啟動**：`concurrently` 同時跑 `vite` 和 `nodemon server/index.js`

### 核心遊戲邏輯（`src/App.tsx`）

整個遊戲邏輯集中在 `App.tsx`：

- **狀態**：`Box[]` 陣列（3 個盒子，各有 `id`、`isOpen`、`hasTreasure`）
- **初始化**：每局隨機決定哪個盒子藏有寶藏
- **計分**：找寶藏 +$100，骷髏頭 -$50，結果為 win/tie/loss
- **動畫**：Framer Motion（`motion`）做翻轉（`rotateY`）與彈跳效果
- **音效**：成功開箱播 `chest_open.mp3`，骷髏頭播 `chest_open_with_evil_laugh.mp3`
- **分數儲存**：`gameEnded` 觸發 `useEffect`，若已登入則呼叫 `scoresApi.save()`

### 認證系統

- **`src/context/AuthContext.tsx`**：全域 auth state，`login`/`logout` 操作 `localStorage`（`auth_token`、`auth_username`）
- **`src/components/AuthDialog.tsx`**：登入/註冊 Dialog（Radix UI Tabs）
- **`src/lib/api.ts`**：`authApi`（signup/signin）、`scoresApi`（save/getHistory）
- **後端**：JWT（7 天效期）、bcrypt 雜湊密碼，`JWT_SECRET` 可由環境變數設定

### 後端 API

| 路由 | 說明 |
|------|------|
| `POST /api/auth/signup` | 註冊（username ≥ 3 字元，password ≥ 6 字元） |
| `POST /api/auth/signin` | 登入，回傳 JWT token |
| `POST /api/scores` | 儲存分數（需 Bearer token） |
| `GET  /api/scores` | 取得歷史分數（需 Bearer token） |
| `GET  /api/health` | 健康檢查 |

### 資源路徑

- 圖片：`src/assets/`（`key.png`、`treasure_closed.png`、`treasure_opened.png`、`treasure_opened_skeleton.png`）
- 音效：`src/audios/`（`chest_open.mp3`、`chest_open_with_evil_laugh.mp3`）

### UI 元件

`src/components/ui/` 包含 30+ 個 Radix UI 封裝元件（shadcn/ui 風格），供擴充使用。

### 樣式系統

- `src/styles/globals.css`：Tailwind CSS 變數（oklch 色彩空間、淺色/深色主題）
- `src/index.css`：主要全域樣式
- `@` alias 對應 `./src`（vite.config.ts 設定）

## 部署

- **Vercel**：`npm run build` 後部署 `build/` 資料夾（純前端，後端需另外部署）
- **GitHub Pages**：參考 `README.md` 中的 `gh-pages` 流程
