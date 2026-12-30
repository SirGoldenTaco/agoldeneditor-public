<!-- source-sha256: ff799a16a81ad660de3dafcbeb02dd51c2b829343f9622688b8663d67726371f -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenEditor" width="100%"></p>

# aGoldenEditor

一款具備時間軸與匯出佇列的影片編輯器。適用於 Windows 與 Linux。

- **影片優先：** 在電腦上，影片會佔滿整個畫面，按鈕疊在影片上方，您的媒體檔案以一條膠片帶的形式顯示在下方（附有搜尋框），接著是時間軸；片段（或專案）的設定會開啟在影片上方。若視窗較窄，則維持堆疊式頁面佈局。
- **編輯：** 新增影片、圖片和音訊（或直接拖曳放入），將它們放置在時間軸的軌道上，進行分割、修剪、移動、淡入淡出、調整片段的尺寸、位置、顏色和速度，新增標題和彩色背景，錄製旁白，並可對所有操作進行復原 / 重做。專案會儲存為 `.agedit` 檔案，位置由您決定。
- **轉場與特效：** 溶解、黑場過渡、從右側或左側滑入；**模糊區域**（如臉部、姓名、車牌號碼）、**綠幕**，以及短片段的**倒放**。預覽與匯出的效果相同。
- **裁切**（在「分割」旁邊，或按 **R**）：畫出畫面中要保留的部分，或選擇一個形狀。保留的部分還可以在片段中從起點移動到終點，以跟隨某人。
- **同時開啟多個專案**：每個專案在頂端列中都有自己的分頁（**Ctrl+T** 新增，最多十二個），復原和預覽各自獨立。所有匯出共用一個佇列。
- **音訊：** 音量可隨片段變化；**低於其他音訊** 會在另一軌道有聲音時，將該音訊片段的音量降低 6、12 或 18 dB；**移除靜音** 會先顯示哪些部分會被移除（以紅色標示），並提供三種設定供您嘗試，之後才會實際變更。
- **匯出：** MP4 (H.264, H.265, AV1)、MKV、WebM、MOV (ProRes)、GIF，或僅音訊 (MP3, WAV, FLAC)，可選擇您指定的尺寸、幀率和品質，或縮減至特定檔案大小。**預設值**（YouTube 1080p 和 4K、Discord 10 MB、小檔案、GIF、僅音訊、主檔，以及您自訂的），並顯示您影片的一幀畫面及預估檔案大小。匯出任務會進入佇列，並由您的電腦透過 **ffmpeg** 處理（見下文：應用程式會協助您取得 ffmpeg；若有圖形卡，會使用其影片編碼器）。若時間軸上的片段過多，無法一次匯出：應用程式會建議您使用 In 和 Out 分段匯出。
- **✨ 描述編輯**（選填，預設關閉：設定 → AI/網路 預設為關閉）：輸入您想要的內容（例如「剪輯 0:10 到 0:15」、「結尾音樂淡出」），您選擇的 AI 會執行這些編輯；只需一次復原即可撤銷所有變更。僅傳送時間軸的佈局資訊（片段名稱，通常是檔案名稱、時間和設定），絕不傳送您的影片或音訊。由誰回應由您決定：**Claude**（使用您自己的金鑰，`api.anthropic.com`）、**OpenRouter**（使用您自己的金鑰，`openrouter.ai`；免費模型由可能保留您發送內容的供應商運行，卡片上會如此說明）、**其他服務**（您輸入的任何 OpenAI 相容位址和金鑰）或**本機**（Ollama 位於 `127.0.0.1:11434`：任何資料都不會離開您的電腦）。勾選多個選項後，每次點擊 ✨ 都會詢問本次由哪一個服務回應。
- **AI 預設為關閉，網路預設為關閉。** 直到您在 設定 → AI/網路 中選擇一個 AI 之前，應用程式任何地方都不會顯示 ✨ 欄，且絕不會向 AI 發送任何資料。當**網路**關閉時，應用程式中除更新檢查（各有其獨立開關）外，不會有任何內容連線到網路。
- **備份（選填，預設關閉）：** 位於 設定 旁邊的儲存圖示。將此應用程式的設定複製到您指定的位置：資料夾（OneDrive、Google Drive 和 Dropbox 資料夾也可用）、USB 隨身碟，或 WebDAV / Nextcloud（您輸入的位址，僅在網路開啟時有效）。您的金鑰僅在您使用密碼鎖定備份時（AES-256-GCM）才會包含在副本中。**比較** 會顯示備份副本將帶來的變更，而**還原** 則會恢復設定。
- **設定 → 記錄：** 應用程式僅在本機保留一份簡短的錯誤清單（`Settings\logs\errors.txt`，最大 512 KB）；不會發送任何資料。**匯出我的記錄** 會儲存一份副本，其中包含您的使用者名稱、此電腦的名稱、您的主資料夾，並移除電子郵件和網路位址及金鑰，且在儲存前會先顯示內容。
- **與其他 aGolden 應用程式外觀一致：** 頂排為分頁，右側為 設定。在寬視窗中，設定呈現為面板：每個群組為一張卡片，排列成 2 或 3 欄，頂部有一個搜尋框（也可找到近似匹配），底部橫跨 更新 和 危險區域。大文字（150%、200%）會被視為較窄的視窗，且在觸控螢幕上，您可以向左或向右滑動以切換分頁。
- **初始狀態下沒有任何功能開啟。** 設定中的所有開關預設為關閉（對齊、草稿、預覽副本、時間軸中的片段圖片和音訊波形、記住最近專案、備份，以及其他功能）：請開啟您需要的功能。

