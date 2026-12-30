<!-- source-sha256: ff799a16a81ad660de3dafcbeb02dd51c2b829343f9622688b8663d67726371f -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenEditor" width="100%"></p>

# aGoldenEditor

一款带有时间线和导出队列的视频编辑器。适用于 Windows 和 Linux。

- **视频优先：** 在电脑上，视频铺满整个区域，按钮悬浮在视频之上，您的媒体文件以一条胶片带的形式显示在下方（附带搜索框），然后是时间轴；片段（或项目）的设置会在视频上方打开。窄窗口会保持这种堆叠的页面布局。
- **编辑：** 添加视频、图片和声音（或直接拖入），将它们放置在时间轴的行中，进行分割、修剪、移动、淡入淡出，更改片段的尺寸、位置、颜色和速度，添加标题和彩色背景，录制旁白，并对所有操作进行撤销 / 重做。项目会保存为 `.agedit` 文件，位置由您选择。
- **转场和特效：** 溶解、黑场过渡、从右侧或左侧滑入；**模糊区域**（人脸、姓名、车牌号）、**绿幕**，以及用于短片的**倒放**。预览和导出的效果是一致的。
- **裁剪**（在“分割”旁边，或按 **R**）：画出画面中要保留的部分，或选择一个形状。保留的部分还可以在片段中从起点移动到终点，以跟随某人。
- **同时打开多个项目**：每个项目在顶部栏中都有自己的标签页（**Ctrl+T** 新建，最多十二个），撤销和预览各自独立。所有导出共用一个队列。
- **声音：** 音量可以在片段内变化；**低于其他声音** 会在另一行有声音时，将声音片段降低 6、12 或 18 dB；**移除静音** 会显示将被移除的部分（以红色标示），并提供三种设置供尝试，之后才会进行更改。
- **导出：** MP4 (H.264, H.265, AV1)、MKV、WebM、MOV (ProRes)、GIF，或仅声音 (MP3, WAV, FLAC)，尺寸、帧率和质量由您选择，或指定文件大小。**预设**（YouTube 1080p 和 4K、Discord 10 MB、小文件、GIF、仅声音、母版，以及您自定义的），显示视频的一帧以及文件大小的预估。导出任务进入队列，并由您的电脑通过 **ffmpeg** 处理（见下文：应用会帮助您获取它；如果有可用的图形卡视频编码器，它会使用）。如果时间轴上的片段过多，无法一次导出：应用会提示您使用 In 和 Out 分段导出。
- **✨ 描述编辑**（可选，默认关闭：设置 → AI/Internet 初始为 Off）：写下您想要的内容（“剪切 0:10 到 0:15”、“在结尾淡出音乐”），您选择的 AI 将执行这些编辑；一次撤销即可恢复所有更改。仅发送时间轴的布局（片段名称，通常是文件名、时间和设置），绝不会发送您的视频或声音。由谁回答由您选择：**Claude**（使用您自己的密钥，`api.anthropic.com`）、**OpenRouter**（使用您自己的密钥，`openrouter.ai`；免费模型由可能保留您发送内容的提供商运行，卡片上会有说明）、**其他服务**（您输入的任何 OpenAI 兼容地址和密钥）或**本机**（Ollama 位于 `127.0.0.1:11434`：没有任何数据离开您的电脑）。勾选多个选项后，每次点击 ✨ 都会询问本次由哪个服务回答。
- **AI 默认关闭，Internet 默认关闭。** 直到您在 设置 → AI/Internet 中选择 AI 之前，应用中任何地方都不会显示 ✨ 栏，也绝不会向 AI 发送任何内容。当 **Internet** 关闭时，除了更新检查（它们有各自的开关）外，应用中的任何内容都不会联网。
- **备份（可选，默认关闭）：** 位于 设置 旁边的保存图标。将此应用的设置副本保存到您选择的位置：文件夹（OneDrive、Google Drive 和 Dropbox 文件夹也可用）、U 盘，或 WebDAV / Nextcloud（您输入的地址，仅在 Internet 开启时可用）。您的密钥仅在您使用密码锁定副本时才会包含在内（AES-256-GCM）。**比较** 显示副本将更改的内容，**恢复** 将其还原。
- **设置 → 日志：** 应用仅在本机上保留一份简短的自身错误列表（`Settings\logs\errors.txt`，最多 512 KB）；不会发送任何内容。**导出我的日志** 会保存一份副本，其中包含您的用户名、此电脑的名称、您的主文件夹，并移除电子邮件和互联网地址及密钥，并在您保存前显示该副本。
- **与其他 aGolden 应用外观一致：** 顶部的选项卡，右侧为 设置。在宽窗口中，设置是一个面板：每个组都是 2 或 3 列布局中的一张卡片，顶部有一个搜索框（它也能找到近似匹配项），底部横跨 Updates 和 Danger zone。大字体（150%、200%）被视为较窄的窗口，在触摸屏上，您可以向左或向右滑动以切换选项卡。
- **初始状态下没有任何功能开启。** 设置 中的每个开关初始都是关闭的（吸附、草稿、预览副本、时间轴中的片段图片和声音波形、记住最近的项目、备份，以及其他）：请开启您想要的功能。

