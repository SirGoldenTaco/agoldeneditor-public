<!-- source-sha256: 8842e9ea54c99c2b6ad5a5fc03ff37d54feb7c08e00e017b226af7046b0d4bf2 -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenEditor

Edytor wideo z linią czasową i kolejką eksportu. Działa na Windows i Linux.

- **Edycja:** dodawaj filmy, zdjęcia i dźwięk (lub upuść je), umieszczaj je w wierszach na linii czasowej, dziel, przycinaj, przesuwaj,
  wyblakaj, zmieniaj rozmiar, pozycję, kolor i prędkość klipu, dodawaj tytuły i kolorowe tła, nagrywaj lektora,
  i cofnij / powtórz wszystko. Projekty są zapisywane jako pliki `.agedit` w wybranym przez Ciebie miejscu.
- **Eksport:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF lub tylko dźwięk (MP3, WAV, FLAC), w wybranym rozmiarze, liczbie klatek na sekundę i jakości, lub do określonego rozmiaru pliku. Eksporty trafiają do kolejki i są wykonywane na Twoim komputerze przez
  **ffmpeg** (patrz poniżej: aplikacja pomaga Ci go pobrać; wykorzystuje sprzętowy enkoder wideo Twojej karty graficznej, jeśli jest dostępny).
- **✨ Opisz edycję** (opcjonalne, wyłączone): używając własnego klucza API Claude (Ustawienia → Claude), napisz, co chcesz ("wytnij od 0:10 do 0:15", "wyblaknij muzykę na końcu"), a Claude wykona edycje; jedno cofnięcie cofa je wszystkie. Na serwer wysyłany jest tylko układ linii czasowej (nazwy klipów, zwykle nazwy plików, czasy i ustawienia), nigdy Twoje wideo ani dźwięk. Płacisz za to firmie Anthropic.
- **Sztuczna inteligencja pozostaje niewidoczna, dopóki jej nie włączysz.** Ustawienia → **Pokaż funkcje AI** domyślnie jest wyłączone: dopóki go nie włączysz, nigdzie w aplikacji nie pojawiają się informacje o AI, wszystkie ustawienia AI są wyłączone i nic nie jest wysyłane do AI.
- **Nic nie jest włączone domyślnie.** Każdy przełącznik w Ustawieniach jest wyłączony (zatrzask, wersje robocze, kopie podglądowe, obrazy i kształty dźwięku klipów na linii czasowej, zapamiętywanie ostatnich projektów i inne): włącz to, czego potrzebujesz.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 i 繁體中文. Wszystkie poza angielskim zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie sprawdzone: kilka linii może pozostać w języku angielskim lub brzmieć nieco sztywno. Poprawki mile widziane (utwórz zgłoszenie).

Aplikacja otwiera się w języku urządzenia, jeśli go posiada, w przeciwnym razie w języku angielskim. **Ustawienia → Język** zmienia go w dowolnym momencie: menu, które można zwinąć, z polem wyszukiwania, każdy język zapisany własnym nazewnictwem. Każdy tekst znajduje się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Edit"></a><br><b>Edytor</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Ustawienia (wszystko wyłączone)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają interfejs aplikacji stworzony na podstawie tego kodu (mała etykieta *Web* obok nazwy wskazuje tryb podglądu, w którym zostały wykonane). Ścieżki wyświetlane są fikcyjne (`C:\Users\You\…`).</sub>

## Pierwsze uruchomienie

Za pierwszym uruchomieniem (i raz po aktualizacji) krótki **Start setup** przeprowadzi Cię przez każde ustawienie, po jednym ekranie na raz. Nic się nie zmieni, chyba że sam to zmienisz; **Pomiń start setup** pozostawi wszystko bez zmian, a Ustawienia → Start setup → **Uruchom start setup ponownie** wyświetli go ponownie. **Zapytaj przed zamknięciem** (Ustawienia, wyłączone) spowoduje, że X i Zamknij najpierw poproszą o potwierdzenie.

## Install

