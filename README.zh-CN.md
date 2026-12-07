<!-- source-sha256: 8842e9ea54c99c2b6ad5a5fc03ff37d54feb7c08e00e017b226af7046b0d4bf2 -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

# aGoldenEditor

一个带有时间线和导出队列的视频编辑器。适用于 Windows 和 Linux。

- **编辑：** 添加视频、图片和声音（或直接拖放），将它们放在时间线上的行中，分割、修剪、移动、
  淡入淡出、更改片段的大小、位置、颜色和速度，添加标题和彩色背景，录制旁白，
  并撤销/重做所有操作。项目保存为 `.agedit` 文件，保存在您选择的任何位置。
- **导出：** MP4 (H.264, H.265, AV1)、MKV、WebM、MOV (ProRes)、GIF，或仅导出声音 (MP3, WAV, FLAC)，以您选择的大小、帧
  率和质量，或导出到特定文件大小。导出进入队列并在您的计算机上由
  **ffmpeg** 处理（请参阅下方：该应用程序帮助您获取它；它使用您的显卡视频编码器（如果存在）。
- **✨ 用文字描述编辑** (可选，默认关闭)：使用您自己的 Claude API 密钥 (设置 → Claude)，编写您想要的内容
  （“剪切 0:10 到 0:15”，“在结尾淡出音乐”），Claude 会进行编辑；一次撤销即可全部撤回。仅
  发送时间线的布局（片段名称，通常是文件名、时间和设置），绝不会发送您的视频或声音。您需要向 Anthropic 付费。
- **人工智能在您需要时才出现。** 设置 → **显示人工智能功能** 默认关闭：除非您打开它，否则应用程序中的任何地方都不会显示关于人工智能的内容，每个人工智能设置都处于关闭状态，并且没有任何内容会被发送到人工智能。
- **最初所有功能都是关闭的。** 设置中的每个开关默认都是关闭的（吸附、草稿、预览副本、时间线中的片段图片和声音形状、记住最近的项目等）：打开您需要的。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：英语、法语、西班牙语、德语、葡萄牙语（巴西）、意大利语、荷兰语、波兰语、俄语、
乌克兰语、土耳其语、日语、韩语、简体中文和繁體中文。除了英语之外，所有语言都是使用本地 AI 模型翻译的，然后
进行了检查：少数行可能仍然是英文，或者读起来可能有些生硬。欢迎提交更正（打开 issue）。

该应用会以您设备的语言打开（如果设备有），否则以英文打开。**设置 → 语言** 可以随时更改它：一个可以折叠的菜单，带有一个搜索框，每种语言都以其自身名称书写。所有文本都包含在应用本身中 (`web/lang/`)：没有任何内容在线翻译，也没有任何内容被下载。

## 特别感谢

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人工智能，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人工智能，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人工智能，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人工智能，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="编辑"></a><br><b>编辑</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="设置（全部关闭）"></a><br><b>设置（全部关闭）</b></td></tr>
</table>

<sub>截图是使用此代码制作的应用程序自身的界面（其名称旁边的 *Web* 标签是拍摄时的预览模式）。显示的路径是虚构的 (`C:\Users\You\…`)。</sub>

## 首次启动

首次打开 (以及更新后的一次)，一个简短的 **开始设置** 会逐屏浏览每个设置。除非您更改它，否则没有任何更改；**跳过开始设置** 会保持所有设置不变，而 设置 → 开始设置 → **重新运行开始设置** 会再次显示它。**退出前询问** (设置，关闭) 会使关闭按钮和退出选项首先询问。

## Install

从 [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases) 下载最新文件：

- **Windows:** `aGoldenEditor.exe`（无需安装）。
- **Linux:** `aGoldenEditor.AppImage`：允许它作为程序运行（`chmod +x`），然后启动它。

该应用仅在你请求时（设置 → 检查更新），或如果你开启了该选项，每次打开时检查更新。找到新版本时，只有在你按下“更新”按钮时才会安装，除非你开启了 **立即安装当我按下检查更新时**（设置 → 更新，默认关闭）。

