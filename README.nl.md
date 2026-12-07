<!-- source-sha256: 8842e9ea54c99c2b6ad5a5fc03ff37d54feb7c08e00e017b226af7046b0d4bf2 -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenEditor

Een video-editor met een tijdlijn en een exportwachtrij. Voor Windows en Linux.

- **Bewerken:** voeg video's, afbeeldingen en geluid toe (of sleep ze erin), plaats ze op rijen in de tijdlijn, knip, trim, verplaats,
  vervaag, wijzig de grootte, positie, kleur en snelheid van een clip, voeg titels en gekleurde achtergronden toe, neem een voice-over op,
  en ongedaan maken / opnieuw uitvoeren van alles. Projecten worden opgeslagen als `.agedit`-bestanden waar je maar wilt.
- **Exporteren:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF, of alleen geluid (MP3, WAV, FLAC), op de door jou gekozen grootte, framerate en kwaliteit, of tot een bestandsgrootte. Exports komen in een wachtrij terecht en worden op je computer gemaakt door
  **ffmpeg** (zie hieronder: de app helpt je het te verkrijgen; het gebruikt de video-encoder van je grafische kaart als die er is).
- **✨ Beschrijf een bewerking** (optioneel, uit): met je eigen Claude API-sleutel (Instellingen → Claude), schrijf wat je wilt ("knip 0:10 tot 0:15", "vervaag de muziek aan het einde") en Claude voert de bewerkingen uit; één ongedaan maken brengt ze allemaal terug. Alleen de lay-out van de tijdlijn (clipnamen, meestal de bestandsnamen, tijden en instellingen) wordt verzonden, nooit je video of geluid. Je betaalt Anthropic hiervoor.
- **AI blijft uit het zicht totdat je het wilt.** Instellingen → **Toon AI-functies** staat standaard uit: totdat je het inschakelt, verschijnt er nergens in de app iets over AI, staat elke AI-instelling uit en wordt er nooit iets naar een AI gestuurd.
- **Niets is standaard ingeschakeld.** Elke schakelaar in Instellingen staat standaard uit (snappen, concepten, preview-kopieën, clipafbeeldingen en geluidsvormen in de tijdlijn, recente projecten onthouden, en de rest): schakel in wat je wilt.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: Engels, Frans, Spaans, Duits, Portugees (Brazilië), Italiaans, Nederlands, Pools, Russisch,
Oekraïens, Turks, Japans, Koreaans, Vereenvoudigd Chinees en Traditioneel Chinees. Alle talen behalve Engels zijn vertaald met een lokaal AI-model en daarna gecontroleerd: enkele regels kunnen in het Engels blijven staan of wat stijf klinken. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als die beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt inklappen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt weergegeven. Alle tekst bevindt zich in de app zelf (`web/lang/`): er wordt niets online vertaald en niets gedownload.

## Speciale dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Edit"></a><br><b>Bewerken</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Instellingen (alles uit)</b></td></tr>
</table>

<sub>De screenshots zijn de eigen interface van de app, gemaakt met deze code (het kleine *Web* label naast de naam geeft de preview-modus aan waarin ze zijn gemaakt). De weergegeven paden zijn verzonnen (`C:\Users\You\…`).</sub>

## Eerste start

De eerste keer dat je het opent (en één keer na een update), doorloopt een korte **Start configuratie** elke instelling, één scherm per keer. Er verandert niets tenzij je het zelf wijzigt; **Sla de start configuratie over** laat alles zoals het is, en Instellingen → Start configuratie → **Voer de start configuratie opnieuw uit** toont het opnieuw. **Vraag voor het afsluiten** (Instellingen, uit) zorgt ervoor dat de X en Afsluiten eerst om bevestiging vragen.

## Install

Download het nieuwste bestand van [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases):

- **Windows:** `aGoldenEditor.exe` (niets te installeren).
- **Linux:** `aGoldenEditor.AppImage`: sta toe dat het als een programma wordt uitgevoerd (`chmod +x`), en start het dan.

De app controleert alleen op updates wanneer je erom vraagt (Instellingen → Controleer op updates), of elke keer dat het opent als je dat inschakelt. Een nieuwe versie die het vindt wordt alleen geïnstalleerd wanneer je op Bijwerken drukt, tenzij je **Direct installeren wanneer ik op Controleer op updates druk** (Instellingen → Updates, standaard uitgeschakeld) inschakelt.

De .exe en de AppImage draaien vanaf elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: de app bewaart alles in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Wat het via het internet verstuurt

Op zichzelf: niets. Er wordt niets van het internet geladen wanneer het opent (de spellingcontrole staat uit). Je video's,
foto's en geluiden verlaten je computer nooit.

