<!-- source-sha256: ff799a16a81ad660de3dafcbeb02dd51c2b829343f9622688b8663d67726371f -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenEditor" width="100%"></p>

# aGoldenEditor

Ein Videoeditor mit Timeline und Exportwarteschlange. Für Windows und Linux.

- **Zuerst das Video:** Auf einem Computer ist das Video randlos mit den Schaltflächen darüber, deine Medien sind darunter ein Filmstreifen (mit einer Suchbox), dann die Zeitleiste; die Einstellungen eines Clips (oder des Projekts) öffnen sich über dem Video. Ein schmales Fenster behält die gestapelte Seite bei.
- **Bearbeiten:** Füge Videos, Bilder und Ton hinzu (oder ziehe sie hinein), ordne sie in Zeilen der Zeitleiste an, teile, kürze, verschiebe, blende ein/aus, ändere Größe, Position, Farbe und Geschwindigkeit eines Clips, füge Titel und farbige Hintergründe hinzu, nimm einen Voice-Over auf und rufe alles über Rückgängig / Wiederherstellen zurück. Projekte werden als `.agedit`-Dateien gespeichert, wo du es wählst.
- **Übergänge und Effekte:** Dissolve, Dip to black, Slide in from the right oder the left; **Bereich unscharf machen** (ein Gesicht, ein Name, ein Kennzeichen), **Green screen** und **Backwards** für kurze Clips. Die Vorschau und der Export machen dasselbe.
- **Zuschneiden** (neben Aufteilen oder **R**): den Teil des Bildes zeichnen, der bleiben soll, oder eine Form wählen. Dieser Teil kann sich im Clip auch von einer Startstelle zu einer Endstelle bewegen, um jemandem zu folgen.
- **Mehrere Projekte gleichzeitig**, jedes in einem eigenen Tab in der oberen Leiste (**Strg+T** öffnet einen, bis zu zwölf), mit eigenem Rückgängig und eigener Vorschau. Alle Exporte teilen sich eine Warteschlange.
- **Ton:** Die Lautstärke kann sich über einen Clip hinweg ändern; **Unter anderem Ton** senkt einen Tonclip um 6, 12 oder 18 dB, während eine andere Zeile Ton hat; **Stille entfernen** zeigt an, was entfernt würde (in Rot), mit drei Einstellungen zum Ausprobieren, bevor sich etwas ändert.
- **Exportieren:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF oder nur Ton (MP3, WAV, FLAC), in der Größe, dem Bilderraten und der Qualität, die du wählst, oder herunter auf eine Dateigröße. **Presets** (YouTube 1080p und 4K, Discord 10 MB, Small file, GIF, Sound only, Master und deine eigenen), ein Frame deines Videos und ungefähr, wie groß die Datei sein wird. Exporte gehen in eine Warteschlange und werden auf deinem Computer von **ffmpeg** erstellt (siehe unten: die App hilft dir, es zu bekommen; sie verwendet den Video-Encoder deiner Grafikkarte, wenn es einen gibt). Eine Zeitleiste mit zu vielen Clips für einen Export: Die App sagt, sie in Teilen mit In und Out zu exportieren.
- **✨ Eine Bearbeitung beschreiben** (optional, aus: Einstellungen → AI/Internet startet auf Aus): Schreibe, was du willst („cut 0:10 to 0:15“, „fade out the music at the end“), und die KI, die du gewählt hast, macht die Bearbeitungen; ein Rückgängig nimmt sie alle zurück. Nur das Layout der Zeitleiste wird gesendet (Clip-Namen, normalerweise die Dateinamen, Zeiten und Einstellungen), nie dein Video oder Ton. Wer antwortet, ist deine Wahl: **Claude** (dein eigener Schlüssel, `api.anthropic.com`), **OpenRouter** (dein eigener Schlüssel, `openrouter.ai`; kostenlose Modelle werden von Anbietern ausgeführt, die das Gesendete möglicherweise aufbewahren, und die Karte sagt das), **Other service** (jede OpenAI-kompatible Adresse und jeder Schlüssel, den du eingibst) oder **On this PC** (Ollama bei `127.0.0.1:11434`: nichts verlässt deinen Computer). Häkele mehrere an, und jeder ✨ fragt, welcher diesmal antwortet.
- **KI startet auf Aus und Internet startet aus.** Bis du eine KI in Einstellungen → AI/Internet wählst, wird nirgendwo in der App eine ✨-Leiste angezeigt und nichts wird jemals an eine KI gesendet. Während **Internet** aus ist, geht nichts in der App online, außer Update-Prüfungen (ihre eigenen Schalter).
- **Backup (optional, aus):** Das Speichern-Symbol neben Einstellungen. Kopien der Einstellungen dieser App an den Orten, die du wählst: ein Ordner (OneDrive-, Google Drive- und Dropbox-Ordner funktionieren auch), ein USB-Stick oder WebDAV / Nextcloud (eine Adresse, die du eingibst, nur wenn Internet an ist). Deine Schlüssel gehen nur in eine Kopie, wenn du sie mit einem Passwort sperrst (AES-256-GCM). **Vergleichen** zeigt, was eine Kopie ändern würde, und **Zurückbringen** stellt sie wieder her.
- **Einstellungen → Logs:** Die App führt eine kurze Liste ihrer eigenen Fehler nur auf diesem Computer (`Settings\logs\errors.txt`, höchstens 512 KB); nichts wird gesendet. **Meine Logs exportieren** speichert eine Kopie mit deinem Benutzernamen, dem Namen dieses Computers, deinem Home-Ordner, E-Mail- und Internetadressen und Schlüsseln entfernt, und zeigt sie an, bevor du sie speicherst.
- **Das gleiche Aussehen wie die anderen aGolden-Apps:** Die Tabs in der oberen Reihe, Einstellungen rechts. In einem breiten Fenster ist Einstellungen ein Board: jede Gruppe eine Karte in 2 oder 3 Spalten, eine Suche oben (sie findet auch ähnliche Treffer), Updates und die Danger zone unten quer. Großer Text (150 %, 200 %) zählt als schmaleres Fenster, und auf einem Touchscreen wischst du nach links oder rechts, um Tabs zu wechseln.
- **Nichts ist anfangs eingeschaltet.** Jeder Schalter in Einstellungen startet aus (Snapping, Entwürfe, Vorschau-Kopien, Clip-Bilder und Tonformen in der Zeitleiste, Erinnern an recente Projekte, Backup und die anderen): Schalte ein, was du willst.

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 und 繁體中文. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und anschließend
geprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (Issue öffnen).