## 语言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、简体中文 和 繁體中文。除 English 外，其余语言均由本地 AI 模型翻译并经过人工校对：部分行可能仍保留为 English 或读起来略显生硬。欢迎提出修改建议（请提交 issue）。

应用启动时会使用设备语言（若支持），否则使用英语。**设置 → 语言**可随时更改：这是一个可折叠的菜单，带有搜索框，每种语言均以该语言自身的名称显示。所有文本都位于应用内部（`web/lang/`）：没有在线翻译，也没有任何下载。

## 特别感谢

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人类大脑，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="编辑"></a><br><b>编辑</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="设置 （全部关闭）"></a><br><b>设置 （全部关闭）</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-crop-dark.png"><img src="docs/screenshots/editor-crop-dark.png" width="420" alt="裁剪"></a><br><b>裁剪</b></td></tr>
</table>

<sub>截图是该应用基于此代码生成的自身界面（其名称旁的小 *Web* 标签表示截图时处于预览模式）。所示路径为虚构（`C:\Users\You\…`）。</sub>

## 首次启动

首次打开时（以及更新后一次），简短的**开始设置**会引导您完成所有设置：这是一条可跳转的步骤路径，每一步的设置都以大卡片形式呈现，显示您所做的更改，并且**撤销**、返回和下一步始终可见。除非您主动更改，否则不会有任何变化；**跳过开始设置**将保持所有设置不变，而 设置 → 开始设置 → **再次运行开始设置** 会再次显示它。如果此计算机上的另一个 aGolden 应用已保存其选择，设置可以将其主题、语言、aGoldenHub 栏和窗口开关迁移过来（初始为关闭状态；仅读取这些应用在此计算机上的自身文件夹）。**退出前询问**（设置，默认关闭）会使 X 和退出操作先进行询问。

## 安装

从 [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases) 下载最新文件：

- **Windows:** `aGoldenEditor.exe`（无需安装）。
- **Linux:** `aGoldenEditor.AppImage`：允许其作为程序运行（`chmod +x`），然后启动它。

该应用仅在你要求时（设置 → Check for updates）或每次打开时（如果你开启了该选项）检查更新。找到的新版本仅在你按下“更新”时才会安装，除非你开启了 **Install right away when I press Check for updates**（设置 → Updates，默认关闭）。

