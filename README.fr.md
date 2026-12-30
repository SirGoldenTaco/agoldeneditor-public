<!-- source-sha256: ff799a16a81ad660de3dafcbeb02dd51c2b829343f9622688b8663d67726371f -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenEditor" width="100%"></p>

# aGoldenEditor

Un éditeur vidéo avec une chronologie et une file d'exportation. Pour Windows et Linux.

- **La vidéo d'abord :** sur un ordinateur, la vidéo occupe tout l'espace avec ses boutons superposés, vos médias sont une pellicule de film
  en dessous (avec une boîte de recherche), puis la chronologie ; les paramètres d'un clip (ou du projet) s'ouvrent par-dessus la vidéo. Une fenêtre
  étroite conserve la page empilée.
- **Modifier :** ajoutez des vidéos, des images et du son (ou glissez-les), placez-les sur des rangées dans la chronologie, coupez, ajustez, déplacez,
  appliquez des fondues, modifiez la taille, la position, la couleur et la vitesse d'un clip, ajoutez des titres et des fonds colorés, enregistrez un commentaire vocal,
  et Annulez / Rétablissez tout. Les projets sont enregistrés sous forme de fichiers `.agedit` où vous le souhaitez.
- **Transitions et effets :** Dissolve, Dip to black, Slide in from the right or the left ; **Flouter une zone** (un visage, un
  nom, une plaque d'immatriculation), **Green screen**, et **Backwards** pour les clips courts. L'aperçu et l'exportation font la même chose.
- **Rogner** (à côté de Diviser, ou **R**) : dessinez la partie de l'image à garder, ou choisissez une forme. Cette partie peut aussi se déplacer pendant le clip, d'un point de départ à un point d'arrivée, pour suivre quelqu'un.
- **Plusieurs projets à la fois**, chacun dans son onglet dans la barre du haut (**Ctrl+T** en ouvre un, douze au plus), avec sa propre annulation et son aperçu. Tous les exports partagent une seule file.
- **Son :** le volume peut varier sur la durée d'un clip ; **Sous d'autres sons** abaisse un clip audio de 6, 12 ou 18 dB pendant
  qu'une autre rangée a du son ; **Supprimer les silences** montre ce qui serait supprimé (en rouge), avec trois réglages à essayer, avant que quoi que ce soit ne change.
- **Exporter :** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF, ou son uniquement (MP3, WAV, FLAC), à la taille, au taux de
  images par seconde et à la qualité de votre choix, ou réduit à une taille de fichier. **Préréglages** (YouTube 1080p et 4K, Discord 10 Mo, Petit fichier, GIF,
  Son uniquement, Master, et les vôtres), une image de votre vidéo et environ la taille du fichier. Les exportations passent par une file d'attente et sont traitées sur votre ordinateur par
  **ffmpeg** (voir ci-dessous : l'application vous aide à l'obtenir ; elle utilise l'encodeur vidéo de votre carte graphique s'il en existe un). Une
  chronologie avec trop de clips pour une seule exportation : l'application indique de l'exporter par parties avec In et Out.
- **✨ Décrire une édition** (facultatif, désactivé : Paramètres → AI/Internet démarre sur Désactivé) : écrivez ce que vous voulez
  (« couper de 0:10 à 0:15 », « faire un fondu sur la musique à la fin ») et l'IA que vous avez choisie effectue les modifications ; un seul Annuler les remet toutes. Seule
  la disposition de la chronologie est envoyée (noms des clips, généralement les noms de fichiers, heures et paramètres), jamais votre vidéo ou votre son. Qui répond est votre choix : **Claude** (votre propre clé, `api.anthropic.com`), **OpenRouter** (votre propre clé, `openrouter.ai` ; les modèles gratuits sont exécutés par des fournisseurs qui peuvent conserver ce que vous envoyez, et la carte l'indique), **Autre service** (toute adresse et clé compatibles OpenAI que vous saisissez) ou **Sur cet ordinateur** (Ollama sur `127.0.0.1:11434` : rien ne quitte votre ordinateur). Cochez-en plusieurs et chaque ✨ demande lequel répond cette fois-ci.
- **L'IA démarre sur Désactivé et Internet démarre sur désactivé.** Tant que vous n'avez pas choisi une IA dans Paramètres → AI/Internet, aucune barre ✨ ne s'affiche nulle part dans l'application et rien n'est jamais envoyé à une IA. Pendant que **Internet** est désactivé, rien dans l'application ne passe en ligne sauf les vérifications de mise à jour (leurs propres interrupteurs).
- **Sauvegarde (facultatif, désactivé) :** l'icône de sauvegarde à côté de Paramètres. Des copies des paramètres de cette application aux endroits de votre choix : un dossier (les dossiers OneDrive, Google Drive et Dropbox fonctionnent aussi), une clé USB, ou WebDAV / Nextcloud (une adresse que vous saisissez, uniquement quand Internet est activé). Vos clés sont incluses dans une copie uniquement lorsque vous la verrouillez avec un mot de passe (AES-256-GCM). **Comparer** montre ce qu'une copie modifierait et **Restaurer** la rétablit.
- **Paramètres → Journaux :** l'application conserve une liste courte de ses propres erreurs sur cet ordinateur uniquement (`Settings\logs\errors.txt`, au maximum 512 Ko) ; rien n'est envoyé. **Exporter mes journaux** enregistre une copie avec votre nom d'utilisateur, le nom de cet ordinateur, votre dossier personnel, vos adresses e-mail et internet et vos clés retirées, et l'affiche avant que vous ne l'enregistriez.
- **Le même aspect que les autres applications aGolden :** les onglets dans la rangée du haut, Paramètres à droite. Dans une fenêtre large, Paramètres est un tableau : chaque groupe une carte en 2 ou 3 colonnes, une recherche en haut (elle trouve aussi les correspondances proches), Mises à jour et la Zone de danger en travers du bas. Un grand texte (150 %, 200 %) compte comme une fenêtre plus étroite, et sur un écran tactile vous glissez vers la gauche ou la droite pour changer d'onglet.
- **Rien n'est activé au départ.** Chaque interrupteur dans Paramètres démarre sur désactivé (aimantation, brouillons, copies d'aperçu, images de clips et formes de son dans la chronologie, mémorisation des projets récents, Sauvegarde, et les autres) : activez ce que vous voulez.

## Langues

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Toutes sauf l'anglais ont été traduites avec un modèle d'IA local puis
vérifiées : quelques lignes peuvent rester en anglais ou sonner un peu raides. Corrections bienvenues (ouvrez un issue).

L'application s'ouvre dans la langue de votre appareil si elle est disponible, sinon en anglais. **Paramètres → Language** permet de la modifier à tout moment : un menu repliable, avec une boîte de recherche, chaque langue écrite dans sa propre langue. Tout le texte est dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Modifier"></a><br><b>Modifier</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Paramètres (tout désactivé)"></a><br><b>Paramètres (tout désactivé)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-crop-dark.png"><img src="docs/screenshots/editor-crop-dark.png" width="420" alt="Rogner"></a><br><b>Rogner</b></td></tr>
</table>

<sub>Les captures d'écran sont l'interface propre de l'application créée à partir de ce code (le petit libellé *Web* à côté de son nom est le mode d'aperçu dans lequel elles ont été prises). Les chemins affichés sont fictifs (`C:\Users\You\…`).</sub>

