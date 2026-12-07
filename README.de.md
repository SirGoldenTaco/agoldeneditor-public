<!-- source-sha256: 8842e9ea54c99c2b6ad5a5fc03ff37d54feb7c08e00e017b226af7046b0d4bf2 -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

# aGoldenEditor

Ein Videoeditor mit einer Zeitleiste und einer Exportwarteschlange. Für Windows und Linux.

- **Bearbeiten:** Videos, Bilder und Ton hinzufügen (oder einfach hineinziehen), sie in Zeilen in der Zeitleiste anordnen, teilen, kürzen, verschieben,
  übergangseffekte einfügen, Größe, Position, Farbe und Geschwindigkeit eines Clips ändern, Titel und farbige Hintergründe hinzufügen, Voice-over aufnehmen
  und alles mit Rückgängig / Wiederherstellen bearbeiten. Projekte werden als `.agedit`-Dateien an dem von Ihnen gewählten Ort gespeichert.
- **Exportieren:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF oder nur Ton (MP3, WAV, FLAC) in der von Ihnen gewählten Größe, Bildrate und Qualität, oder bis zu einer bestimmten Dateigröße. Exporte werden in eine Warteschlange gestellt und von **ffmpeg** auf Ihrem Computer erstellt (siehe unten: die App hilft Ihnen, es zu erhalten; sie verwendet den Videoencoder Ihrer Grafikkarte, falls vorhanden).
- **✨ Beschreiben Sie eine Bearbeitung** (optional, deaktiviert): Mit Ihrem eigenen Claude API-Schlüssel (Einstellungen → Claude) schreiben Sie, was Sie möchten ("0:10 bis 0:15 schneiden", "die Musik am Ende ausblenden") und Claude nimmt die Bearbeitungen vor; ein Rückgängig macht sie alle rückgängig. Nur das Layout der Zeitleiste (Clip-Namen, in der Regel die Dateinamen, Zeiten und Einstellungen) wird gesendet, niemals Ihr Video oder Ton. Sie zahlen Anthropic dafür.
- **KI bleibt unsichtbar, bis Sie sie wünschen.** Einstellungen → **KI-Funktionen anzeigen** beginnt deaktiviert: Bis Sie sie einschalten, wird nirgendwo in der App etwas über KI angezeigt, jede KI-Einstellung ist deaktiviert und nichts wird jemals an eine KI gesendet.
- **Nichts ist standardmäßig aktiviert.** Jeder Schalter in den Einstellungen ist deaktiviert (Einrasten, Entwürfe, Previews, Clip-Bilder und -Tonformen in der Zeitleiste, Merken der letzten Projekte und die anderen): Schalten Sie ein, was Sie möchten.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: Englisch, Französisch, Spanisch, Deutsch, Portugiesisch (Brasilien), Italienisch, Niederländisch, Polnisch, Russisch,
Ukrainisch, Türkisch, Japanisch, Koreanisch, Vereinfachtes Chinesisch und Traditionelles Chinesisch. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und dann überprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (öffnen Sie ein Issue).

Die App öffnet sich in der Sprache Ihres Geräts, falls verfügbar, andernfalls auf Englisch. **Einstellungen → Sprache** ändert diese jederzeit: ein einklappbares Menü mit einer Suchleiste, in dem jede Sprache in ihrem eigenen Namen angezeigt wird. Jeder Text befindet sich direkt in der App (`web/lang/`): Nichts wird online übersetzt und nichts heruntergeladen.

## Besonderer Dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Bearbeiten"></a><br><b>Bearbeiten</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Einstellungen (alles deaktiviert)"></a><br><b>Einstellungen (alles deaktiviert)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Benutzeroberfläche der App, die mit diesem Code erstellt wurde (die kleine *Web*-Beschriftung neben dem Namen kennzeichnet den Vorschaumodus, in dem sie aufgenommen wurden). Angezeigte Pfade sind fiktiv (`C:\Users\You\…`).</sub>

## Erster Start

Wenn Sie die App zum ersten Mal öffnen (und einmal nach einem Update), führt eine kurze **Ersteinrichtung** Sie durch jede Einstellung, jeweils auf einem eigenen Bildschirm. Nichts ändert sich, es sei denn, Sie ändern es selbst; **Ersteinrichtung überspringen** lässt alles unverändert, und Einstellungen → Ersteinrichtung → **Ersteinrichtung erneut ausführen** zeigt sie erneut an. **Vor dem Beenden fragen** (Einstellungen, deaktiviert) bewirkt, dass das X und Beenden zuerst nachfragen.

## Install

Lade die neueste Datei von [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases) herunter:

- **Windows:** `aGoldenEditor.exe` (keine Installation erforderlich).
- **Linux:** `aGoldenEditor.AppImage`: Erlaube die Ausführung als Programm (`chmod +x`), starte es dann.

Die App sucht nur auf Anfrage (Einstellungen → Nach Updates suchen) oder bei jedem Start, wenn du das aktiviert hast, nach Updates. Eine neue gefundene Version wird nur installiert, wenn du auf „Aktualisieren“ drückst, es sei denn, du aktivierst **Automatisch installieren, wenn ich nach Updates suche** (Einstellungen → Updates, standardmäßig deaktiviert).

Die .exe- und die AppImage-Datei können von jedem Ordner aus ausgeführt und jederzeit verschoben werden: Die App speichert ihre Daten in ihrem eigenen Ordner (siehe [Where it keeps things](#where-it-keeps-things)), niemals neben der Datei selbst.

## Was es über das Internet sendet

An sich: nichts. Beim Öffnen wird nichts aus dem Internet geladen (die Rechtschreibprüfung ist deaktiviert). Ihre Videos,
Bilder und Töne verlassen Ihren Computer nie.

- **Nach Updates suchen** (wenn Sie darauf drücken oder jedes Mal beim Öffnen, wenn Sie dies aktivieren): fragt die Releases-Seite dieses Repositorys nach der neuesten Version.
- **✨ Bearbeitung beschreiben** (nur wenn Sie es aktivieren, Ihren Schlüssel hinzufügen und "Ausführen" drücken): Ihre Worte und das Layout der Zeitleiste (Clip-Namen, normalerweise die Dateinamen, Zeiten und Einstellungen) werden mit Ihrem Schlüssel an die Anthropic-API gesendet.
- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): die Karte zeigt eine der anderen öffentlichen aGolden-Apps mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **aGoldenHub-Leiste am unteren Rand der App anzeigen** (standardmäßig deaktiviert) fügt eine Leiste hinzu, die durch diese geht. Beides sind
  einfache Links: nichts wird geladen oder gesendet, bis Sie auf einen klicken.

## Wo es Dinge speichert

- **Windows:** Alles, was die App speichert, befindet sich in einem Ordner Ihres Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (seine Einstellungen, die Liste der kürzlichen Projekte, falls Sie sie aktivieren, Vorschaubilder, der Entwurf des geöffneten Projekts, das Vorschaulautstärke, Ihr Claude API-Schlüssel, falls Sie einen hinzufügen), `Files` (Ihre Exporte und Sprachaufnahmen (`Files\Recordings`), es sei denn, Sie wählen einen anderen Ordner) und, falls die App ein Hilfsprogramm benötigt, `bin` (vor jedem Start anhand seines
  SHA-256 geprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann darauf zugreifen, sodass jedes Konto
  auf einem gemeinsam genutzten PC sein eigenes hat.
- **Linux:** Das Gleiche, in `~/aGolden/aGoldenEditor`.
- **Die .exe (oder AppImage) kann in jedem Ordner liegen** und Sie können sie jederzeit verschieben: Nichts hängt davon ab, wo sie sich befindet. Sie bewegt sich niemals
  von selbst.
- **Von einer früheren Version kommend:** Seine Einstellungen werden einmal von `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`) hierher verschoben;
  der alte Ordner wird erst nach der Prüfung der Kopie entfernt. Ein Ordner für Dateien, den eine frühere Version verwendet hat und der noch Dateien enthält, wird weiterhin verwendet (nichts bewegt sich von selbst).
- **Schlüssel (Ihr Claude API-Schlüssel) werden verschlüsselt gespeichert:** Unter Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), unter Linux im
  System-Schlüsselbund (ohne Schlüsselbund: nur während der Ausführung der App, sodass Sie ihn beim nächsten Mal erneut eingeben müssen).
  Ein Schlüssel, der in einer früheren Version im Klartext gespeichert wurde, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Ändern…** wählt einen anderen Ordner aus; **Standard verwenden** kehrt zurück. Wenn Sie ihn ändern, fragt die App, ob die bereits gespeicherten Daten verschoben werden sollen: Nur die dort erstellten Exporte (seine Exportliste) werden verschoben; alles andere in diesem Ordner bleibt erhalten, und wenn sich nichts von ihm dort befindet, wird nichts abgefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt, wo sich die App selbst befindet.

## Was auf Ihrem Computer geschrieben wird

