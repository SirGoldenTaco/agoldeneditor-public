<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenEditor" width="100%"></p>

# aGoldenEditor

A video editor with a timeline, and an export queue. For Windows and Linux.

- **The video first:** on a computer, the video is edge to edge with its buttons over it, your media is one film strip
  under it (with a search box), then the timeline; a clip's (or the project's) settings open over the video. A narrow
  window keeps the stacked page.
- **Edit:** add videos, pictures and sound (or drop them in), put them on rows in the timeline, split, trim, move,
  fade, change the size, position, colour and speed of a clip, add titles and coloured backgrounds, record a voice-over,
  and Undo / Redo everything. Projects are saved as `.agedit` files wherever you choose.
- **Transitions and effects:** Dissolve, Dip to black, Slide in from the right or the left; **Blur an area** (a face, a
  name, a number plate), **Green screen**, and **Backwards** for short clips. The preview and the export do the same thing.
- **Crop** (next to Split, or **R**): draw the part of the picture to keep, or pick a shape. The kept part can also move
  across the clip, from a start spot to an end spot, to follow someone.
- **Several projects at once**, each in its own tab in the top bar (**Ctrl+T** opens one, up to twelve), with its own
  Undo and preview. All exports share one queue.
- **Sound:** the volume can change across a clip; **Under other sound** lowers a sound clip by 6, 12 or 18 dB while
  another row has sound; **Remove silences** shows what would go (in red), with three settings to try, before anything changes.