## Premier démarrage

La première fois que vous l'ouvrez (et une fois après une mise à jour), un court **Start setup** parcourt chaque paramètre : un chemin d'étapes que vous pouvez parcourir, les réglages de chaque étape sous forme de grandes cartes indiquant ce que vous avez modifié, avec **Annuler**, Retour et Suivant toujours visibles. Rien ne change à moins que vous ne le modifiiez ; **Skip the start setup** laisse tout en l'état, et Paramètres → Start setup → **Run the start setup again** l'affiche à nouveau. Si une autre application aGolden sur cet ordinateur a enregistré ses choix, la configuration peut importer son thème, sa langue, sa barre aGoldenHub et ses bascules de fenêtre (désactivées au départ ; seuls les dossiers propres à ces applications sur cet ordinateur sont lus). **Ask before quitting** (Paramètres, désactivé) fait en sorte que X et Quit demandent confirmation avant.

## Installation

Téléchargez le fichier le plus récent depuis [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases) :

- **Windows :** `aGoldenEditor.exe` (aucune installation nécessaire).
- **Linux :** `aGoldenEditor.AppImage` : autorisez-le à s'exécuter en tant que programme (`chmod +x`), puis lancez-le.

L'application vérifie les mises à jour uniquement lorsque vous le demandez (Paramètres → Check for updates), ou à chaque ouverture si vous activez cette option. Une nouvelle version trouvée n'est installée que lorsque vous appuyez sur Mettre à jour, sauf si vous activez **Installer immédiatement lorsque j'appuie sur Check for updates** (Paramètres → Updates, désactivé par défaut).