## 語言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、簡體中文 和 繁體中文。除 English 外的所有語言均由本地 AI 模型翻譯並經過檢查：少數行可能仍保留為 English 或讀起來略顯生硬。歡迎提出修正（開啟一個 issue）。

應用程式會以裝置的語言開啟（若該語言受支援），否則則以英文開啟。**設定 → 語言** 隨時可變更：這是一個可摺疊的選單，內含搜尋框，每種語言皆以其自身名稱顯示。所有文字皆位於應用程式內部（`web/lang/`）：不會進行線上翻譯，也不會下載任何內容。

## 特別感謝

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley))：人類大腦，測試與點子
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto))：人類大腦，測試與點子
- **licorecoil** ([@licorecoil](https://github.com/licorecoil))：人類大腦，測試與點子
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo))：人類大腦，測試與點子

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="編輯"></a><br><b>編輯</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="設定 （全部關閉）"></a><br><b>設定 （全部關閉）</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-crop-dark.png"><img src="docs/screenshots/editor-crop-dark.png" width="420" alt="裁切"></a><br><b>裁切</b></td></tr>
</table>

<sub>截圖為使用此程式碼建立的應用程式自身介面（名稱旁邊的小型 *Web* 標籤為拍攝時所使用的預覽模式）。顯示的路徑為虛構內容（`C:\Users\You\…`）。</sub>

## 首次啟動

第一次開啟時（以及更新後一次），簡短的 **Start setup** 會帶您走過所有設定：一條可跳轉的步驟路徑，每個步驟的設定以大型卡片呈現，顯示您所做的變更，並隨時可見 **Undo**、返回和下一步。除非您進行變更，否則不會有任何改變；**Skip the start setup** 會保持所有設定不變，而 Settings → Start setup → **Run the start setup again** 可再次顯示它。如果這台電腦上的其他 aGolden 應用程式已儲存其選擇，設定可將其主題、語言、aGoldenHub 列和 Window 開關帶入（預設為關閉；僅讀取這些應用程式在本機上的資料夾）。**Ask before quitting**（Settings，關閉）會讓 X 和 Quit 先詢問。

## 安裝

從 [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases) 下載最新的檔案：

- **Windows:** `aGoldenEditor.exe`（無需安裝）。
- **Linux:** `aGoldenEditor.AppImage`：允許其作為程式執行（`chmod +x`），然後啟動它。

應用程式僅在您要求時（設定 → 檢查更新）或每次開啟時（若開啟該選項）才會檢查更新。找到的新版本僅在您按下「更新」時才會安裝，除非您開啟 **按下「檢查更新」時立即安裝**（設定 → 更新，預設為關閉）。

