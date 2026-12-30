<!-- source-sha256: ff799a16a81ad660de3dafcbeb02dd51c2b829343f9622688b8663d67726371f -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenEditor" width="100%"></p>

# aGoldenEditor

Un editor video con una timeline e una coda di esportazione. Per Windows e Linux.

- **Il video prima di tutto:** su un computer, il video occupa tutto lo spazio con i suoi pulsanti sovrapposti, i tuoi media sono una striscia di pellicola
  sotto (con una casella di ricerca), poi la timeline; le impostazioni di un clip (o del progetto) si aprono sopra il video. Una finestra
  stretta mantiene la pagina impilata.
- **Modifica:** aggiungi video, immagini e audio (o trascinali), posizionali su righe nella timeline, dividi, ritaglia, sposta,
  dissolvi, cambia dimensione, posizione, colore e velocità di un clip, aggiungi titoli e sfondi colorati, registra una voce fuori campo,
  e Annulla / Ripeti tutto. I progetti vengono salvati come file `.agedit` dove scegli tu.
- **Transizioni ed effetti:** Dissolvenza, Dissolvenza al nero, Scorrimento da destra o da sinistra; **Sfocatura di un'area** (un volto, un
  nome, una targa), **Schermo verde**, e **Retro** per clip brevi. L'anteprima e l'esportazione fanno la stessa cosa.
- **Ritaglia** (accanto a Dividi, o **R**): disegna la parte dell'immagine da tenere o scegli una forma. Quella parte può anche spostarsi durante la clip, da un punto iniziale a uno finale, per seguire qualcuno.
- **Più progetti insieme**, ognuno nella sua scheda nella barra in alto (**Ctrl+T** ne apre una, fino a dodici), con il proprio Annulla e la propria anteprima. Tutte le esportazioni condividono una sola coda.
- **Audio:** il volume può variare lungo un clip; **Sotto altri suoni** abbassa un clip audio di 6, 12 o 18 dB mentre
  un'altra riga ha audio; **Rimuovi silenzi** mostra cosa verrebbe rimosso (in rosso), con tre impostazioni da provare, prima che venga cambiato qualcosa.
