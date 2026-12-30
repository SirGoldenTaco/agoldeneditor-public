## What changed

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
