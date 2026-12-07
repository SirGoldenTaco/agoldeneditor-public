<!-- source-sha256: 8842e9ea54c99c2b6ad5a5fc03ff37d54feb7c08e00e017b226af7046b0d4bf2 -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

# aGoldenEditor

Un éditeur vidéo avec une ligne de temps et une file d'exportation. Pour Windows et Linux.

- **Modifier :** ajoutez des vidéos, des images et du son (ou déposez-les), placez-les sur des pistes dans la ligne de temps, découpez, rognez, déplacez,
  estompez, modifiez la taille, la position, la couleur et la vitesse d'un clip, ajoutez des titres et des arrière-plans colorés, enregistrez une voix off,
  et annulez / refaites tout. Les projets sont sauvegardés en tant que fichiers `.agedit` à l'endroit de votre choix.
- **Exporter :** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF, ou son uniquement (MP3, WAV, FLAC), à la taille, au taux de trame et à la qualité que vous choisissez, ou jusqu'à une taille de fichier. Les exportations sont mises en file d'attente et réalisées sur votre ordinateur par
  **ffmpeg** (voir ci-dessous : l'application vous aide à l'obtenir ; elle utilise l'encodeur vidéo de votre carte graphique lorsqu'il est disponible).
- **✨ Décrivez une modification** (facultatif, désactivé) : avec votre propre clé API Claude (Paramètres → Claude), écrivez ce que vous voulez ("couper de 0:10 à 0:15", "estomper la musique à la fin") et Claude effectue les modifications ; une seule annulation les annule toutes. Seul l'agencement de la ligne de temps est envoyé (noms des clips, généralement les noms de fichiers, heures et paramètres), jamais votre vidéo ou votre son. Vous payez Anthropic pour cela.
- **L'IA reste invisible jusqu'à ce que vous le souhaitiez.** Paramètres → **Afficher les fonctionnalités de l'IA** est désactivé par défaut : tant que vous ne l'activez pas, rien concernant l'IA n'apparaît dans l'application, chaque paramètre d'IA est désactivé et rien n'est jamais envoyé à une IA.
- **Rien n'est activé au premier démarrage.** Chaque interrupteur dans les Paramètres est désactivé (accrochage, brouillons, copies de prévisualisation, images et formes sonores des clips dans la ligne de temps, mémorisation des projets récents, et les autres) : activez ce que vous voulez.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Toutes, sauf l'anglais, ont été traduites avec un modèle d'IA local puis vérifiées : quelques lignes peuvent rester en anglais ou sembler un peu rigides. Les corrections sont les bienvenues (ouvrez un problème).

L'application s'ouvre dans la langue de votre appareil si elle l'a, sinon en anglais. **Settings → Language** permet de la modifier à tout moment : un menu que vous pouvez replier, avec une barre de recherche, chaque langue étant écrite dans sa propre dénomination. Chaque texte est contenu dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Edit"></a><br><b>Edit</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Paramètres (tout désactivé)"></a><br><b>Paramètres (tout désactivé)</b></td></tr>
</table>

<sub>Les captures d'écran sont l'interface propre de l'application, créée à partir de ce code (le petit label *Web* à côté de son nom indique le mode prévisualisation dans lequel elles ont été prises). Les chemins affichés sont fictifs (`C:\Users\You\…`).</sub>

## Premier lancement

La première fois que vous l'ouvrez (et une fois après une mise à jour), un bref **Assistant de configuration initiale** vous guide à travers chaque paramètre, écran par écran. Rien ne change à moins que vous ne le modifiiez ; **Ignorer l'assistant de configuration initiale** laisse tout tel quel, et Paramètres → Assistant de configuration initiale → **Relancer l'assistant de configuration initiale** l'affiche à nouveau. **Demander avant de quitter** (Paramètres, désactivé) fait que le bouton Fermer demande une confirmation.

## Install

Téléchargez le dernier fichier depuis [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases) :

- **Windows:** `aGoldenEditor.exe` (aucune installation nécessaire).
- **Linux:** `aGoldenEditor.AppImage` : autorisez son exécution en tant que programme (`chmod +x`), puis lancez-le.

L'application ne vérifie les mises à jour que lorsque vous le demandez (Paramètres → Vérifier les mises à jour), ou à chaque ouverture si vous activez cette option. Une nouvelle version trouvée n'est installée que lorsque vous appuyez sur Mettre à jour, sauf si vous activez **Installer immédiatement lorsque je vérifie les mises à jour** (Paramètres → Mises à jour, désactivé par défaut).