.exe 和 AppImage 可以从你放置它们的任何文件夹运行，并且你可以随时移动它们：应用保存的内容位于其自身文件夹中（参见 [Where it keeps things](#where-it-keeps-things)），绝不会保存在旁边。

## 它通过互联网发送什么

本身：什么都不发送。打开时不会从互联网加载任何内容（拼写检查已关闭）。您的视频、图片和声音永远不会离开您的电脑。

**设置 → AI/Internet → Internet** 启动后：当它关闭时，除了 **Check for updates**（它在 Updates 下有独立的开关）之外，应用中的任何内容都不会联网。先将其关闭可以看到哪些功能会停止。

- **Check for updates**（当您按下它时，或者如果您开启了该选项，每次打开时）：向此仓库的 Releases 页面请求最新版本。
- **✨ Describe an edit**（仅当您选择 AI、添加其密钥并按下 Do it 时）：您的文字和时间轴的布局（剪辑名称，通常是文件名、时间和设置）会发送给您选择的 AI：`api.anthropic.com` (Claude)、`openrouter.ai` (OpenRouter)、您输入的地址 (Other service)，或者不离开此计算机的任何地方 (On this PC, `127.0.0.1:11434`)。**Test** 和 **Refresh** 会向该服务请求其模型列表。
- **Backup to WebDAV / Nextcloud**（仅当您添加该位置且 Internet 开启时）：设置副本会发送到您输入的地址，并附带您提供的用户名和应用密码。
- **Get it** (设置 → 工具，仅在 Internet 开启时，当您按下它并确认时)：向 ffmpeg 的 GitHub release 页面请求最新构建版本，然后下载该单个文件（参见 [ffmpeg](#ffmpeg)）。
- **The aGoldenHub card and bar** (设置 → aGoldenHub)：卡片显示其他公开的 aGolden 应用之一，并带有指向 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的链接；**Show the aGoldenHub bar at the bottom of the app**（初始为关闭状态）会添加一个可以浏览它们的栏。两者都是纯链接：在您点击其中一个之前，不会加载或发送任何内容。

## 数据存放位置

- **Windows:** 应用保留的所有内容都位于您 Windows 账户下的一个文件夹中：`C:\Users\<you>\aGolden\aGoldenEditor`：
  `Settings`（其设置、您自己的导出预设、如果启用的话最近项目列表、预览副本、当前打开项目的草稿、预览音量、如果您添加的任何 AI 密钥（已加密）以及包含其自身错误的 `logs`）、`Backups`（仅当启用时由 Backup 创建的副本）、`Files`（您的导出文件和配音文件（`Files\Recordings`），除非您选择了其他文件夹），以及如果应用需要辅助程序，则还有 `bin`（每次启动前都会根据其 SHA-256 进行校验；不会从临时文件夹运行任何内容）。只有您的账户可以打开它，因此共享电脑上的每个账户都有自己独立的文件夹。
- **Linux:** 相同，位于 `~/aGolden/aGoldenEditor`。
- **.exe（或 AppImage）可以放在任何文件夹中**，并且您可以随时移动它：没有任何内容依赖于它的位置。它永远不会自行移动。设置 → **应用所在位置** 会显示它：**显示** 会打开其所在文件夹，**移动…** 会将其复制到您选择的文件夹，将“开机自启”及其快捷方式移至新文件，从新位置重启并删除旧文件。
- **来自早期版本：** 其设置会从 `%APPDATA%\aGoldenEditor`（Linux 为 `~/.config/aGoldenEditor`）一次性迁移到这里；只有在复制经过校验后，旧文件夹才会被删除。早期版本使用且仍包含文件的文件文件夹会继续被使用（没有任何内容会自行移动）。在早期版本中添加的 Claude 密钥会被保留：在 设置 → AI/互联网 中选择 Claude 即可使用它。
- **密钥和密码（您的 AI 密钥，以及 WebDAV 和 Backup 密码）均以加密方式保存：** 在 Windows 上使用 Windows 自身针对您账户的保护机制（DPAPI），在 Linux 上使用系统密钥环（如果没有密钥环：仅在应用运行期间保存，因此下次您需要重新输入）。早期版本以纯文本保存的密钥会在首次读取时进行加密。

**设置 → 文件保存位置 → 更改…** 可选择另一个文件夹；**使用默认** 会恢复默认设置。当您更改时，应用会询问是否移动已保存的内容：仅移动它在那里创建的导出文件（其导出列表）；该文件夹中的其他内容保持不变，如果其中没有属于应用的内容，则不会询问。设置 → **此应用的文件夹** → **打开** 会打开 `C:\Users\<you>\aGolden\aGoldenEditor`。

## 它在你的电脑上写入的内容

在应用运行期间，它大约每两秒检查一次其自身 `Settings` 文件夹中的两个小型笔记文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用之前留下，或者当你选择其 **Force close** 时由本应用的第二个副本留下（此时已打开的副本将以正常方式退出）；以及 `raise.txt`，由 aGoldenHub 在你点击该应用（当它已打开时）时留下（它会切换到前台）。应用会删除该笔记，但不读取其中的任何内容；启动时也会删除遗留的笔记。没有任何内容会上传到网络。

- 你的项目（`.agedit`），保存在你选择的位置，以及导出文件位于 C:\Users\<you>\aGolden\aGoldenEditor\Files（Linux：~/aGolden/aGoldenEditor/Files；或你在
  导出 中选择的文件夹）；
- 你录制的配音，位于 C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings；
- 在其 `Settings` 文件夹中：其设置，如果你通过 Choose a file… 选择了 ffmpeg 的位置，最近项目列表（仅当你开启 **Remember my recent
  projects** 时；✕ 可移除其中一项），无法直接播放的视频的较轻预览副本（仅当你开启该功能时），当前打开项目的草稿（仅当你开启该功能时每 20 秒一次，或在你关闭前选择 Save as draft 时），你自己的导出预设，你的 AI 密钥
  （仅当你添加任何密钥时，已加密），其错误列表（`logs\errors.txt`，最多 512 KB，保留一个较旧的文件；Reset 会清空它），
  以及 `look.json`（其主题、语言、aGoldenHub 栏和 Window 开关，以便另一个 aGolden 应用的启动设置可以提供这些选项）；
- Backup 的副本，仅当你开启 Backup 时：位于 `C:\Users\<you>\aGolden\aGoldenEditor\Backups`（Linux
  `~/aGolden/aGoldenEditor/Backups`）以及你选择的位置；
- 在导出非常长的时间线时，其滤镜列表位于导出自身临时文件夹中的一个文件中。

## ffmpeg

该应用使用 **ffmpeg** 来添加您的视频、图片和音频，生成预览副本以及执行所有导出操作，但应用本身并不附带它：您需要自行从官方获取，并遵循其自身的许可证（GNU GPL）。

- **Windows：** **设置 → 工具 → 获取**（需要在 **设置 → AI/互联网** 中开启 **互联网**，默认是关闭的）。只有当您点击该按钮，并在确认文件名称、大小及来源后，它才会从 [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)（GitHub；该页面展示了每个构建版本的生成方式及来源）下载最新的稳定版 ffmpeg 构建版本，将其与 GitHub 为该文件提供的 SHA-256 校验值进行比对，然后将 `ffmpeg.exe` 和 `ffprobe.exe`（附带该构建版本的许可证）解压到应用自身的文件夹中。如果下载中断，将被拒绝，且不会留下任何未完全解压的文件。不会在 Windows 中安装任何内容。解压过程使用 Windows 自带的 `tar.exe`（位于 `System32`）；如果失败，则尝试使用 Windows PowerShell 的 `Expand-Archive`。这两者都是 Windows 的一部分，在后台运行，且不会通过互联网发送任何其他内容。如果两者都失败，提示信息将说明每个工具返回的结果以及下载文件的保存位置，以便您可以自行解压并使用 **选择文件…**（该提示信息目前仅支持英文）。
- 通过 **获取** 获得的 ffmpeg 保存在一个文件夹中：`%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 应用使用相同的文件夹，因此您在其中一个应用中获取的 ffmpeg 可被其他应用找到：只需获取一次。您通过 **选择文件…** 选择的文件优先级最高，其次是该文件夹，然后是常规安装文件夹和 PATH。
- **已有 ffmpeg？** 应用还会在其常规安装文件夹、winget、Chocolatey 和 Scoop 的文件夹以及您的 PATH 中查找它。或者点击 **选择文件…**（设置 → 工具）指向您的副本（仅在此设备上记住；**忘记我的选择** 可撤销此操作）。它绝不会在其他应用自身的文件夹中查找。
- **Linux：** 使用您的系统包管理器安装（例如 `sudo apt install ffmpeg`）。

在 ffmpeg 就位之前，应用会提示这一点（添加文件和导出都需要它）。

## 弹窗与命令窗口

每个问题和消息都是应用自身的弹窗，具有独特的外观。命令窗口仅在两种情况下显示，并且应用内的弹窗会先说明这一点及其作用：当更新正在安装时（**Update to v…**、**Force update**，或**Install right away when I press Check for updates**：Windows 自身的命令提示符会等待应用关闭，将新版本替换旧的 .exe，重新打开应用并自行关闭），以及在危险区域中执行 **Reset the app** / **Uninstall** 时（应用关闭后完成操作）。

**Force close**（当已有一个实例正在运行时，再次打开第二个实例会提供此选项）：如果正在运行的实例以管理员身份运行且 Windows 拒绝关闭它，弹窗会说明此情况并先询问。只有在点击 **Yes** 后，应用才会启动一次 Windows PowerShell（无窗口），向 Windows 请求管理员权限（Windows 会显示其自身的询问）并关闭该实例；不会执行任何其他操作。**No** 则保持一切不变。

**Quit …?** 询问（在 **Ask before quitting** 开启时显示）包含一个 **Don't ask again** 复选框：勾选它并点击 **Quit** 会关闭 **Ask before quitting**，而 设置 会将其重新开启。没有其他弹窗包含此类复选框；危险区域以及任何移动或删除文件的操作每次都会询问。

## 自行验证

- **代码：** 应用运行的所有内容都在此仓库中（`desktop/` 和 `web/`）。
- **由 GitHub 构建：** 每个版本均由 GitHub Actions 基于此代码（[`​.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的机器上（Windows 和 Linux）构建；没有任何内容是通过手动上传的。每个版本都会注明提交哈希并链接到确切的构建。
- **签名证明：** GitHub 会对生成每个文件的构建进行签名记录。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都列出了每个文件的 SHA-256，并链接了其 VirusTotal 扫描结果（约 70 个杀毒引擎）。
- **无日志服务器：** 该应用没有用于发送日志或报告的地址。其自身的错误列表保留在此计算机上（设置 → 日志）。
- **自行构建：** fork 该仓库并运行 *Build apps* 工作流，或在您的 PC 上运行（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除应用

> ⚠️ **重置应用** 和 **卸载** 操作不可撤销：它们会删除应用的设置、最近项目列表、项目草稿、您的导出预设、应用的错误列表以及您的 AI 密钥（您保存的项目文件仍保留在原处，`Backups` 中的备份副本也保留）。**您保存的文件仍会保留**，除非您勾选下方的复选框。

**在应用内：** 设置 → **危险区域**（深红色，默认折叠，需手动展开）。连续按按钮 3 次，然后应用
会再次询问并准确显示哪些内容将被删除、哪些内容将保留；除非您选择“是”，否则不会执行任何操作。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开该文件夹。
- **卸载** 会删除其 `Settings` 和 `bin` 文件夹、快捷方式以及开机自启动设置（Linux：登录时自启动），然后告诉您
  .exe 文件的位置（仅当 .exe 位于应用文件夹内时才会被删除；否则请自行删除）。
  **导出文件和配音文件仍会保留**，除非您勾选 **同时删除我保存的文件（N 个文件，X MB）**（默认未勾选）。`Backups` 中的
  备份副本也保留（弹出窗口会列出这些文件；如果您希望删除它们，请自行操作）。您自行选择的文件夹始终保留。仅当应用文件夹内没有其他内容时，该文件夹才会被删除。

**手动操作：**

**Windows：** 关闭应用（包括从系统托盘关闭），然后删除您放置的 `aGoldenEditor.exe` 文件，接着删除 `C:\Users\<you>\aGolden\aGoldenEditor`
（其 `Files` 文件夹包含您保存的内容，`Backups` 包含备份副本：如果您希望保留，请保留它们）。如果您开启了 *随 Windows 启动*，请先将其关闭。通过 *获取* 获得的工具位于 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 应用也使用这些工具：仅当没有其他应用需要它们时才删除该文件夹）。

**Linux：** 关闭应用（包括从系统托盘关闭），然后删除 `aGoldenEditor.AppImage`，接着删除 `~/aGolden/aGoldenEditor`。如果您开启了 *登录时启动*，
请先将其关闭（或删除 `~/.config/autostart` 中的相应文件）。保存在系统密钥环中的密钥将一直保留，直到您使用桌面环境的密钥环应用将其移除。工具位于 `~/.local/share/aGolden tools`。

## 更新内容

参见 [CHANGELOG.md](CHANGELOG.md)。在应用中：**设置 → 提出建议或报告错误**（会打开此页面；应用本身不发送任何内容）。

## 许可证

MIT，请参阅 [LICENSE](LICENSE)。其使用的免费工具拥有各自的许可证（见上文）。这是一个业余项目，按原样提供，不作任何保证。