Die App öffnet sich in der Sprache Ihres Geräts, sofern diese verfügbar ist, andernfalls auf Englisch. **Einstellungen → Sprache** ändert dies jederzeit: ein einklappbares Menü mit einer Suchbox, in der jede Sprache in ihrer eigenen Bezeichnung geschrieben steht. Jeder Text befindet sich in der App selbst (`web/lang/`): nichts wird online übersetzt und nichts wird heruntergeladen.

## Besonderer Dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Bearbeiten"></a><br><b>Bearbeiten</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Einstellungen (alle deaktiviert)"></a><br><b>Einstellungen (alle deaktiviert)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-crop-dark.png"><img src="docs/screenshots/editor-crop-dark.png" width="420" alt="Zuschneiden"></a><br><b>Zuschneiden</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Oberfläche der App, erstellt aus diesem Code (das kleine *Web*-Label neben ihrem Namen ist der Vorschau-Modus, in dem sie aufgenommen wurden). Die angezeigten Pfade sind erfunden (`C:\Users\You\…`).</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) führt ein kurzes **Start setup** durch jede Einstellung: ein Pfad aus Schritten, zwischen denen du springen kannst, wobei die Einstellungen jedes Schritts als große Karten mit deinen Änderungen und **Rückgängig** dargestellt werden, wobei Zurück und Weiter immer sichtbar sind. Es ändert sich nichts, außer du änderst es; **Start setup überspringen** lässt alles so, wie es ist, und Einstellungen → Start setup → **Start setup erneut ausführen** zeigt es erneut an. Wenn eine andere aGolden-App auf diesem Computer ihre Einstellungen gespeichert hat, kann das Setup deren Theme, Sprache, aGoldenHub-Leiste und Fenster-Schalter übernehmen (anfangs deaktiviert; es werden nur die eigenen Ordner dieser Apps auf diesem Computer gelesen). **Vor Beenden fragen** (Einstellungen, deaktiviert) lässt das X und Beenden zuerst fragen.

## Installation