Während die App ausgeführt wird, sucht sie etwa zweimal pro Sekunde in ihrem eigenen `Settings`-Ordner nach zwei kleinen Notizdateien: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App oder von einer zweiten Kopie dieser App hinterlassen wird, wenn Sie dort **Erzwingen Sie das Schließen** wählen (die geöffnete Kopie schließt sich dann auf normalem Weg), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie dort auf die App klicken, während sie bereits geöffnet ist (sie wird dann in den Vordergrund gebracht). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbleibende Notiz beim Start. Nichts wird online gesendet.

- Ihre Projekte (`.agedit`), in denen Sie sie speichern, und Exporte in C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; oder der von Ihnen gewählte Ordner in
  Export);
- Sprachaufnahmen, die Sie in C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings aufzeichnen;
- in ihrem `Settings`-Ordner: ihre Einstellungen, wo ffmpeg gespeichert wird, wenn Sie es mit Datei auswählen… ausgewählt haben, die Liste der letzten Projekte (nur wenn Sie **Meine letzten Projekte merken** aktivieren; ✕ entfernt eines), leichtere Vorschau-Kopien
  von Videos, die nicht direkt abgespielt werden können (nur wenn Sie das aktivieren), und ein Entwurf des geöffneten Projekts (alle 20
  Sekunden, nur wenn Sie das aktivieren, oder wenn Sie vor dem Schließen Als Entwurf speichern wählen).

## ffmpeg

Die App verwendet **ffmpeg** zum Hinzufügen Ihrer Videos, Bilder und Sounds, für Vorschauexemplare und jeden Export, wird aber nicht mit ihm geliefert: Sie besorgen ihn selbst von den Entwicklern unter seiner eigenen
Lizenz (GNU GPL).

- **Windows:** **Einstellungen → Werkzeuge → Herunterladen**. Nur wenn Sie darauf klicken und danach die Datei, Größe und den Speicherort angeben, wird die neueste stabile ffmpeg-Version von [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; diese Seite zeigt, wie jede Version erstellt wird und aus welchen Quellen) heruntergeladen, anhand des SHA-256-Werts, den GitHub für diese Datei angibt, überprüft und `ffmpeg.exe` und `ffprobe.exe` (mit der Lizenz der Version) in den eigenen
  Ordner der App entpackt. Nichts wird unter Windows installiert. Zum Entpacken wird Windows' eigenes `tar.exe` (in `System32`) verwendet; falls dies fehlschlägt, wird Windows
  PowerShell's `Expand-Archive` versucht. Beide sind Teil von Windows, werden im Hintergrund ausgeführt und es wird nichts weiteres über das
  Internet gesendet. Wenn beides nicht funktioniert, wird die Meldung angezeigt, was jedes Programm geantwortet hat und wo die heruntergeladene Datei gespeichert ist, sodass
  Sie sie selbst entpacken und **Datei auswählen…** (diese Meldung ist derzeit nur auf Englisch) verwenden können.
