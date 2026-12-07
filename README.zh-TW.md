<!-- source-sha256: 8842e9ea54c99c2b6ad5a5fc03ff37d54feb7c08e00e017b226af7046b0d4bf2 -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

# aGoldenEditor

具有時間軸和匯出佇列的影片編輯器。適用於 Windows 和 Linux。

- **編輯：** 新增影片、圖片和音效（或直接拖放），將它們放在時間軸的列中，分割、修剪、移動、淡入淡出、更改影片片段的大小、位置、顏色和速度，新增標題和彩色背景，錄製旁白，以及撤銷/重做所有操作。專案會儲存為 `.agedit` 檔案，儲存位置由您選擇。
- **匯出：** MP4 (H.264, H.265, AV1)、MKV、WebM、MOV (ProRes)、GIF，或僅音訊 (MP3, WAV, FLAC)，您可以選擇大小、幀率和品質，或縮小到檔案大小。匯出會進入佇列，並由您的電腦上的 **ffmpeg** 進行處理（詳見下方：應用程式可協助您取得它；它使用您的顯示卡視訊編碼器，如果有的話）。
- **✨ 用文字描述編輯**（可選，預設關閉）：使用您自己的 Claude API 金鑰（設定 → Claude），輸入您想要的操作（例如「剪輯 0:10 到 0:15」、「在結尾淡出音樂」），Claude 會進行編輯；一次撤銷即可全部取消。僅傳送時間軸的佈局（影片片段名稱，通常是檔案名稱、時間和設定），永遠不會傳送您的影片或音訊。您需要向 Anthropic 付費。
- **AI 隱藏起來，直到您需要它。** 設定 → **顯示 AI 功能** 預設關閉：直到您開啟它，應用程式中的任何地方都不會顯示任何 AI 相關內容，每個 AI 設定都關閉，並且永遠不會將任何內容傳送到 AI。
- **一開始沒有任何功能開啟。** 設定中的每個開關預設關閉（吸附、草稿、預覽副本、時間軸中的影片片段圖片和音效形狀、記住最近的專案以及其他功能）：開啟您需要的。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. 除了英文以外，所有語言都是使用本地 AI 模型翻譯，然後再進行檢查：可能會有幾行文字仍然是英文，或讀起來略顯生硬。歡迎提供更正 (開啟 issue)。

應用程式會以您裝置的語言開啟（如果有的話），否則則以英文開啟。**Settings → Language** 可以隨時更改語言：這是一個可以摺疊的選單，帶有搜尋框，每種語言都以其自身名稱顯示。所有文字都包含在應用程式本身中 (`web/lang/`)：沒有任何內容是在網路上翻譯或下載的。

## 特別感謝

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人工智慧、測試與想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人工智慧、測試與想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人工智慧、測試與想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人工智慧、測試與想法

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="編輯"></a><br><b>編輯</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="設定 (全部關閉)"></a><br><b>設定 (全部關閉)</b></td></tr>
</table>

<sub>螢幕截圖是使用此程式碼製作的應用程式本身介面（名稱旁邊的小 *Web* 標籤是截圖時所處的預覽模式）。 顯示的路徑是虛構的 (`C:\Users\You\…`)。</sub>

## 初次啟動

您第一次開啟 (以及更新後的一次)，一個簡短的 **開始設定** 會逐一瀏覽每個設定。除非您更改，否則不會有任何變更；**跳過開始設定** 會保持所有設定不變，而「設定 → 開始設定 → **再次執行開始設定**」會再次顯示它。**離開前詢問** (設定，關閉) 會先詢問關閉和退出。

## Install

從 [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases) 下載最新檔案：

- **Windows:** `aGoldenEditor.exe` (無需安裝)。
- **Linux:** `aGoldenEditor.AppImage`：允許它作為程式執行（`chmod +x`），然後啟動它。

