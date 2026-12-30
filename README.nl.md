<!-- source-sha256: ff799a16a81ad660de3dafcbeb02dd51c2b829343f9622688b8663d67726371f -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenEditor" width="100%"></p>

# aGoldenEditor

Een videobewerker met een tijdlijn en een exportwachtrij. Voor Windows en Linux.

- **Eerst de video:** op een computer is de video van rand tot rand met de knoppen eroverheen, je media is eronder één filmstrip (met een zoekvak), daarna de tijdlijn; de instellingen van een clip (of van het project) openen boven de video. Een smalle vensterhoudt de gestapelde pagina.
- **Bewerken:** voeg video's, foto's en geluid toe (of sleep ze erin), plaats ze op rijen in de tijdlijn, splits, knip, verplaats, fade, wijzig de grootte, positie, kleur en snelheid van een clip, voeg titels en gekleurde achtergronden toe, neem een voice-over op, en maak alles Ongedaan maken / Opnieuw uitvoeren. Projecten worden opgeslagen als `.agedit` bestanden waar je maar wilt.
- **Overgangen en effecten:** Dissolve, Dip to black, Slide in from the right or the left; **Blur an area** (een gezicht, een naam, een kentekenplaat), **Green screen**, en **Backwards** voor korte clips. De voorvertoning en de export doen hetzelfde.
- **Bijsnijden** (naast Splitsen, of **R**): teken het deel van het beeld dat blijft, of kies een vorm. Dat deel kan tijdens de clip ook bewegen, van een beginplek naar een eindplek, om iemand te volgen.
- **Meerdere projecten tegelijk**, elk in een eigen tabblad in de bovenste balk (**Ctrl+T** opent er een, tot twaalf), met een eigen Ongedaan maken en voorbeeld. Alle exports delen één wachtrij.
- **Geluid:** het volume kan over een clip veranderen; **Under other sound** verlaagt een geluidsclip met 6, 12 of 18 dB terwijl een andere rij geluid heeft; **Remove silences** toont wat eruit zou gaan (in rood), met drie instellingen om te proberen, voordat er iets verandert.
- **Exporteren:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF, of alleen geluid (MP3, WAV, FLAC), in de grootte, beeldfrequentie en kwaliteit die je kiest, of tot een bestandsgrootte. **Presets** (YouTube 1080p en 4K, Discord 10 MB, Small file, GIF, Sound only, Master, en de jouwe), een frame van je video en ongeveer hoe groot het bestand zal zijn. Exporten gaan in een wachtrij en worden op je computer gemaakt door **ffmpeg** (zie hieronder: de app helpt je het te krijgen; het gebruikt de video-encoder van je grafische kaart als die er is). Een tijdlijn met te veel clips voor één export: de app zegt om het in delen te exporteren met In en Out.
- **✨ Beschrijf een bewerking** (optioneel, uit: Instellingen → AI/Internet start op Uit): schrijf wat je wilt ("knip 0:10 tot 0:15", "fade de muziek uit aan het einde") en de AI die je kiest maakt de bewerkingen; één Ongedaan maken maakt ze allemaal ongedaan. Alleen de indeling van de tijdlijn wordt verzonden (clipnamen, meestal de bestandsnamen, tijden en instellingen), nooit je video of geluid. Wie antwoordt is jouw keuze: **Claude** (je eigen sleutel, `api.anthropic.com`), **OpenRouter** (je eigen sleutel, `openrouter.ai`; gratis modellen worden uitgevoerd door providers die wat je verstuurt mogelijk bewaren, en de kaart zegt dat), **Other service** (elk OpenAI-compatibel adres en sleutel dat je typt) of **On this PC** (Ollama op `127.0.0.1:11434`: niets verlaat je computer). Vink er meerdere aan en elke ✨ vraagt welke er deze keer antwoordt.
- **AI start op Uit en Internet start uit.** Tot je een AI kiest in Instellingen → AI/Internet, wordt er nergens in de app een ✨-balk getoond en wordt er nooit iets naar een AI verzonden. Terwijl **Internet** uit staat, gaat er niets in de app online behalve updatecontroles (hun eigen schakelaars).
- **Back-up (optioneel, uit):** het opslagsymbool naast Instellingen. Kopieën van de instellingen van deze app op de plekken die je kiest: een map (OneDrive-, Google Drive- en Dropbox-mappen werken ook), een USB-stick, of WebDAV / Nextcloud (een adres dat je typt, alleen terwijl Internet aan staat). Je sleutels gaan in een kopie alleen als je het vergrendelt met een wachtwoord (AES-256-GCM). **Compare** toont wat een kopie zou veranderen en **Bring back** herstelt het.
- **Instellingen → Logs:** de app houdt een korte lijst van zijn eigen fouten bij op deze computer alleen (`Settings\logs\errors.txt`, maximaal 512 KB); er wordt niets verzonden. **Export my logs** bewaart een kopie met je gebruikersnaam, de naam van deze computer, je home-map, e-mail en internetadressen en sleutels eruit gehaald, en toont het voordat je het opslaat.
- **Dezelfde uitstraling als de andere aGolden-apps:** de tabs in de bovenste rij, Instellingen rechts. In een breed venster is Instellingen een bord: elke groep een kaart in 2 of 3 kolommen, één zoekbalk bovenaan (vindt ook nabije matches), Updates en de Danger zone onderaan. Grote tekst (150%, 200%) telt als een smaller venster, en op een touchscherm veeg je naar links of rechts om van tab te wisselen.
- **Niets staat eerst aan.** Elke schakelaar in Instellingen start uit (snapping, concepten, voorvertoningskopieën, clipafbeeldingen en geluids vormen in de tijdlijn, recente projecten onthouden, Back-up, en de anderen): zet aan wat je wilt.

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Alle talen behalve English zijn vertaald met een lokaal AI-model en vervolgens
gecontroleerd: enkele regels kunnen in het Engels blijven of wat strak overkomen. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt vouwen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt geschreven. Alle tekst zit in de app zelf (`web/lang/`): er wordt niets online vertaald en er wordt niets gedownload.