- ffmpeg von **Herunterladen** wird in einem Ordner gespeichert: `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-Apps verwenden denselben Ordner, sodass ffmpeg, das Sie in einer davon erhalten haben, von den anderen gefunden wird: einmal herunterladen. Es wird zuerst dort gesucht, dann in der von Ihnen gewählten Datei, den üblichen Installationsordnern und in PATH.
- **Haben Sie ffmpeg bereits installiert?** Die App findet es auch in den üblichen Installationsordnern, in den Ordnern von winget, Chocolatey und
  Scoop sowie in Ihrem PATH. Oder klicken Sie auf **Datei auswählen…** (Einstellungen → Werkzeuge), um auf Ihre Kopie zu verweisen (wird nur auf diesem
  Gerät gespeichert; **Meine Auswahl vergessen** hebt dies auf). Es wird niemals in den eigenen Ordnern anderer Apps gesucht.
- **Linux:** Installieren Sie es mit dem Paketmanager Ihres Systems (z. B. `sudo apt install ffmpeg`).

Bis ffmpeg vorhanden ist, teilt die App dies mit (das Hinzufügen von Dateien und das Exportieren erfordert es).

## Pop-ups und Befehlsfenster

Jede Frage und Nachricht erscheint in einem eigenen Pop-up-Fenster im Look der App. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up-Fenster innerhalb der App informiert Sie vorher darüber, was passiert: während einer Aktualisierung (**Update auf v…**, **Erzwinge Update** oder **Sofort aktualisieren, wenn ich auf Nach Updates suchen drücke** – die eigene Eingabeaufforderung von Windows wartet, bis die App geschlossen ist, ersetzt die alte .exe-Datei durch die neue, öffnet die App erneut und schließt sich selbst) und für **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich (es führt den Vorgang aus, sobald die App geschlossen wurde).

**Erzwungenes Schließen** (angeboten, wenn Sie eine zweite Kopie öffnen, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Schließen verweigert, wird dies in einem Pop-up-Fenster angezeigt und Sie werden zuerst gefragt. Nur nach Bestätigung mit **Ja** startet die App einmalig Windows PowerShell ohne Fenster, um Windows um Administratorrechte zu bitten (Windows zeigt eine eigene Frage an) und schließt diese Kopie; nichts anderes wird ausgeführt. **Nein** lässt alles unverändert.

Die Frage **Beenden…?** (angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein Kontrollkästchen **Nicht erneut fragen**: Wenn Sie dieses aktivieren und auf **Beenden** drücken, wird **Vor dem Beenden fragen** deaktiviert, und die Einstellungen können es wieder aktivieren. Kein anderes Pop-up-Fenster verfügt über ein solches Kontrollkästchen; der Gefahrenbereich und alles, was Dateien verschiebt oder löscht, fragen jedes Mal.

## Selbst nachprüfen

- **The code:** alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Built by GitHub:** jede Version wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub (Windows und Linux) erstellt; nichts wird manuell hochgeladen. Jede Version nennt den Commit und verlinkt zum genauen Build.
- **Signed attestations:** GitHub signiert einen Nachweis, welche Build-Datei erstellt wurde. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 und VirusTotal:** Bei jeder Veröffentlichung werden die SHA-256-Werte jeder Datei aufgelistet und Links zu den VirusTotal-Scans bereitgestellt (ca. 70 Antiviren-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Protokolle oder Berichte gesendet werden.
- **Selber bauen:** Forken Sie das Repository und führen Sie den Workflow *Apps erstellen* aus oder auf Ihrem PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Setze die App zurück** und **Deinstallieren** lassen sich nicht rückgängig machen: Sie löschen ihre Einstellungen, die Liste der kürzlichen Projekte, den Projektentwurf und Ihren Claude API-Schlüssel (Ihre Projektdateien bleiben dort, wo Sie sie gespeichert haben). **Gespeicherte Dateien bleiben** erhalten, es sei denn, Sie aktivieren das Kontrollkästchen unten.

**In der App:** Einstellungen → **Gefahrenzone** (dunkelrot, zusammengeklappt, bis Sie sie öffnen). Drücken Sie dreimal auf eine Schaltfläche, dann fragt die App noch einmal nach und zeigt genau, was gelöscht und was erhalten bleibt; nichts passiert, bis Sie Ja sagen.

- **Setze die App zurück** leert ihren `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt ihre `Settings`- und `bin`-Ordner, ihre Verknüpfungen und beim Start von Windows (Linux: bei der Anmeldung), dann wird Ihnen
  angezeigt, wo sich die .exe befindet (sie wird ebenfalls gelöscht, wenn sie sich im Ordner der App befindet; andernfalls löschen Sie sie selbst).
  **Exporte und Voice-Overs bleiben** erhalten, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein Ordner, den Sie selbst ausgewählt haben, bleibt immer erhalten. Der Ordner der App wird nur gelöscht, wenn sich nichts mehr darin befindet.

**Manuell:**

**Windows:** Schließen Sie sie (auch aus dem Tray) und löschen Sie `aGoldenEditor.exe` dort, wo Sie sie abgelegt haben, dann `C:\Users\<you>\aGolden\aGoldenEditor`
(ihr `Files`-Ordner enthält, was Sie gespeichert haben: behalten Sie ihn, wenn Sie ihn möchten). Wenn Sie *Starten mit Windows* aktiviert haben, deaktivieren Sie es zuerst. Tools, die Sie mit *Holen Sie es sich* erhalten haben, befinden sich in `%LOCALAPPDATA%\aGolden tools` (auch andere aGolden-Apps verwenden sie: löschen Sie sie nur, wenn keine sie benötigt).

**Linux:** Schließen Sie sie (auch aus dem Tray) und löschen Sie `aGoldenEditor.AppImage`, dann `~/aGolden/aGoldenEditor`. Wenn Sie *Beim Anmelden starten* aktiviert haben,
deaktivieren Sie es zuerst (oder löschen Sie seine Datei in `~/.config/autostart`). Ein Schlüssel, der in Ihrem System-Schlüsselbund gespeichert ist, bleibt dort, bis Sie ihn mit der Schlüsselbund-App Ihres Desktops entfernen. Tools befinden sich in `~/.local/share/aGolden tools`.

## Was sich geändert hat

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, see [LICENSE](LICENSE). Die kostenlosen Tools, die es verwendet, haben ihre eigenen Lizenzen (siehe oben). Ein Hobbyprojekt, wie es ist, ohne Gewährleistung.