- **Esporta:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF, o solo audio (MP3, WAV, FLAC), alla dimensione, frequenza dei
  fotogrammi e qualità che scegli, o fino a una dimensione di file specifica. **Preset** (YouTube 1080p e 4K, Discord 10 MB, File piccolo, GIF,
  Solo audio, Master, e i tuoi), un fotogramma del tuo video e circa quanto sarà grande il file. Le esportazioni vanno in una coda e vengono elaborate sul tuo computer da
  **ffmpeg** (vedi sotto: l'app ti aiuta a ottenerlo; usa il video encoder della tua scheda grafica quando disponibile). Una
  timeline con troppi clip per un'unica esportazione: l'app dice di esportarla in parti con In e Out.
- **✨ Descrivi una modifica** (facoltativo, disattivato: Impostazioni → AI/Internet parte da Off): scrivi cosa vuoi
  ("taglia da 0:10 a 0:15", "dissolvi la musica alla fine") e l'AI che hai scelto esegue le modifiche; un solo Annulla le riporta tutte. Solo
  il layout della timeline viene inviato (nomi dei clip, di solito i nomi dei file, tempi e impostazioni), mai il tuo video o audio. Chi risponde è a tua scelta: **Claude** (la tua chiave, `api.anthropic.com`), **OpenRouter** (la tua chiave, `openrouter.ai`; i modelli gratuiti sono eseguiti da provider che potrebbero conservare ciò che invii, e la scheda lo indica), **Altro servizio** (qualsiasi indirizzo e chiave compatibile con OpenAI che digiti) o **Su questo PC** (Ollama su `127.0.0.1:11434`: nulla lascia il tuo computer). Seleziona più opzioni e ogni ✨ chiede quale risponderà questa volta.
- **L'AI parte da Off e Internet parte da spento.** Finché non scegli un'AI in Impostazioni → AI/Internet, nessuna barra ✨ appare in nessuna parte dell'app e nulla viene mai inviato a un'AI. Mentre **Internet** è spento, nulla nell'app va online tranne i controlli degli aggiornamenti (con i loro interruttori).
- **Backup (facoltativo, disattivato):** l'icona di salvataggio accanto a Impostazioni. Copie delle impostazioni di questa app nei luoghi che scegli: una cartella (funzionano anche cartelle OneDrive, Google Drive e Dropbox), una chiavetta USB, o WebDAV / Nextcloud (un indirizzo che digiti, solo quando Internet è acceso). Le tue chiavi vanno in una copia solo quando la blocchi con una password (AES-256-GCM). **Confronta** mostra cosa cambierebbe una copia e **Ripristina** la ripristina.
- **Impostazioni → Log:** l'app mantiene un breve elenco dei propri errori solo su questo computer (`Settings\logs\errors.txt`, al massimo 512 KB); nulla viene inviato. **Esporta i miei log** salva una copia con il tuo nome utente, il nome di questo computer, la tua cartella home, email e indirizzi internet e chiavi rimossi, e la mostra prima che tu la salvi.
- **Lo stesso aspetto delle altre app aGolden:** le schede nella riga superiore, Impostazioni a destra. In una finestra larga Impostazioni è una lavagna: ogni gruppo è una scheda in 2 o 3 colonne, una ricerca in alto (trova anche corrispondenze approssimative), Aggiornamenti e la Zona pericolosa in fondo. Testo grande (150%, 200%) conta come una finestra più stretta, e su uno schermo touch scorri a sinistra o a destra per cambiare scheda.
- **Nulla è attivato all'inizio.** Ogni interruttore in Impostazioni parte da spento (aggancio, bozze, copie di anteprima, immagini dei clip e forme audio nella timeline, memoria dei progetti recenti, Backup, e gli altri): attiva ciò che vuoi.

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero restare in inglese o risultare leggermente rigide. Le correzioni sono benvenute (apri un issue).

L'app si apre nella lingua del tuo dispositivo, se disponibile, altrimenti in inglese. **Impostazioni → Language** la modifica in qualsiasi momento: un menu che puoi piegare, con una casella di ricerca, in cui ogni lingua è scritta con il proprio nome. Tutto il testo si trova all'interno dell'app (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Modifica"></a><br><b>Modifica</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Impostazioni (tutto disattivato)"></a><br><b>Impostazioni (tutto disattivato)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-crop-dark.png"><img src="docs/screenshots/editor-crop-dark.png" width="420" alt="Ritaglia"></a><br><b>Ritaglia</b></td></tr>
</table>

<sub>Le screenshot mostrano l'interfaccia dell'app creata da questo codice (il piccolo etichetta *Web* accanto al suo nome indica la modalità di anteprima in cui sono state scattate). I percorsi mostrati sono inventati (`C:\Users\You\…`).</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** percorre ogni impostazione: un percorso di passaggi a cui puoi saltare, con le impostazioni di ogni passaggio come grandi card che mostrano cosa hai modificato e **Annulla**, Indietro e Avanti sempre visibili. Nulla cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto com'è, e Impostazioni → Configurazione iniziale → **Esegui di nuovo la configurazione iniziale** la mostra di nuovo. Se un'altra app aGolden su questo computer ha salvato le sue scelte, la configurazione può importarne il tema, la lingua, la barra aGoldenHub e gli interruttori delle finestre (disattivati inizialmente; vengono letti solo i rispettivi folder di quelle app su questo computer). **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che X e Esci chiedano prima.

## Install

Scarica il file più recente da [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases):

- **Windows:** `aGoldenEditor.exe` (niente da installare).
- **Linux:** `aGoldenEditor.AppImage`: consenti l'esecuzione come programma (`chmod +x`), quindi avvialo.

L'app verifica gli aggiornamenti solo quando lo richiedi (Impostazioni → Check for updates), oppure ogni volta che viene aperta se attivi questa opzione. Una nuova versione trovata viene installata solo quando premi Aggiorna, a meno che non attivi **Install right away when I press Check for updates** (Impostazioni → Updates, disattivato inizialmente).

Il file .exe e l'AppImage vengono eseguiti da qualsiasi cartella in cui li posizioni e puoi spostarli in qualsiasi momento: ciò che l'app conserva si trova nella sua cartella dedicata (vedi [Where it keeps things](#where-it-keeps-things)), mai accanto ad essa.

## Cosa invia su internet

Da solo: niente. Non viene caricato nulla da internet all'apertura (il controllo ortografico è disattivato). I tuoi video,
immagini e audio non lasciano mai il tuo computer.

**Impostazioni → AI/Internet → Internet** avvia: mentre è disattivato, nulla nell'app va online tranne **Verifica aggiornamenti**
(ha i propri interruttori sotto Aggiornamenti). Disattivarlo per primo mostra cosa si ferma.

- **Verifica aggiornamenti** (quando lo premi, o ogni volta che si apre se attivi quella funzione): chiede alla pagina
  Releases di questo repository la versione più recente.
- **✨ Descrivi una modifica** (solo se selezioni un'AI, aggiungi la sua chiave e premi Esegui): le tue parole e il layout della timeline
  (nomi dei clip, di solito i nomi dei file, orari e impostazioni) vengono inviati all'AI che hai scelto: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), l'indirizzo che hai digitato (Altro servizio) o da nessuna parte fuori da questo computer (Su questo PC, `127.0.0.1:11434`). **Test** e **Aggiorna** chiedono a quel servizio la sua lista di modelli.
- **Backup su WebDAV / Nextcloud** (solo se aggiungi quel luogo e Internet è attivo): la copia delle impostazioni viene inviata all'indirizzo che hai digitato, con il nome utente e la password dell'app che hai fornito.
- **Ottienilo** (Impostazioni → Strumenti, solo con Internet attivo, quando lo premi e dici sì): chiede alla pagina di rilascio GitHub di ffmpeg
  la build più recente, quindi scarica quel singolo file (vedi [ffmpeg](#ffmpeg)).
- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app pubbliche aGolden, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub in fondo all'app** (disattivata all'inizio) aggiunge una barra che le attraversa. Entrambi sono
  semplici link: nulla viene caricato o inviato finché non ne clicchi uno.

## Dove conserva i dati

- **Windows:** tutto ciò che l'app conserva si trova in una singola cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (le sue impostazioni, i tuoi preset di esportazione personalizzati, l'elenco dei progetti recenti se lo attivi, le copie di anteprima, la bozza del progetto aperto, il volume dell'anteprima, le tue chiavi AI se ne aggiungi, cifrate, e `logs` con i suoi errori), `Backups` (le copie create da Backup, solo se lo attivi), `Files` (le tue esportazioni e le tue voci fuori campo (`Files\Recordings`), a meno che tu non scelga un'altra cartella) e, se l'app ha bisogno di un programma ausiliario, `bin` (verificato tramite SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenEditor`.
- **Il file .exe (o AppImage) può trovarsi in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende dalla sua posizione. Non si sposta mai da solo. Impostazioni → **Dove si trova l'app** lo mostra: **Mostra** apre la sua cartella, **Sposta…** lo copia in una cartella
  che scegli, sposta Avvio con Windows e le sue scorciatoie al nuovo file, riavvia da lì ed elimina il vecchio file.
- **Se provieni da una versione precedente:** le sue impostazioni vengono spostate qui una volta da `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella files usata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo). Una chiave Claude aggiunta in una versione precedente viene conservata: scegli Claude in
  Impostazioni → AI/Internet per usarla.
- **Tasti e password (le tue chiavi AI, e le password di WebDAV e Backup) sono conservate cifrate:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  portachiavi di sistema (senza portachiavi: solo mentre l'app è in esecuzione, quindi dovrai reinserirla la prossima volta).
  Una chiave che una versione precedente conservava in testo chiaro viene cifrata la prima volta che viene letta.

**Impostazioni → Dove vengono salvati i file → Modifica…** sceglie un'altra cartella; **Usa il predefinito** torna indietro. Quando la modifichi, l'app chiede se spostare ciò che è già salvato: vengono spostate solo le esportazioni create lì (la sua lista di esportazione); qualsiasi altra cosa in quella cartella resta al suo posto, e se non c'è nulla di suo, non viene fatta alcuna domanda. Impostazioni → **Cartella di questa app** → **Apri** apre `C:\Users\<you>\aGolden\aGoldenEditor`.

## Cosa scrive sul tuo computer

Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di nota nella sua cartella `Impostazioni`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, o da una seconda copia di questa app quando scegli **Force close** (la copia aperta si chiude quindi nel modo normale), e `raise.txt`, lasciato da aGoldenHub quando clicchi l'app lì mentre è già aperta (viene portata in primo piano). L'app elimina la nota e non ne legge il contenuto; elimina anche un file residuo all'avvio. Nessun dato viene inviato online.

- i tuoi progetti (`.agedit`) dove li salvi, e le esportazioni in C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; o la cartella che scegli in
  Esporta);
- le voci registrate, in C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- nella sua cartella `Impostazioni`: le sue impostazioni, la posizione di ffmpeg se l'hai scelto con Scegli un file…, l'elenco dei progetti recenti (solo se attivi **Remember my recent
  projects**; ✕ ne rimuove uno), copie di anteprima più leggere
  di video che non possono essere riprodotti così come sono (solo se attivi questa opzione), una bozza del progetto aperto (ogni 20
  secondi solo se attivi questa opzione, o quando scegli Salva con nome come bozza prima di chiudere), i tuoi preset di esportazione, le tue chiavi AI
  (solo se ne aggiungi, crittografate), il suo elenco di errori (`logs\errors.txt`, al massimo 512 KB, un file più vecchio conservato; Reset lo svuota),
  e `look.json` (il suo tema, la lingua, la barra aGoldenHub e gli interruttori di Window, in modo che l'impostazione di avvio di un'altra app aGolden possa
  offrirla);
- le copie di Backup, solo se attivi Backup: in `C:\Users\<you>\aGolden\aGoldenEditor\Backups` (Linux
  `~/aGolden/aGoldenEditor/Backups`) e nelle posizioni che hai scelto;
- durante l'esportazione di una timeline molto lunga, la sua lista di filtri in un file nella cartella temporanea specifica dell'esportazione.

## ffmpeg

L'app usa **ffmpeg** per aggiungere i tuoi video, immagini e audio, per le copie di anteprima e per ogni esportazione, ma non lo include: devi ottenerlo tu, dai suoi sviluppatori, sotto la sua licenza
(GNU GPL).

- **Windows:** **Impostazioni → Strumenti → Ottienilo** (serve **Internet** attivo: Impostazioni → AI/Internet, disattivato all'inizio). Solo quando lo premi, e dopo aver indicato quale file, quanto è grande e da
  dove, scarica la build stabile più recente di ffmpeg da [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; quella pagina mostra come viene creata ogni build e da quali sorgenti), la verifica confrontandola con il SHA-256 che
  GitHub fornisce per quel file, ed estrae `ffmpeg.exe` e `ffprobe.exe` (con la licenza della build) nella cartella
  dell'app. Un download interrotto viene rifiutato e non viene lasciata nulla parzialmente estratto. Non viene installato nulla in Windows. L'estrazione usa il `tar.exe` di Windows (in `System32`); se fallisce, viene provato `Expand-Archive` di
  Windows PowerShell. Entrambi fanno parte di Windows, vengono eseguiti in background e non viene inviato nulla oltre
  internet. Se nessuno dei due funziona, il messaggio indica cosa ha risposto ciascuno e dove è conservato il file scaricato, così
  puoi estrarlo tu e usare **Scegli un file…** (quel messaggio è attualmente solo in inglese).
- ffmpeg da **Ottienilo** viene conservato in una cartella, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Le altre app aGolden usano la stessa cartella, quindi ffmpeg ottenuto in una di esse viene trovato dalle altre: ottienilo una volta. Il file scelto con **Scegli un file…** ha la priorità, poi questa cartella, le cartelle di installazione abituali e PATH.
- **Hai già ffmpeg?** L'app lo trova anche nelle sue cartelle di installazione abituali, nelle cartelle di winget, Chocolatey e
  Scoop, e nel tuo PATH. Oppure premi **Scegli un file…** (Impostazioni → Strumenti) per indicare la tua copia (ricordata solo su questo
  dispositivo; **Dimentica la mia scelta** annulla la scelta). Non cerca mai nelle cartelle delle altre app.
- **Linux:** installalo con il gestore di pacchetti del tuo sistema (ad esempio `sudo apt install ffmpeg`).

Finché ffmpeg non è presente, l'app lo comunica (l'aggiunta di file e l'esportazione lo richiedono).

## Finestre pop-up e finestre di comando

Ogni domanda e messaggio è un pop-up dell'app, con il proprio aspetto. Una finestra di comando viene mostrata solo in due casi, e un pop-up in-app lo comunica prima, specificando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Aggiornamento forzato** o **Installa subito quando premo Cerca aggiornamenti**: il prompt dei comandi di Windows attende che l'app si chiuda, sostituisce la vecchia .exe con la nuova versione, riapre l'app e si chiude da solo) e per **Reimposta l'app** / **Disinstalla** nella Zona di pericolo (completa l'operazione una volta chiusa l'app).

**Forza chiusura** (proposta quando si apre una seconda copia mentre una è già aperta): se la copia aperta viene eseguita come amministratore e Windows rifiuta di chiuderla, un pop-up lo comunica e chiede prima. Solo dopo **Sì** l'app avvia Windows PowerShell una volta, senza finestra, per richiedere a Windows i diritti di amministratore (Windows mostra la propria domanda) e chiudere quella copia; non viene eseguito nient'altro. **No** lascia tutto com'è.

La domanda **Uscire …?** (mostrata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: spuntandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e Impostazioni lo riattiva. Nessun altro pop-up ha una casella del genere; la Zona di pericolo e qualsiasi operazione che sposta o elimina file chiede ogni volta.

## Verificalo tu stesso

- **Il codice:** tutto ciò che l'app esegue si trova in questo repository (`desktop/` e `web/`).
- **Creato da GitHub:** ogni release viene generata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni release indica il commit e fornisce un link all'esatta build.
- **Attestazioni firmate:** GitHub firma un record che indica quale build ha creato ciascun file. Con [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 and VirusTotal:** ogni rilascio elenca lo SHA-256 di ciascun file e collega la sua scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server per i log:** l'app non ha un indirizzo a cui inviare log o report. La sua lista di errori rimane su questo computer (Impostazioni → Logs).
- **Build it yourself:** forka il repository ed esegui il workflow *Build apps*, oppure sul tuo PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Rimuoverlo

> ⚠️ **Reset the app** and **Uninstall** non possono essere annullati: eliminano le sue impostazioni, l'elenco dei progetti recenti, la bozza del progetto, i tuoi preset di esportazione, il suo elenco di errori e le tue chiavi AI (i tuoi file di progetto restano dove li hai salvati, e le copie di Backup in `Backups` restano anch'esse). **I file che hai salvato restano** a meno che non spunti la casella qui sotto.

**Dall'app:** Impostazioni → **Danger zone** (rosso scuro, ripiegato finché non lo apri). Premi un pulsante 3 volte, poi l'app
chiede una volta in più e mostra esattamente cosa viene eliminato e cosa resta; non succede nulla a meno che non tu non dica Sì.

- **Reset the app** svuota la sua cartella `Settings` e la apre di nuovo.
- **Uninstall** rimuove le sue cartelle `Settings` e `bin`, i suoi collegamenti e l'avvio con Windows (Linux: all'accesso), poi ti dice
  dove si trova il .exe (viene eliminato anch'esso solo se si trova all'interno della cartella dell'app; altrimenti eliminatelo tu stesso).
  **Le esportazioni e i doppiaggio restano**, a meno che non spunti **Elimina anche i miei file salvati (N file, X MB)** (non spuntata all'inizio). Le
  copie di Backup in `Backups` restano anch'esse (il popup le elenca; eliminale tu stesso se vuoi che vadano via). Una cartella che
  hai scelto tu stesso resta sempre. La cartella dell'app viene rimossa solo se non c'è più nulla al suo interno.

**A mano:**

**Windows:** Chiudilo (anche dalla tray) ed elimina `aGoldenEditor.exe` ovunque lo hai messo, poi `C:\Users\<you>\aGolden\aGoldenEditor`
(la sua cartella `Files` contiene ciò che hai salvato, e `Backups` le copie di Backup: tienili se li vuoi). Se hai attivato *Avvia con Windows*, disattivalo prima. Gli strumenti che hai ottenuto con *Get it* sono in `%LOCALAPPDATA%\aGolden tools` (le altre app aGolden li usano anche loro: eliminatelo solo se nessuno ne ha bisogno).

**Linux:** Chiudilo (anche dalla tray) ed elimina `aGoldenEditor.AppImage`, poi `~/aGolden/aGoldenEditor`. Se hai attivato *Avvia quando accedo*,
disattivalo prima (oppure elimina il suo file in `~/.config/autostart`). Una chiave conservata nel keyring di sistema resta lì finché non la rimuovi
con l'app keyring del tuo desktop. Gli strumenti sono in `~/.local/share/aGolden tools`.

## Cosa è cambiato

Vedi [CHANGELOG.md](CHANGELOG.md). Nell'app: **Impostazioni → Suggerisci un'idea o segnala un bug** (apre questa pagina; l'app non invia nulla).

## Licenza

MIT, vedi [LICENSE](LICENSE). Gli strumenti gratuiti che utilizza hanno le proprie licenze (vedi sopra). Un progetto hobbistico, fornito così com'è, senza garanzie.
