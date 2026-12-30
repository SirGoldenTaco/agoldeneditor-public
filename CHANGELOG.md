# What changed in aGoldenEditor

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.13.0

- **New: several projects at once, in tabs.** Every project has its own tab in the top bar: **+** or **Ctrl+T** opens one, **×** or **Ctrl+W** closes it, **Ctrl+Tab** goes to the next; up to twelve can be open. Each has its own Undo, preview and draft, and all exports share one queue. Closing a tab asks about that project only. After a crash the app offers to open what was open before; changes that weren't saved are there only with **Keep a draft every 20 seconds** on (Settings; it starts off).
- **New: a Crop button** next to Split (or **R**): draw the part of the picture to keep. After a split it can crop every part of that video the same way.
- **New: the crop can move across the clip,** from a start spot to an end spot, to follow someone. The preview and the export do the same thing.
- **New window (Windows and Linux).** The app draws its own window now: the name, the menu and the window buttons hang from the frame, in place of the plain title bar. Moving it, resizing it and dragging it to an edge of the screen work as before. The one difference on Windows 11: resting the mouse on the maximize button no longer shows its layout choices; **Win + Z** still does.
- **New: Motion** (**Settings → Display → Motion**): Full, Calm or Off. Buttons light up as the mouse comes near, pages slide the way you go, and pop-ups open from the button you pressed. It starts **Off**, and stays off while your system's own animations are off.
- **New: Settings → Suggest or report a bug.** Two buttons open this app's page on GitHub in your browser, with the app's version and your system filled in. You write and send it yourself; the app sends nothing.
- **Fixed:** the crop screen's Done and Cancel were covered by the clip's settings; a clip played backwards now starts from its exact last frame in the export.
- **A new version opens as the new version (Windows),** also when an older one is still open. Before, it started the old one again; now the app asks to close the older one first, and says which version is open.
- **Fixed (Windows): the taskbar icon no longer goes blank after an update.** Windows took the icon from a Start menu entry that pointed at the old version's temporary folder. The entry now follows the .exe you keep, and starts the app again when you click it.
- **Windows' firewall keeps its answer after an update** (from this version on): every version unpacks to the same folder, so it's asked at most once more.
- **Backup:** one button per copy; Bring back shows first what would change. With WebDAV / Nextcloud, your computers list each other's copies, and only the number of copies you chose is kept there.
- **Easier to read:** in the Light theme every button can be read, and the main button of a pop-up is gold in every theme.
- **Settings say things once:** doubled rows, buttons and lines are gone.
- **Languages:** the messages when a file can't be read, a recording can't be saved or an export stops are translated in all 14 other languages.
- **Clean-up:** code nothing used any more is gone.

No new internet connections, and every new setting starts off.

## 1.12

