# What changed in aGoldenEditor

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.5

- **Fixed:** the Claude features stopped working with the newest Claude models (an error saying "tool_choice: type tool and any are not supported for this model"). They work again; nothing more about you is sent.
- **Changed:** when there's only one file to move, the question says "Move it" / "Leave it where it is".

## 1.4

- **⚠ Fixed: changing the files folder could move files that weren't the app's.** In 1.3, after you had picked a folder of your own in Settings (exports folder), changing the folder again offered to move **every** file in that folder, not only this app's. If you pressed **Move them**, those files were moved (never deleted) into the folder you switched to: look there to put them back. Now only the exports the app made there (its export list) move; anything else in a folder you picked stays, and if there's nothing of its own, nothing is asked.
- **New:** Settings → **This app's folder** (where the app is installed), with **Open**.
- **Changed: where your exports go** (Windows and Linux): your own `C:\Users\<you>\aGolden\aGoldenEditor\Files` (voice-overs in its `Recordings` folder; Linux `~/aGolden/aGoldenEditor/Files`), made when the first one is saved, so each account on a shared PC has its own. A folder an earlier version used that still holds exports keeps being used: nothing moves by itself.
- **Changed:** **Check for updates** says why GitHub said no (its hourly limit for your network, no release yet, or a refused request) instead of a general error.

Settings unchanged (all off). No new internet connections.

## 1.3

- **Fixed:** when opened from another app (for example [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)), the app could take that app's file for its own: its Danger zone showed the wrong file, and Uninstall or a self-update could have acted on it. It now always checks and uses its own file.

## 1.2

- **A missing tool no longer makes a feature fail:** adding videos, pictures or sound, or exporting, without ffmpeg shows a pop-up that says so, with **Go to Settings → Tools**. Nothing starts.
- **Fixed:** after **Get it** (Settings → Tools), the Export tab finds ffmpeg right away, without restarting the app.
- **New: Start setup.** The first time you open the app, and once after this update, a short setup goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is. Settings → Start setup → **Run the start setup again** shows it again.
- **New, off: Ask before quitting.** The X (when it doesn't close to the tray) and **Quit** ask first.
- **New: Settings → Danger zone** (folded until you open it): **Reset the app**, **Uninstall** and **Uninstall and delete its settings**. Each button must be pressed 3 times, then the app asks once more and shows what will be deleted. Uninstall removes the app's own file, its own folder in `%LOCALAPPDATA%\Programs` if it was installed there (in an unzipped copy: only the files on the app's own list, written when it was built, that are still exactly as they were: same name, size and SHA-256), its Start menu shortcuts and starting with Windows. Folders go only if nothing else is left in them. What only works once the app has closed is done by one plain, visible command window; no script file, nothing hidden. Files you saved with the app always stay.
- **Your files go to `Documents\aGoldenEditor`** (Linux: `~/Documents/aGoldenEditor`) unless you pick another folder. A folder used before stays in use while it has files in it.
- **Fixed:** the top bar is readable in the Light theme.

No new internet connections.

## 1.1 — first public release

- **First public release:** a video editor with a timeline and an export queue, on your own computer: add videos, pictures and sound, split, trim, move, fade, titles, colours, speed, voice-over, Undo / Redo; export MP4, MKV, WebM, MOV, GIF or sound only.
- **Everything starts off:** every switch, including ✨ Describe an edit (works only with your own Claude API key) and the recent-projects list. The app doesn't go online until you press *Check for updates* or *Get it*.
- **ffmpeg isn't packed in:** Settings → Tools finds one already on your computer (usual folders, winget, Chocolatey, Scoop, PATH), lets you point to it with *Choose a file…*, or gets it from its official builds with *Get it* (asks first, checked by SHA-256). Tools are kept in one folder every aGolden app shares, so you get each tool once.
- **Clear messages:** without ffmpeg, it says what it needs instead of failing.
- **Windows and Linux** (64-bit). No Android version yet.
