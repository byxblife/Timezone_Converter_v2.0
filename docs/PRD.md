# Product Requirements Document

## 2026-01-16 功能：Timezone Converter MVP (雙向時區轉換)
> 狀態：已確認 | 優先級：高

### 核心規格摘要

#### 背景與目的 (Context)
這是一個輕量級、純前端的瀏覽器工具，旨在解決使用者需要快速在「台灣標準時間 (UTC+8)」與「全球特定時區」之間進行手動雙向轉換的需求。設計重點在於快速手動操作，不需後端服務，且 MVP 版本暫不支援 DST (日光節約時間)。

#### 使用者故事 (User Stories)
1.  **作為一般使用者**，我想要將「特定時區」的日期與時間轉換為「台灣時間」，以便知道對應的本地時間。
2.  **作為一般使用者**，我想要將「台灣時間」轉換為「目標時區」的日期與時間，以便安排跨國會議或活動。
3.  **作為使用者**，我希望在資料輸入不完整時收到提示，以免進行錯誤的轉換。

#### 功能需求 (Functional Requirements)
1.  **雙向轉換 (Bi-directional Conversion)**
    *   **Block A → Block B**: 將 Block A 選定的時區時間轉換為 Block B (台灣時間)。
    *   **Block B → Block A**: 將 Block B (台灣時間) 轉換為 Block A 顯示的目標時區時間。
2.  **手動觸發 (Manual Triggers)**
    *   轉換僅在點擊按鈕時發生 (無自動同步)。
    *   按鈕 A: "Convert → Taiwan"
    *   按鈕 B: "Convert → Target"
3.  **欄位同步 (Field Synchronization)**
    *   轉換後，系統需更新對應 Block 的日期、時間與時區下拉選單。
4.  **錯誤處理 (Error Handling)**
    *   若日期或時間欄位為空，顯示 Alert：「請完整輸入日期與時間」。
    *   若時區解析失敗，預設 Offset 為 0。
5.  **不支援 DST (No DST)**
    *   MVP 版本僅使用固定的 UTC Offset (如 PRD 列表所示)。

#### UI/UX 視覺與互動規範 (UI/UX Design Requirements)
1.  **視覺風格 (Visual Style): Glassmorphism (毛玻璃特效)**
    *   **核心特徵**: 使用半透明背景 (Translucency) 搭配背景模糊 (Backdrop Blur) 效果，創造層次感與現代感。
    *   **背景 (Background)**: 採用 **冷色調漸層 (藍、綠、紫)**，僅分布於畫面中央，保留上下留白 (呼吸空間)，營造輕盈且不壓迫的視覺感受。不再使用全版背景圖。
    *   **配色與質感**: 介面應呈現輕盈、通透的質感。建議使用柔和的淺色系或漸層背景，搭配白色的半透明卡片。
    *   **參考素材**: 請參閱 `assets/` 資料夾中的參考圖 (如 `Glassmorphism_001.jpg`, `Glassmorphism_004.jpg` 等) 作為設計靈感。
2.  **易讀性 (Readability)**
    *   雖然使用毛玻璃風格，仍須確保文字內容清晰可讀。
    *   輸入框與按鈕應有明顯的視覺回饋 (Hover/Active states)。

#### 驗收標準 (Acceptance Criteria)
1.  **A → Taiwan 轉換準確性**: 輸入 Block A 資料並點擊轉換後，Block B 顯示正確的計算結果。
2.  **Taiwan → Target 轉換準確性**: 輸入 Block B 資料並點擊轉換後，Block A 顯示正確的計算結果。
3.  **手動觸發機制**: 更改輸入欄位時不會自動觸發轉換，必須點擊按鈕。
4.  **輸入驗證**: 缺少日期或時間時，必須跳出警告視窗且不執行計算。
5.  **格式支援**: 系統能正確解析 `UTC±HH:MM` 格式的時區選單值。

### 備註
*   此功能基於 `inputs/timezone_converter_prd_2025_12_03.md` 整理而來。
*   此為純靜態 HTML/JS 實作，無後端需求。