應用程式僅在您要求時檢查更新（設定 → 檢查更新），或者如果您開啟該選項，則每次開啟時檢查。找到新版本時，只有在您按下「更新」按鈕時才會安裝，除非您開啟 **立即安裝當我按下檢查更新時**（設定 → 更新，預設關閉）。

.exe 和 AppImage 可以在您放置它們的任何資料夾中執行，並且您可以隨時移動它們：應用程式儲存的內容在其自己的資料夾中（請參閱 [Where it keeps things](#where-it-keeps-things)），永遠不會與其放在一起。

## 它透過網路傳送的內容

本身：什麼都不傳送。 開啟時不會從網路載入任何內容（關閉拼寫檢查）。您的影片、
圖片和聲音永遠不會離開您的電腦。

- **檢查更新**（當您按下時，或每次開啟時如果您開啟該選項）：會向此儲存庫的
  Releases 頁面請求最新版本。
- **✨ 描述編輯**（僅限於您開啟、新增您的金鑰並按下「執行」時）：您的文字和時間軸配置
  （片段名稱，通常是檔案名稱、時間和設定）會使用您的金鑰傳送到 Anthropic 的 API。
- **aGoldenHub 卡片和欄位**（設定 → aGoldenHub）：卡片會顯示其他公開的 aGolden 應用程式，並提供連結至
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在應用程式底部顯示 aGoldenHub 欄位**（預設關閉）會新增一個瀏覽它們的欄位。兩者都是
  純連結：在您點擊其中一個連結之前，不會載入或傳送任何內容。

## 儲存位置

- **Windows:** 應用程式儲存的所有內容都在您 Windows 帳戶中的一個資料夾中，`C:\Users\<you>\aGolden\aGoldenEditor`：
  `Settings`（其設定、如果您啟用它則為最近專案清單、預覽副本、開啟專案的草稿、預覽音量、如果您新增一個則為您的 Claude API 金鑰）、`Files`（您的匯出檔案和配音（`Files\Recordings`），除非您選擇另一個資料夾），以及如果應用程式需要輔助程式，`bin`（每次啟動前都會檢查其
  SHA-256；沒有任何東西從臨時資料夾執行）。只有您的帳戶可以開啟它，因此共享電腦上的每個帳戶都有自己的資料夾。
- **Linux:** 與 Windows 相同，位於 `~/aGolden/aGoldenEditor`。
- **.exe（或 AppImage）可以位於任何資料夾中**，您可以隨時移動它：沒有任何東西依賴於它的位置。它永遠不會
  自行移動。
- **從舊版本升級：** 其設定會從 `%APPDATA%\aGoldenEditor`（Linux `~/.config/aGoldenEditor`）移至此處；
  只有在檢查複製完成後才會移除舊資料夾。舊版本使用的仍然包含檔案的資料夾會繼續使用（沒有任何東西自行移動）。
- **金鑰（您的 Claude API 金鑰）會加密儲存：** 在 Windows 上使用 Windows 對您帳戶的保護（DPAPI），在 Linux 上則儲存在
  系統金鑰環中（沒有金鑰環：僅在應用程式執行期間，因此下次您需要重新輸入）。
  舊版本以純文字儲存的金鑰會在第一次讀取時加密。

**設定 → 變更…** 選擇另一個資料夾；**使用預設值** 返回。當您變更時，應用程式會詢問是否要移動已儲存的內容：只有它在那裡製作的匯出檔案（其匯出清單）會移動；該資料夾中的其他任何內容都保持不變，如果沒有自己的內容，則不會詢問任何問題。設定 → **此應用程式的資料夾** → **開啟** 會顯示應用程式本身的位置。

## 它在您的電腦上寫入的內容

在應用程式執行期間，它大約每秒檢查兩次其自身 `Settings` 資料夾中的兩個小筆記檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式之前留下，或當您選擇其 **強制關閉** 時（開啟的副本會以正常方式退出），以及 `raise.txt`，由 aGoldenHub 在應用程式已經開啟時，當您在那裡點擊該應用程式時留下（它會移到前景）。該應用程式會刪除筆記且不從中讀取任何內容；它在啟動時也會刪除剩餘的筆記。沒有任何資料會上傳到網路。

- 您的專案（`.agedit`），您儲存它們的位置，以及匯出到 C:\Users\<you>\aGolden\aGoldenEditor\Files（Linux：~/aGolden/aGoldenEditor/Files；或您在
  Export 中選擇的資料夾）；
- 您錄製的配音，位於 C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings；
- 在其 `Settings` 資料夾中：其設定、如果您使用「選擇檔案…」選擇了 ffmpeg 的位置、最近專案的清單（僅在您開啟 **記住我的最近專案** 時；✕ 可以移除其中一個）、無法直接播放的影片的較輕量預覽副本（僅在您開啟時），以及開啟專案的草稿（每 20 秒一次，僅在您開啟時，或在您選擇「另存為草稿」再關閉時）。

## ffmpeg

該應用程式使用 **ffmpeg** 來新增您的影片、圖片和聲音、預覽副本以及所有匯出內容，但並未隨附：您需要自行從其製作人處取得，並遵循其授權 (GNU GPL)。

- **Windows:** **設定 → 工具 → 取得它**。只有在按下此按鈕後，並且在您指定檔案名稱、大小和來源後，它才會從 [BtbN 的 FFmpeg 建置](https://github.com/BtbN/FFmpeg-Builds) (GitHub；該頁面顯示每個建置的製作方式和來源) 下載最新的穩定 ffmpeg 建置，並根據 GitHub 提供的 SHA-256 檢查碼驗證該檔案，然後將 `ffmpeg.exe` 和 `ffprobe.exe` (連同建置的授權) 解壓縮到應用程式自己的資料夾中。不會在 Windows 上安裝任何內容。解壓縮使用 Windows 內建的 `tar.exe` (位於 `System32`)；如果失敗，則會嘗試 Windows PowerShell 的 `Expand-Archive`。兩者都是 Windows 的一部分，隱藏執行，且不會透過網路傳送任何其他內容。如果兩者都無法運作，訊息會顯示每個程式的回應以及下載檔案的儲存位置，以便您可以自行解壓縮並使用 **選擇檔案…** (目前此訊息僅為英文)。
- 從 **取得它** 取得的 ffmpeg 會儲存在一個資料夾中，即 `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`)。其他 aGolden 應用程式使用相同的資料夾，因此您在其中一個應用程式中取得的 ffmpeg 會被其他應用程式找到：只需取得一次。它會先搜尋此資料夾，然後搜尋您選擇的檔案、標準安裝資料夾和 PATH。
- **已經有 ffmpeg 了嗎？** 該應用程式也會在標準安裝資料夾、winget、Chocolatey 和 Scoop 的資料夾以及您的 PATH 中尋找它。或者，您可以按下 **選擇檔案…** (設定 → 工具) 來指向您的副本 (僅在此裝置上記憶；**忘記我的選擇** 會取消它)。它永遠不會搜尋其他應用程式的資料夾。
- **Linux:** 使用您的系統套件管理器安裝它 (例如 `sudo apt install ffmpeg`)。

在 ffmpeg 出現之前，應用程式會提示您 (新增檔案和匯出需要它)。

## 彈出視窗和命令視窗

每個問題和訊息都是應用程式自己的彈出視窗，具有其獨特的外觀。 命令視窗僅在兩種情況下顯示，並且應用程式內彈出視窗會先告知其作用：在更新安裝時（**更新至 v…**、**強制更新** 或 **按下「檢查更新」時立即安裝**：Windows 自身的命令提示字元會等待應用程式關閉，將新版本置換舊 .exe，重新開啟應用程式並自行關閉），以及在「危險區域」中執行 **重置應用程式** / **解除安裝**（它會在應用程式關閉後完成任務）。

**強制關閉**（當您開啟第二個副本時，而第一個副本已開啟時提供）：如果開啟的副本以系統管理員身分執行，且 Windows 拒絕關閉它，則會出現彈出視窗告知您並先詢問。 只有在按下 **是** 之後，應用程式才會一次性啟動 Windows PowerShell，且不顯示視窗，以向 Windows 請求系統管理員權限（Windows 會顯示其自身的提示），然後關閉該副本；不會執行任何其他操作。 **否** 會保持所有內容不變。

**確認退出…?** 提示（當 **退出前詢問** 已開啟時）有一個 **不再詢問** 核取方塊：勾選它並按下 **退出** 會關閉 **退出前詢問**，而「設定」則會將其重新開啟。 沒有其他彈出視窗具有此核取方塊；「危險區域」以及任何移動或刪除檔案的動作都會每次詢問。

## 親自驗證

- **程式碼：** 應用程式執行的所有內容都位於此儲存庫中 (`desktop/` 和 `web/`)。
- **由 GitHub 建置：** 每個版本都是由 GitHub Actions 從此程式碼 ([`.github/workflows/build.yml`](.github/workflows/build.yml)) 建置而成，在 GitHub 自己的機器上 (Windows 和 Linux)；沒有任何手動上傳。每個版本都會命名提交並連結到確切的建置。
- **簽署證明：** GitHub 會簽署記錄，指出哪個建置產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 和 VirusTotal：** 每次發布都會列出每個文件的 SHA-256 雜湊值，並鏈接到 VirusTotal 掃描結果（約 70 個防毒引擎）。
- **沒有日誌伺服器：** 此應用程式沒有用於發送日誌或報告的地址。
- **自行構建：** 分支此倉庫並運行 *構建應用程式* 工作流程，或在您的電腦上（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除它

> ⚠️ **重置應用程式** 和 **解除安裝** 無法撤銷：它們會刪除其設定、最近專案清單、專案草稿和您的 Claude API 金鑰（您的專案檔案會保留在您儲存的位置）。**您儲存的檔案會保留**，除非您勾選下方方塊。

**從應用程式中：** 設定 → **危險區域**（深紅色，摺疊直到您開啟它）。按一下按鈕 3 次，然後應用程式會再次詢問並顯示哪些內容會被刪除以及哪些內容會保留；除非您說「是」，否則不會發生任何情況。

- **重置應用程式** 會清空其 `Settings` 資料夾並重新開啟它。
- **解除安裝** 會移除其 `Settings` 和 `bin`、其捷徑以及與 Windows 一起啟動（Linux：登入時），然後告訴您
  `.exe` 檔案的位置（它也只會在位於應用程式資料夾內時才被刪除；否則請自行刪除）。
  **匯出和旁白會保留**，除非您勾選 **同時刪除我儲存的檔案（N 個檔案，X MB）**（預設未勾選）。您自己選擇的資料夾永遠會保留。只有在其中沒有留下任何內容時，應用程式的資料夾才會被刪除。

**手動移除：**

**Windows：** 關閉它（包括從系統匣），然後刪除您放置的 `aGoldenEditor.exe`，然後刪除 `C:\Users\<you>\aGolden\aGoldenEditor`
（其 `Files` 資料夾包含您儲存的內容：如果您想要保留，請保留它）。如果您開啟了 *與 Windows 一起啟動*，請先關閉它。您透過 *取得它* 獲得的工具位於 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 應用程式也使用它們：只有在沒有任何應用程式需要它們時才刪除它）。

**Linux：** 關閉它（包括從系統匣），然後刪除 `aGoldenEditor.AppImage`，然後刪除 `~/aGolden/aGoldenEditor`。如果您開啟了 *登入時啟動*，
請先關閉它（或刪除其位於 `~/.config/autostart` 中的檔案）。儲存在您的系統金鑰環中的金鑰會保留在那裡，直到您使用桌面金鑰環應用程式移除它。工具位於 `~/.local/share/aGolden tools`。

## 更新內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。

## Licence

MIT，請參閱 [LICENSE](LICENSE)。它使用的免費工具有自己的授權（請參閱上方）。一個愛好專案，按原樣提供，不提供任何保證。