.exe 和 AppImage 可以从你放置它们的任何文件夹运行，并且你可以随时移动它们：应用保存的数据在其自身的文件夹中（请参阅 [Where it keeps things](#where-it-keeps-things)），绝不会保存在其旁边。

## 它通过互联网发送的内容

默认情况下：什么都不发送。打开时不会从互联网加载任何内容（关闭拼写检查器）。您的视频、
图片和声音永远不会离开您的计算机。

- **检查更新**（当您按下它时，或者如果您启用它，每次打开时）：会请求此仓库的
  Releases 页面以获取最新版本。
- **✨ 描述编辑**（仅当您启用它、添加您的密钥并按下“执行”时）：您的文字和时间线的布局
  （片段名称，通常是文件名、时间和设置）会使用您的密钥发送到 Anthropic 的 API。
- **aGoldenHub 卡片和栏**（设置 → aGoldenHub）：卡片显示其他公共 aGolden 应用之一，并带有指向
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的链接；**在应用底部显示 aGoldenHub 栏**（默认关闭）会添加一个遍历它们的栏。两者都是
  纯链接：在您点击其中一个链接之前，不会加载或发送任何内容。

## 数据存储位置

- **Windows:** 应用的所有数据都保存在您 Windows 账户下的一个文件夹中，`C:\Users\<you>\aGolden\aGoldenEditor`：
  `Settings`（其设置、如果您启用它则为最近项目列表、预览副本、打开项目的草稿、预览音量、如果您添加了 Claude API 密钥），`Files`（您的导出和配音文件 (`Files\Recordings`)，除非您选择另一个文件夹），以及如果应用需要辅助程序，`bin`（每次启动前都会检查其 SHA-256；没有任何程序从临时文件夹运行）。只有您的账户可以打开它，因此共享 PC 上的每个账户都有自己的数据。
- **Linux:** 相同，位于 `~/aGolden/aGoldenEditor`。
- **.exe（或 AppImage）可以位于任何文件夹中**，您可以随时移动它：没有任何东西依赖于它的位置。它永远不会
  自行移动。
- **从早期版本迁移:** 其设置将从 `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`) 迁移到这里；
  只有在复制检查通过后才会删除旧文件夹。早期版本使用的仍然包含文件的文件文件夹将继续使用（没有任何东西自行移动）。
- **密钥（您的 Claude API 密钥）以加密方式保存:** 在 Windows 上使用 Windows 账户自身的保护 (DPAPI)，在 Linux 上使用
  系统密钥环（如果没有密钥环：仅在应用运行时，因此下次您需要重新输入）。
  早期版本中以明文保存的密钥将在首次读取时进行加密。

**设置 → 更改…** 选择另一个文件夹；**使用默认值** 返回。当您更改它时，应用会询问是否要移动已保存的内容：只有它在此处制作的导出内容（导出列表）会移动；该文件夹中的其他任何内容都保持不变，如果该文件夹中没有任何属于它的内容，则不会询问任何内容。设置 → **此应用的文件夹** → **打开** 显示应用本身的位置。

## 它在您的电脑上写入的内容

当应用程序运行时，它大约每两秒钟在其自身的 `Settings` 文件夹中查找两个小提示文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用程序之前留下，或者当您选择其 **强制关闭** 时，第二个应用程序实例会留下该文件（打开的副本然后正常退出），以及 `raise.txt`，由 aGoldenHub 在应用程序已经打开时，您在其中点击时留下（它会显示在最前面）。该应用程序会删除该提示并不会从中读取任何内容；它也会在启动时删除残留的文件。没有任何内容会上传到网络。

- 您的项目 (`.agedit`)，您保存它们的位置，以及导出文件位于 C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; 或您在
  Export 中选择的文件夹);
- 您录制的配音，位于 C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- 在其 `Settings` 文件夹中：其设置，如果您使用“选择文件…”选择了 ffmpeg 的位置，最近项目列表（仅在您开启 **记住我的最近项目** 时；✕ 可以移除一个），无法直接播放的视频的轻量级预览副本（仅在您开启该选项时），以及打开项目的草稿（仅在您开启该选项时，每 20 秒保存一次，或者在您选择“另存为草稿”并关闭时）。

## ffmpeg

该应用使用 **ffmpeg** 来添加您的视频、图片和声音，预览副本以及所有导出，但不自带：您需要自行从其开发者处获取，遵循其许可证（GNU GPL）。