- **Controleer op updates** (wanneer je erop drukt, of elke keer dat het opent als je dat inschakelt): vraagt de Releases pagina van deze repository om de nieuwste versie.
- **✨ Beschrijf een bewerking** (alleen als je het inschakelt, je sleutel toevoegt en op Uitvoeren drukt): je woorden en de lay-out van de tijdlijn (clipnamen, meestal de bestandsnamen, tijden en instellingen) worden met je sleutel naar de API van Anthropic gestuurd.
- **De aGoldenHub kaart en balk** (Instellingen → aGoldenHub): de kaart toont een van de andere publieke aGolden apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub balk onderin de app** (standaard uitgeschakeld) voegt een balk toe die erdoorheen gaat. Beide zijn
  gewone links: er wordt niets geladen of verstuurd totdat je op een ervan klikt.

## Waar het dingen bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (de instellingen, de lijst met recente projecten als je die inschakelt, preview-kopieën, de conceptversie van het geopende project, het preview-volume, je Claude API-sleutel als je die toevoegt), `Files` (je exports en voice-overs (`Files\Recordings`), tenzij je een andere map kiest) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd aan de hand van de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan het openen, dus elk account
  op een gedeelde pc heeft zijn eigen.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenEditor`.
- **De .exe (of AppImage) kan in elke map staan** en je kunt hem op elk moment verplaatsen: er hangt niets af van waar hij staat. Hij verplaatst zichzelf nooit.
- **Van een eerdere versie:** de instellingen worden hier één keer verplaatst vanuit `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  de oude map wordt pas verwijderd nadat de kopie is gecontroleerd. Een map met bestanden die een eerdere versie gebruikte en die nog bestanden bevat, blijft gebruikt worden (er wordt niets automatisch verplaatst).
- **Sleutels (je Claude API-sleutel) worden versleuteld bewaard:** op Windows met de eigen bescherming van Windows voor je account (DPAPI), op Linux in de
  systeem keyring (zonder keyring: alleen terwijl de app draait, dus je voert hem de volgende keer opnieuw in).
  Een sleutel die in een eerdere versie in platte tekst werd bewaard, wordt de eerste keer dat hij wordt gelezen versleuteld.

**Settings → Wijzigen…** kiest een andere map; **Gebruik de standaard** keert terug. Wanneer je het wijzigt, vraagt de app of je wilt verplaatsen wat er al is opgeslagen: alleen de exports die het daar heeft gemaakt (de exportlijst) worden verplaatst; alles anders in die map blijft staan, en als er niets van de app zelf in staat, wordt er niets gevraagd. Settings → **Map van deze app** → **Openen** laat zien waar de app zelf staat.

## Wat er op je computer wordt geschreven

Terwijl de app draait, zoekt hij ongeveer twee keer per seconde naar twee kleine notitiebestanden in zijn eigen `Settings` map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat hij de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer je **Forceer sluiten** kiest (de geopende kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je daar op de app klikt terwijl deze al open is (hij komt naar voren). De app verwijdert de notitie en leest er niets uit; hij verwijdert ook een achtergebleven notitie bij het opstarten. Er gaat niets online.

- je projecten (`.agedit`) waar je ze opslaat, en exports in C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; of de map die je kiest in
  Export);
- voice-overs die je opneemt, in C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- in zijn `Settings` map: zijn instellingen, waar ffmpeg staat als je het hebt gekozen met Kies een bestand…, de lijst met recente projecten (alleen als je **Onthoud mijn recente projecten** inschakelt; ✕ verwijdert er één), lichtere preview-kopieën
  van video's die niet afgespeeld kunnen worden zoals ze zijn (alleen als je dat inschakelt), en een concept van het geopende project (elke 20
  seconden alleen als je dat inschakelt, of wanneer je Opslaan als concept kiest voordat je sluit).

## ffmpeg

De app gebruikt **ffmpeg** voor het toevoegen van je video's, afbeeldingen en geluid, preview-kopieën en elke export, maar wordt er niet mee geleverd: je haalt het zelf, van de makers, onder de eigen
licentie (de GNU GPL).

- **Windows:** **Instellingen → Hulpmiddelen → Downloaden**. Pas wanneer je erop drukt, en nadat je het bestand, de grootte en de locatie hebt aangegeven, downloadt het de nieuwste stabiele ffmpeg build van [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; die pagina laat zien hoe elke build is gemaakt en uit welke bronnen), controleert het aan de hand van de SHA-256 die GitHub voor dat bestand geeft, en pakt `ffmpeg.exe` en `ffprobe.exe` (met de licentie van de build) uit in de eigen
  map van de app. Er wordt niets in Windows geïnstalleerd. Het uitpakken gebruikt Windows' eigen `tar.exe` (in `System32`); als dat mislukt, wordt Windows
  PowerShell's `Expand-Archive` geprobeerd. Beide zijn onderdeel van Windows, worden verborgen uitgevoerd en er wordt niets meer via het
  internet verzonden. Als geen van beide werkt, geeft het bericht aan wat elk van hen antwoordde en waar het gedownloade bestand is opgeslagen, zodat
  je het zelf kunt uitpakken en **Kies een bestand…** (dat bericht is voorlopig alleen in het Engels) kunt gebruiken.