- **Export:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF, or sound only (MP3, WAV, FLAC), at the size, frame
  rate and quality you pick, or down to a file size. **Presets** (YouTube 1080p and 4K, Discord 10 MB, Small file, GIF,
  Sound only, Master, and your own), a frame of your video and about how big the file will be. Exports go into a queue and are made on your computer by
  **ffmpeg** (see below: the app helps you get it; it uses your graphics card's video encoder when there is one). A
  timeline with too many clips for one export: the app says to export it in parts with In and Out.
- **✨ Describe an edit** (optional, off: Settings → AI/Internet starts at Off): write what you want
  ("cut 0:10 to 0:15", "fade out the music at the end") and the AI you picked makes the edits; one Undo takes them all back. Only
  the timeline's layout is sent (clip names, usually the file names, times and settings), never your video or sound. Who answers is your pick: **Claude** (your own key, `api.anthropic.com`), **OpenRouter** (your own key, `openrouter.ai`; free models are run by providers that may keep what you send, and the card says so), **Other service** (any OpenAI-compatible address and key you type) or **On this PC** (Ollama at `127.0.0.1:11434`: nothing leaves your computer). Tick several and each ✨ asks which one answers this time.
- **AI starts at Off and Internet starts off.** Until you pick an AI in Settings → AI/Internet, no ✨ bar shows anywhere in the app and nothing is ever sent to an AI. While **Internet** is off, nothing in the app goes online except update checks (their own switches).
- **Backup (optional, off):** the save icon next to Settings. Copies of this app's settings in the places you pick: a folder (OneDrive, Google Drive and Dropbox folders work too), a USB key, or WebDAV / Nextcloud (an address you type, only while Internet is on). Your keys go in a copy only when you lock it with a password (AES-256-GCM). **Compare** shows what a copy would change and **Bring back** restores it.
- **Settings → Logs:** the app keeps a short list of its own errors on this computer only (`Settings\logs\errors.txt`, at most 512 KB); nothing is sent. **Export my logs** saves a copy with your user name, this computer's name, your home folder, email and internet addresses and keys taken out, and shows it before you save it.
- **The same look as the other aGolden apps:** the tabs in the top row, Settings on the right. On a wide window Settings is a board: every group a card in 2 or 3 columns, one search on top (it also finds near matches), Updates and the Danger zone across the bottom. Big text (150%, 200%) counts as a narrower window, and on a touch screen you swipe left or right to change tabs.
- **Nothing is switched on at first.** Every switch in Settings starts off (snapping, drafts, preview copies, clip
  pictures and sound shapes in the timeline, remembering recent projects, Backup, and the others): turn on what you want.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. All but English were translated with a local AI model and then
checked: a few lines may stay in English or read a little stiffly. Corrections welcome (open an issue).

The app opens in your device's language when it has it, in English otherwise. **Settings → Language** changes it any
time: a menu you can fold, with a search box, each language written in its own name. Every text is in the app itself
(`web/lang/`): nothing is translated online and nothing is downloaded.

## Special thanks

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Edit"></a><br><b>Edit</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Settings (everything off)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-crop-dark.png"><img src="docs/screenshots/editor-crop-dark.png" width="420" alt="Crop"></a><br><b>Crop</b></td></tr>
</table>

<sub>The screenshots are the app's own interface made from this code (the small *Web* label next to its name is the preview mode they were taken in). Paths shown are made up (`C:\Users\You\…`).</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting: a path of steps you can jump along, each step's settings as large cards with what you changed and **Undo**, Back and Next always in view. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is, and Settings → Start setup → **Run the start setup again** shows it again. If another aGolden app on this computer has saved its choices, the setup can bring its theme, language, aGoldenHub bar and Window switches over (off at first; only those apps' own folders on this computer are read). **Ask before quitting** (Settings, off) makes the X and Quit ask first.

## Install

Download the newest file from [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases):

- **Windows:** `aGoldenEditor.exe` (nothing to install).
- **Linux:** `aGoldenEditor.AppImage`: allow it to run as a program (`chmod +x`), then start it.

The app checks for updates only when you ask (Settings → Check for updates), or each time it opens if you turn that on. A new version it finds is installed only when you press Update, unless you turn on **Install right away when I press Check for updates** (Settings → Updates, off at first).

The .exe and the AppImage run from any folder you put them in, and you can move them any time: what the app keeps is in
its own folder (see [Where it keeps things](#where-it-keeps-things)), never next to it.

## What it sends over the internet

By itself: nothing. Nothing is loaded from the internet when it opens (the spell checker is off). Your videos,
pictures and sound never leave your computer.

**Settings → AI/Internet → Internet** starts off: while it's off, nothing in the app goes online except **Check for
updates** (it has its own switches under Updates). Turning it off first shows what stops.

- **Check for updates** (when you press it, or each time it opens if you turn that on): asks this repository's
  Releases page for the newest version.
- **✨ Describe an edit** (only if you pick an AI, add its key, and press Do it): your words and the timeline's layout
  (clip names, usually the file names, times and settings) go to the AI you picked: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), the address you typed (Other service), or nowhere off this computer (On this PC, `127.0.0.1:11434`). **Test** and **Refresh** ask that service for its list of models.
- **Backup to WebDAV / Nextcloud** (only if you add that place and Internet is on): the settings copy goes to the address you typed, with the user name and app password you gave.
- **Get it** (Settings → Tools, only with Internet on, when you press it and say yes): asks ffmpeg's GitHub release page
  for the newest build, then downloads that one file (see [ffmpeg](#ffmpeg)).
- **The aGoldenHub card and bar** (Settings → aGoldenHub): the card shows one of the other public aGolden apps, with a link to
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (off at first) adds a bar that goes through them. Both are
  plain links: nothing is loaded or sent until you click one.

## Where it keeps things

- **Windows:** everything the app keeps is in one folder of your own Windows account, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (its settings, your own export presets, the recent-projects list if you turn it on, preview copies, the draft of the open project, the preview volume, your AI keys if you add any, encrypted, and `logs` with its own errors), `Backups` (copies Backup made, only if you turn it on), `Files` (your exports and voice-overs (`Files\Recordings`), unless you pick another folder) and, if the app needs a helper program, `bin` (checked against its
  SHA-256 before every start; nothing is run from a temporary folder). Only your account can open it, so each account
  on a shared PC has its own.
- **Linux:** the same, in `~/aGolden/aGoldenEditor`.
- **The .exe (or AppImage) can sit in any folder** and you can move it any time: nothing depends on where it is. It never
  moves by itself. Settings → **Where the app is** shows it: **Show** opens its folder, **Move…** copies it to a folder
  you pick, moves Start with Windows and its shortcuts to the new file, restarts from there and deletes the old file.
- **Coming from an earlier version:** its settings are moved here once from `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  the old folder is removed only after the copy is checked. A files folder an earlier version used that still holds
  files keeps being used (nothing moves by itself). A Claude key added in an earlier version is kept: pick Claude in
  Settings → AI/Internet to use it.
- **Keys and passwords (your AI keys, and the WebDAV and Backup passwords) are kept encrypted:** on Windows with Windows' own protection for your account (DPAPI), on Linux in the
  system keyring (without a keyring: only while the app runs, so you enter it again next time).
  One an earlier version kept in plain text is encrypted the first time it's read.

**Settings → Where files are saved → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: only the exports it made there (its export list) move; anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** opens `C:\Users\<you>\aGolden\aGoldenEditor`.

## What it writes on your computer

While the app runs, it looks about twice a second for two small note files in its own `Settings` folder: `quit.txt`, left by [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) before it updates, uninstalls or closes the app, or by a second copy of this app when you choose its **Force close** (the open copy then quits the normal way), and `raise.txt`, left by aGoldenHub when you click the app there while it is already open (it comes to the front). The app deletes the note and reads nothing from it; it also deletes a leftover one when it starts. Nothing goes online.

- your projects (`.agedit`) where you save them, and exports in C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; or the folder you choose in
  Export);
- voice-overs you record, in C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- in its `Settings` folder: its settings, where ffmpeg is if you chose it with Choose a file…, the list of recent projects (only if you turn on **Remember my recent
  projects**; ✕ takes one off), lighter preview copies
  of videos that can't be played as they are (only if you turn that on), a draft of the open project (every 20
  seconds only if you turn that on, or when you choose Save as draft before closing), your own export presets, your AI keys
  (only if you add any, encrypted), its error list (`logs\errors.txt`, at most 512 KB, one older file kept; Reset empties it),
  and `look.json` (its theme, language, aGoldenHub bar and Window switches, so another aGolden app's start setup can
  offer them);
- Backup's copies, only if you turn Backup on: in `C:\Users\<you>\aGolden\aGoldenEditor\Backups` (Linux
  `~/aGolden/aGoldenEditor/Backups`) and the places you picked;
- while a very long timeline is exported, its filter list in a file in the export's own temporary folder.

## ffmpeg

The app uses **ffmpeg** for adding your videos, pictures and sound, preview copies and every export, but doesn't come with it: you get it yourself, from its makers, under its own
licence (the GNU GPL).

- **Windows:** **Settings → Tools → Get it** (it needs **Internet** on: Settings → AI/Internet, off at first). Only when you press it, and after saying which file, how big, and from
  where, it downloads the newest stable ffmpeg build from [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; that page shows how each build is made and from which sources), checks it against the SHA-256 GitHub
  gives for that file, and unpacks `ffmpeg.exe` and `ffprobe.exe` (with the build's licence) into the app's own
  folder. A download that is cut off is refused, and nothing half-unpacked is left. Nothing is installed in Windows. Unpacking uses Windows' own `tar.exe` (in `System32`); if that fails, Windows
  PowerShell's `Expand-Archive` is tried. Both are part of Windows, run hidden, and nothing more is sent over the
  internet. If neither works, the message says what each one answered and where the downloaded file is kept, so you
  can unpack it yourself and use **Choose a file…** (that message is in English only for now).
- ffmpeg from **Get it** is kept in one folder, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Other aGolden apps use the same folder, so ffmpeg you got in one of them is found by the others: get it once. The file you chose with **Choose a file…** comes first, then this folder, the usual install folders and PATH.
- **Already have ffmpeg?** The app also finds it in its usual install folders, in the folders of winget, Chocolatey and
  Scoop, and on your PATH. Or press **Choose a file…** (Settings → Tools) to point at your copy (remembered on this
  device only; **Forget my choice** undoes it). It never looks in other apps' own folders.
- **Linux:** install it with your system's package manager (for example `sudo apt install ffmpeg`).

Until ffmpeg is there, the app says so (adding files and exporting need it).

## Pop-ups and command windows

Every question and message is the app's own pop-up, in its own look. A command window shows only in two cases, and an
in-app pop-up says so first, with what it does: while an update installs (**Update to v…**, **Force update**, or
**Install right away when I press Check for updates**: Windows' own command prompt waits for the app to close, puts the
new version in place of the old .exe, opens the app again and closes itself), and for **Reset the app** / **Uninstall**
in the Danger zone (it finishes the job once the app has closed).

**Force close** (offered when you open a second copy while one is already open): if the open copy runs as administrator and Windows refuses to close it, a pop-up says so and asks first. Only after **Yes** does the app start Windows PowerShell once, without a window, to ask Windows for administrator rights (Windows shows its own question) and close that copy; nothing else is run. **No** leaves everything as it is.

The **Quit …?** question (shown when **Ask before quitting** is on) has a **Don't ask again** box: ticking it and pressing **Quit** turns **Ask before quitting** off, and Settings turns it back on. No other pop-up has such a box; the Danger zone and anything that moves or deletes files ask every time.

## Checking it yourself


- **The code:** everything the app runs is in this repo (`desktop/` and `web/`).
- **Built by GitHub:** every release is made by GitHub Actions from this code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), on GitHub's own machines (Windows and Linux); nothing is uploaded by hand. Each release names the commit and links to the exact build.
- **Signed attestations:** GitHub signs a record of which build made each file. With the [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```
- **SHA-256 and VirusTotal:** every release lists each file's SHA-256 and links its VirusTotal scan (about 70 antivirus engines).
- **No log server:** the app has no address to send logs or reports to. Its own error list stays on this computer (Settings → Logs).
- **Build it yourself:** fork the repo and run the *Build apps* workflow, or on your PC (Node.js 22):
  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Reset the app** and **Uninstall** can't be undone: they delete its settings, the recent-projects list, the project draft, your export presets, its error list and your AI keys (your project files stay where you saved them, and Backup's copies in `Backups` stay too). **Files you saved stay** unless you tick the box below.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app
asks once more and shows exactly what goes and what stays; nothing happens unless you say Yes.

- **Reset the app** empties its `Settings` folder and opens it again.
- **Uninstall** removes its `Settings` and `bin`, its shortcuts and starting with Windows (Linux: at sign-in), then tells you
  where the .exe is (it is deleted too only when it sits inside the app's folder; otherwise delete it yourself).
  **Exports and voice-overs stay**, unless you tick **Also delete my saved files (N files, X MB)** (unticked at first). Backup's
  copies in `Backups` stay too (the pop-up lists them; delete them yourself if you want them gone). A folder you
  picked yourself always stays. The app's folder goes only if nothing is left in it.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenEditor.exe` wherever you put it, then `C:\Users\<you>\aGolden\aGoldenEditor`
(its `Files` folder holds what you saved, and `Backups` Backup's copies: keep them if you want them). If you turned on *Start with Windows*, turn it off first. Tools you got with *Get it* are in `%LOCALAPPDATA%\aGolden tools` (other aGolden apps use them too: delete it only if none needs them).

**Linux:** Close it (also from the tray) and delete `aGoldenEditor.AppImage`, then `~/aGolden/aGoldenEditor`. If you turned on *Start when I sign in*,
turn it off first (or delete its file in `~/.config/autostart`). A key kept in your system keyring stays there until you remove
it with your desktop's keyring app. Tools are in `~/.local/share/aGolden tools`.

## What changed

See [CHANGELOG.md](CHANGELOG.md). In the app: **Settings → Suggest or report a bug** (it opens this page; the app itself sends nothing).

## Licence

MIT, see [LICENSE](LICENSE). The free tools it uses have their own licences (see above). A hobby project, provided as is, without warranty.
