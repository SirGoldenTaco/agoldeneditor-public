## What changed

- **Fixed: "Couldn't unpack it" after Settings → Tools → Get it.** The app called Windows' unpacker by its short name; it now calls Windows' own `tar.exe` in `System32` by its full path, and if that fails, tries Windows PowerShell's `Expand-Archive`. Both are part of Windows and run hidden.
- **A failed unpack now says why:** what each unpacker answered, and where the downloaded file is kept, so you can unpack it yourself and use **Choose a file…**. This message is in English only for now.
- **Removed: unused code** about an update key, an error-log sender and its collector, and a sign-in spot. None of it did anything in this public copy (no key, no address, nothing sent); the app asks GitHub without an account, as it always did.

Nothing new is sent over the internet, no new setting, and every setting stays off.
