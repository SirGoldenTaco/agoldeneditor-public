<!-- source-sha256: 8842e9ea54c99c2b6ad5a5fc03ff37d54feb7c08e00e017b226af7046b0d4bf2 -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenEditor

Un editor de vídeo con una línea de tiempo y una cola de exportación. Para Windows y Linux.

- **Editar:** añade vídeos, imágenes y sonido (o arrástralos), colócalos en filas en la línea de tiempo, divide, recorta, mueve,
  aplica fundidos, cambia el tamaño, la posición, el color y la velocidad de un clip, añade títulos y fondos coloreados, graba una voz en off,
  y deshace/rehace todo. Los proyectos se guardan como archivos `.agedit` donde elijas.
- **Exportar:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF, o solo sonido (MP3, WAV, FLAC), al tamaño, la velocidad de fotogramas y la calidad que elijas, o hasta un tamaño de archivo. Las exportaciones van a una cola y se realizan en tu ordenador por
  **ffmpeg** (ver más abajo: la app te ayuda a conseguirlo; utiliza el codificador de vídeo de tu tarjeta gráfica cuando lo haya).
- **✨ Describe una edición** (opcional, desactivado): con tu propia clave API de Claude (Configuración → Claude), escribe lo que quieres ("cortar de 0:10 a 0:15", "desvanecer la música al final") y Claude realiza las ediciones; un Deshacer las deshace todas. Solo se envía el diseño de la línea de tiempo (nombres de los clips, normalmente los nombres de los archivos, tiempos y ajustes), nunca tu vídeo o sonido. Tú pagas a Anthropic por ello.
- **La IA permanece oculta hasta que la quieras.** Configuración → **Mostrar funciones de IA** comienza desactivado: hasta que lo actives, nada sobre la IA aparece en ningún lugar de la app, todos los ajustes de IA están desactivados y nada se envía nunca a una IA.
- **Nada está activado al principio.** Cada interruptor en Configuración comienza desactivado (ajuste, borradores, copias de vista previa, imágenes de clips y formas de sonido en la línea de tiempo, recordar proyectos recientes, y los demás): activa lo que quieras.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos excepto el inglés fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o sonar un poco rígidas. Las correcciones son bienvenidas (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Settings → Language** lo cambia en
cualquier momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito en su propio nombre. Todo el texto está en la app misma (`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Edit"></a><br><b>Editar</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Configuración (todo desactivado)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la app creada a partir de este código (la pequeña etiqueta *Web* junto a su nombre es el modo de vista previa en el que se tomaron). Las rutas mostradas son inventadas (`C:\Users\You\…`).</sub>

## Primera ejecución

La primera vez que lo abras (y una vez después de una actualización), un breve **Asistente de configuración inicial** te guiará a través de cada configuración, una pantalla a la vez. Nada cambia a menos que lo modifiques; **Omitir el asistente de configuración inicial** deja todo como está, y Configuración → Asistente de configuración inicial → **Volver a ejecutar el asistente de configuración inicial** lo muestra de nuevo. **Preguntar antes de salir** (Configuración, desactivado) hace que el botón de cerrar y salir pregunte primero.

## Install

Descarga el archivo más reciente desde [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases):

- **Windows:** `aGoldenEditor.exe` (no requiere instalación).
- **Linux:** `aGoldenEditor.AppImage`: permite que se ejecute como un programa (`chmod +x`), luego inícialo.

La app comprueba si hay actualizaciones solo cuando se lo pides (Configuración → Buscar actualizaciones), o cada vez que se abre si activas esa opción. Una nueva versión que encuentre solo se instala cuando presionas Actualizar, a menos que actives **Instalar inmediatamente cuando presione Buscar actualizaciones** (Configuración → Actualizaciones, desactivado por defecto).

El .exe y el AppImage se ejecutan desde cualquier carpeta donde los pongas, y puedes moverlos en cualquier momento: lo que la app guarda está en su propia carpeta (ver [Where it keeps things](#where-it-keeps-things)), nunca junto a ellos.

## Lo que envía a través de internet

Por sí solo: nada. Nada se carga de internet cuando se abre (el corrector ortográfico está desactivado). Tus videos,
imágenes y sonido nunca abandonan tu computadora.

- **Buscar actualizaciones** (cuando lo presionas, o cada vez que se abre si lo activas): consulta la página de Lanzamientos de este repositorio para obtener la última versión.
- **✨ Describe una edición** (solo si lo activas, agregas tu clave y presionas Hacerlo): tus palabras y el diseño de la línea de tiempo (nombres de clips, usualmente los nombres de archivo, tiempos y configuraciones) se envían a la API de Anthropic con tu clave.
- **La tarjeta y la barra de aGoldenHub** (Configuración → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la aplicación** (desactivada al principio) agrega una barra que recorre las aplicaciones. Ambos son
  simples enlaces: nada se carga ni se envía hasta que hagas clic en uno.

## Dónde guarda las cosas

- **Windows:** todo lo que la app guarda está en una carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (su configuración, la lista de proyectos recientes si la activas, copias de vista previa, el borrador del proyecto abierto, el volumen de vista previa, tu clave API de Claude si añades una), `Files` (tus exportaciones y doblajes (`Files\Recordings`), a menos que elijas otra carpeta) y, si la app necesita un programa auxiliar, `bin` (verificada con su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, así que cada cuenta
  en un PC compartido tiene la suya propia.
- **Linux:** lo mismo, en `~/aGolden/aGoldenEditor`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo en cualquier momento: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Migrando desde una versión anterior:** su configuración se mueve aquí una vez desde `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  la carpeta antigua se elimina solo después de verificar la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue siendo utilizada (nada se mueve por sí solo).
- **Las claves (tu clave API de Claude) se guardan encriptadas:** en Windows con la propia protección de Windows para tu cuenta (DPAPI), en Linux en el
  anillo de claves del sistema (sin anillo de claves: solo mientras la app se ejecuta, por lo que tendrás que volver a introducirla la próxima vez).
  Una clave de una versión anterior que se guardaba en texto plano se encripta la primera vez que se lee.

**Settings → Change…** elige otra carpeta; **Use the default** vuelve a la predeterminada. Cuando la cambias, la app pregunta si quieres mover lo que ya está guardado: solo las exportaciones que haya hecho allí (su lista de exportaciones) se mueven; cualquier otra cosa en esa carpeta permanece, y si no hay nada propio, no se pregunta nada. Settings → **This app's folder** → **Open** muestra dónde está la propia app.

## Lo que escribe en tu computadora

Mientras la app se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de notas en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la app, o por una segunda copia de esta app cuando eliges su **Cerrar forzosamente** (la copia abierta entonces se cierra de forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la app allí mientras ya está abierta (aparece en primer plano). La app borra la nota y no lee nada de ella; también borra una copia sobrante cuando se inicia. Nada se envía en línea.

- tus proyectos (`.agedit`) donde los guardas, y exportaciones en C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; o la carpeta que elijas en Export);
- las grabaciones de voz que haces, en C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- en su carpeta `Settings`: su configuración, donde ffmpeg está si lo elegiste con Elegir archivo…, la lista de proyectos recientes (solo si activas **Recordar mis proyectos recientes**; ✕ elimina uno), copias de vista previa más ligeras de videos que no se pueden reproducir tal cual (solo si activas eso), y un borrador del proyecto abierto (cada 20 segundos solo si activas eso, o cuando eliges Guardar como borrador antes de cerrar).

## ffmpeg

La app usa **ffmpeg** para añadir tus vídeos, imágenes y sonido, copias de previsualización y cada exportación, pero no lo incluye: lo obtienes tú mismo, de sus creadores, bajo su propia
licencia (la GNU GPL).

- **Windows:** **Configuración → Herramientas → Obtenerlo**. Solo cuando pulses este botón, y después de indicar qué archivo, su tamaño y de
  dónde, descarga la última versión estable de ffmpeg desde [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; esa página muestra cómo se crea cada versión y de qué fuentes), lo verifica con el SHA-256 que GitHub
  proporciona para ese archivo, y extrae `ffmpeg.exe` y `ffprobe.exe` (con la licencia de la versión) en la propia
  carpeta de la app. Nada se instala en Windows. La extracción usa `tar.exe` de Windows (en `System32`); si falla, se intenta
  `Expand-Archive` de Windows PowerShell. Ambos forman parte de Windows, se ejecutan ocultos y no se envía nada más a través de
  internet. Si ninguno funciona, el mensaje indica lo que respondió cada uno y dónde se guarda el archivo descargado, para
  que puedas extraerlo tú mismo y usar **Seleccionar archivo…** (ese mensaje está solo en inglés por ahora).
- ffmpeg de **Obtenerlo** se guarda en una carpeta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Otras apps de aGolden usan la misma carpeta, por lo que ffmpeg que obtuviste en una de ellas es encontrado por las demás: obténlo una vez. Se busca primero en esta carpeta, luego en el archivo que elegiste, las carpetas de instalación habituales y PATH.
- **¿Ya tienes ffmpeg?** La app también lo encuentra en sus carpetas de instalación habituales, en las carpetas de winget, Chocolatey y
  Scoop, y en tu PATH. O pulsa **Seleccionar archivo…** (Configuración → Herramientas) para apuntar a tu copia (recordado solo en este
  dispositivo; **Olvidar mi elección** lo deshace). Nunca busca en las carpetas propias de otras apps.
- **Linux:** instálalo con el gestor de paquetes de tu sistema (por ejemplo `sudo apt install ffmpeg`).

Hasta que ffmpeg esté presente, la app lo indica (necesita ffmpeg para añadir archivos y exportar).

## Ventanas emergentes y ventanas de comando

Cada pregunta y mensaje es una ventana emergente propia de la app, con su propia apariencia. Una ventana de comando solo se muestra en dos casos, y una ventana emergente dentro de la app lo indica primero, junto con lo que hace: durante la instalación de una actualización (**Actualizar a v…**, **Forzar actualización** o **Instalar inmediatamente al pulsar Buscar actualizaciones**: el símbolo del sistema de Windows espera a que la app se cierre, coloca la nueva versión en lugar del .exe antiguo, abre la app de nuevo y se cierra a sí mismo), y para **Restablecer la app** / **Desinstalar** en la Zona de peligro (finaliza la tarea una vez que la app se ha cerrado).

**Cerrar a la fuerza** (se ofrece al abrir una segunda copia cuando ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, una ventana emergente lo indica y pregunta primero. Solo después de **Sí** la app inicia Windows PowerShell una vez, sin ventana, para pedir a Windows derechos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.

La pregunta **¿Salir…?** (que se muestra cuando **Preguntar antes de salir** está activada) tiene una casilla **No volver a preguntar**: marcarla y pulsar **Salir** desactiva **Preguntar antes de salir**, y Configuración lo vuelve a activar. Ninguna otra ventana emergente tiene dicha casilla; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Comprobándolo por ti mismo

- **El código:** todo el código que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Construido por GitHub:** cada lanzamiento se crea con GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada lanzamiento nombra el commit y enlaza al build exacto.
- **Atestaciones firmadas:** GitHub firma un registro de qué build creó cada archivo. Con el [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 y VirusTotal:** cada lanzamiento lista el SHA-256 de cada archivo y enlaza a su escaneo en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registro:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **Compílalo tú mismo:** bifurca el repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Eliminándolo

> ⚠️ **Restablecer la app** y **Desinstalar** no se pueden deshacer: borran su configuración, la lista de proyectos recientes, el borrador del proyecto y tu clave API de Claude (tus archivos de proyecto permanecen donde los guardaste). **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo.

**Desde la app:** Configuración → **Zona de peligro** (rojo oscuro, plegada hasta que la abras). Pulsa un botón 3 veces, luego la app
pregunta una vez más y muestra exactamente qué se va y qué permanece; nada ocurre a menos que digas Sí.

- **Restablecer la app** vacía su carpeta `Settings` y la abre de nuevo.
- **Desinstalar** elimina sus carpetas `Settings` y `bin`, sus accesos directos y al inicio con Windows (Linux: al iniciar sesión), luego te
  indica dónde está el .exe (también se elimina solo si está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Las exportaciones y las voces en off permanecen**, a menos que marques **También eliminar mis archivos guardados (N archivos, X MB)** (desmarcada por defecto). Una carpeta que
  elegiste siempre permanece. La carpeta de la app solo se elimina si no queda nada en ella.

**Manualmente:**

**Windows:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenEditor.exe` donde lo hayas puesto, luego `C:\Users\<tu usuario>\aGolden\aGoldenEditor`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Iniciar con Windows*, desactívala primero. Las herramientas que obtuviste con *Obtenerlo* están en `%LOCALAPPDATA%\aGolden tools` (otras apps de aGolden también las usan: elimínala solo si ninguna las necesita).

**Linux:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenEditor.AppImage`, luego `~/aGolden/aGoldenEditor`. Si activaste *Iniciar al iniciar sesión*,
desactívala primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu sistema de llaveros permanece allí hasta que la elimines
con la app de llaveros de tu escritorio. Las herramientas están en `~/.local/share/aGolden tools`.

## Qué ha cambiado

See [CHANGELOG.md](CHANGELOG.md).

## Licencia

MIT, ver [LICENSE](LICENSE). Las herramientas gratuitas que utiliza tienen sus propias licencias (ver arriba). Un proyecto personal, proporcionado tal cual, sin garantía.