- **Windows:** **设置 → 工具 → 获取它**。只有在您按下此按钮后，并且在您指定了文件名、大小和来源之后，它才会从 [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub；该页面显示了每个构建是如何制作以及来自哪些来源) 下载最新的稳定 ffmpeg 构建版本，并根据 GitHub 提供的 SHA-256 校验值进行验证，然后将 `ffmpeg.exe` 和 `ffprobe.exe`（以及构建版本的许可证）解压缩到应用的文件夹中。不会在 Windows 上进行任何安装。解压缩使用 Windows 自带的 `tar.exe`（位于 `System32`）；如果失败，则会尝试 Windows PowerShell 的 `Expand-Archive`。两者都是 Windows 的一部分，以隐藏方式运行，并且不会通过互联网发送任何其他内容。如果两者都无法工作，消息会说明每个程序返回的内容以及下载文件的保存位置，以便您可以自行解压缩并使用 **选择文件…**（目前该消息仅为英文）。
- 从 **获取它** 获取的 ffmpeg 保存在一个文件夹中，即 `%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 应用使用相同的文件夹，因此您在一个应用中获取的 ffmpeg 会被其他应用找到：只需获取一次。它首先查找该文件夹，然后查找您选择的文件、常规安装文件夹和 PATH。
- **已经有 ffmpeg 了吗？** 该应用还会在其常规安装文件夹中、winget、Chocolatey 和 Scoop 的文件夹中以及您的 PATH 中查找它。或者按下 **选择文件…**（设置 → 工具）来指向您的副本（仅在此设备上记住；**忘记我的选择** 会撤销它）。它绝不会查找其他应用的文件夹。
- **Linux:** 使用您的系统包管理器进行安装（例如 `sudo apt install ffmpeg`）。

在 ffmpeg 存在之前，该应用会提示您（添加文件和导出需要它）。

## 弹出窗口和命令行窗口

每一个问题和消息都是应用自己的弹出窗口，具有其独特的外观。命令行窗口仅在两种情况下出现，并且应用内的弹出窗口会先告知其作用：在更新安装时（**更新至 v…**、**强制更新**或**当我按下检查更新时立即安装**：Windows 自身的命令行提示符等待应用关闭，将新版本替换旧的 .exe 文件，再次打开应用并关闭自身），以及在危险区域进行**重置应用** / **卸载**操作时（在应用关闭后完成任务）。

**强制关闭**（当您打开第二个副本而一个已打开时提供）：如果打开的副本以管理员身份运行并且 Windows 拒绝关闭它，则会显示一个弹出窗口并首先询问。只有在按下 **是** 之后，应用才会启动 Windows PowerShell 一次，不显示窗口，以向 Windows 请求管理员权限（Windows 会显示其自身的问题）并关闭该副本；不会运行其他任何程序。**否** 将保持一切不变。

**退出 …？** 提示（当 **退出前询问** 开启时显示）有一个 **不再询问** 复选框：选中它并按下 **退出** 会关闭 **退出前询问**，而设置可以将其重新开启。没有其他弹出窗口具有这样的复选框；危险区域以及任何移动或删除文件的操作都会每次询问。

## 自行验证

- **代码：** 应用运行的所有代码都在这个仓库中 (`desktop/` 和 `web/`)。
- **由 GitHub 构建：** 每次发布都由 GitHub Actions 从此代码构建 ([`.github/workflows/build.yml`](.github/workflows/build.yml))，在 GitHub 自己的机器上（Windows 和 Linux）；没有任何文件是手动上传的。每个发布都会命名提交并链接到确切的构建。
- **签名证明：** GitHub 签署记录，表明哪个构建生成了每个文件。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都列出了每个文件的 SHA-256 值，并链接到其 VirusTotal 扫描结果（约 70 个杀毒引擎）。
- **没有日志服务器：** 该应用没有发送日志或报告的地址。
- **自行构建：** 分叉仓库并运行 *构建应用* 工作流，或在您的电脑上（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除它

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除其设置、最近项目列表、项目草稿和您的 Claude API 密钥（您的项目文件保留在您保存的位置）。**您保存的文件会保留**，除非您勾选下面的复选框。

**从应用内：** 设置 → **危险区域**（深红色，默认折叠，打开后可见）。按按钮 3 次，然后应用会再次询问并显示哪些内容将被删除，哪些内容将被保留；除非您确认“是”，否则不会发生任何情况。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开。
- **卸载** 会删除其 `Settings` 和 `bin` 文件夹、快捷方式以及 Windows 启动项（Linux：登录时），然后会告诉您
  `.exe` 文件在哪里（只有当它位于应用的文件夹内时才会被删除；否则您需要手动删除）。
  **导出和配音会保留**，除非您勾选 **同时删除我保存的文件 (N 个文件，X MB)**（默认未勾选）。您自己选择的文件夹始终会保留。应用的文件夹只有在其内部没有任何内容时才会删除。

**手动移除：**

**Windows：** 关闭它（包括托盘中的图标），然后删除您放置 `aGoldenEditor.exe` 的位置，再删除 `C:\Users\<you>\aGolden\aGoldenEditor`
（其 `Files` 文件夹包含您保存的内容：如果您想保留，请保留它）。如果您启用了 *开机启动*，请先将其关闭。通过 *获取它* 获取的工具位于 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 应用也使用它们：只有在没有应用需要它们时才删除）。

**Linux：** 关闭它（包括托盘中的图标），然后删除 `aGoldenEditor.AppImage`，再删除 `~/aGolden/aGoldenEditor`。如果您启用了 *登录时启动*，
请先将其关闭（或删除其在 `~/.config/autostart` 中的文件）。存储在您的系统密钥环中的密钥会一直保留在那里，直到您使用桌面密钥环应用将其删除。工具位于 `~/.local/share/aGolden tools`。

## 更新内容

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT，请参阅 [LICENSE](LICENSE)。它使用的免费工具拥有各自的许可协议（见上方）。这是一个业余项目，按原样提供，不提供任何形式的担保。