- **New look: the video first.** On a computer, Edit shows the video edge to edge with its buttons over it (they fade while it plays and the mouse is elsewhere). Your media is one film strip under it, with a search box, then the timeline. A clip's (or the project's) settings open over the video from the button in its corner. A narrow window keeps the stacked page.
- **New: Export presets.** YouTube 1080p and 4K, Discord 10 MB, Small file, GIF, Sound only and Master, and your own: **Save these settings as a preset** (kept on this computer). Beside the settings: a frame of your video and about how big the file will be (and how long it will take, once one export has finished on this PC).
- **New: transitions.** A clip that touches the one before it has **Transition**: Dissolve (as before), **Dip to black**, **Slide in from the right** or **from the left**, with its length. The preview and the export do the same thing.
- **New: effects.** **Blur an area** (a box over a face, a name or a number plate, with its strength), **Green screen** (a colour you pick becomes see-through, with how close a shade has to be), and **Backwards**: a video or sound clip can play in reverse. Backwards is jerky and silent in the preview, smooth and with its sound in the export; it is meant for short clips.
- **New for sound:** the **volume can change across a clip**, from one value to another (**Volume changes**). **Under other sound** lowers a sound clip by 6, 12 or 18 dB while a clip with sound plays on another row, the same in the preview and the export. **Remove silences** first shows the clip's sound with the parts that would go in red, how many and how much shorter, with three settings to try; nothing changes until **Remove them**.
- **New: Settings → AI/Internet** (replaces the Claude card and the Show AI features switch). **Internet** starts off: while it's off nothing in the app goes online except update checks (their own switches), so **Get it** (Settings → Tools) needs it on. **Who answers ✨** starts at **Off** (no ✨ bar anywhere); besides Claude (your own key) you can now pick **OpenRouter** (your own key), **Other service** (an OpenAI-compatible address and key you type) or **On this PC (Ollama)** (nothing leaves your computer). Tick several and each ✨ asks which one answers this time. A Claude key you added before is kept: pick Claude in the list to use it.
- **New: Backup (off at first):** the save icon next to Settings. Copies of the app's settings go to a folder, a USB key or WebDAV / Nextcloud (only while Internet is on), each change, once a day or only when you press; **Lock with a password** encrypts the copy, **Compare** shows what a copy would change and **Bring back** restores it.
- **New: Settings → Logs.** The app keeps a short list of its own errors on this computer only; nothing is sent. **Export my logs** saves a copy with personal details taken out and shows it to you first.
- **New look, the same as the other aGolden apps:** the tabs as one row of joined buttons in the top row, Settings on the right. On a wide window Settings is a board: every group a card in 2 or 3 columns, one search on top that also finds near matches, Updates and the Danger zone across the bottom. **Where the app is** shows the .exe (AppImage) with **Show** and **Move…**.
- **Start setup:** a path of steps you can jump along, each step's settings as large cards with what you changed and Undo; fewer, fuller pages, and Back and Next always in view. It can bring the theme, language, aGoldenHub bar and Window switches over from another aGolden app on this computer (off at first).
- **Long projects:** a very long timeline no longer fails to export on Windows' command-line limit. If it still has too many clips for one export, the app says to export it in parts with In and Out.
- **Check for updates** opens a screen with each step; what's happening now stays at the top. An update download that is cut off or isn't a program is refused and says why.
- **Big text and narrow windows:** text size is the window's real zoom now; the top row stays one row (the app's own things shorten first, then Check for updates and Settings become icons), 150%/200% text counts as a narrower window when the layout is picked (the Export panels stack instead of pushing the queue out of the window), pop-ups and messages stay inside the window, and the Settings chips no longer cover the page.
- **Touch screens:** swipe left or right to change tabs.
- **Fixed:** with **Get it**'s copy there, a file you picked with **Choose a file…** (Settings → Tools) was not used; it now comes first. A cut-off **Get it** download is refused and nothing half-unpacked is left. On Linux the top row said Windows. The ✕ that removes an empty timeline row was cut off. Restoring a backup only writes the app's own setting names. Uninstall's "These stay" now lists Backup's copies.
- **Languages:** many messages, tooltips and settings that still showed in English are now translated in all 14 other languages (with a local AI model, then checked).

New internet connections only when you turn them on: WebDAV backups (Internet starts off) and the AI choices you pick (AI starts at Off). Every setting stays off.

## 1.11

- **Fixed: Fit didn't show long projects whole.** On the timeline, Fit stopped at about 20 minutes, so the rest of a longer project was off screen. Fit now shows the whole project however long it is, and the ruler counts in 20 min, 30 min and hours when zoomed far out.
- **Languages:** the app now shows itself in 15 languages. It opens in your device's language when it has it, in English otherwise; Settings → Language changes it. Translated with a local AI model and checked; nothing is translated online.
- **Force close asks first:** if you open a second copy and choose Force close while the open copy runs as administrator, a pop-up now says Windows PowerShell would be started once, without a window, to ask Windows for administrator rights, and does it only after **Yes**. Since version 1.10 this step ran without that pop-up (Windows' own administrator prompt still asked first), and the page didn't mention it; the page now does.
- **Top row:** a thin line now sits after the platform name (Windows, Linux…), so the platform isn't taken for a tab. It stays halfway between the name and the first tab, also with bigger text.
- **Fixed: Settings could flicker.** Settings kept redrawing itself: the app rewrote its name and version in the top-left corner after every change on the page, and the rolling aGoldenHub line woke the Settings sections every few seconds. Both now happen only when something really changes, so Settings stays still.

No new internet connections, and every setting stays off.

## 1.10

- **New layout: nothing folds any more.** Every group of Settings and every card with a title is always open: no fold arrows, no Expand all / Collapse all. Two things stay folded on purpose: the Danger zone and the language list. Cards sit in columns, as many as fit (one on a narrow window, up to four on a wide one, never more columns than cards), and Settings uses the same columns, with its search box. Text and search boxes now have the app's own look instead of the system's.
- **New: Settings → Show AI features (off at first).** Until you turn it on, nothing about AI shows anywhere in the app, every AI setting is off and nothing is sent to an AI; the start setup shows only this switch.
- **Get it (Settings → Tools): when GitHub's hourly limit is reached,** the message says so plainly, with the time to try again.
- **The app can be asked to close itself.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) updates, uninstalls or closes this app while it is open, it leaves a small note file (`quit.txt`) in this app's own `Settings` folder; the app sees it within half a second, deletes it and quits the normal way. **Force close**, when you open a second copy, uses the same note first, so it also works when the open copy runs as administrator. Nothing is read from the note and nothing goes online.
- **Update checks no longer count against GitHub's hourly limit.** The newest version is read from where this repo's plain "newest release" address on `github.com` points, and the download uses the file's plain link (before: `api.github.com`). If GitHub ever answers "too many", the app tells you the time to try again.
- **Removed:** unused code: the error-log calls, and code that handled the names of the developer's own copies of the apps. None of it did anything in this public copy.

