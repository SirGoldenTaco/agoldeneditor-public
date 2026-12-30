<!-- source-sha256: ff799a16a81ad660de3dafcbeb02dd51c2b829343f9622688b8663d67726371f -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenEditor" width="100%"></p>

# aGoldenEditor

Un editor de vídeo con una línea de tiempo y una cola de exportación. Para Windows y Linux.

- **El video primero:** en una computadora, el video ocupa todo el ancho con sus botones superpuestos, tus medios son una tira de película debajo (con un cuadro de búsqueda), y luego la línea de tiempo; los ajustes de un clip (o del proyecto) se abren sobre el video. Una ventana estrecha mantiene la página apilada.
- **Editar:** agrega videos, imágenes y sonido (o suéltalos), colócalos en filas en la línea de tiempo, divide, recorta, mueve, aplica fundidos, cambia el tamaño, la posición, el color y la velocidad de un clip, agrega títulos y fondos de color, graba una voz en off y usa Deshacer / Rehacer para todo. Los proyectos se guardan como archivos `.agedit` donde elijas.
- **Transiciones y efectos:** Disolver, Fundido a negro, Deslizar desde la derecha o la izquierda; **Desenfocar un área** (un rostro, un nombre, una placa), **Pantalla verde** y **Reverso** para clips cortos. La vista previa y la exportación hacen lo mismo.
- **Recortar** (junto a Dividir, o **R**): dibuja la parte de la imagen que quieres conservar o elige una forma. Esa parte también puede moverse durante el clip, de un punto inicial a uno final, para seguir a alguien.
- **Varios proyectos a la vez**, cada uno en su propia pestaña en la barra superior (**Ctrl+T** abre una, hasta doce), con su propio Deshacer y su vista previa. Todas las exportaciones comparten una cola.
- **Sonido:** el volumen puede cambiar a lo largo de un clip; **Bajo otro sonido** reduce un clip de sonido en 6, 12 o 18 dB mientras otra fila tiene sonido; **Eliminar silencios** muestra lo que se iría (en rojo), con tres ajustes para probar, antes de que cambie nada.
- **Exportar:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF, o solo sonido (MP3, WAV, FLAC), con el tamaño, la tasa de cuadros y la calidad que elijas, o hasta un tamaño de archivo determinado. **Preajustes** (YouTube 1080p y 4K, Discord 10 MB, Archivo pequeño, GIF, Solo sonido, Maestra, y los tuyos), un cuadro de tu video y aproximadamente qué tan grande será el archivo. Las exportaciones van a una cola y se procesan en tu computadora con **ffmpeg** (ver abajo: la aplicación te ayuda a obtenerlo; usa el codificador de video de tu tarjeta gráfica cuando hay uno). Una línea de tiempo con demasiados clips para una sola exportación: la aplicación indica exportarla por partes con In y Out.
- **✨ Describir una edición** (opcional, desactivado: Ajustes → AI/Internet empieza en Off): escribe lo que quieres ("cortar de 0:10 a 0:15", "fundir la música al final") y la IA que elegiste realiza las ediciones; un solo Deshacer las revierte todas. Solo se envía el diseño de la línea de tiempo (nombres de clips, generalmente nombres de archivo, tiempos y ajustes), nunca tu video o sonido. Tú eliges quién responde: **Claude** (tu propia clave, `api.anthropic.com`), **OpenRouter** (tu propia clave, `openrouter.ai`; los modelos gratuitos son ejecutados por proveedores que pueden retener lo que envías, y la tarjeta lo indica), **Otro servicio** (cualquier dirección y clave compatibles con OpenAI que escribas) o **En esta PC** (Ollama en `127.0.0.1:11434`: nada sale de tu computadora). Marca varias y cada ✨ pregunta cuál responde esta vez.
- **La IA empieza en Off y Internet empieza desactivado.** Hasta que elijas una IA en Ajustes → AI/Internet, no se muestra ninguna barra ✨ en ninguna parte de la aplicación y nada se envía nunca a una IA. Mientras **Internet** está desactivado, nada en la aplicación se conecta a internet excepto las comprobaciones de actualización (sus propios interruptores).
- **Copia de seguridad (opcional, desactivada):** el icono de guardar junto a Ajustes. Copias de los ajustes de esta aplicación en los lugares que elijas: una carpeta (las carpetas de OneDrive, Google Drive y Dropbox también funcionan), una unidad USB, o WebDAV / Nextcloud (una dirección que escribas, solo mientras Internet está activado). Tus claves van en una copia solo cuando la bloqueas con una contraseña (AES-256-GCM). **Comparar** muestra lo que una copia cambiaría y **Restaurar** lo recupera.
- **Ajustes → Registros:** la aplicación mantiene una lista breve de sus propios errores solo en esta computadora (`Settings\logs\errors.txt`, máximo 512 KB); nada se envía. **Exportar mis registros** guarda una copia con tu nombre de usuario, el nombre de esta computadora, tu carpeta de inicio, y con el correo electrónico y las direcciones de internet y claves eliminados, y la muestra antes de guardarla.
- **El mismo aspecto que las otras aplicaciones aGolden:** las pestañas en la fila superior, Ajustes a la derecha. En una ventana ancha, Ajustes es un tablero: cada grupo es una tarjeta en 2 o 3 columnas, una búsqueda arriba (también encuentra coincidencias cercanas), Actualizaciones y la Zona de peligro en la parte inferior. El texto grande (150%, 200%) cuenta como una ventana más estrecha, y en una pantalla táctil deslizas a la izquierda o a la derecha para cambiar de pestaña.
- **Nada está activado al principio.** Cada interruptor en Ajustes empieza desactivado (ajuste, borradores, copias de vista previa, imágenes de clips y formas de sonido en la línea de tiempo, recordar proyectos recientes, Copia de seguridad, y los demás): activa lo que quieras.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos excepto el inglés fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o leerse un poco rígidas. Se aceptan correcciones (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Ajustes → Language** lo cambia en cualquier momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito con su propio nombre. Todo el texto está en la propia app (`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Editar"></a><br><b>Editar</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Ajustes (todo desactivado)"></a><br><b>Ajustes (todo desactivado)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-crop-dark.png"><img src="docs/screenshots/editor-crop-dark.png" width="420" alt="Recortar"></a><br><b>Recortar</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la aplicación creada a partir de este código (la pequeña etiqueta *Web* junto a su nombre es el modo de vista previa en el que se tomaron). Las rutas mostradas son ficticias (`C:\Users\You\…`).</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), una breve **Configuración inicial** recorre cada ajuste: un camino de pasos por los que puedes saltar, con los ajustes de cada paso como tarjetas grandes que muestran lo que cambiaste y **Deshacer**, Atrás y Siguiente siempre a la vista. Nada cambia a menos que lo cambies; **Omitir la configuración inicial** deja todo como está, y Ajustes → Configuración inicial → **Ejecutar la configuración inicial de nuevo** la muestra de nuevo. Si otra aplicación de aGolden en este ordenador ha guardado sus elecciones, la configuración puede traer su tema, idioma, barra de aGoldenHub e interruptores de Ventana (desactivados al principio; solo se leen las carpetas propias de esas aplicaciones en este ordenador). **Preguntar antes de salir** (Ajustes, desactivado) hace que la X y Salir pregunten primero.

## Instalar

Descarga el archivo más reciente de [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases):

- **Windows:** `aGoldenEditor.exe` (no hay nada que instalar).
- **Linux:** `aGoldenEditor.AppImage`: permítelo para que se ejecute como programa (`chmod +x`) y luego inícialo.

La aplicación busca actualizaciones solo cuando lo solicitas (Ajustes → Check for updates) o cada vez que se abre si activas esa opción. Una nueva versión que encuentre se instala solo cuando presionas Actualizar, a menos que actives **Install right away when I press Check for updates** (Ajustes → Updates, desactivado al inicio).

El .exe y el AppImage se ejecutan desde cualquier carpeta donde los coloques y puedes moverlos en cualquier momento: lo que la aplicación guarda está en
su propia carpeta (ver [Where it keeps things](#where-it-keeps-things)), nunca junto a ella.

## Lo que envía por internet

Por sí solo: nada. No se carga nada desde internet al abrirlo (el corrector ortográfico está desactivado). Tus vídeos,
imágenes y sonido nunca salen de tu ordenador.

**Ajustes → AI/Internet → Internet** se activa: mientras esté desactivado, nada en la aplicación se conecta a internet excepto **Check for
updates** (tiene sus propios interruptores bajo Updates). Desactivarlo primero muestra qué se detiene.

- **Check for updates** (cuando lo presionas, o cada vez que se abre si activas esa opción): consulta la página de
  Releases de este repositorio para la versión más reciente.
- **✨ Describe an edit** (solo si eliges una IA, añades su clave y presionas Do it): tus palabras y el diseño de la línea de tiempo
  (nombres de clips, normalmente los nombres de archivo, tiempos y ajustes) se envían a la IA que elegiste: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), la dirección que escribiste (Other service) o a ningún lugar fuera de este ordenador (On this PC, `127.0.0.1:11434`). **Test** y **Refresh** solicitan a ese servicio su lista de modelos.
- **Backup to WebDAV / Nextcloud** (solo si añades ese lugar y Internet está activado): la copia de los ajustes se envía a la dirección que escribiste, con el nombre de usuario y la contraseña de la aplicación que proporcionaste.
- **Get it** (Ajustes → Herramientas, solo con Internet activado, cuando lo presionas y dices sí): consulta la página de release de GitHub de ffmpeg
  para la compilación más reciente y luego descarga ese único archivo (ver [ffmpeg](#ffmpeg)).
- **The aGoldenHub card and bar** (Ajustes → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (desactivado al principio) añade una barra que recorre estas aplicaciones. Ambas son
  enlaces simples: no se carga ni se envía nada hasta que hagas clic en uno.

## Dónde guarda las cosas

- **Windows:** todo lo que la app guarda está en una sola carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (sus ajustes, tus propios presets de exportación, la lista de proyectos recientes si la activas, copias de vista previa, el borrador del proyecto abierto, el volumen de la vista previa, tus teclas de IA si añades alguna, cifradas, y `logs` con sus propios errores), `Backups` (copias que hizo Backup, solo si lo activas), `Files` (tus exportaciones y voces en off (`Files\Recordings`), a menos que elijas otra carpeta) y, si la app necesita un programa auxiliar, `bin` (verificado contra su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, por lo que cada cuenta
  en un PC compartido tiene la suya.
- **Linux:** lo mismo, en `~/aGolden/aGoldenEditor`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo cuando quieras: nada depende de dónde esté. Nunca
  se mueve por sí solo. Ajustes → **Dónde está la app** lo muestra: **Mostrar** abre su carpeta, **Mover…** lo copia a una carpeta
  que elijas, mueve Iniciar con Windows y sus accesos directos al nuevo archivo, reinicia desde allí y elimina el archivo antiguo.
- **Si vienes de una versión anterior:** sus ajustes se mueven aquí una vez desde `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  la carpeta antigua se elimina solo después de verificar la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue usándose (nada se mueve por sí solo). Una tecla de Claude añadida en una versión anterior se conserva: elige Claude en
  Ajustes → AI/Internet para usarla.
- **Las teclas y contraseñas (tus teclas de IA, y las contraseñas de WebDAV y Backup) se guardan cifradas:** en Windows con la protección propia de Windows para tu cuenta (DPAPI), en Linux en el
  almacén de claves del sistema (sin almacén de claves: solo mientras la app está en ejecución, por lo que la vuelves a introducir la próxima vez).
  Una que una versión anterior guardaba en texto plano se cifra la primera vez que se lee.

**Ajustes → Dónde se guardan los archivos → Cambiar…** elige otra carpeta; **Usar la predeterminada** vuelve atrás. Cuando lo cambias, la app pregunta si se mueve lo que ya está guardado: solo se mueven las exportaciones que hizo allí (su lista de exportaciones); lo demás de esa carpeta se queda, y si no hay nada propio, no se pregunta nada. Ajustes → **Carpeta de esta app** → **Abrir** abre `C:\Users\<you>\aGolden\aGoldenEditor`.

## Lo que escribe en tu equipo

Mientras la app está en ejecución, busca aproximadamente dos veces por segundo dos pequeños archivos de notas en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la app, o por una segunda copia de esta app cuando eliges su **Force close** (la copia abierta entonces se cierra de la forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la app allí mientras ya está abierta (pasa al frente). La app elimina la nota y no lee nada de ella; también elimina una nota residual al iniciar. Nada se envía a internet.

- tus proyectos (`.agedit`) donde los guardes, y las exportaciones en C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; o la carpeta que elijas en
  Exportar);
- las voces en off que grabes, en C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- en su carpeta `Settings`: sus ajustes, la ubicación de ffmpeg si lo elegiste con Choose a file…, la lista de proyectos recientes (solo si activas **Remember my recent
  projects**; ✕ elimina uno), copias de vista previa más ligeras
  de videos que no se pueden reproducir tal cual (solo si lo activas), un borrador del proyecto abierto (cada 20
  segundos solo si lo activas, o cuando eliges Guardar como borrador antes de cerrar), tus propios presets de exportación, tus claves de IA
  (solo si agregas alguna, cifradas), su lista de errores (`logs\errors.txt`, máximo 512 KB, se conserva un archivo anterior; Reset lo vacía),
  y `look.json` (su tema, idioma, barra de aGoldenHub y conmutadores de Window, para que la configuración inicial de otra app de aGolden pueda
  ofrecerlos);
- las copias de Backup, solo si activas Backup: en `C:\Users\<you>\aGolden\aGoldenEditor\Backups` (Linux
  `~/aGolden/aGoldenEditor/Backups`) y en los lugares que elegiste;
- mientras se exporta una línea de tiempo muy larga, su lista de filtros en un archivo en la carpeta temporal propia de la exportación.

## ffmpeg

La app usa **ffmpeg** para añadir tus vídeos, imágenes y sonido, copias de vista previa y cada exportación, pero no lo incluye: lo obtienes tú mismo, de sus creadores, bajo su propia
licencia (la GNU GPL).

- **Windows:** **Ajustes → Herramientas → Obtenerlo** (necesita **Internet** activado: Ajustes → IA/Internet, desactivado al principio). Solo cuando lo presionas, y después de indicar qué archivo, su tamaño y de
  dónde, descarga la compilación estable más reciente de ffmpeg de [compilaciones de FFmpeg de BtbN](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; esa página muestra cómo se realiza cada compilación y de qué fuentes), la verifica contra el SHA-256 que
  GitHub proporciona para ese archivo y descomprime `ffmpeg.exe` y `ffprobe.exe` (con la licencia de la compilación) en la propia
  carpeta de la app. Una descarga interrumpida se rechaza y no se deja nada descomprimido a medias. No se instala nada en Windows. La descompresión usa el propio `tar.exe` de Windows
  (en `System32`); si eso falla, se intenta `Expand-Archive` de Windows
  PowerShell. Ambos forman parte de Windows, se ejecutan en segundo plano y no se envía nada más por
  internet. Si ninguno funciona, el mensaje indica qué respondió cada uno y dónde se guarda el archivo descargado, para que
  puedas descomprimirlo tú mismo y usar **Elegir un archivo…** (ese mensaje está solo en inglés por ahora).
- El ffmpeg de **Obtenerlo** se guarda en una carpeta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Otras apps de aGolden usan la misma carpeta, por lo que el ffmpeg que obtuviste en una de ellas es encontrado por las otras: obténlo una vez. El archivo que elegiste con **Elegir un archivo…** tiene prioridad, luego esta carpeta, las carpetas de instalación habituales y PATH.
- **¿Ya tienes ffmpeg?** La app también lo encuentra en sus carpetas de instalación habituales, en las carpetas de winget, Chocolatey y
  Scoop, y en tu PATH. O presiona **Elegir un archivo…** (Ajustes → Herramientas) para apuntar a tu copia (recordado solo en este
  dispositivo; **Olvidar mi elección** lo deshace). Nunca busca en las carpetas propias de otras apps.
- **Linux:** instálalo con el gestor de paquetes de tu sistema (por ejemplo `sudo apt install ffmpeg`).

Hasta que ffmpeg esté allí, la app lo indica (añadir archivos y exportar lo necesitan).

## Pop-ups y ventanas de comandos

Cada pregunta y mensaje es un propio pop-up de la app, con su propio aspecto. Una ventana de comandos solo aparece en dos casos, y un
pop-up dentro de la app lo indica primero, junto con lo que hace: mientras se instala una actualización (**Actualizar a v…**, **Forzar actualización** o
**Instalar de inmediato cuando presione Buscar actualizaciones**: el propio símbolo del sistema de Windows espera a que la app se cierre, coloca la
nueva versión en lugar del antiguo .exe, vuelve a abrir la app y se cierra a sí misma), y para **Restablecer la app** / **Desinstalar**
en la Zona de peligro (termina el trabajo una vez que la app se ha cerrado).

**Cerrar forzosamente** (se ofrece al abrir una segunda copia cuando ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, un mensaje emergente lo indica y pregunta primero. Solo tras pulsar **Sí**, la app inicia Windows PowerShell una vez, sin ventana, para solicitar a Windows permisos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo tal como está.

La pregunta **Salir …?** (que se muestra cuando **Preguntar antes de salir** está activado) tiene una casilla **No volver a preguntar**: si se marca y se pulsa **Salir**, **Preguntar antes de salir** se desactiva, y Ajustes lo vuelve a activar. Ningún otro cuadro de diálogo tiene una casilla así; la Zona de peligro y cualquier operación que mueva o elimine archivos pregunta cada vez.

## Compruébalo tú mismo

- **El código:** todo lo que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Construido por GitHub:** cada versión se crea mediante GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada versión indica el commit y enlaza a la compilación exacta.
- **Atestaciones firmadas:** GitHub firma un registro de qué compilación generó cada archivo. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 and VirusTotal:** cada versión lista el SHA-256 de cada archivo y enlaza su escaneo en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registros:** la aplicación no tiene ninguna dirección a la que enviar registros o informes. Su propia lista de errores permanece en este equipo (Ajustes → Logs).
- **Build it yourself:** haz un fork del repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Eliminarlo

> ⚠️ **Reiniciar la app** y **Desinstalar** no se pueden deshacer: eliminan su configuración, la lista de proyectos recientes, el borrador del proyecto, tus presets de exportación, su lista de errores y tus claves de IA (tus archivos de proyecto permanecen donde los guardaste, y las copias de Backup en `Backups` también permanecen). **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo.

**Desde la app:** Ajustes → **Zona de peligro** (rojo oscuro, plegado hasta que lo abras). Presiona un botón 3 veces, luego la app
pregunta una vez más y muestra exactamente qué se elimina y qué se conserva; no sucede nada a menos que digas Sí.

- **Restablecer la app** vacía su carpeta `Settings` y la abre de nuevo.
- **Desinstalar** elimina su `Settings` y `bin`, sus accesos directos y, a partir de Windows (Linux: al iniciar sesión), luego te indica
  dónde está el .exe (se elimina también solo si está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Las exportaciones y las voces en off se conservan**, a menos que marques **Eliminar también mis archivos guardados (N archivos, X MB)** (desmarcado al principio). Las
  copias de Backup en `Backups` también se conservan (la ventana emergente las enumera; elimínalas tú mismo si quieres que desaparezcan). Una carpeta que
  hayas elegido tú siempre se conserva. La carpeta de la app se elimina solo si no queda nada en ella.

**A mano:**

**Windows:** Ciérralo (también desde la bandeja) y elimina `aGoldenEditor.exe` donde lo hayas colocado, luego `C:\Users\<you>\aGolden\aGoldenEditor`
(su carpeta `Files` contiene lo que guardaste, y `Backups` las copias de Backup: consérvalas si las quieres). Si activaste *Start with Windows*, desactívalo primero. Las Herramientas que obtuviste con *Get it* están en `%LOCALAPPDATA%\aGolden tools` (otras aplicaciones de aGolden también las usan: elimínalo solo si ninguna las necesita).

**Linux:** Ciérralo (también desde la bandeja) y elimina `aGoldenEditor.AppImage`, luego `~/aGolden/aGoldenEditor`. Si activaste *Iniciar al iniciar sesión*,
desactívalo primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en el anillo de claves del sistema permanecerá allí hasta que la elimines
con la aplicación de anillo de claves de tu escritorio. Las Herramientas están en `~/.local/share/aGolden tools`.

## Qué ha cambiado

Ver [CHANGELOG.md](CHANGELOG.md). En la app: **Ajustes → Proponer una idea o informar de un error** (abre esta página; la app no envía nada).

## Licencia

MIT, ver [LICENSE](LICENSE). Las herramientas gratuitas que utiliza tienen sus propias licencias (ver arriba). Un proyecto de afición, proporcionado tal cual, sin garantía.
