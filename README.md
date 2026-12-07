# aGoldenEditor

A video editor with a timeline, and an export queue. For Windows and Linux.

- **Edit:** add videos, pictures and sound (or drop them in), put them on rows in the timeline, split, trim, move,
  fade, change the size, position, colour and speed of a clip, add titles and coloured backgrounds, record a voice-over,
  and Undo / Redo everything. Projects are saved as `.agedit` files wherever you choose.
- **Export:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF, or sound only (MP3, WAV, FLAC), at the size, frame
  rate and quality you pick, or down to a file size. Exports go into a queue and are made on your computer by
  **ffmpeg** (see below: the app helps you get it; it uses your graphics card's video encoder when there is one).
- **✨ Describe an edit** (optional, off): with your own Claude API key (Settings → Claude), write what you want
  ("cut 0:10 to 0:15", "fade out the music at the end") and Claude makes the edits; one Undo takes them all back. Only
  the timeline's layout is sent (clip names, usually the file names, times and settings), never your video or sound. You pay Anthropic for it.
- **AI stays out of sight until you want it.** Settings → **Show AI features** starts off: until you turn it on, nothing about AI shows anywhere in the app, every AI setting is off, and nothing is ever sent to an AI.
- **Nothing is switched on at first.** Every switch in Settings starts off (snapping, drafts, preview copies, clip
  pictures and sound shapes in the timeline, remembering recent projects, and the others): turn on what you want.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. All but English were translated with a local AI model and then
checked: a few lines may stay in English or read a little stiffly. Corrections welcome (open an issue).

The app opens in your device's language when it has it, in English otherwise. **Settings → Language** changes it any
time: a menu you can fold, with a search box, each language written in its own name. Every text is in the app itself
(`web/lang/`): nothing is translated online and nothing is downloaded.

## Special thanks

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Edit"></a><br><b>Edit</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Settings (everything off)</b></td></tr>
</table>

<sub>The screenshots are the app's own interface made from this code (the small *Web* label next to its name is the preview mode they were taken in). Paths shown are made up (`C:\Users\You\…`).</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is, and Settings → Start setup → **Run the start setup again** shows it again. **Ask before quitting** (Settings, off) makes the X and Quit ask first.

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

- **Check for updates** (when you press it, or each time it opens if you turn that on): asks this repository's
  Releases page for the newest version.
- **✨ Describe an edit** (only if you turn it on, add your key, and press Do it): your words and the timeline's layout
  (clip names, usually the file names, times and settings) go to Anthropic's API with your key.
- **The aGoldenHub card and bar** (Settings → aGoldenHub): the card shows one of the other public aGolden apps, with a link to
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (off at first) adds a bar that goes through them. Both are
  plain links: nothing is loaded or sent until you click one.

## Where it keeps things

- **Windows:** everything the app keeps is in one folder of your own Windows account, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (its settings, the recent-projects list if you turn it on, preview copies, the draft of the open project, the preview volume, your Claude API key if you add one), `Files` (your exports and voice-overs (`Files\Recordings`), unless you pick another folder) and, if the app needs a helper program, `bin` (checked against its
  SHA-256 before every start; nothing is run from a temporary folder). Only your account can open it, so each account
  on a shared PC has its own.
- **Linux:** the same, in `~/aGolden/aGoldenEditor`.
- **The .exe (or AppImage) can sit in any folder** and you can move it any time: nothing depends on where it is. It never
  moves by itself.
- **Coming from an earlier version:** its settings are moved here once from `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  the old folder is removed only after the copy is checked. A files folder an earlier version used that still holds
  files keeps being used (nothing moves by itself).
- **Keys (your Claude API key) are kept encrypted:** on Windows with Windows' own protection for your account (DPAPI), on Linux in the
  system keyring (without a keyring: only while the app runs, so you enter it again next time).
  One an earlier version kept in plain text is encrypted the first time it's read.

**Settings → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: only the exports it made there (its export list) move; anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** shows where the app itself is.

## What it writes on your computer

While the app runs, it looks about twice a second for two small note files in its own `Settings` folder: `quit.txt`, left by [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) before it updates, uninstalls or closes the app, or by a second copy of this app when you choose its **Force close** (the open copy then quits the normal way), and `raise.txt`, left by aGoldenHub when you click the app there while it is already open (it comes to the front). The app deletes the note and reads nothing from it; it also deletes a leftover one when it starts. Nothing goes online.

- your projects (`.agedit`) where you save them, and exports in C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; or the folder you choose in
  Export);
- voice-overs you record, in C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- in its `Settings` folder: its settings, where ffmpeg is if you chose it with Choose a file…, the list of recent projects (only if you turn on **Remember my recent
  projects**; ✕ takes one off), lighter preview copies
  of videos that can't be played as they are (only if you turn that on), and a draft of the open project (every 20
  seconds only if you turn that on, or when you choose Save as draft before closing).

## ffmpeg

The app uses **ffmpeg** for adding your videos, pictures and sound, preview copies and every export, but doesn't come with it: you get it yourself, from its makers, under its own
licence (the GNU GPL).

- **Windows:** **Settings → Tools → Get it**. Only when you press it, and after saying which file, how big, and from
  where, it downloads the newest stable ffmpeg build from [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; that page shows how each build is made and from which sources), checks it against the SHA-256 GitHub
  gives for that file, and unpacks `ffmpeg.exe` and `ffprobe.exe` (with the build's licence) into the app's own
  folder. Nothing is installed in Windows. Unpacking uses Windows' own `tar.exe` (in `System32`); if that fails, Windows
  PowerShell's `Expand-Archive` is tried. Both are part of Windows, run hidden, and nothing more is sent over the
  internet. If neither works, the message says what each one answered and where the downloaded file is kept, so you
  can unpack it yourself and use **Choose a file…** (that message is in English only for now).
- ffmpeg from **Get it** is kept in one folder, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Other aGolden apps use the same folder, so ffmpeg you got in one of them is found by the others: get it once. It is looked in first, then the file you chose, the usual install folders and PATH.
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
- **No log server:** the app has no address to send logs or reports to.
- **Build it yourself:** fork the repo and run the *Build apps* workflow, or on your PC (Node.js 22):
  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Reset the app** and **Uninstall** can't be undone: they delete its settings, the recent-projects list, the project draft and your Claude API key (your project files stay where you saved them). **Files you saved stay** unless you tick the box below.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app
asks once more and shows exactly what goes and what stays; nothing happens unless you say Yes.

- **Reset the app** empties its `Settings` folder and opens it again.
- **Uninstall** removes its `Settings` and `bin`, its shortcuts and starting with Windows (Linux: at sign-in), then tells you
  where the .exe is (it is deleted too only when it sits inside the app's folder; otherwise delete it yourself).
  **Exports and voice-overs stay**, unless you tick **Also delete my saved files (N files, X MB)** (unticked at first). A folder you
  picked yourself always stays. The app's folder goes only if nothing is left in it.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenEditor.exe` wherever you put it, then `C:\Users\<you>\aGolden\aGoldenEditor`
(its `Files` folder holds what you saved: keep it if you want it). If you turned on *Start with Windows*, turn it off first. Tools you got with *Get it* are in `%LOCALAPPDATA%\aGolden tools` (other aGolden apps use them too: delete it only if none needs them).

**Linux:** Close it (also from the tray) and delete `aGoldenEditor.AppImage`, then `~/aGolden/aGoldenEditor`. If you turned on *Start when I sign in*,
turn it off first (or delete its file in `~/.config/autostart`). A key kept in your system keyring stays there until you remove
it with your desktop's keyring app. Tools are in `~/.local/share/aGolden tools`.

## What changed

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, see [LICENSE](LICENSE). The free tools it uses have their own licences (see above). A hobby project, provided as is, without warranty.
