# What changed in aGoldenEditor

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.1 — first public release

- **First public release:** a video editor with a timeline and an export queue, on your own computer: add videos, pictures and sound, split, trim, move, fade, titles, colours, speed, voice-over, Undo / Redo; export MP4, MKV, WebM, MOV, GIF or sound only.
- **Everything starts off:** every switch, including ✨ Describe an edit (works only with your own Claude API key) and the recent-projects list. The app doesn't go online until you press *Check for updates* or *Get it*.
- **ffmpeg isn't packed in:** Settings → Tools finds one already on your computer (usual folders, winget, Chocolatey, Scoop, PATH), lets you point to it with *Choose a file…*, or gets it from its official builds with *Get it* (asks first, checked by SHA-256). Tools are kept in one folder every aGolden app shares, so you get each tool once.
- **Clear messages:** without ffmpeg, it says what it needs instead of failing.
- **Windows and Linux** (64-bit). No Android version yet.
