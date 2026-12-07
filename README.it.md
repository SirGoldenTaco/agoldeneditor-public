<!-- source-sha256: 8842e9ea54c99c2b6ad5a5fc03ff37d54feb7c08e00e017b226af7046b0d4bf2 -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

# aGoldenEditor

Un editor video con una timeline e una coda di esportazione. Per Windows e Linux.

- **Modifica:** aggiungi video, immagini e audio (o trascinali), disponili su righe nella timeline, dividi, taglia, sposta,
  sfuma, modifica le dimensioni, la posizione, il colore e la velocità di una clip, aggiungi titoli e sfondi colorati, registra una voce fuori campo,
  e annulla/ripeti tutto. I progetti vengono salvati come file `.agedit` dove preferisci.
- **Esporta:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF, o solo audio (MP3, WAV, FLAC), con le dimensioni, il frame
  rate e la qualità che scegli, o fino a una dimensione di file. Le esportazioni vanno in una coda e vengono eseguite sul tuo computer da
  **ffmpeg** (vedi sotto: l'app ti aiuta a ottenerlo; utilizza l'encoder video della tua scheda grafica quando disponibile).
- **✨ Descrivi una modifica** (opzionale, disattivato): con la tua chiave API Claude (Impostazioni → Claude), scrivi cosa vuoi
  ("taglia da 0:10 a 0:15", "sfuma la musica alla fine") e Claude effettua le modifiche; un singolo annullamento le ripristina tutte. Solo
  il layout della timeline (nomi delle clip, solitamente i nomi dei file, tempi e impostazioni) viene inviato, mai il tuo video o audio. Paghi Anthropic per questo.
- **L'AI rimane invisibile finché non la vuoi.** Impostazioni → **Mostra funzionalità AI** inizia disattivato: finché non lo attivi, nulla relativo all'AI appare nell'app, ogni impostazione AI è disattivata e nulla viene mai inviato a un'AI.
- **Niente è attivato all'inizio.** Ogni interruttore nelle Impostazioni è disattivato (aggancio, bozze, copie di anteprima, immagini e forme sonore delle clip nella timeline, memorizzazione dei progetti recenti e gli altri): attiva ciò che desideri.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero rimanere in inglese o risultare un po' rigide. Benvenuti i suggerimenti (apri una segnalazione).