## Speciale dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Bewerken"></a><br><b>Bewerken</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Instellingen (allemaal uit)"></a><br><b>Instellingen (allemaal uit)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-crop-dark.png"><img src="docs/screenshots/editor-crop-dark.png" width="420" alt="Bijsnijden"></a><br><b>Bijsnijden</b></td></tr>
</table>

<sub>De schermafbeeldingen zijn de eigen interface van de app, gemaakt met deze code (het kleine *Web*-label naast de naam is de voorschouwmodus waarin ze zijn gemaakt). De weergegeven paden zijn verzonnen (`C:\Users\You\…`).</sub>

## Eerste start

De eerste keer dat je het opent (en een keer na een update), gaat een korte **Start setup** door elke instelling: een pad van stappen waar je doorheen kunt springen, met de instellingen van elke stap als grote kaarten met wat je hebt gewijzigd en **Ongedaan maken**, Terug en Volgende altijd in beeld. Er verandert niets tenzij jij het wijzigt; **Start setup overslaan** laat alles zoals het is, en Instellingen → Start setup → **Start setup opnieuw uitvoeren** toont het opnieuw. Als een andere aGolden-app op deze computer zijn keuzes heeft opgeslagen, kan de setup het thema, de taal, de aGoldenHub-balk en de vensterschakelaars overnemen (standaard uit; alleen de eigen mappen van die apps op deze computer worden gelezen). **Vragen bij afsluiten** (Instellingen, uit) zorgt ervoor dat het kruisje en Afsluiten eerst vragen.

## Install

Download het nieuwste bestand van [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases):

- **Windows:** `aGoldenEditor.exe` (niets te installeren).
- **Linux:** `aGoldenEditor.AppImage`: sta toe dat het als programma wordt uitgevoerd (`chmod +x`), start het daarna.

De app controleert op bijwerkingen alleen wanneer je dat vraagt (Instellingen → Check for updates), of elke keer dat het opent als je dat aanzet. Een nieuwe versie die het vindt, wordt alleen geïnstalleerd wanneer je op Bijwerken drukt, tenzij je **Install right away when I press Check for updates** aanzet (Instellingen → Updates, standaard uit).