Pobierz najnowszy plik ze strony [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases):

- **Windows:** `aGoldenEditor.exe` (nie wymaga instalacji).
- **Linux:** `aGoldenEditor.AppImage`: zezwól na uruchomienie jako program (`chmod +x`), a następnie uruchom go.

Aplikacja sprawdza dostępność aktualizacji tylko wtedy, gdy poprosisz (Ustawienia → Sprawdź aktualizacje) lub za każdym razem, gdy się otwiera, jeśli włączysz tę opcję. Nowa wersja, którą znajdzie, jest instalowana tylko po naciśnięciu Aktualizuj, chyba że włączysz **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje** (Ustawienia → Aktualizacje, domyślnie wyłączone).

Plik .exe i AppImage uruchamiają się z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: aplikacja przechowuje dane w
swoim własnym folderze (zobacz [Gdzie przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Co wysyła przez internet

Samo w sobie: nic. Nic nie jest ładowane z internetu podczas uruchamiania (wyłączona jest korekta pisowni). Twoje filmy,
zdjęcia i dźwięki nigdy nie opuszczają twojego komputera.

- **Sprawdź aktualizacje** (po naciśnięciu lub za każdym uruchomieniem, jeśli włączysz tę opcję): sprawdza stronę Wydań tego repozytorium w poszukiwaniu najnowszej wersji.
- **✨ Opisz edycję** (tylko jeśli włączysz tę opcję, dodasz swój klucz i naciśniesz Wykonaj): twoje słowa i układ osi czasu
  (nazwy klipów, zwykle nazwy plików, czasy i ustawienia) są wysyłane do API Anthropic z twoim kluczem.
- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (wyłączony domyślnie) dodaje pasek, który przechodzi przez nie. Oba to
  zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze w Twoim koncie Windows, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (jej ustawienia, lista ostatnich projektów, jeśli ją włączysz, kopie podglądu, szkic otwartego projektu, głośność podglądu, Twój klucz API Claude, jeśli go dodasz), `Files` (Twoje eksporty i nagrania głosowe (`Files\Recordings`), chyba że wybierzesz inny folder) i, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (sprawdzany pod kątem
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na współdzielonym komputerze ma swój własny.
- **Linux:** to samo, w `~/aGolden/aGoldenEditor`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenieść w dowolnym momencie: nic od tego nie zależy. Nigdy
  nie przesuwa się sam.
- **Migracja ze starszej wersji:** ustawienia są przenoszone stąd raz z `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  stary folder jest usuwany dopiero po sprawdzeniu kopiowania. Folder z plikami, którego używała starsza wersja i który nadal zawiera
  pliki, pozostaje używany (nic nie przesuwa się samoistnie).
- **Klucze (Twój klucz API Claude) są przechowywane w postaci zaszyfrowanej:** w systemie Windows za pomocą wbudowanej ochrony konta Windows (DPAPI), w systemie Linux w
  systemowym keyringu (bez keyringu: tylko podczas działania aplikacji, więc wpisujesz go ponownie przy następnym uruchomieniu).
  Klucz ze starszej wersji przechowywany w postaci jawnej jest szyfrowany przy pierwszym odczycie.

**Ustawienia → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Po zmianie aplikacja pyta, czy przenieść już zapisane dane: tylko eksporty, które tam utworzyła (lista eksportów) zostaną przeniesione; wszystko inne w tym folderze pozostaje, a jeśli tam nic nie ma, nic nie jest pytane. Ustawienia → **Folder aplikacji** → **Otwórz** pokazuje, gdzie znajduje się sama aplikacja.

## Co zapisuje na twoim komputerze

Podczas działania aplikacja sprawdza około dwa razy na sekundę, czy w swoim folderze `Settings` znajdują się dwa małe pliki tekstowe: `quit.txt`, pozostawiony przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz **Wymuś zamknięcie** (otwarta kopia wtedy zamyka się normalnie), oraz `raise.txt`, pozostawiony przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (wtedy aplikacja pojawia się na wierzchu). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałe pliki podczas uruchamiania. Nic nie jest wysyłane online.

- twoje projekty (`.agedit`), w których je zapisujesz, oraz eksporty w C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; lub folder, który wybierzesz w
  Export);
- nagrania głosowe, w C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- w swoim folderze `Settings`: jej ustawienia, gdzie znajduje się ffmpeg, jeśli wybrałeś go opcją Wybierz plik…, lista ostatnich projektów (tylko jeśli włączysz **Zapamiętaj moje ostatnie
  projekty**; ✕ usuwa jeden z listy), lżejsze kopie podglądowe
  filmów, które nie mogą być odtworzone w oryginalnej formie (tylko jeśli włączysz tę opcję), oraz szkic otwartego projektu (co 20
  sekund, tylko jeśli włączysz tę opcję, lub gdy wybierzesz Zapisz jako szkic przed zamknięciem).

## ffmpeg

Aplikacja używa **ffmpeg** do dodawania wideo, zdjęć i dźwięku, tworzenia kopii podglądowych oraz każdego eksportu, ale nie zawiera go w zestawie: musisz pobrać go samodzielnie od jego twórców, na zasadach licencji GNU GPL.

- **Windows:** **Ustawienia → Narzędzia → Pobierz**. Tylko po naciśnięciu tego przycisku i podaniu nazwy pliku, jego rozmiaru oraz źródła, pobierany jest najnowszy stabilny build ffmpeg z [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub; ta strona pokazuje, jak każdy build jest tworzony i z jakich źródeł), sprawdzany pod kątem sumy SHA-256 podanej przez GitHub dla tego pliku, a następnie rozpakowywany `ffmpeg.exe` i `ffprobe.exe` (wraz z licencją builda) do własnego folderu aplikacji. Nic nie jest instalowane w Windows. Rozpakowywanie odbywa się za pomocą wbudowanego w Windows `tar.exe` (w `System32`); jeśli to się nie powiedzie, próbowany jest `Expand-Archive` z Windows PowerShell. Oba są częścią Windows, działają w tle i nic więcej nie jest wysyłane przez Internet. Jeśli żadna z tych metod nie zadziała, wyświetlany jest komunikat informujący o odpowiedzi każdego z nich oraz o lokalizacji pobranego pliku, aby można go było rozpakować samodzielnie i użyć **Wybierz plik…** (ten komunikat jest obecnie dostępny tylko w języku angielskim).
- ffmpeg pobrany za pomocą **Pobierz** jest przechowywany w jednym folderze, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Inne aplikacje aGolden używają tego samego folderu, więc ffmpeg pobrany w jednej z nich jest znajdowany przez pozostałe: pobierz go tylko raz. Najpierw szuka w tym folderze, następnie w pliku wybranym przez użytkownika, standardowych folderach instalacyjnych oraz w zmiennej PATH.
- **Masz już ffmpeg?** Aplikacja znajduje go również w standardowych folderach instalacyjnych, w folderach winget, Chocolatey i Scoop, oraz w zmiennej PATH. Możesz również nacisnąć **Wybierz plik…** (Ustawienia → Narzędzia), aby wskazać swoją kopię (zapamiętana tylko na tym urządzeniu; **Zapomnij mój wybór** cofa tę operację). Nigdy nie szuka w folderach innych aplikacji.
- **Linux:** zainstaluj go za pomocą menedżera pakietów swojego systemu (np. `sudo apt install ffmpeg`).

Dopóki ffmpeg nie zostanie zainstalowany, aplikacja o tym informuje (dodawanie plików i eksportowanie tego wymagają).

## Okna wyskakujące i okna poleceń

Każde pytanie i wiadomość to własne okno wyskakujące aplikacji, o jej własnym wyglądzie. Okno poleceń pojawia się tylko w dwóch przypadkach, a okno wyskakujące w aplikacji informuje o tym wcześniej, co robi: podczas instalacji aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje**: wiersz poleceń Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego .exe, otwiera aplikację ponownie i zamyka się), oraz dla **Zresetuj aplikację** / **Odinstaluj** w Strefie Zagrożenia (kończy zadanie po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane po otwarciu drugiej kopii, gdy jedna jest już otwarta): jeśli otwarta kopia działa jako administrator i Windows odmawia jej zamknięcia, pojawia się okno wyskakujące z informacją i prośbą o potwierdzenie. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Czy na pewno zamknąć…?** (wyświetlane, gdy włączona jest opcja **Zapytaj przed zamknięciem**) ma pole wyboru **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Zamknij** wyłącza opcję **Zapytaj przed zamknięciem**, a Ustawienia pozwalają ją ponownie włączyć. Żadne inne okno wyskakujące nie ma takiego pola wyboru; Strefa Zagrożenia i wszystko, co przenosi lub usuwa pliki, pytają za każdym razem.

## Sprawdzenie samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Zbudowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na maszynach samego GitHub (Windows i Linux); nic nie jest przesyłane ręcznie. Każda wersja podaje nazwę commita i linkuje do dokładnego procesu budowania.
- **Podpisane potwierdzenia:** GitHub podpisuje rekord, który plik został zbudowany z którego procesu. Za pomocą [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera sumę SHA-256 każdego pliku oraz link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu do wysyłania logów ani raportów.
- **Skompiluj samodzielnie:** rozgałęź repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Usuwanie

> ⚠️ **Zresetuj aplikację** i **Odinstaluj** są nieodwracalne: usuwają jej ustawienia, listę ostatnich projektów, szkic projektu i klucz API Claude (pliki projektu pozostają w miejscu, gdzie je zapisałeś). **Zapisane pliki pozostają** chyba że zaznaczysz poniższe pole.

**Z poziomu aplikacji:** Ustawienia → **Strefa zagrożenia** (ciemnoczerwona, zwinięta, dopóki jej nie otworzysz). Naciśnij przycisk 3 razy, a następnie aplikacja
zadaje pytanie jeszcze raz i pokazuje dokładnie, co zostanie usunięte, a co pozostanie; nic się nie dzieje, dopóki nie powiesz Tak.

- **Zresetuj aplikację** czyści folder `Settings` i otwiera go ponownie.
- **Odinstaluj** usuwa foldery `Settings` i `bin`, skróty oraz uruchamianie wraz z Windowsem (Linux: przy logowaniu), a następnie informuje
  o lokalizacji pliku .exe (zostanie usunięty tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Eksporty i lektoryzacje pozostają**, chyba że zaznaczysz **Usuń również moje zapisane pliki (N plików, X MB)** (domyślnie odznaczone). Folder, który
  wybrałeś samodzielnie, zawsze pozostaje. Folder aplikacji zostanie usunięty tylko wtedy, gdy nic w nim nie zostanie.

**Ręcznie:**

**Windows:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenEditor.exe` gdziekolwiek go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenEditor`
(folder `Files` zawiera zapisane pliki: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Uruchom z Windowsem*, wyłącz go najpierw. Narzędzia, które otrzymałeś z *Pobierz*, znajdują się w `%LOCALAPPDATA%\aGolden tools` (inne aplikacje aGolden również z nich korzystają: usuń go tylko wtedy, gdy żadna z nich ich nie potrzebuje).

**Linux:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenEditor.AppImage`, a następnie `~/aGolden/aGoldenEditor`. Jeśli włączyłeś *Uruchamiaj przy logowaniu*,
wyłącz go najpierw (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w menedżerze haseł systemu pozostaje tam, dopóki nie usuniesz
go za pomocą aplikacji do zarządzania hasłami pulpitu. Narzędzia znajdują się w `~/.local/share/aGolden tools`.

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, zobacz [LICENSE](LICENSE). Darmowe narzędzia, z których korzysta, mają własne licencje (zobacz powyżej). Projekt hobbystyczny, dostarczany w takim stanie, w jakim jest, bez gwarancji.