L'app si apre nella lingua del tuo dispositivo se disponibile, altrimenti in inglese. **Impostazioni → Lingua** la modifica in
qualsiasi momento: un menu che puoi comprimere, con una casella di ricerca, ogni lingua scritta nel suo nome. Ogni testo è all'interno dell'app stessa (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mente umana, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mente umana, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mente umana, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mente umana, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Edit"></a><br><b>Modifica</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Impostazioni (tutto disattivato)</b></td></tr>
</table>

<sub>Gli screenshot sono l'interfaccia dell'app realizzata con questo codice (la piccola etichetta *Web* accanto al suo nome indica la modalità di anteprima in cui sono stati scattati). I percorsi mostrati sono inventati (`C:\Users\You\…`).</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** ti guida attraverso ogni impostazione, una schermata alla volta. Nulla cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto invariato e Impostazioni → Configurazione iniziale → **Esegui di nuovo la configurazione iniziale** la mostra nuovamente. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che la X e Uscita chiedano conferma prima di chiudere.

## Install

Scarica l'ultimo file da [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases):

- **Windows:** `aGoldenEditor.exe` (non richiede installazione).
- **Linux:** `aGoldenEditor.AppImage`: consenti l'esecuzione come programma (`chmod +x`), quindi avvialo.

L'app controlla gli aggiornamenti solo quando richiesto (Impostazioni → Controlla aggiornamenti), oppure ogni volta che si apre se hai attivato questa opzione. Una nuova versione trovata viene installata solo quando premi Aggiorna, a meno che tu non attivi **Installa subito quando premo Controlla aggiornamenti** (Impostazioni → Aggiornamenti, disattivata per impostazione predefinita).

Il file .exe e l'AppImage possono essere eseguiti da qualsiasi cartella in cui li metti e puoi spostarli in qualsiasi momento: i dati dell'app vengono salvati nella sua cartella (vedi [Where it keeps things](#where-it-keeps-things)), mai accanto ad esso.

## Cosa invia su internet

Di per sé: niente. Non viene caricato nulla da internet all'apertura (il controllo ortografico è disattivato). I tuoi video,
immagini e suoni non lasciano mai il tuo computer.

- **Verifica aggiornamenti** (quando lo premi, o ogni volta che si apre se lo attivi): richiede la pagina Releases di questo repository per la versione più recente.
- **✨ Descrivi una modifica** (solo se lo attivi, aggiungi la tua chiave e premi Esegui): le tue parole e il layout della timeline (nomi dei clip, solitamente i nomi dei file, orari e impostazioni) vengono inviate all'API di Anthropic con la tua chiave.
- **La card e la barra di aGoldenHub** (Impostazioni → aGoldenHub): la card mostra una delle altre app aGolden pubbliche, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra di aGoldenHub nella parte inferiore dell'app** (disattivata inizialmente) aggiunge una barra che le attraversa. Entrambi sono
  link semplici: nulla viene caricato o inviato finché non ne clicchi uno.

## Dove salva i dati

- **Windows:** tutto ciò che l'app salva si trova in una cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (le sue impostazioni, l'elenco dei progetti recenti se lo attivi, copie di anteprima, la bozza del progetto aperto, il volume di anteprima, la tua chiave API di Claude se ne aggiungi una), `Files` (le tue esportazioni e doppiaggi (`Files\Recordings`), a meno che tu non scelga un'altra cartella) e, se l'app necessita di un programma di supporto, `bin` (verificato rispetto al suo
  SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenEditor`.
- **L'eseguibile (.exe o AppImage) può essere posizionato in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende da dove si trova. Non si sposta
  mai da solo.
- **Proveniente da una versione precedente:** le sue impostazioni vengono spostate qui una volta da `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella dei file utilizzata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo).
- **Le chiavi (la tua chiave API di Claude) sono salvate in forma crittografata:** su Windows con la protezione integrata di Windows per il tuo account (DPAPI), su Linux nel
  portachiavi di sistema (senza portachiavi: solo mentre l'app è in esecuzione, quindi dovrai reinserirla la prossima volta).
  Una chiave di una versione precedente memorizzata in testo semplice viene crittografata la prima volta che viene letta.

**Impostazioni → Modifica…** seleziona un'altra cartella; **Usa l'impostazione predefinita** torna indietro. Quando la modifichi, l'app chiede se spostare ciò che è già salvato: solo le esportazioni che ha creato lì (il suo elenco di esportazioni) vengono spostate; qualsiasi altra cosa in quella cartella rimane, e se non contiene nulla di suo, non viene chiesto nulla. Impostazioni → **Cartella dell'app** → **Apri** mostra dove si trova l'app stessa.

## Cosa scrive sul tuo computer

Mentre l'app è in esecuzione, controlla circa due volte al secondo la presenza di due piccoli file di notifica nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, oppure da una seconda copia di questa app quando scegli **Chiudi forzatamente** (la copia aperta si chiude quindi normalmente), e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (si porta in primo piano). L'app elimina la nota e non legge nulla al suo interno; elimina anche eventuali file residui all'avvio. Nulla viene inviato online.

- i tuoi progetti (`.agedit`) dove li salvi, ed esportazioni in C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; oppure la cartella che scegli in
  Export);
- le voci fuori campo che registri, in C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- nella sua cartella `Settings`: le sue impostazioni, dove si trova ffmpeg se lo hai scelto con Scegli un file…, l'elenco dei progetti recenti (solo se attivi **Ricorda i miei progetti recenti**; ✕ ne rimuove uno), copie di anteprima più leggere
  dei video che non possono essere riprodotti così come sono (solo se lo attivi), e una bozza del progetto aperto (ogni 20
  secondi solo se lo attivi, oppure quando scegli Salva come bozza prima di chiudere).

## ffmpeg

L'app utilizza **ffmpeg** per aggiungere i tuoi video, immagini e suoni, creare copie di anteprima ed effettuare ogni esportazione, ma non lo include: devi procurartelo tu stesso, dai suoi creatori, sotto la sua licenza (GNU GPL).

- **Windows:** **Impostazioni → Strumenti → Scaricalo**. Solo quando lo premi, e dopo aver indicato il file, le dimensioni e la posizione, scarica l'ultima versione stabile di ffmpeg da [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub; quella pagina mostra come viene creata ogni build e da quali fonti), la verifica rispetto all'SHA-256 fornito da GitHub per quel file e scompatta `ffmpeg.exe` e `ffprobe.exe` (con la licenza della build) nella cartella dell'app. Nulla viene installato in Windows. Lo scompatto utilizza `tar.exe` di Windows (in `System32`); se fallisce, viene provato `Expand-Archive` di Windows PowerShell. Entrambi fanno parte di Windows, vengono eseguiti in modo nascosto e non viene inviato altro tramite internet. Se nessuno dei due funziona, il messaggio indica cosa ha risposto ciascuno e dove è stato salvato il file scaricato, in modo che tu possa scompatarlo manualmente e utilizzare **Scegli un file…** (quel messaggio è disponibile solo in inglese per ora).
- ffmpeg scaricato da **Scaricalo** viene conservato in una cartella, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Altre app aGolden utilizzano la stessa cartella, quindi ffmpeg ottenuto in una di esse viene trovato anche dalle altre: scaricalo una sola volta. Viene cercato prima in questa cartella, poi nel file che hai scelto, nelle cartelle di installazione standard e in PATH.
- **Hai già ffmpeg?** L'app lo trova anche nelle cartelle di installazione standard, nelle cartelle di winget, Chocolatey e Scoop, e in PATH. Oppure premi **Scegli un file…** (Impostazioni → Strumenti) per indicare la tua copia (ricordata solo su questo dispositivo; **Dimentica la mia scelta** annulla l'impostazione). Non cerca mai nelle cartelle di altre app.
- **Linux:** installalo con il gestore di pacchetti del tuo sistema (ad esempio `sudo apt install ffmpeg`).

Finché ffmpeg non è presente, l'app lo segnala (aggiungere file ed esportare lo richiedono).

## Pop-up e finestre di comando

Ogni domanda e messaggio è una pop-up propria dell'app, con il suo aspetto personalizzato. Una finestra di comando appare solo in due casi, e una pop-up interna lo comunica prima, spiegando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Forza aggiornamento**, o **Installa subito quando premo Controlla aggiornamenti**: il prompt dei comandi di Windows attende la chiusura dell'app, sostituisce il vecchio file .exe con la nuova versione, riapre l'app e si chiude da solo), e per **Ripristina l'app** / **Disinstalla** nella Zona Pericolosa (completa l'operazione una volta che l'app è stata chiusa).

**Chiudi forzatamente** (proposto quando si apre una seconda copia mentre una è già aperta): se la copia aperta è in esecuzione come amministratore e Windows rifiuta di chiuderla, una pop-up lo comunica e chiede conferma. Solo dopo aver premuto **Sì** l'app avvia Windows PowerShell una sola volta, senza finestra, per chiedere a Windows i diritti di amministratore (Windows mostra la sua richiesta) e chiudere quella copia; non viene eseguito altro. **No** lascia tutto invariato.

La domanda **Vuoi uscire…?** (visualizzata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: selezionandola e premendo **Esci**, disattiva **Chiedi prima di uscire**, e le Impostazioni lo riattivano. Nessun'altra pop-up ha una casella del genere; la Zona Pericolosa e qualsiasi operazione che sposti o elimini file chiedono conferma ogni volta.

## Verifica manuale

- **Il codice:** tutto il codice eseguito dall'app si trova in questo repository (`desktop/` e `web/`).
- **Creato da GitHub:** ogni release è generata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni release indica il commit e fornisce un collegamento alla build esatta.
- **Attestazioni firmate:** GitHub firma un record di quale build ha creato ogni file. Con il [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 e VirusTotal:** ogni release elenca l'hash SHA-256 di ogni file e fornisce un collegamento alla scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha indirizzi a cui inviare log o report.
- **Compilalo tu stesso:** clona il repository ed esegui il workflow *Build apps*, oppure sul tuo PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Rimuoverlo

> ⚠️ **Ripristina l'app** e **Disinstalla** non possono essere annullate: cancellano le impostazioni, l'elenco dei progetti recenti, la bozza del progetto e la tua chiave API di Claude (i tuoi file di progetto rimangono dove li hai salvati). **I file salvati rimangono** a meno che tu non spunti la casella qui sotto.

**Dall'app:** Impostazioni → **Zona pericolosa** (rosso scuro, ripiegata finché non la apri). Premi un pulsante 3 volte, quindi l'app
chiede ancora una volta e mostra esattamente cosa va e cosa rimane; nulla accade a meno che tu non dica Sì.

- **Ripristina l'app** svuota la sua cartella `Settings` e la riapre.
- **Disinstalla** rimuove le sue cartelle `Settings` e `bin`, le sue scorciatoie e l'avvio con Windows (Linux: all'accesso), quindi ti dice
  dove si trova il file .exe (viene eliminato solo se si trova all'interno della cartella dell'app; altrimenti cancellalo tu stesso).
  **Esportazioni e doppiaggi rimangono**, a meno che tu non spunti **Elimina anche i miei file salvati (N file, X MB)** (deselezionata all'inizio). Una cartella che
  hai scelto tu rimane sempre. La cartella dell'app va solo se non è rimasto nulla al suo interno.

**Manualmente:**

**Windows:** Chiudilo (anche dalla barra delle applicazioni) ed elimina `aGoldenEditor.exe` ovunque tu l'abbia messo, quindi `C:\Users\<you>\aGolden\aGoldenEditor`
(la sua cartella `Files` contiene ciò che hai salvato: conservala se la vuoi). Se hai attivato *Avvia con Windows*, disattivala prima. Gli strumenti che hai ottenuto con *Ottienilo* si trovano in `%LOCALAPPDATA%\aGolden tools` (anche altre app aGolden li usano: cancellalo solo se nessuno ne ha bisogno).

**Linux:** Chiudilo (anche dalla barra delle applicazioni) ed elimina `aGoldenEditor.AppImage`, quindi `~/aGolden/aGoldenEditor`. Se hai attivato *Avvia quando accedo*,
disattivalo prima (o elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo portachiavi di sistema rimane lì finché non la rimuovi
con l'app portachiavi del tuo desktop. Gli strumenti si trovano in `~/.local/share/aGolden tools`.

## Cosa è cambiato

Consulta [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, consulta [LICENSE](LICENSE). Gli strumenti gratuiti che utilizza hanno le proprie licenze (vedi sopra). Un progetto hobby, fornito così com'è, senza garanzia.