Le fichier .exe et le fichier AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : les données de l'application sont conservées dans
son propre dossier (voir [Where it keeps things](#where-it-keeps-things)), jamais à côté.

## Ce qu'il envoie sur Internet

Par lui-même : rien. Rien n'est chargé depuis Internet à l'ouverture (le correcteur orthographique est désactivé). Vos vidéos,
photos et sons ne quittent jamais votre ordinateur.

- **Vérifier les mises à jour** (lorsque vous appuyez dessus, ou à chaque ouverture si vous l'activez) : demande la page des
  nouvelles versions de ce dépôt.
- **✨ Décrire une modification** (uniquement si vous l'activez, ajoutez votre clé, et appuyez sur Exécuter) : vos mots et la disposition de la ligne de temps
  (noms des clips, généralement les noms de fichiers, heures et paramètres) sont envoyés à l'API d'Anthropic avec votre clé.
- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications aGolden publiques, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui les parcourt. Les deux sont
  de simples liens : rien n'est chargé ou envoyé tant que vous n'en cliquez pas sur un.

## Où il stocke les données

- **Windows:** tout ce que l'application stocke se trouve dans un seul dossier de votre compte Windows, `C:\Users\<you>\aGolden\aGoldenEditor` :
  `Settings` (ses paramètres, la liste des projets récents si vous l'activez, les copies de prévisualisation, le brouillon du projet ouvert, le volume de prévisualisation, votre clé API Claude si vous en ajoutez une), `Files` (vos exports et voix off (`Files\Recordings`), sauf si vous choisissez un autre dossier) et, si l'application a besoin d'un programme d'assistance, `bin` (vérifié par son
  SHA-256 avant chaque démarrage ; rien n'est exécuté à partir d'un dossier temporaire). Seul votre compte peut y accéder, donc chaque compte
  sur un PC partagé a le sien.
- **Linux:** c'est le même, dans `~/aGolden/aGoldenEditor`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se déplace jamais
  tout seul.
- **Migration depuis une version antérieure:** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  l'ancien dossier n'est supprimé qu'après vérification de la copie. Un dossier de fichiers qu'une version antérieure utilisait et qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés (votre clé API Claude) sont stockées de manière chiffrée:** sous Windows avec la protection propre à votre compte (DPAPI), sous Linux dans le
  trousseau système (sans trousseau : uniquement pendant l'exécution de l'application, vous devrez donc la saisir à nouveau la prochaine fois).
  Une clé stockée en clair dans une version antérieure est chiffrée la première fois qu'elle est lue.

**Settings → Modifier…** permet de choisir un autre dossier ; **Utiliser la valeur par défaut** revient en arrière. Lorsque vous le modifiez, l'application vous demande si vous souhaitez déplacer ce qui est déjà enregistré : seuls les exports qu'elle y a effectués (sa liste d'exports) sont déplacés ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre, rien n'est demandé. Settings → **Dossier de l'application** → **Ouvrir** affiche l'emplacement de l'application elle-même.

## Ce qui est écrit sur votre ordinateur

Pendant que l'application est en cours d'exécution, elle recherche environ deux fois par seconde deux petits fichiers de note dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, désinstaller ou fermer l'application, ou par une deuxième copie de cette application lorsque vous choisissez **Forcer la fermeture** (la copie ouverte se ferme alors normalement), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application alors qu'elle est déjà ouverte (elle se place au premier plan). L'application supprime la note et ne lit rien à partir de celle-ci ; elle supprime également un fichier résiduel au démarrage. Rien n'est envoyé en ligne.

- vos projets (`.agedit`) où vous les enregistrez, et les exports dans C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files ; ou le dossier que vous choisissez dans
  Export) ;
- les voix off que vous enregistrez, dans C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings ;
- dans son dossier `Settings` : ses paramètres, où ffmpeg se trouve si vous l'avez choisi avec Choisir un fichier…, la liste des projets récents (uniquement si vous activez **Mémoriser mes projets récents** ; ✕ en supprime un), des copies d'aperçu plus légères
  des vidéos qui ne peuvent pas être lues telles quelles (uniquement si vous activez cette option), et une ébauche du projet ouvert (toutes les 20
  secondes uniquement si vous activez cette option, ou lorsque vous choisissez Enregistrer comme ébauche avant de fermer).

## ffmpeg

L'application utilise **ffmpeg** pour ajouter vos vidéos, images et sons, créer des copies de prévisualisation et effectuer toutes les exportations, mais ne l'inclut pas : vous devez l'obtenir vous-même auprès de ses créateurs, sous sa propre licence (la GNU GPL).

- **Windows:** **Paramètres → Outils → Télécharger**. Ce n'est qu'en appuyant sur ce bouton, et après avoir indiqué le fichier, sa taille et son emplacement, qu'il télécharge la dernière version stable de ffmpeg depuis [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub ; cette page montre comment chaque version est créée et à partir de quelles sources), vérifie sa conformité avec le SHA-256 fourni par GitHub pour ce fichier, et décompresse `ffmpeg.exe` et `ffprobe.exe` (avec la licence de la version) dans le dossier propre à l'application. Rien n'est installé sur Windows. La décompression utilise `tar.exe` de Windows (dans `System32`); si cela échoue, `Expand-Archive` de Windows PowerShell est essayé. Les deux font partie de Windows, s'exécutent en arrière-plan, et rien d'autre n'est envoyé sur Internet. Si aucun des deux ne fonctionne, le message indique ce que chacun a répondu et où le fichier téléchargé est conservé, afin que vous puissiez le décompresser vous-même et utiliser **Choisir un fichier…** (ce message est pour l'instant uniquement en anglais).
- ffmpeg téléchargé via **Télécharger** est conservé dans un dossier unique, `%LOCALAPPDATA%\aGolden tools` (Linux : `~/.local/share/aGolden tools`). Les autres applications aGolden utilisent le même dossier, de sorte que ffmpeg que vous avez obtenu dans l'une d'entre elles est trouvé par les autres : téléchargez-le une seule fois. Il est recherché en premier dans ce dossier, puis dans le fichier que vous avez choisi, les dossiers d'installation habituels et PATH.
- **Vous avez déjà ffmpeg ?** L'application le trouve également dans ses dossiers d'installation habituels, dans les dossiers de winget, Chocolatey et Scoop, et sur votre PATH. Ou appuyez sur **Choisir un fichier…** (Paramètres → Outils) pour pointer vers votre copie (mémorisé uniquement sur cet appareil ; **Oublier mon choix** annule cela). Il ne recherche jamais dans les dossiers propres à d'autres applications.
- **Linux:** installez-le avec le gestionnaire de paquets de votre système (par exemple `sudo apt install ffmpeg`).

Tant que ffmpeg n'est pas présent, l'application vous le signale (l'ajout de fichiers et l'exportation en ont besoin).

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre aspect. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle intégrée l'indique d'abord, avec ce qu'elle fait : lors de l'installation d'une mise à jour (**Mise à jour vers v…**, **Forcer la mise à jour**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commande de Windows attend que l'application se ferme, place la nouvelle version à la place de l'ancien .exe, rouvre l'application et se ferme), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application a fermé).

**Forcer la fermeture** (proposée lorsque vous ouvrez une deuxième copie alors qu'une autre est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande confirmation. Ce n'est qu'après avoir cliqué sur **Oui** que l'application démarre Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et ferme cette copie ; rien d'autre n'est exécuté. **Non** laisse tout tel quel.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activée) comporte une case à cocher **Ne plus demander** : la cocher et cliquer sur **Quitter** désactive **Demander avant de quitter**, et les Paramètres permettent de le réactiver. Aucune autre fenêtre contextuelle ne comporte une telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demandent confirmation à chaque fois.

## Vérifier par vous-même

- **Le code :** tout ce sur quoi l'application fonctionne se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque version est créée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les propres machines de GitHub (Windows et Linux) ; rien n'est téléchargé manuellement. Chaque version indique le commit et renvoie vers la construction exacte.
- **Attestations signées :** GitHub signe un enregistrement de la construction qui a créé chaque fichier. Avec l'[GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 et VirusTotal :** chaque version liste le SHA-256 de chaque fichier et renvoie vers l'analyse VirusTotal (environ 70 moteurs antivirus).
- **Pas de serveur de logs :** l'application n'a aucune adresse vers laquelle envoyer des logs ou des rapports.
- **Compilez-la vous-même :** forkez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC (Node.js 22) :

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment les paramètres, la liste des projets récents, le brouillon de projet et votre clé API Claude (vos fichiers de projet restent à l'endroit où vous les avez enregistrés). **Les fichiers que vous avez sauvegardés restent** sauf si vous cochez la case ci-dessous.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
vous demande une fois de plus et affiche exactement ce qui va disparaître et ce qui va rester ; rien ne se passe tant que vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et l'ouvre à nouveau.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et au démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve à l'intérieur du dossier de l'application ; sinon, supprimez-le vous-même).
  **Les exports et les voix off restent**, sauf si vous cochez **Supprimer également mes fichiers enregistrés (N fichiers, X Mo)** (décoché par défaut). Un dossier que vous
  avez choisi vous-même reste toujours. Le dossier de l'application ne disparaît que s'il ne contient plus rien.

**Manuellement :**

**Windows :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenEditor.exe` où vous l'avez placé, puis `C:\Users\<you>\aGolden\aGoldenEditor`
(son dossier `Files` contient ce que vous avez enregistré : conservez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord. Les outils que vous avez obtenus avec *Obtenir* se trouvent dans `%LOCALAPPDATA%\aGolden tools` (d'autres applications aGolden les utilisent également : ne le supprimez que si aucune n'en a besoin).

**Linux :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenEditor.AppImage`, puis `~/aGolden/aGoldenEditor`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau. Les outils se trouvent dans `~/.local/share/aGolden tools`.

## Ce qui a changé

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, see [LICENSE](LICENSE). Les outils gratuits qu'il utilise ont leurs propres licences (voir ci-dessus). Un projet personnel, fourni tel quel, sans garantie.