No new internet connections (the update check now asks `github.com` instead of `api.github.com`), and every setting stays off.

## 1.9

- **Fixed: "Couldn't unpack it" after Settings → Tools → Get it.** The app called Windows' unpacker by its short name; it now calls Windows' own `tar.exe` in `System32` by its full path, and if that fails, tries Windows PowerShell's `Expand-Archive`. Both are part of Windows and run hidden.
- **A failed unpack now says why:** what each unpacker answered, and where the downloaded file is kept, so you can unpack it yourself and use **Choose a file…**. This message is in English only for now.
- **Removed: unused code** about an update key, an error-log sender and its collector, and a sign-in spot. None of it did anything in this public copy (no key, no address, nothing sent); the app asks GitHub without an account, as it always did.
- Nothing new is sent over the internet, no new setting, and every setting stays off.

## 1.8

- **Settings: search, Expand all, Collapse all.** Under the Settings title, a search box keeps only the groups of settings that hold the words you type (what you type stays in the app: nothing is saved or sent), and two buttons open or fold every group at once. While you search, a matching group is shown open even if it was folded.
- **Fixed: the aGoldenHub bar sat over the start setup.** With the bar turned on, it covered the setup's own buttons at the bottom. The bar now stays hidden until the start setup is closed.
- **Fixed: on a wide window, a start-setup step could squeeze into a narrow column,** with a second "Settings" title above it. In the start setup there is one column now, and no extra title or search row.
- **Fixed: on a wide window, Settings could leave a column almost empty.** A group of cards that the page keeps together counted as one block, so it all went to one column. Each card is placed by itself now.
- **(Windows) The open app can be asked to come to the front.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) is used and you click this app there while it is already open, and Windows won't let the Hub bring the window up itself (the app sits in the tray, for example), the Hub leaves a small note file, `raise.txt`, in this app's own settings folder; the app sees it within half a second, deletes it, and brings its window up. No second copy is started for it. Nothing is read from the note and nothing goes online.

No new internet connections, and every setting stays off.

## 1.7

- **The app uses the window's whole width** and adapts when you resize it, on every tab. Settings shows its cards in two or three columns on a wide window and in one on a narrow one.
- **Pop-ups are easier to read:** a line under the app's name, a bigger title and bigger buttons; files and folders are shown in their own boxes; a short text no longer gets a scroll bar.
- **Fixed: an empty tick box in pop-ups** that have no tick box.
- **The Quit question has a tick box: Don't ask again.** Ticking it and pressing Quit turns **Ask before quitting** off; Settings turns it back on. No other pop-up has it.
- **Fixed: Settings could show a group meant for another device** (a phone-only group on the PC).
- **Settings uses the whole width** (it had its own narrower column).

No new internet connections, and every setting stays off.

## 1.6

- **Changed: everything the app keeps is in one folder,** `C:\Users\<you>\aGolden\aGoldenEditor` (Linux `~/aGolden/aGoldenEditor`): `Settings`, `Files` and, if it needs one, its helper program in `bin` (checked against its SHA-256 before every start). Your settings are moved there once from `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`); the old folder is removed only after the copy is checked.
- **Changed:** the .exe and the AppImage run from any folder, and you can move them any time; the app never moves itself.
- **Changed: your Claude API key is kept encrypted** (Windows: DPAPI; Linux: the system keyring, or only while the app runs if there's none). One kept in plain text by an earlier version is encrypted the first time it's read.
- **Changed: Danger zone.** **Uninstall** now also removes the app's settings, and **keeps your saved files** unless you tick **Also delete my saved files (N files, X MB)** (unticked). **Reset the app** empties only its settings. A folder you picked yourself always stays.
- **Changed:** every pop-up is the app's own, in its look. A command window (while an update installs, or for Reset / Uninstall) is announced first by a pop-up saying what it does.
- **New: Settings → aGoldenHub:** a card showing one of the other public aGolden apps, with a link to [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), and **Show the aGoldenHub bar at the bottom of the app** (off). Plain links: nothing is loaded or sent.
- **Changed: Settings** is one panel with a card per group; each group's title folds it (remembered on this device).
- **Fixed:** opening the app right after closing it no longer says it's already open: it waits a few seconds and opens.
- **New:** a **Preview volume** slider under the monitor (kept on this device only, never in a project or an export).
- **New:** **Ctrl + mouse wheel** zooms the timeline; **Alt** no longer opens a menu bar.

No new internet connections, and every setting stays off (the new aGoldenHub bar too).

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