Le .exe et l'AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve se trouve dans
son propre dossier (voir [Where it keeps things](#where-it-keeps-things)), jamais à côté.

## Ce qu'il envoie sur Internet

Tout seul : rien. Rien n'est chargé depuis Internet à l'ouverture (le correcteur orthographique est désactivé). Vos vidéos,
images et sons ne quittent jamais votre ordinateur.

**Paramètres → IA/Internet → Internet** démarre : tant qu'il est désactivé, rien dans l'application ne passe en ligne, à l'exception de **Vérifier les mises à jour** (il possède ses propres interrupteurs sous Mises à jour). Le désactiver d'abord montre ce qui s'arrête.

- **Vérifier les mises à jour** (lorsque vous y appuyez, ou à chaque ouverture si vous activez cette option) : demande à la page Releases de ce dépôt la dernière version.
- **✨ Décrire une modification** (uniquement si vous choisissez une IA, ajoutez sa clé et appuyez sur Faire) : vos mots et la disposition de la chronologie (noms des clips, généralement les noms de fichiers, heures et paramètres) sont envoyés à l'IA choisie : `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), l'adresse que vous avez saisie (Autre service), ou nulle part hors de cet ordinateur (Sur cet ordinateur, `127.0.0.1:11434`). **Tester** et **Actualiser** demandent à ce service sa liste de modèles.
- **Sauvegarde vers WebDAV / Nextcloud** (uniquement si vous ajoutez cet emplacement et que Internet est activé) : la copie des paramètres est envoyée à l'adresse que vous avez saisie, avec le nom d'utilisateur et le mot de passe d'application que vous avez fournis.
- **Obtenir** (Paramètres → Outils, uniquement avec Internet activé, lorsque vous y appuyez et répondez oui) : demande à la page de publication GitHub de ffmpeg la dernière version, puis télécharge ce fichier unique (voir [ffmpeg](#ffmpeg)).
- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications publiques aGolden, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée au départ) ajoute une barre qui les parcourt. Les deux sont
  de simples liens : rien n'est chargé ni envoyé tant que vous n'avez pas cliqué sur l'un d'eux.

## Où elle range ses fichiers

- **Windows :** tout ce que l'app conserve se trouve dans un seul dossier de votre propre compte Windows, `C:\Users\<you>\aGolden\aGoldenEditor` :
  `Settings` (ses paramètres, vos propres préréglages d'exportation, la liste des projets récents si vous l'activez, les copies d'aperçu, le brouillon du projet ouvert, le volume d'aperçu, vos clés IA si vous en ajoutez, chiffrées, et `logs` avec ses propres erreurs), `Backups` (copies créées par Backup, uniquement si vous l'activez), `Files` (vos exports et voix off (`Files\Recordings`), sauf si vous choisissez un autre dossier) et, si l'app a besoin d'un programme d'assistance, `bin` (vérifié par rapport à son
  SHA-256 avant chaque démarrage ; rien n'est exécuté depuis un dossier temporaire). Seuls votre compte peut l'ouvrir, donc chaque compte
  sur un PC partagé a le sien.
- **Linux :** idem, dans `~/aGolden/aGoldenEditor`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se
  déplace jamais tout seul. Paramètres → **Emplacement de l'app** l'affiche : **Afficher** ouvre son dossier, **Déplacer…** le copie dans un dossier
  que vous choisissez, déplace Start with Windows et ses raccourcis vers le nouveau fichier, redémarre depuis celui-ci et supprime l'ancien fichier.
- **Provenant d'une version antérieure :** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`) ;
  l'ancien dossier est supprimé uniquement après vérification de la copie. Un dossier de fichiers utilisé par une version antérieure qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul). Une clé Claude ajoutée dans une version antérieure est conservée : choisissez Claude dans
  Paramètres → AI/Internet pour l'utiliser.
- **Les Raccourcis et mots de passe (vos clés IA, et les mots de passe WebDAV et Backup) sont conservés chiffrés :** sur Windows avec la protection propre à Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau de clés système (sans trousseau : uniquement pendant l'exécution de l'app, donc vous devez le saisir à nouveau la prochaine fois).
  Une clé conservée en texte brut par une version antérieure est chiffrée la première fois qu'elle est lue.

**Paramètres → Emplacement de sauvegarde des fichiers → Modifier…** choisit un autre dossier ; **Utiliser le défaut** revient en arrière. Lorsque vous le modifiez, l'app demande si vous souhaitez déplacer ce qui est déjà sauvegardé : seuls les exports qu'elle y a créés (sa liste d'exports) sont déplacés ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre, rien n'est demandé. Paramètres → **Dossier de cette app** → **Ouvrir** ouvre `C:\Users\<you>\aGolden\aGoldenEditor`.

## Ce qu'il écrit sur votre ordinateur

Pendant que l'application s'exécute, elle vérifie environ deux fois par seconde la présence de deux petits fichiers de notes dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, de désinstaller ou de fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez **Force close** (la copie ouverte quitte alors de manière normale), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application là-bas alors qu'elle est déjà ouverte (elle passe au premier plan). L'application supprime la note et ne lit rien dedans ; elle supprime également une note résiduelle au démarrage. Rien n'est envoyé en ligne.

- vos projets (`.agedit`) à l'endroit où vous les sauvegardez, et les exports dans C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux : ~/aGolden/aGoldenEditor/Files ; ou le dossier que vous choisissez dans
  Exporter) ;
- les voix off que vous enregistrez, dans C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings ;
- dans son dossier `Settings` : ses paramètres, l'emplacement de ffmpeg si vous l'avez choisi avec Choisir un fichier…, la liste des projets récents (uniquement si vous activez **Remember my recent
  projects** ; ✕ en retire un), des copies d'aperçu allégées
  des vidéos qui ne peuvent pas être lues telles quelles (uniquement si vous activez cette option), un brouillon du projet ouvert (toutes les 20
  secondes uniquement si vous activez cette option, ou lorsque vous choisissez Sauvegarder sous brouillon avant de fermer), vos propres préréglages d'export, vos clés IA
  (uniquement si vous en ajoutez, chiffrées), sa liste d'erreurs (`logs\errors.txt`, au maximum 512 Ko, un fichier plus ancien conservé ; Réinitialiser le vide),
  et `look.json` (son thème, sa langue, sa barre aGoldenHub et ses bascules de fenêtre, afin que la configuration de démarrage d'une autre application aGolden puisse
  les proposer) ;
- les copies de Sauvegarde, uniquement si vous activez Sauvegarde : dans `C:\Users\<you>\aGolden\aGoldenEditor\Backups` (Linux
  `~/aGolden/aGoldenEditor/Backups`) et les emplacements que vous avez choisis ;
- pendant l'export d'une très longue chronologie, sa liste de filtres dans un fichier du dossier temporaire propre à l'export.

## ffmpeg

L'application utilise **ffmpeg** pour l'ajout de vos vidéos, images et sons, les copies d'aperçu et chaque exportation, mais ne l'inclut pas : vous devez l'obtenir vous-même, auprès de ses créateurs, sous sa propre
licence (la GNU GPL).

- **Windows :** **Paramètres → Outils → Get it** (nécessite **Internet** activé sur : Paramètres → AI/Internet, désactivé par défaut). Uniquement lorsque vous appuyez dessus, et après avoir indiqué quel fichier, sa taille, et d'où
  il provient, il télécharge la dernière version stable de ffmpeg depuis [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub ; cette page montre comment chaque version est créée et à partir de quelles sources), la vérifie par rapport à la SHA-256 que GitHub
  fournit pour ce fichier, et décompresse `ffmpeg.exe` et `ffprobe.exe` (avec la licence de la version) dans le dossier propre à
  l'application. Un téléchargement interrompu est refusé, et rien de partiellement décompressé n'est laissé. Rien n'est installé dans Windows. La décompression utilise le `tar.exe` propre à Windows (dans `System32`) ; si cela échoue, `Expand-Archive` de Windows
  PowerShell est essayé. Les deux font partie de Windows, s'exécutent en arrière-plan, et rien d'autre n'est envoyé sur
  internet. Si aucun des deux ne fonctionne, le message indique ce que chacun a répondu et où le fichier téléchargé est conservé, afin que
  vous puissiez le décompresser vous-même et utiliser **Choose a file…** (ce message est pour l'instant uniquement en anglais).
- ffmpeg obtenu via **Get it** est conservé dans un seul dossier, `%LOCALAPPDATA%\aGolden tools` (Linux : `~/.local/share/aGolden tools`). Les autres applications aGolden utilisent le même dossier, de sorte que ffmpeg obtenu dans l'une d'elles est trouvé par les autres : obtenez-le une seule fois. Le fichier choisi avec **Choose a file…** a la priorité, puis ce dossier, les dossiers d'installation habituels et le PATH.
- **Avez déjà ffmpeg ?** L'application le trouve également dans ses dossiers d'installation habituels, dans les dossiers de winget, Chocolatey et
  Scoop, et sur votre PATH. Ou appuyez sur **Choose a file…** (Paramètres → Outils) pour pointer vers votre copie (mémorisée uniquement sur cet
  appareil ; **Forget my choice** l'annule). Elle ne cherche jamais dans les dossiers propres aux autres applications.
- **Linux :** installez-le avec le gestionnaire de paquets de votre système (par exemple `sudo apt install ffmpeg`).

Jusqu'à ce que ffmpeg soit présent, l'application l'indique (l'ajout de fichiers et l'exportation en ont besoin).

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre style. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle de l'application l'indique d'abord, en précisant ce qu'elle fait : pendant l'installation d'une mise à jour (**Mettre à jour vers v…**, **Mise à jour forcée**, ou **Installer immédiatement lorsque je clique sur Rechercher des mises à jour** : l'invite de commandes de Windows attend que l'application se ferme, remplace l'ancien .exe par la nouvelle version, rouvre l'application puis se ferme elle-même), et pour **Réinitialiser l'application** / **Désinstaller** dans la zone de danger (elle termine le travail une fois que l'application est fermée).

**Forcer la fermeture** (proposé lorsque vous ouvrez une deuxième copie alors qu'une est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande d'abord. Ce n'est qu'après **Oui** que l'application lance Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout en l'état.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activé) comporte une case **Ne plus demander** : en la cochant et en appuyant sur **Quitter**, **Demander avant de quitter** est désactivé, et Paramètres le réactive. Aucune autre fenêtre contextuelle n'a une telle case ; la zone de danger et tout ce qui déplace ou supprime des fichiers demande à chaque fois.

## Vérifier par vous-même

- **Le code :** tout ce que l'app exécute se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque version est générée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les machines de GitHub (Windows et Linux) ; rien n'est téléversé manuellement. Chaque version indique le commit et fournit un lien vers la construction exacte.
- **Attestations signées :** GitHub signe un enregistrement indiquant quelle construction a généré chaque fichier. Avec la [GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 and VirusTotal :** chaque version liste le SHA-256 de chaque fichier et lie son analyse VirusTotal (environ 70 moteurs antivirus).
- **Aucun serveur de journaux :** l'application n'a aucune adresse à laquelle envoyer des journaux ou des rapports. Sa propre liste d'erreurs reste sur cet ordinateur (Paramètres → Logs).
- **Construisez-le vous-même :** forkez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC (Node.js 22) :

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Suppression

> ⚠️ **Réinitialiser l'application** et **Désinstaller** ne peuvent pas être annulés : ils suppriment ses paramètres, la liste des projets récents, le brouillon de projet, vos préréglages d'exportation, sa liste d'erreurs et vos clés IA (vos fichiers de projet restent là où vous les avez enregistrés, et les copies de Sauvegarde dans `Backups` restent également). **Les fichiers que vous avez enregistrés restent** sauf si vous cochez la case ci-dessous.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
demande une dernière fois et montre exactement ce qui part et ce qui reste ; rien ne se passe si vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et le rouvre.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et le démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve dans le dossier de l'application ; sinon, supprimez-le vous-même).
  **Les exports et les voix off restent**, sauf si vous cochez **Supprimer également mes fichiers enregistrés (N fichiers, X Mo)** (non coché par défaut). Les
  copies de Sauvegarde dans `Backups` restent également (la fenêtre pop-up les liste ; supprimez-les vous-même si vous voulez qu'elles disparaissent). Un dossier que
  vous avez choisi vous-même reste toujours. Le dossier de l'application est supprimé uniquement si rien n'y reste.

**Manuellement :**

**Windows :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenEditor.exe` où que vous l'ayez placé, puis `C:\Users\<vous>\aGolden\aGoldenEditor`
(son dossier `Files` contient ce que vous avez enregistré, et `Backups` les copies de Sauvegarde : gardez-les si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord. Les outils obtenus avec *Obtenir* se trouvent dans `%LOCALAPPDATA%\aGolden tools` (d'autres applications aGolden les utilisent également : supprimez-les uniquement si aucune n'en a besoin).

**Linux :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenEditor.AppImage`, puis `~/aGolden/aGoldenEditor`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système reste là jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau. Les outils se trouvent dans `~/.local/share/aGolden tools`.

## Ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md). Dans l'app : **Paramètres → Proposer une idée ou signaler un bug** (ouvre cette page ; l'app elle-même n'envoie rien).

## Licence

MIT, voir [LICENSE](LICENSE). Les outils gratuits utilisés ont leurs propres licences (voir ci-dessus). Un projet de loisir, fourni en l'état, sans garantie.
