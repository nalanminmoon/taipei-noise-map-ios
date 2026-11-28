# 臺北市噪音管制圖 iOS App（`ios_app`）打包與免費部署說明

已將原本 `android_apk` 專案中的網頁與全部 GeoJSON / 48 頁官方圖冊 PNG 複製並轉換為原生 SwiftUI + `WKWebView` 的 iOS App 專案，位於 `ios_app\`。

## 專案技術架構（對應 Android 版）
- **Android 版**：`WebView` + `WebViewAssetLoader`（`https://appassets.androidplatform.net/assets/www/index.html`）
- **iOS 版**：`WKWebView` + `LocalAssetSchemeHandler`（`WKURLSchemeHandler`，攔截 `noisemap://app/index.html`），直接從 App Bundle 的 `www/` 讀取 `index.html`、`app.js`、`*.geojson` 與 48 頁 PNG 圖資，避開 `file://` 的 CORS 限制。

---

## 方式一：完全免費，在 Windows 上用 GitHub Actions 雲端編譯 `.ipa` + Sideloadly 安裝

適合**沒有 Mac、沒有付費 Apple Developer 帳號（$99/年）**的情況：

1. 在 GitHub 建立一個 **Public（公開）** 儲存庫（公開庫使用 GitHub Actions macOS Runner 完全免費）。
2. 將 `ios_app\` 資料夾內的所有檔案（包含 `.github/workflows/build-ios.yml`）上傳到該儲存庫的 `main` 分支。
3. 到 GitHub 專案的 **Actions** 分頁，等待 `Build Unsigned iOS IPA` 執行完成，下載產出的 `TaipeiNoiseMap-unsigned-ipa` 壓縮檔並解壓出 `TaipeiNoiseMap-unsigned.ipa`。
4. 在 Windows 安裝免費的 **Sideloadly**（或 **AltStore**），用 USB 連接 iPhone，拖入 `.ipa` 並登入你原本的**免費 Apple ID**，即可直接安裝到你的 iPhone！
   > 注意：免費個人 Apple ID 簽章的 App 有效期限為 7 天，到期後重新用 Sideloadly 簽章安裝一次即可。

---

## 方式二：使用 Mac + Xcode 直接編譯實機測試或上架

1. 在 Mac 上雙擊開啟 `ios_app\TaipeiNoiseMap.xcodeproj`。
2. 點選左側專案根目錄 -> `TARGETS` -> `TaipeiNoiseMap` -> **Signing & Capabilities**。
3. 勾選 **Automatically manage signing**，並在 `Team` 選擇你的 Apple ID（免費個人帳號可接 USB 直接裝到自己的手機；付費開發者帳號可選 `Product > Archive` 上傳 TestFlight / App Store）。
4. 若你修改過外部的網頁或圖資，只需重新將內容同步複製到 `ios_app\TaipeiNoiseMap\www\` 即可。