Lade die neueste Datei von [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases) herunter:

- **Windows:** `aGoldenEditor.exe` (nichts zu installieren).
- **Linux:** `aGoldenEditor.AppImage`: Erlaube es, als Programm ausgeführt zu werden (`chmod +x`), und starte es dann.

Die App prüft nur dann auf Updates, wenn du es anforderst (Einstellungen → Auf Updates prüfen), oder jedes Mal beim Öffnen, wenn du diese Option aktivierst. Eine gefundene neue Version wird nur installiert, wenn du auf Aktualisieren klickst, es sei denn, du aktivierst **Sofort installieren, wenn ich auf „Auf Updates prüfen“ klicke** (Einstellungen → Updates, standardmäßig deaktiviert).

Die .exe und das AppImage können aus jedem beliebigen Ordner ausgeführt werden, in den du sie legst, und können jederzeit verschoben werden: Was die App speichert, befindet sich in
ihrem eigenen Ordner (siehe [Wo die App Daten speichert](#where-it-keeps-things)), nie daneben.

## Was es über das Internet sendet

Von allein: nichts. Beim Öffnen wird nichts aus dem Internet geladen (der Rechtschreibprüfer ist aus). Deine Videos,
Bilder und Töne verlassen deinen Computer nie.

**Einstellungen → AI/Internet → Internet** startet: Während es aus ist, geht nichts in der App online, außer **Nach
Updates suchen** (dafür gibt es eigene Schalter unter Updates). Wenn man es zuerst ausschaltet, sieht man, was stoppt.

- **Nach Updates suchen** (wenn man darauf klickt, oder jedes Mal beim Öffnen, wenn man das aktiviert): fragt die
  Releases-Seite dieses Repositories nach der neuesten Version.
- **✨ Eine Bearbeitung beschreiben** (nur, wenn man eine KI auswählt, ihren Schlüssel hinzufügt und auf Ausführen klickt):
  Deine Worte und das Layout der Timeline (Clipnamen, normalerweise die Dateinamen, Zeiten und Einstellungen) gehen an die
  gewählte KI: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), die Adresse, die man eingegeben hat (Anderer
  Dienst), oder nirgendwo außer diesem Computer (Auf diesem PC, `127.0.0.1:11434`). **Test** und **Aktualisieren** fragen
  diesen Dienst nach seiner Modellliste.
- **Sichern auf WebDAV / Nextcloud** (nur, wenn man diesen Ort hinzufügt und Internet an ist): Die Kopie der Einstellungen
  geht an die eingegebene Adresse, mit dem Benutzernamen und App-Passwort, die man angegeben hat.
- **Herunterladen** (Einstellungen → Werkzeuge, nur mit Internet an, wenn man darauf klickt und ja sagt): fragt die
  GitHub-Release-Seite von ffmpeg nach dem neuesten Build und lädt dann diese eine Datei herunter (siehe [ffmpeg](#ffmpeg)).
- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen
  aGolden-Apps, mit einem Link zu [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **aGoldenHub-Leiste unten in der App anzeigen** (anfangs aus) fügt
  eine Leiste hinzu, die durch sie hindurchgeht. Beide sind einfache Links: Es wird nichts geladen oder gesendet, bis man
  auf einen klickt.

## Wo sie ihre Daten ablegt

- **Windows:** Alles, was die App speichert, befindet sich in einem Ordner Ihres eigenen Windows-Kontos: `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (deren Einstellungen, Ihre eigenen Export-Voreinstellungen, die Liste der letzten Projekte, falls Sie sie aktivieren, Vorschaukopien, der Entwurf des offenen Projekts, das Vorschauvolumen, Ihre AI-Tasten, falls Sie welche hinzufügen, verschlüsselt, und `logs` mit deren eigenen Fehlern), `Backups` (Kopien, die Backup erstellt, nur wenn Sie es aktivieren), `Files` (Ihre Exporte und Voice-Overs (`Files\Recordings`), es sei denn, Sie wählen einen anderen Ordner) und, falls die App ein Hilfsprogramm benötigt, `bin` (wird vor jedem Start anhand des
  SHA-256-Werts geprüft; es wird nichts aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann es öffnen, daher hat jedes Konto
  auf einem geteilten PC sein eigenes.
- **Linux:** dasselbe, unter `~/aGolden/aGoldenEditor`.
- **Die .exe (oder AppImage) kann in jedem Ordner liegen** und kann jederzeit verschoben werden: nichts hängt davon ab, wo sie sich befindet. Sie wird nie
  von selbst verschoben. Einstellungen → **Ort der App** zeigt sie an: **Anzeigen** öffnet ihren Ordner, **Verschieben…** kopiert sie in einen Ordner,
  den Sie wählen, verschiebt „Mit Windows starten“ und ihre Shortcuts zur neuen Datei, startet von dort neu und löscht die alte Datei.
- **Kommen Sie von einer früheren Version:** deren Einstellungen werden einmalig von `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`) hierher verschoben;
  der alte Ordner wird erst nach Überprüfung der Kopie entfernt. Ein Dateien-Ordner, der von einer früheren Version verwendet wurde und noch
  Dateien enthält, wird weiterhin verwendet (nichts wird von selbst verschoben). Eine Claude-Taste, die in einer früheren Version hinzugefügt wurde, wird beibehalten: Wählen Sie Claude in
  Einstellungen → AI/Internet, um sie zu verwenden.
- **Tasten und Passwörter (Ihre AI-Tasten sowie die WebDAV- und Backup-Passwörter) werden verschlüsselt gespeichert:** auf Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), auf Linux im
  System-Keyring (ohne Keyring: nur während die App läuft, sodass Sie es beim nächsten Mal erneut eingeben müssen).
  Eine, die eine frühere Version im Klartext gespeichert hat, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Speicherort der Dateien → Ändern…** wählt einen anderen Ordner; **Standard verwenden** kehrt zurück. Wenn Sie es ändern, fragt die App, ob das bereits Gespeicherte verschoben werden soll: Nur die dort erstellten Exporte (deren Exportliste) werden verschoben; alles andere in diesem Ordner bleibt erhalten, und wenn es nichts Eigenes gibt, wird nicht gefragt. Einstellungen → **Ordner dieser App** → **Öffnen** öffnet `C:\Users\<you>\aGolden\aGoldenEditor`.

## Was es auf Ihrem Computer schreibt

Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Settings`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) hinterlassen wird, bevor die App aktualisiert, deinstalliert oder geschlossen wird, oder von einer zweiten Kopie dieser App, wenn Sie deren **Force close** wählen (die offene Kopie wird dann auf die normale Weise beendet), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie die App dort anklicken, während sie bereits geöffnet ist (sie kommt dann in den Vordergrund). Die App löscht die Notiz und liest nichts aus ihr; sie löscht auch eine verbliebene Notiz beim Start. Nichts wird online gesendet.

- Ihre Projekte (`.agedit`), wo Sie sie speichern, und Exporte in C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; oder der Ordner, den Sie in
  Exportieren wählen);
- Sprechertexte, die Sie aufnehmen, in C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- in ihrem `Settings`-Ordner: ihre Einstellungen, wo ffmpeg liegt, falls Sie es mit Datei auswählen… gewählt haben, die Liste der letzten Projekte (nur wenn Sie **Meine letzten Projekte merken** aktivieren; ✕ entfernt eines), leichtere Vorschaukopien von Videos, die so nicht abgespielt werden können (nur wenn Sie das aktivieren), einen Entwurf des offenen Projekts (alle 20 Sekunden nur wenn Sie das aktivieren, oder wenn Sie Speichern unter Entwurf wählen, bevor Sie schließen), Ihre eigenen Export-Voreinstellungen, Ihre AI-Schlüssel (nur wenn Sie welche hinzufügen, verschlüsselt), ihre Fehlerliste (`logs\errors.txt`, maximal 512 KB, eine ältere Datei wird aufbewahrt; Zurücksetzen leert sie),
  und `look.json` (ihr Thema, Sprache, aGoldenHub-Leiste und Fenster-Schalter, damit der Starteinstellung einer anderen aGolden-App diese anbieten kann);
- Kopien von Backup, nur wenn Sie Backup aktivieren: in `C:\Users\<you>\aGolden\aGoldenEditor\Backups` (Linux
  `~/aGolden/aGoldenEditor/Backups`) und den Orten, die Sie ausgewählt haben;
- während ein sehr langer Zeitstrahl exportiert wird, seine Filterliste in einer Datei im eigenen temporären Ordner des Exports.

## ffmpeg

Die App verwendet **ffmpeg**, um deine Videos, Bilder und Töne hinzuzufügen, Vorschaukopien zu erstellen und für jeden Export, ist aber nicht enthalten: Du erhältst es selbst, von seinen Machern, unter seiner eigenen
Lizenz (die GNU GPL).

- **Windows:** **Einstellungen → Werkzeuge → Herunterladen** (dafür muss **Internet** aktiviert sein: Einstellungen → KI/Internet, standardmäßig deaktiviert). Erst wenn du darauf klickst und nach Angabe, welche Datei, wie groß und von
  wo, lädt es den neuesten stabilen ffmpeg-Build von [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; diese Seite zeigt, wie jeder Build erstellt wird und aus welchen Quellen), prüft ihn anhand des SHA-256-Werts, den
  GitHub für diese Datei angibt, und entpackt `ffmpeg.exe` und `ffprobe.exe` (mit der Lizenz des Builds) in den eigenen
  Ordner der App. Ein abgebrochener Download wird abgelehnt, und es bleibt nichts halb entpackt zurück. In Windows wird nichts installiert. Zum Entpacken wird das eigene `tar.exe` von Windows (in `System32`) verwendet; wenn das fehlschlägt, wird Windows
  PowerShell's `Expand-Archive` versucht. Beide sind Teil von Windows, laufen im Hintergrund und es wird nichts weiter über das
  Internet gesendet. Wenn keines funktioniert, sagt die Meldung, was jeweils geantwortet hat und wo die heruntergeladene Datei gespeichert ist, damit
  du sie selbst entpacken und **Datei auswählen…** verwenden kannst (diese Meldung ist vorerst nur auf Englisch).
- ffmpeg aus **Herunterladen** wird in einem Ordner gespeichert, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-Apps verwenden denselben Ordner, sodass ffmpeg, das du in einer davon erhalten hast, von den anderen gefunden wird: lade es nur einmal herunter. Die Datei, die du mit **Datei auswählen…** gewählt hast, hat Vorrang, dann dieser Ordner, die üblichen Installationsordner und der PATH.
- **Hast du bereits ffmpeg?** Die App findet es auch in den üblichen Installationsordnern, in den Ordnern von winget, Chocolatey und
  Scoop sowie auf deinem PATH. Oder drücke **Datei auswählen…** (Einstellungen → Werkzeuge), um auf deine Kopie zu zeigen (nur auf diesem
  Gerät gespeichert; **Meine Auswahl vergessen** hebt sie auf). Es wird nie in den eigenen Ordnern anderer Apps gesucht.
- **Linux:** installiere es mit dem Paketmanager deines Systems (zum Beispiel `sudo apt install ffmpeg`).

Bis ffmpeg vorhanden ist, teilt die App dies mit (das Hinzufügen von Dateien und das Exportieren benötigen es).

## Pop-ups und Befehlsfenster

Jede Frage und jede Meldung ist ein eigenes Pop-up der App mit eigenem Erscheinungsbild. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up in der App kündigt dies vorher an und erklärt, was es tut: während eine Installation läuft (**Update to v…**, **Force update** oder **Install right away when I press Check for updates**: Die eigene Eingabeaufforderung von Windows wartet darauf, dass die App geschlossen wird, legt die neue Version anstelle der alten .exe ab, öffnet die App erneut und schließt sich selbst) und für **Reset the app** / **Uninstall** im Bereich Danger zone (es schließt die Aufgabe ab, sobald die App geschlossen wurde).

**Erzwungenes Beenden** (wird angeboten, wenn eine zweite Kopie geöffnet wird, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Beenden verweigert, erscheint ein Popup, das dies mitteilt und zunächst fragt. Erst nach **Ja** startet die App Windows PowerShell einmalig, ohne Fenster, um Windows um Administratorrechte zu bitten (Windows zeigt seine eigene Abfrage) und schließt diese Kopie; es wird nichts anderes ausgeführt. **Nein** lässt alles so, wie es ist.

Die **Beenden …?**-Frage (wird angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein **Nicht mehr fragen**-Kästchen: Wenn Sie dieses ankreuzen und **Beenden** drücken, wird **Vor dem Beenden fragen** deaktiviert, und Einstellungen aktiviert es wieder. Kein anderes Pop-up hat ein solches Kästchen; die Gefahrenzone und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst nachprüfen

- **Der Code:** Alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Von GitHub erstellt:** Jede Version wird von GitHub Actions aus diesem Code erstellt ([`.github/workflows/build.yml`](.github/workflows/build.yml)), auf den eigenen Maschinen von GitHub (Windows und Linux); nichts wird manuell hochgeladen. Jede Version benennt den Commit und verlinkt auf den exakten Build.
- **Signierte Attestationen:** GitHub signiert einen Nachweis darüber, welcher Build jede Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 und VirusTotal:** Jede Version listet die SHA-256-Prüfsumme jeder Datei auf und verlinkt deren VirusTotal-Scan (ca. 70 Antivirus-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Logs oder Berichte gesendet werden. Ihre eigene Fehlerliste bleibt auf diesem Computer (Einstellungen → Logs).
- **Selbst bauen:** Fork das Repository und führe den *Build apps*-Workflow aus, oder auf deinem PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Entfernen

> ⚠️ **App zurücksetzen** und **Deinstallieren** können nicht rückgängig gemacht werden: Sie löschen die Einstellungen, die Liste der letzten Projekte, den Projektentwurf, deine Export-Voreinstellungen, die Fehlerliste und deine AI-Keys (deine Projektdateien bleiben dort, wo du sie gespeichert hast, und die Kopien von Backup in `Backups` bleiben ebenfalls erhalten). **Gespeicherte Dateien bleiben erhalten**, es sei denn, du aktivierst das Kästchen unten.

**Über die App:** Einstellungen → **Gefahrenzone** (dunkelrot, zusammengeklappt, bis du sie öffnest). Drücke eine Schaltfläche 3-mal, dann fragt die App noch einmal nach und zeigt genau an, was gelöscht und was behalten wird; es passiert nichts, solange du nicht Ja sagst.

- **App zurücksetzen** leert den `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt `Settings` und `bin`, die Verknüpfungen und das Starten mit Windows (Linux: bei der Anmeldung), und zeigt dir dann an, wo sich die .exe befindet (sie wird nur gelöscht, wenn sie sich im App-Ordner befindet; andernfalls musst du sie selbst löschen).
  **Exporte und Sprechertexte bleiben erhalten**, es sei denn, du aktivierst **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig nicht aktiviert). Die Kopien von Backup in `Backups` bleiben ebenfalls erhalten (das Pop-up listet sie auf; lösche sie selbst, falls du sie entfernen möchtest). Ein Ordner, den du selbst ausgewählt hast, bleibt immer erhalten. Der App-Ordner wird nur gelöscht, wenn nichts mehr darin enthalten ist.

**Manuell:**

**Windows:** Schließe die App (auch aus der Systemleiste) und lösche `aGoldenEditor.exe`, wo auch immer du sie abgelegt hast, dann `C:\Users\<du>\aGolden\aGoldenEditor`
(der `Files`-Ordner enthält deine gespeicherten Dateien, und `Backups` die Kopien von Backup: behalte sie, falls du sie brauchst). Falls du *Mit Windows starten* aktiviert hast, deaktiviere es zuerst. Werkzeuge, die du mit *Holen* installiert hast, befinden sich in `%LOCALAPPDATA%\aGolden tools` (andere aGolden-Apps nutzen sie ebenfalls: lösche den Ordner nur, wenn keine App sie mehr benötigt).

**Linux:** Schließe die App (auch aus der Systemleiste) und lösche `aGoldenEditor.AppImage`, dann `~/aGolden/aGoldenEditor`. Falls du *Beim Anmelden starten* aktiviert hast, deaktiviere es zuerst (oder lösche die entsprechende Datei in `~/.config/autostart`). Ein Schlüssel, der in deinem System-Schlüsselbund gespeichert ist, bleibt dort, bis du ihn mit der Schlüsselbund-App deines Desktops entfernst. Werkzeuge befinden sich in `~/.local/share/aGolden tools`.

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). In der App: **Einstellungen → Idee vorschlagen oder Fehler melden** (öffnet diese Seite; die App selbst sendet nichts).

## Lizenz

MIT, siehe [LICENSE](LICENSE). Die kostenlosen Tools, die es verwendet, haben eigene Lizenzen (siehe oben). Ein Hobbyprojekt, bereitgestellt wie es ist, ohne Gewährleistung.