.exe 和 AppImage 可從您放置它們的任何資料夾執行，且您可以隨時移動它們：應用程式保留的內容位於其自身的資料夾中（請參閱 [它存放內容的位置](#where-it-keeps-things)），絕不會放在旁邊。

## 它透過網路傳送什麼

本身：什麼都沒有。開啟時不會從網路載入任何內容（拼字檢查器已關閉）。您的影片、
圖片和音訊永遠不會離開您的電腦。

**設定 → AI/Internet → Internet** 啟動後：當它關閉時，應用程式中除了 **Check for
updates**（它在 Updates 下有獨立的開關）之外，沒有任何內容會連線到網路。先關閉它可以查看哪些功能會停止。

- **Check for updates**（當您按下它，或如果您開啟該選項，每次開啟時都會執行）：向此儲存庫的
  Releases 頁面查詢最新版本。
- **✨ Describe an edit**（僅當您選擇 AI、加入其金鑰並按下 Do it 時）：您的文字和時間軸的佈局
  （片段名稱、通常是檔案名稱、時間和設定）會傳送給您選擇的 AI：`api.anthropic.com` (Claude)、`openrouter.ai` (OpenRouter)、您輸入的地址（Other service），或此電腦以外的任何地方（On this PC, `127.0.0.1:11434`）。**Test** 和 **Refresh** 會向該服務請求其模型列表。
- **Backup to WebDAV / Nextcloud**（僅當您加入該位置且 Internet 開啟時）：設定副本會傳送給您輸入的地址，並附上您提供的使用者名稱和應用程式密碼。
- **Get it**（設定 → 工具，僅在 Internet 開啟時，當您按下它並說「是」時）：向 ffmpeg 的 GitHub release 頁面
  查詢最新的建置版本，然後下載該單一檔案（請參見 [ffmpeg](#ffmpeg)）。
- **The aGoldenHub card and bar**（設定 → aGoldenHub）：卡片會顯示其他公開的 aGolden 應用程式之一，並附有一個連結到
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**Show the aGoldenHub bar at the bottom of the app**（預設為關閉）會新增一個可以瀏覽這些應用程式的列。兩者都是
  純連結：在點擊其中一個之前，不會載入或傳送任何內容。

## 資料存放位置

- **Windows:** 應用程式儲存的所有內容都位於您 Windows 帳戶中的單一資料夾：`C:\Users\<you>\aGolden\aGoldenEditor`：
  `Settings`（其設定、您自訂的匯出預設值、若開啟則包含最近專案清單、預覽副本、開啟專案的草稿、預覽音量、若新增則包含加密的 AI 金鑰，以及包含其自身錯誤的 `logs`）、`Backups`（僅在開啟時由備份功能建立的副本）、`Files`（您的匯出檔案與配音檔案（`Files\Recordings`），除非您選擇其他資料夾），以及若應用程式需要輔助程式，則為 `bin`（每次啟動前都會針對其 SHA-256 進行驗證；不會從暫存資料夾執行任何內容）。只有您的帳戶可以開啟它，因此共用電腦上的每個帳戶都有各自的資料夾。
- **Linux:** 相同，位於 `~/aGolden/aGoldenEditor`。
- **.exe（或 AppImage）可以放在任何資料夾**，您可以隨時移動它：沒有任何內容依賴其位置。它不會自行移動。設定 → **應用程式位置** 會顯示它：**顯示** 會開啟其資料夾，**移動…** 會將其複製到您選擇的資料夾，將「隨 Windows 啟動」及其捷徑移動到新檔案，從那裡重新啟動並刪除舊檔案。
- **來自較早版本：** 其設定會從 `%APPDATA%\aGoldenEditor`（Linux 為 `~/.config/aGoldenEditor`）一次性移動到此處；只有在複製經過檢查後，才會移除舊資料夾。較早版本使用且仍包含檔案的檔案資料夾會繼續使用（沒有任何內容會自行移動）。在較早版本中新增的 Claude 金鑰會被保留：在 設定 → AI/網路 中選擇 Claude 即可使用它。
- **金鑰與密碼（您的 AI 金鑰，以及 WebDAV 和備份密碼）會加密儲存：** 在 Windows 上使用 Windows 針對您帳戶的自身保護（DPAPI），在 Linux 上使用系統金鑰環（若無金鑰環：僅在應用程式運行期間，因此下次您需要再次輸入）。較早版本以純文字儲存的金鑰會在首次讀取時被加密。

**設定 → 檔案儲存位置 → 變更…** 可選擇其他資料夾；**使用預設值** 會返回。當您變更時，應用程式會詢問是否要移動已儲存的內容：只有它在那裡建立的匯出檔案（其匯出清單）會移動；該資料夾中的其他任何內容都會保留，且如果沒有其自身的內容，則不會詢問。設定 → **此應用程式的資料夾** → **開啟** 會開啟 `C:\Users\<you>\aGolden\aGoldenEditor`。

## 它在您的電腦上寫入的內容

當應用程式執行時，它大約每秒檢查兩次其自身 `Settings` 資料夾中的兩個小型備註檔案：`quit.txt` 是由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式前留下的，或是當您選擇此應用程式的第二個副本的 **Force close** 時留下的（已開啟的副本則會以正常方式結束），以及 `raise.txt` 是由 aGoldenHub 在您點擊該應用程式（當它已開啟時）留下的（它會切換到前景）。應用程式會刪除備註且不會從中讀取任何內容；它也會在啟動時刪除殘留的備註。沒有任何內容會上傳到網路。

- 您的專案（`.agedit`），位於您儲存它們的位置，以及匯出檔案位於 C:\Users\<you>\aGolden\aGoldenEditor\Files（Linux: ~/aGolden/aGoldenEditor/Files；或您在
  匯出 中選擇的資料夾）；
- 您錄製的配音，位於 C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings；
- 在其 `Settings` 資料夾中：其設定、如果您透過 Choose a file… 選擇了 ffmpeg 的位置、最近專案清單（僅當您開啟 **Remember my recent
  projects** 時；✕ 可移除其中一項）、無法直接播放的影片的輕量預覽副本（僅當您開啟該功能時）、開啟專案的草稿（僅當您開啟該功能時，每 20
  秒一次，或當您在關閉前選擇 Save as draft 時）、您自己的匯出預設值、您的 AI 金鑰
  （僅當您添加任何金鑰時，已加密）、其錯誤清單（`logs\errors.txt`，最多 512 KB，保留一個較舊的檔案；Reset 會清空它），
  以及 `look.json`（其主題、語言、aGoldenHub 列和 Window 開關，以便另一個 aGolden 應用程式的啟動設定可以提供它們）；
- Backup 的副本，僅當您開啟 Backup 時：位於 `C:\Users\<you>\aGolden\aGoldenEditor\Backups`（Linux
  `~/aGolden/aGoldenEditor/Backups`）以及您選擇的位置；
- 當匯出非常長的時間軸時，其過濾器清單位於匯出自身暫存資料夾中的檔案中。

## ffmpeg

此應用程式使用 **ffmpeg** 來新增您的影片、圖片和聲音、預覽副本以及所有匯出，但並未隨附：您需自行從其開發者處取得，並遵循其自身的
授權條款（GNU GPL）。

- **Windows：** **設定 → 工具 → 取得**（需要在：設定 → AI/網際網路 開啟**網際網路**，預設為關閉）。僅當您按下此按鈕，且在確認檔案名稱、大小及來源後，才會從 [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  （GitHub；該頁面顯示每個版本的建置方式及來源）下載最新的穩定版 ffmpeg 建置版本，並針對 GitHub 為該檔案提供的 SHA-256 校驗值進行驗證，然後將 `ffmpeg.exe` 和 `ffprobe.exe`（附帶建置版本的授權條款）解壓縮至應用程式自身的
  資料夾。中斷的下載會被拒絕，且不會留下任何未完全解壓縮的內容。Windows 中不會安裝任何東西。解壓縮使用 Windows 自帶的 `tar.exe`（位於 `System32`）；若失敗，則嘗試使用 Windows
  PowerShell 的 `Expand-Archive`。兩者均為 Windows 的一部分，在背景執行，且不會透過網際網路傳送任何額外內容。若兩者皆無法運作，訊息將說明各自的回應內容以及下載檔案的儲存位置，以便您
  自行解壓縮並使用 **選擇檔案…**（該訊息目前僅提供英文版本）。
- 透過 **取得** 獲得的 ffmpeg 會儲存在單一資料夾中：`%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 應用程式使用相同的資料夾，因此在其中一個應用程式中取得的 ffmpeg 可被其他應用程式找到：只需取得一次。您透過 **選擇檔案…** 選擇的檔案優先級最高，其次是此資料夾、常見的安裝資料夾以及 PATH。
- **已有 ffmpeg？** 應用程式也會在其常見安裝資料夾、winget、Chocolatey 和
  Scoop 的資料夾中，以及您的 PATH 上找到它。或者按下 **選擇檔案…**（設定 → 工具）以指向您的副本（僅在此裝置上記住；**忘記我的選擇** 可取消此設定）。它絕不會在其他應用程式自身的資料夾中搜尋。
- **Linux：** 使用您的系統套件管理器安裝（例如 `sudo apt install ffmpeg`）。

在 ffmpeg 就緒之前，應用程式會如此提示（新增檔案和匯出需要它）。

## 彈出視窗與指令視窗

每個問題與訊息都是應用程式本身的彈出視窗，具有其獨特外觀。指令視窗僅在兩種情況下顯示，且應用程式內的彈出視窗會先說明其用途：當更新正在安裝時（**Update to v…**、**Force update**，或**Install right away when I press Check for updates**：Windows 自有的命令提示字元會等待應用程式關閉，將新版本取代舊的 .exe，重新開啟應用程式並自行關閉），以及在危險區域中的 **Reset the app** / **Uninstall**（在應用程式關閉後完成作業）。

**Force close**（當已開啟一份副本時再開啟第二份副本時提供）：如果已開啟的副本以管理員身份執行且 Windows 拒絕關閉它，彈出視窗會說明此情況並先詢問。只有在按下 **Yes** 後，應用程式才會啟動一次 Windows PowerShell（無視窗），向 Windows 請求管理員權限（Windows 會顯示其自身的詢問）並關閉該副本；不會執行任何其他操作。**No** 則保持現狀。

**Quit …?** 詢問（在 **Ask before quitting** 開啟時顯示）有一個 **Don't ask again** 方框：勾選它並按下 **Quit** 會關閉 **Ask before quitting**，而設定會將其重新開啟。其他彈出視窗沒有此方框；危險區域以及任何移動或刪除檔案的操作都會每次詢問。

## 自行驗證

- **程式碼：** 應用程式執行的所有內容都在此儲存庫中（`desktop/` 和 `web/`）。
- **由 GitHub 建置：** 每個版本都是由 GitHub Actions 根據此程式碼（[`​.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的機器上（Windows 和 Linux）建置而成；沒有手動上傳任何內容。每個版本都會標註 commit 並連結到確切的建置。
- **簽名證明：** GitHub 會為每個檔案的建置來源簽發記錄。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 與 VirusTotal：** 每個版本都會列出每個檔案的 SHA-256，並連結其 VirusTotal 掃描結果（約 70 個防毒引擎）。
- **無日誌伺服器：** 此應用程式沒有用於傳送日誌或報告的地址。其自身的錯誤清單會保留在此電腦上（設定 → Logs）。
- **自行建置：** fork 此儲存庫並執行 *Build apps* 工作流程，或在您的電腦上執行（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除

> ⚠️ **重設應用程式** 與 **解除安裝** 無法復原：它們會刪除設定、最近專案清單、專案草稿、您的匯出預設值、錯誤清單以及您的 AI 金鑰（您的專案檔案會保留在您儲存的位置，`Backups` 中的備份副本也會保留）。**您儲存的檔案會保留**，除非您勾選下方的方框。

**從應用程式：** 設定 → **危險區域**（深紅色，預設摺疊，需展開）。按三下按鈕後，應用程式
會再次詢問並顯示精確的移除與保留項目；除非您點選「是」，否則不會執行任何操作。

- **重設應用程式** 會清空其 `Settings` 資料夾並重新開啟。
- **解除安裝** 會移除其 `Settings` 和 `bin`、捷徑以及隨 Windows 啟動（Linux：登入時啟動），然後告訴您
  .exe 的位置（僅當它位於應用程式資料夾內時才會被刪除；否則請自行刪除）。
  **匯出檔案和旁白會保留**，除非您勾選 **同時刪除我儲存的檔案（N 個檔案，X MB）**（預設未勾選）。`Backups` 中的
  備份副本也會保留（彈出視窗會列出它們；若希望移除請自行刪除）。您自行選擇的資料夾
  永遠會保留。應用程式資料夾僅在內無剩餘內容時才會被移除。

**手動操作：**

**Windows：** 關閉它（包括從系統匣）並刪除您放置的 `aGoldenEditor.exe`，然後刪除 `C:\Users\<you>\aGolden\aGoldenEditor`
（其 `Files` 資料夾包含您儲存的內容，`Backups` 包含備份副本：若希望保留請保留）。如果您啟用了 *隨 Windows 啟動*，請先關閉它。透過 *取得* 獲得的工具位於 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 應用程式也使用它們：僅當沒有應用程式需要它們時才刪除）。

**Linux：** 關閉它（包括從系統匣）並刪除 `aGoldenEditor.AppImage`，然後刪除 `~/aGolden/aGoldenEditor`。如果您啟用了 *登入時啟動*，
請先關閉它（或刪除 `~/.config/autostart` 中的檔案）。儲存在系統金鑰環中的金鑰會保留，直到您使用桌面環境的金鑰環應用程式移除它。工具位於 `~/.local/share/aGolden tools`。

## 更新內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。在應用程式中：**設定 → 提出建議或回報錯誤**（會開啟此頁面；應用程式本身不傳送任何內容）。

## 授權

MIT，請參閱 [LICENSE](LICENSE)。其所使用的免費工具各有其授權條款（詳見上方）。此為業餘專案，依原樣提供，不附任何保證。