- ffmpeg van **Downloaden** wordt in één map bewaard, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden apps gebruiken dezelfde map, dus ffmpeg dat je in één van hen hebt gedownload, wordt door de anderen gevonden: download het één keer. Er wordt eerst in deze map gekeken, dan in het bestand dat je hebt gekozen, de gebruikelijke installatiemappen en PATH.
- **Heb je ffmpeg al?** De app vindt het ook in de gebruikelijke installatiemappen, in de mappen van winget, Chocolatey en
  Scoop, en op je PATH. Of druk op **Kies een bestand…** (Instellingen → Hulpmiddelen) om naar je kopie te wijzen (alleen op dit
  apparaat onthouden; **Mijn keuze vergeten** heft het op). Het kijkt nooit in de eigen mappen van andere apps.
- **Linux:** installeer het met de pakketbeheerder van je systeem (bijvoorbeeld `sudo apt install ffmpeg`).

Totdat ffmpeg aanwezig is, laat de app dit weten (het toevoegen van bestanden en exporteren vereist het).

## Pop-ups en commandovensters

Elke vraag en bericht is een eigen pop-up van de app, met een eigen uitstraling. Een commandovenster verschijnt slechts in twee gevallen, en een pop-up in de app kondigt dit eerst aan, met wat het doet: tijdens de installatie van een update (**Update naar v…**, **Geforceerde update**, of **Direct installeren wanneer ik op Controleer op updates druk**: de eigen opdrachtprompt van Windows wacht tot de app sluit, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **Reset de app** / **Verwijderen** in de Gevaarzone (het voltooit de taak zodra de app is gesloten).

**Geforceerd sluiten** (aangeboden wanneer je een tweede exemplaar opent terwijl er al één open staat): als het open exemplaar als administrator wordt uitgevoerd en Windows weigert het te sluiten, geeft een pop-up dit aan en vraagt het eerst. Pas na **Ja** start de app één keer Windows PowerShell zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Verlaat …?** (weergegeven wanneer **Vraag voor het verlaten** is ingeschakeld) heeft een vakje **Niet nogmaals vragen**: het aanvinken en drukken op **Verlaten** schakelt **Vraag voor het verlaten** uit, en Instellingen schakelt het weer in. Geen andere pop-up heeft zo'n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert vragen elke keer.

## Controleren

- **De code:** alles wat de app uitvoert staat in deze repository (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions van deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende verklaringen:** GitHub ondertekent een overzicht van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 en VirusTotal:** bij elke release wordt de SHA-256 van elk bestand vermeld en een link naar de VirusTotal scan (ongeveer 70 antivirus engines).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden gestuurd.
- **Zelf bouwen:** fork de repo en voer de *Build apps* workflow uit, of op je PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Reset de app** en **Verwijderen** kunnen niet ongedaan worden: ze verwijderen de instellingen, de lijst met recente projecten, het projectontwerp en je Claude API-sleutel (je projectbestanden blijven op de plek waar je ze hebt opgeslagen). **Bestanden die je hebt opgeslagen blijven behouden** tenzij je de onderstaande vakje aanvinkt.

**Vanuit de app:** Instellingen → **Gevaarlijke zone** (donkerrood, ingeklapt totdat je het opent). Druk 3 keer op een knop, dan vraagt de app het nog een keer en laat precies zien wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset de app** leegt de `Settings` map en opent deze opnieuw.
- **Verwijderen** verwijdert de `Settings` en `bin` mappen, de snelkoppelingen en bij het opstarten van Windows (Linux: bij inloggen), en vertelt je
  waar de .exe zich bevindt (die wordt ook verwijderd als hij zich in de map van de app bevindt; anders moet je hem zelf verwijderen).
  **Exporteerbestanden en voice-overs blijven behouden**, tenzij je **Verwijder ook mijn opgeslagen bestanden (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die je zelf hebt gekozen blijft altijd behouden. De map van de app wordt alleen verwijderd als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit het (ook van het systeemvak) en verwijder `aGoldenEditor.exe` waar je het ook hebt geplaatst, en vervolgens `C:\Users\<you>\aGolden\aGoldenEditor`
(de `Files` map bevat wat je hebt opgeslagen: bewaar deze als je het wilt). Als je *Starten met Windows* hebt ingeschakeld, schakel het dan eerst uit. Tools die je met *Downloaden* hebt gekregen, staan in `%LOCALAPPDATA%\aGolden tools` (andere aGolden apps gebruiken ze ook: verwijder het alleen als er geen andere apps het nodig hebben).

**Linux:** Sluit het (ook van het systeemvak) en verwijder `aGoldenEditor.AppImage`, en vervolgens `~/aGolden/aGoldenEditor`. Als je *Starten bij inloggen* hebt ingeschakeld,
schakel het dan eerst uit (of verwijder het bestand in `~/.config/autostart`). Een sleutel die in je systeem keyring is opgeslagen, blijft daar totdat je hem verwijdert met de keyring-app van je desktop. Tools staan in `~/.local/share/aGolden tools`.

## Wat er veranderd is

Bekijk [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, bekijk [LICENSE](LICENSE). De gratis tools die het gebruikt hebben hun eigen licenties (zie hierboven). Een hobbyproject, geleverd zoals het is, zonder garantie.