Het .exe-bestand en de AppImage werken vanuit elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: wat de app bewaart, staat in
zijn eigen map (zie [Where it keeps things](#where-it-keeps-things)), nooit ernaast.

## Wat het via internet verstuurt

Op zichzelf: niets. Er wordt niets geladen van het internet wanneer het opent (de spellingscontrole staat uit). Je video's,
afbeeldingen en geluid verlaten je computer nooit.

**Instellingen → AI/Internet → Internet** start af: terwijl het uit staat, gaat niets in de app online behalve **Controleer op
updates** (dit heeft zijn eigen schakelaars onder Updates). Als je het eerst uitzet, zie je wat stopt.

- **Controleer op updates** (als je het indrukt, of elke keer dat het opent als je dat aanzet): vraagt de Releases-pagina van deze repository
  om de nieuwste versie.
- **✨ Beschrijf een bewerking** (alleen als je een AI kiest, zijn sleutel toevoegt en Do it indrukt): je woorden en de lay-out van de tijdlijn
  (clipnamen, meestal de bestandsnamen, tijden en instellingen) gaan naar de AI die je hebt gekozen: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), het adres dat je hebt ingetikt (Andere service), of nergens buiten deze computer (Op deze PC, `127.0.0.1:11434`). **Test** en **Vernieuw** vragen die service om zijn lijst met modellen.
- **Back-up naar WebDAV / Nextcloud** (alleen als je die locatie toevoegt en Internet aan staat): de kopie van de instellingen gaat naar het adres dat je hebt ingetikt, met de gebruikersnaam en app-wachtwoord die je hebt gegeven.
- **Haal op** (Instellingen → Gereedschap, alleen met Internet aan, als je het indrukt en ja zegt): vraagt de GitHub release-pagina van ffmpeg
  om de nieuwste build, en downloadt daarna dat ene bestand (zie [ffmpeg](#ffmpeg)).
- **De aGoldenHub-kaart en balk** (Instellingen → aGoldenHub): de kaart toont een van de andere openbare aGolden-apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub-balk onderaan de app** (standaard uit) voegt een balk toe die door ze heen gaat. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je erop klikt.

## Waar het zijn gegevens bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (de instellingen ervan, je eigen exportpresets, de lijst met recente projecten als je die inschakelt, voorbeeldkopieën, het concept van het geopende project, het voorbeeldvolume, je AI-toetsen als je er een toevoegt, versleuteld, en `logs` met de eigen fouten), `Backups` (kopieën die Backup maakt, alleen als je dat inschakelt), `Files` (je exports en stemopnames (`Files\Recordings`), tenzij je een andere map kiest) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd op de SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan deze openen, dus elk account op een gedeelde PC heeft de zijne.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenEditor`.
- **De .exe (of AppImage) kan in elke map staan** en je kunt hem op elk moment verplaatsen: niets hangt af van de locatie. Hij verplaatst zichzelf nooit. Instellingen → **Waar de app staat** toont dit: **Weergeven** opent de map ervan, **Verplaatsen…** kopieert hem naar een map die je kiest, verplaatst Start met Windows en de snelkoppelingen naar het nieuwe bestand, herstart vanaf daar en verwijdert het oude bestand.
- **Kom je van een eerdere versie:** de instellingen worden hier één keer verplaatst vanuit `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  de oude map wordt alleen verwijderd nadat de kopie is gecontroleerd. Een bestandenmap die een eerdere versie gebruikte en die nog bestanden bevat, blijft in gebruik (niets verplaatst zichzelf). Een Claude-toets die in een eerdere versie is toegevoegd, wordt bewaard: kies Claude in
  Instellingen → AI/Internet om deze te gebruiken.
- **Toetsen en wachtwoorden (je AI-toetsen, en de WebDAV- en Backup-wachtwoorden) worden versleuteld bewaard:** op Windows met de eigen beveiliging van Windows voor je account (DPAPI), op Linux in de
  systeemkeyring (zonder keyring: alleen terwijl de app draait, dus je voert het de volgende keer opnieuw in).
  Een die een eerdere versie in platte tekst bewaarde, wordt versleuteld de eerste keer dat deze wordt gelezen.

**Instellingen → Waar bestanden worden opgeslagen → Wijzigen…** kiest een andere map; **Standaard gebruiken** gaat terug. Als je dit wijzigt, vraagt de app of wat al is opgeslagen moet worden verplaatst: alleen de exports die daar zijn gemaakt (de exportlijst) worden verplaatst; alles andere in die map blijft staan, en als er niets van de app zelf is, wordt er niets gevraagd. Instellingen → **Map van deze app** → **Openen** opent `C:\Users\<you>\aGolden\aGoldenEditor`.

## Wat het op je computer schrijft

Terwijl de app draait, kijkt het ongeveer twee keer per seconde naar twee kleine notitiebestanden in de eigen `Settings` map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat het de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer je **Force close** kiest (de open kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je de app daar klikt terwijl deze al open is (die komt dan naar voren). De app verwijdert het notitiebestand en leest niets uit; het verwijdert ook een overgebleven bestand bij het opstarten. Niets gaat online.

- je projecten (`.agedit`) waar je ze opslaat, en exporten in C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; of de map die je kiest in
  Exporteren);
- voice-overs die je opneemt, in C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- in de eigen `Settings` map: de instellingen, de locatie van ffmpeg als je die hebt gekozen met Choose a file…, de lijst met recente projecten (alleen als je **Remember my recent
  projects** aanzet; ✕ haalt er één uit), lichtere voorbeeldkopieën
  van video's die niet zo kunnen worden afgespeeld (alleen als je dat aanzet), een concept van het open project (elke 20
  seconden alleen als je dat aanzet, of wanneer je Opslaan als concept kiest vóór het sluiten), je eigen exportpresets, je AI-sleutels
  (alleen als je er enige toevoegt, versleuteld), de foutenlijst (`logs\errors.txt`, maximaal 512 KB, één ouder bestand bewaard; Reset leegt het),
  en `look.json` (het thema, de taal, de aGoldenHub balk en de Window schakelaars, zodat de startopstelling van een andere aGolden app deze kan aanbieden);
- kopieën van Backup, alleen als je Backup aanzet: in `C:\Users\<you>\aGolden\aGoldenEditor\Backups` (Linux
  `~/aGolden/aGoldenEditor/Backups`) en de locaties die je hebt gekozen;
- terwijl een zeer lange tijdlijn wordt geëxporteerd, de filterlijst in een bestand in de eigen tijdelijke map van de export.

## ffmpeg

De app gebruikt **ffmpeg** om je video's, foto's en geluid toe te voegen, voorbeeldkopieën te maken en voor elke export, maar wordt niet meegeleverd: je krijgt het zelf, van de makers, onder hun eigen
licentie (de GNU GPL).

- **Windows:** **Instellingen → Gereedschap → Ophalen** (hiervoor moet **Internet** aan staan: Instellingen → AI/Internet, standaard uit). Pas als je erop drukt, en nadat is aangegeven welk bestand, hoe groot, en van
  waar, wordt de nieuwste stabiele ffmpeg-build gedownload van [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; die pagina toont hoe elke build wordt gemaakt en uit welke bronnen), deze wordt gecontroleerd tegen de SHA-256 die GitHub
  voor dat bestand geeft, en `ffmpeg.exe` en `ffprobe.exe` (met de licentie van de build) worden uitgepakt in de eigen
  map van de app. Een onderbroken download wordt geweigerd, en er blijft niets half uitgepakt achter. Er wordt niets geïnstalleerd in Windows. Uitpakken gebruikt de eigen `tar.exe` van Windows (in `System32`); als dat mislukt, wordt
  `Expand-Archive` van Windows PowerShell geprobeerd. Beide zijn onderdeel van Windows, worden verborgen uitgevoerd, en er wordt niets meer via het
  internet verzonden. Als het beide niet lukt, zegt het bericht wat elk antwoordde en waar het gedownloade bestand wordt bewaard, zodat
  je het zelf kunt uitpakken en **Kies een bestand…** gebruiken (dat bericht is voorlopig alleen in het Engels).
- ffmpeg via **Ophalen** wordt in één map bewaard, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-apps gebruiken dezelfde map, dus ffmpeg dat je in één van hen hebt opgehaald, wordt door de anderen gevonden: haal het één keer op. Het bestand dat je met **Kies een bestand…** hebt gekozen, heeft voorrang, dan deze map, de gebruikelijke installatiemappen en PATH.
- **Heb je al ffmpeg?** De app vindt het ook in de gebruikelijke installatiemappen, in de mappen van winget, Chocolatey en
  Scoop, en op je PATH. Of druk op **Kies een bestand…** (Instellingen → Gereedschap) om naar je kopie te wijzen (alleen op dit
  apparaat onthouden; **Vergeet mijn keuze** ongedaan maakt dit). Het kijkt nooit in de eigen mappen van andere apps.
- **Linux:** installeer het met de pakketbeheerder van je systeem (bijvoorbeeld `sudo apt install ffmpeg`).

Tot ffmpeg er is, zegt de app dat (bestanden toevoegen en exporteren vereisen het).

## Pop-ups en commando-vensters

Elke vraag en bericht is een eigen pop-up van de app, in de eigen stijl. Een commando-venster verschijnt alleen in twee gevallen, en een in-app pop-up geeft dit eerst aan, met wat het doet: terwijl een update wordt geïnstalleerd (**Bijwerken naar v…**, **Forceer update** of **Direct installeren wanneer ik op Controleer op updates druk**: het eigen commando-venster van Windows wacht tot de app is gesloten, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **App resetten** / **Verwijderen** in het Gevaarzone-gedeelte (het voltooit de taak zodra de app is gesloten).

**Force close** (biedt zich aan wanneer u een tweede exemplaar opent terwijl er al één open is): als het open exemplaar als beheerder wordt uitgevoerd en Windows het sluiten weigert, verschijnt er een melding die dit aangeeft en eerst vraagt. Pas na **Ja** start de app Windows PowerShell één keer, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont hierbij zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Afsluiten …?** (getoond wanneer **Vragen vóór afsluiten** is ingeschakeld) bevat een **Niet opnieuw vragen**-vakje: als u dit vakje aanvinkt en op **Afsluiten** drukt, wordt **Vragen vóór afsluiten** uitgeschakeld, en Instellingen schakelt het weer in. Geen ander pop-upvenster heeft zo'n vakje; het Gevaarzone-gedeelte en alles dat bestanden verplaatst of verwijdert, vraagt elke keer.

## Zelf controleren

- **De code:** alles wat de app uitvoert, staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions uit deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op GitHub's eigen machines (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende attestaties:** GitHub ondertekent een record van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 en VirusTotal:** elke release bevat de SHA-256 van elk bestand en koppelt naar de VirusTotal-scan (ongeveer 70 antivirus-engines).
- **Geen logserver:** de app heeft geen adres om logs of rapporten naar te sturen. De eigen foutenlijst blijft op deze computer (Instellingen → Logs).
- **Zelf bouwen:** fork de repo en voer de *Build apps*-workflow uit, of op je PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Het verwijderen

> ⚠️ **App resetten** en **Verwijderen** zijn onomkeerbaar: ze verwijderen de instellingen, de lijst met recente projecten, het projectconcept, je exportinstellingen, de foutenlijst en je AI-sleutels (je projectbestanden blijven op de plek waar je ze hebt opgeslagen, en de kopieën van Backups in `Backups` blijven ook). **Bestanden die je hebt opgeslagen blijven** tenzij je het vakje hieronder aanvinkt.

**Via de app:** Instellingen → **Gevarenzone** (donkerrood, ingeklapt totdat je het opent). Druk drie keer op een knop, daarna
vraagt de app nog één keer om bevestiging en toont precies wat er wordt verwijderd en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **App resetten** leegt de `Settings`-map en opent deze opnieuw.
- **Verwijderen** verwijdert de `Settings`- en `bin`-mappen, de snelkoppelingen en het starten met Windows (Linux: bij aanmelden), en vertelt je
  waar de .exe staat (deze wordt ook alleen verwijderd als deze zich in de map van de app bevindt; verwijder deze anders zelf).
  **Exports en stemopnames blijven**, tenzij je **Verwijder ook mijn opgeslagen bestanden (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). De
  kopieën van Backups in `Backups` blijven ook (het pop-upvenster noemt ze; verwijder ze zelf als je ze weg wilt). Een map die
  je zelf hebt gekozen, blijft altijd. De map van de app wordt alleen verwijderd als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit de app (ook vanuit het systeemvak) en verwijder `aGoldenEditor.exe` waar je deze ook hebt geplaatst, daarna `C:\Users\<you>\aGolden\aGoldenEditor`
(de `Files`-map hierin bevat wat je hebt opgeslagen, en `Backups` de kopieën van Backups: behoud ze als je ze wilt). Als je *Start met Windows* hebt ingeschakeld, schakel dit eerst uit. De tools die je via *Haal op* hebt gekregen, staan in `%LOCALAPPDATA%\aGolden tools` (andere aGolden-apps gebruiken ze ook: verwijder deze map alleen als geen van hen ze nodig heeft).

**Linux:** Sluit de app (ook vanuit het systeemvak) en verwijder `aGoldenEditor.AppImage`, daarna `~/aGolden/aGoldenEditor`. Als je *Start wanneer ik me aanmeld* hebt ingeschakeld,
schakel dit eerst uit (of verwijder het bijbehorende bestand in `~/.config/autostart`). Een sleutel die in je systeem-sleutelbos is opgeslagen, blijft daar totdat je deze
verwijdert met de sleutelbos-app van je desktopomgeving. De tools staan in `~/.local/share/aGolden tools`.

## Wat er veranderd is

Zie [CHANGELOG.md](CHANGELOG.md). In de app: **Instellingen → Idee voorstellen of bug melden** (opent deze pagina; de app zelf verstuurt niets).

## Licentie

MIT, zie [LICENSE](LICENSE). De gratis tools die het gebruikt hebben hun eigen licenties (zie hierboven). Een hobbyproject, verstrekt zoals het is, zonder garantie.
