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
- **Nothing is switched on at first.** Every switch in Settings starts off (snapping, drafts, preview copies, clip
  pictures and sound shapes in the timeline, remembering recent projects, and the others): turn on what you want.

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

## What it sends over the internet

By itself: nothing. Nothing is loaded from the internet when it opens (the spell checker is off). Your videos,
pictures and sound never leave your computer.

- **Check for updates** (when you press it, or each time it opens if you turn that on): asks this repository's
  Releases page for the newest version.
- **✨ Describe an edit** (only if you turn it on, add your key, and press Do it): your words and the timeline's layout
  (clip names, usually the file names, times and settings) go to Anthropic's API with your key.

## Where your files go

Your exports (voice-overs in its `Recordings` folder) go in your own Windows account's folder, `C:\Users\<you>\aGolden\aGoldenEditor\Files` (Linux: `~/aGolden/aGoldenEditor/Files`), made when the first one is saved. Only your account can open it, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used (nothing moves by itself). **Settings → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: only the exports it made there (its export list) move; anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** shows where the app itself is.

## What it writes on your computer

- your projects (`.agedit`) where you save them, and exports in C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; or the folder you choose in
  Export);
- voice-overs you record, in C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- in the app's own settings folder: its settings, where ffmpeg is if you chose it with Choose a file…, the list of recent projects (only if you turn on **Remember my recent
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
  folder. Nothing is installed in Windows.
- ffmpeg from **Get it** is kept in one folder, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Other aGolden apps use the same folder, so ffmpeg you got in one of them is found by the others: get it once. It is looked in first, then the file you chose, the usual install folders and PATH.
- **Already have ffmpeg?** The app also finds it in its usual install folders, in the folders of winget, Chocolatey and
  Scoop, and on your PATH. Or press **Choose a file…** (Settings → Tools) to point at your copy (remembered on this
  device only; **Forget my choice** undoes it). It never looks in other apps' own folders.
- **Linux:** install it with your system's package manager (for example `sudo apt install ffmpeg`).

Until ffmpeg is there, the app says so (adding files and exporting need it).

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

> ⚠️ **Reset the app** and **Uninstall and delete its settings** can't be undone: they delete its settings and the recent-projects list (your project and export files stay). Plain **Uninstall** keeps them, so you get them back if you install the app again.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app asks once more and shows what will be deleted; nothing happens unless you say Yes. **Reset the app** deletes its settings and opens it again; **Uninstall** removes the app's own file (or, in an unzipped copy, only the files on its own list that are still exactly as built: same name, size and SHA-256), its Start menu shortcuts and starting with Windows; **Uninstall and delete its settings** does both. Folders go only if nothing else is left in them. One plain, visible command window does what only works once the app has closed. Files you saved with it always stay.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenEditor.exe`, then `%APPDATA%\aGoldenEditor` and, if you want, your files in `C:\Users\<you>\aGolden\aGoldenEditor\Files`. Tools you got with *Get it* are in `%LOCALAPPDATA%\aGolden tools` (other aGolden apps use them too: delete it only if none needs them). If you turned on *Start with Windows*, turn it off first.

**Linux:** Close it and delete `aGoldenEditor.AppImage`, then `~/.config/aGoldenEditor` and, if you want, `~/.local/share/aGolden tools`.

## What changed

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, see [LICENSE](LICENSE). The free tools it uses have their own licences (see above). A hobby project, provided as is, without warranty.
