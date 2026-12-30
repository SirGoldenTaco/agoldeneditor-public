<!-- source-sha256: ff799a16a81ad660de3dafcbeb02dd51c2b829343f9622688b8663d67726371f -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenEditor" width="100%"></p>

# aGoldenEditor

Edytor wideo z osią czasu i kolejką eksportu. Dla Windows i Linux.

- **Najpierw wideo:** na komputerze wideo wypełnia okno od krawędzi do krawędzi, a jego przyciski są na nim, Twoje media to jedna taśma filmowa pod nim (z polem wyszukiwania), a następnie oś czasu; ustawienia klipu (lub projektu) otwierają się nad wideo. Wąskie okno zachowuje ułożenie w pionie.
- **Edytuj:** dodawaj wideo, obrazy i dźwięk (lub upuszczaj je), umieszczaj je na wierszach w osi czasu, dziel, przycinaj, przesuń, rozmywaj, zmieniaj rozmiar, pozycję, kolor i prędkość klipu, dodawaj tytuły i kolorowe tła, nagrywaj lektor, a także Cofnij / Ponów wszystko. Projekty są zapisywane jako pliki `.agedit` w wybranym przez Ciebie miejscu.
- **Przejścia i efekty:** Rozpuszczanie, Zanikanie do czerni, Wjazd z prawej lub z lewej; **Rozmycie obszaru** (twarz, imię, tablica rejestracyjna), **Ekran zielony** oraz **Wstecz** dla krótkich klipów. Podgląd i eksport działają tak samo.
- **Kadruj** (obok Podziel lub **R**): narysuj część obrazu, która ma zostać, albo wybierz kształt. Ta część może też przesuwać się w trakcie klipu, od miejsca początkowego do końcowego, aby podążać za kimś.
- **Kilka projektów naraz**, każdy we własnej karcie na górnym pasku (**Ctrl+T** otwiera nową, do dwunastu), z własnym cofaniem i podglądem. Wszystkie eksporty mają jedną wspólną kolejkę.
- **Dźwięk:** głośność może zmieniać się w ciągu klipu; **Pod innym dźwiękiem** obniża głośność klipu dźwiękowego o 6, 12 lub 18 dB, gdy inny wiersz ma dźwięk; **Usuwanie cisz** pokazuje, co zostanie usunięte (na czerwono), z trzema ustawieniami do wypróbowania, zanim cokolwiek się zmieni.
- **Eksportuj:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF lub tylko dźwięk (MP3, WAV, FLAC), w wybranym przez Ciebie rozmiarze, liczbie klatek na sekundę i jakości, lub do określonego rozmiaru pliku. **Predefinicje** (YouTube 1080p i 4K, Discord 10 MB, Mały plik, GIF, Tylko dźwięk, Master oraz własne), klatka z Twojego wideo i orientacyjny rozmiar pliku. Eksporty trafiają do kolejki i są przetwarzane na Twoim komputerze przez **ffmpeg** (patrz niżej: aplikacja pomaga Ci je uzyskać; używa enkodera wideo z karty graficznej, jeśli jest dostępny). Oś czasu z zbyt wieloma klipami na jeden eksport: aplikacja sugeruje eksport w częściach za pomocą In i Out.
- **✨ Opisz montaż** (opcjonalnie, domyślnie wyłączony: Ustawienia → AI/Internet zaczyna się od Wyłączone): napisz, czego chcesz („przetnij od 0:10 do 0:15”, „wycisz muzykę na końcu”), a wybrany przez Ciebie AI wykona edycje; jedno Cofnij cofa je wszystkie. Wysyłany jest tylko układ osi czasu (nazwy klipów, zwykle nazwy plików, czasy i ustawienia), nigdy Twoje wideo ani dźwięk. Wybierasz, kto odpowiada: **Claude** (Twoje własne klucze, `api.anthropic.com`), **OpenRouter** (Twoje własne klucze, `openrouter.ai`; darmowe modele są uruchamiane przez dostawców, którzy mogą przechowywać wysyłane dane, a karta to wskazuje), **Inna usługa** (dowolny adres i klucz zgodny z OpenAI, które wpiszesz) lub **Na tym PC** (Ollama na `127.0.0.1:11434`: nic nie opuszcza Twojego komputera). Zaznacz kilka, a każdy ✨ zapyta, który z nich odpowiada tym razem.
- **AI zaczyna się od Wyłączonego, a Internet zaczyna się od wyłączonego.** Dopóki nie wybierzesz AI w Ustawienia → AI/Internet, nigdzie w aplikacji nie pojawia się pasek ✨ i nic nie jest wysyłane do AI. Podczas gdy **Internet** jest wyłączony, nic w aplikacji nie łączy się z internetem, poza sprawdzaniem aktualizacji (ich własne przełączniki).
- **Kopia zapasowa (opcjonalnie, wyłączone):** ikona zapisu obok Ustawień. Kopie ustawień tej aplikacji w miejscach, które wybierzesz: folder (działają też foldery OneDrive, Google Drive i Dropbox), klucz USB lub WebDAV / Nextcloud (adres, który wpiszesz, tylko gdy Internet jest włączony). Twoje klucze trafiają do kopii tylko wtedy, gdy ją zabezpieczysz hasłem (AES-256-GCM). **Porównaj** pokazuje, co zmieni kopia, a **Przywróć** ją przywraca.
- **Ustawienia → Dzienniki:** aplikacja przechowuje krótką listę własnych błędów tylko na tym komputerze (`Settings\logs\errors.txt`, maksymalnie 512 KB); nic nie jest wysyłane. **Eksportuj moje dzienniki** zapisuje kopię z Twoją nazwą użytkownika, nazwą tego komputera, folderem domowym, adresem e-mail i adresami internetowymi oraz kluczami usuniętymi, i pokazuje ją przed zapisaniem.
- **Ten sam wygląd co inne aplikacje aGolden:** zakładki w górnym wierszu, Ustawienia po prawej stronie. W szerokim oknie Ustawienia to tablica: każda grupa to karta w 2 lub 3 kolumnach, jedno pole wyszukiwania na górze (znajduje też podobne dopasowania), Aktualizacje i Strefa niebezpieczna na dole. Duży tekst (150%, 200%) jest traktowany jako węższe okno, a na ekranie dotykowym przesuwasz w lewo lub w prawo, aby zmienić zakładki.
- **Nic nie jest włączone na początku.** Każdy przełącznik w Ustawieniach zaczyna się od wyłączonego (przyciąganie, szkice, kopie podglądu, miniatury klipów i kształty dźwięku w osi czasu, zapamiętywanie ostatnich projektów, Kopia zapasowa i inne): włącz to, czego potrzebujesz.

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Wszystkie oprócz angielskiego zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie
sprawdzone: kilka linii może pozostać po angielsku lub brzmieć nieco sztywno. Poprawki są mile widziane (otwórz problem).

Aplikacja otwiera się w języku urządzenia, jeśli go obsługuje, w przeciwnym razie po angielsku. **Ustawienia → Język** pozwala go zmienić w dowolnym momencie: to zwijane menu z polem wyszukiwania, w którym każdy język jest zapisany własną nazwą. Wszystkie teksty znajdują się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Edytuj"></a><br><b>Edytuj</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Ustawienia (WSZYSTKO WYŁĄCZONE)"></a><br><b>Ustawienia (WSZYSTKO WYŁĄCZONE)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-crop-dark.png"><img src="docs/screenshots/editor-crop-dark.png" width="420" alt="Kadruj"></a><br><b>Kadruj</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają interfejs aplikacji stworzony na podstawie tego kodu (mała etykieta *Web* obok nazwy wskazuje tryb podglądu, w którym zostały wykonane). Podane ścieżki są przykładowe (`C:\Users\You\…`).</sub>

## Pierwsze uruchomienie

Przy pierwszym otwarciu (oraz po aktualizacji) krótkie **Start setup** przeprowadza przez wszystkie ustawienia: to ścieżka kroków, po której można się przemieszczać, a ustawienia każdego kroku są wyświetlane jako duże karty z informacją o wprowadzonych zmianach oraz przyciskiem **Cofnij**; przyciski Back i Next są zawsze widoczne. Nic się nie zmienia, dopóki sam tego nie zmienisz; **Skip the start setup** pozostawia wszystko bez zmian, a Ustawienia → Start setup → **Run the start setup again** ponownie wyświetla ten proces. Jeśli inna aplikacja aGolden na tym komputerze zapisała swoje wybory, setup może przejąć jej motyw, język, pasek aGoldenHub oraz przełączniki Window (domyślnie wyłączone; odczytywane są wyłącznie własne foldery tych aplikacji na tym komputerze). **Ask before quitting** (Ustawienia, wyłączone) sprawia, że przycisk X i Quit najpierw pytają o potwierdzenie.

## Instalacja

Pobierz najnowszy plik z [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases):

- **Windows:** `aGoldenEditor.exe` (nie wymaga instalacji).
- **Linux:** `aGoldenEditor.AppImage`: zezwól na jego uruchomienie jako programu (`chmod +x`), a następnie go uruchom.

Aplikacja sprawdza aktualizacje tylko na Twoje żądanie (Ustawienia → Sprawdź aktualizacje) lub za każdym razem przy uruchomieniu, jeśli włączysz tę opcję. Znaleźiona nowa wersja jest instalowana dopiero po naciśnięciu przycisku Aktualizuj, chyba że włączysz opcję **Instaluj od razu, gdy naciśniesz Sprawdź aktualizacje** (Ustawienia → Aktualizacje, domyślnie wyłączona).

Pliki .exe i AppImage działają z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: aplikacja przechowuje swoje dane we własnym folderze (patrz [Gdzie przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Co wysyła przez internet

Sam w sobie: nic. Przy otwieraniu nic nie jest pobierane z internetu (sprawdzanie pisowni jest wyłączone). Twoje filmy,
obrazy i dźwięk nigdy nie opuszczają Twojego komputera.

**Ustawienia → AI/Internet → Internet** uruchamia: gdy jest wyłączone, nic w aplikacji nie łączy się z internetem, z wyjątkiem **Sprawdź aktualizacje** (ma własne przełączniki w sekcji Aktualizacje). Wyłączenie go najpierw pokazuje, co się zatrzymuje.

- **Sprawdź aktualizacje** (gdy go naciśniesz, lub za każdym razem przy otwieraniu, jeśli to włączysz): pyta stronę Releases tego repozytorium o najnowszą wersję.
- **✨ Opisz edycję** (tylko jeśli wybierzesz AI, dodasz jej klucz i naciśniesz Zrób to): Twoje słowa i układ osi czasu
  (nazwy klipów, zwykle nazwy plików, czasy i ustawienia) są wysyłane do wybranego przez Ciebie AI: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), adres, który wpisałeś (Inna usługa), lub nigdzie poza tym komputerem (Na tym PC, `127.0.0.1:11434`). **Test** i **Odśwież** proszą tę usługę o listę modeli.
- **Kopia zapasowa do WebDAV / Nextcloud** (tylko jeśli dodasz to miejsce i Internet jest włączony): kopia ustawień jest wysyłana na adres, który wpisałeś, z nazwą użytkownika i hasłem aplikacji, które podałeś.
- **Pobierz** (Ustawienia → Narzędzia, tylko gdy Internet jest włączony, gdy go naciśniesz i potwierdzisz): pyta stronę release ffmpeg na GitHub o najnowszy build, a następnie pobiera ten jeden plik (zobacz [ffmpeg](#ffmpeg)).
- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (domyślnie wyłączony) dodaje pasek, który przechodzi przez nie. Oba to
  zwykłe linki: nic nie jest pobierane ani wysyłane, dopóki nie klikniesz jednego z nich.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze Twojego konta Windows, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (jej ustawienia, Twoje własne presety eksportu, lista ostatnich projektów, jeśli ją włączysz, kopie podglądu, szkic otwartego projektu, głośność podglądu, Twoje klucze AI, jeśli dodasz jakieś, zaszyfrowane, oraz `logs` z jej własnymi błędami), `Backups` (kopie utworzone przez Backup, tylko jeśli go włączysz), `Files` (Twoje eksporty i lektory (`Files\Recordings`), chyba że wybierzesz inny folder) oraz, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (weryfikowany pod kątem jego
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na wspólnym PC ma własne.
- **Linux:** to samo, w `~/aGolden/aGoldenEditor`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenosić w dowolnym momencie: nic nie zależy od jego lokalizacji. Nigdy
  nie przesuwa się sam. Ustawienia → **Lokalizacja aplikacji** to pokazuje: **Pokaż** otwiera jego folder, **Przenieś…** kopiuje go do folderu,
  który wybierzesz, przenosi Uruchamiaj z Windows i jego skróty do nowego pliku, restartuje z niego i usuwa stary plik.
- **Przechodzisz z wcześniejszej wersji:** jej ustawienia są przenoszone tutaj jednorazowo z `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`);
  stary folder jest usuwany dopiero po sprawdzeniu kopii. Folder plików używany przez wcześniejszą wersję, który nadal zawiera
  pliki, nadal jest używany (nic nie przesuwa się samo). Klucz Claude dodany w wcześniejszej wersji jest zachowywany: wybierz Claude w
  Ustawienia → AI/Internet, aby go użyć.
- **Klawisze i hasła (Twoje klucze AI oraz hasła WebDAV i Backup) są przechowywane w formie zaszyfrowanej:** na Windows z własną ochroną Windows dla Twojego konta (DPAPI), na Linux w
  systemowym schowku kluczy (bez schowka kluczy: tylko podczas działania aplikacji, więc wpiszesz je ponownie za następnym razem).
  Ten, który wcześniejsza wersja przechowywała w postaci jawnej, jest szyfrowany przy pierwszym odczycie.

**Ustawienia → Miejsce zapisu plików → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Gdy to zmienisz, aplikacja zapyta, czy przenieść to, co już jest zapisane: przenoszone są tylko eksporty, które tam utworzyła (jej lista eksportów); wszystko inne w tym folderze zostaje, a jeśli nie ma niczego własnego, nie ma pytania. Ustawienia → **Folder tej aplikacji** → **Otwórz** otwiera `C:\Users\<you>\aGolden\aGoldenEditor`.

## Co zapisuje na Twoim komputerze

Podczas działania aplikacji co około pół sekundy sprawdza dwa małe pliki notatek we własnym folderze `Ustawienia`: `quit.txt`, pozostawiony przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, albo przez drugi egzemplarz tej aplikacji, gdy wybierzesz **Force close** (otwarty egzemplarz zamyka się wtedy w normalny sposób), oraz `raise.txt`, pozostawiony przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przechodzi na pierwszy plan). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą notatkę przy starcie. Nic nie jest wysyłane do sieci.

- Twoje projekty (`.agedit`) w miejscu, gdzie je zapisujesz, oraz eksporty w C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; lub folder, który wybierzesz w
  Eksportuj);
- nagrane lektorskie, w C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings;
- w folderze `Ustawienia`: jej ustawienia, lokalizacja ffmpeg, jeśli wybrałeś ją przez Wybierz plik…, lista ostatnich projektów (tylko jeśli włączysz **Remember my recent
  projects**; ✕ usuwa jeden), lżejsze kopie podglądu
  wideo, które nie mogą być odtwarzane w obecnej formie (tylko jeśli to włączysz), szkic otwartego projektu (co 20
  sekund tylko jeśli to włączysz, lub gdy wybierzesz Zapisz jako szkic przed zamknięciem), własne presety eksportu, Twoje klucze AI
  (tylko jeśli dodasz jakieś, zaszyfrowane), jej lista błędów (`logs\errors.txt`, maksymalnie 512 KB, zachowywany jeden starszy plik; Reset go czyści),
  oraz `look.json` (jej motyw, język, pasek aGoldenHub i przełączniki okna, aby konfiguracja startowa innej aplikacji aGolden mogła
  je zaoferować);
- kopie Backup, tylko jeśli włączysz Backup: w `C:\Users\<you>\aGolden\aGoldenEditor\Backups` (Linux
  `~/aGolden/aGoldenEditor/Backups`) oraz w miejscach, które wybrałeś;
- podczas eksportu bardzo długiej osi czasu, jej lista filtrów w pliku we własnym folderze tymczasowym eksportu.

## ffmpeg

Aplikacja używa **ffmpeg** do dodawania Twoich filmów, obrazów i dźwięku, kopii podglądu oraz każdego eksportu, ale nie jest dostarczana z nim: pobierasz go samodzielnie, od jego twórców, na podstawie jej własnej
licencji (GNU GPL).

- **Windows:** **Ustawienia → Narzędzia → Pobierz** (wymaga **Internetu** w: Ustawienia → AI/Internet, domyślnie wyłączony). Dopiero po naciśnięciu tego przycisku, a po wskazaniu, jaki plik, jakiej wielkości i z
  jakiego źródła, pobiera najnowszy stabilny build ffmpeg z [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; ta strona pokazuje, jak każdy build jest tworzony i z jakich źródeł), weryfikuje go z SHA-256,
  które GitHub podaje dla tego pliku, i rozpakowuje `ffmpeg.exe` oraz `ffprobe.exe` (z licencją buildu) do własnego
  folderu aplikacji. Przerwany pobieranie jest odrzucany, a nic częściowo rozpakowanego nie zostaje. Nic nie jest instalowane w systemie Windows. Rozpakowywanie używa własnego `tar.exe` systemu Windows (w `System32`); jeśli to się nie powiedzie, próbowane jest `Expand-Archive` z PowerShell systemu
  Windows. Oba są częścią systemu Windows, działają w tle i nic więcej nie jest wysyłane przez
  internet. Jeśli żadne z nich nie zadziała, komunikat powie, co odpowiedział każdy z nich i gdzie przechowywany jest pobrany plik, abyś
  mógł go rozpakować samodzielnie i użyć **Wybierz plik…** (ten komunikat jest na razie tylko po angielsku).
- ffmpeg z **Pobierz** jest przechowywany w jednym folderze, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Inne aplikacje aGolden używają tego samego folderu, więc ffmpeg pobrany w jednej z nich jest znajdowany przez pozostałe: pobierz go raz. Plik wybrany przez **Wybierz plik…** ma pierwszeństwo, potem ten folder, standardowe foldery instalacyjne oraz PATH.
- **Masz już ffmpeg?** Aplikacja znajduje go również w standardowych folderach instalacyjnych, w folderach winget, Chocolatey i
  Scoop oraz na Twoim PATH. Albo naciśnij **Wybierz plik…** (Ustawienia → Narzędzia), aby wskazać swoją kopię (zapamiętywana tylko na tym
  urządzeniu; **Zapomnij mój wybór** cofa to). Nigdy nie szuka we własnych folderach innych aplikacji.
- **Linux:** zainstaluj go menedżerem pakietów swojego systemu (na przykład `sudo apt install ffmpeg`).

Dopóki ffmpeg nie jest dostępny, aplikacja o tym informuje (dodawanie plików i eksportowanie wymagają go).

## Okna wyskakujące i okna poleceń

Każde pytanie i komunikat to własne okno aplikacji, w jej własnym stylu. Okno poleceń pojawia się tylko w dwóch przypadkach, a wcześniej okno w aplikacji informuje o tym, co się stanie: podczas instalowania aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu, gdy naciśnięczę Sprawdź aktualizacje**: własne okno poleceń Windowsa czeka na zamknięcie aplikacji, zastępuje starą wersję .exe nową, ponownie otwiera aplikację i zamyka się) oraz dla **Resetuj aplikację** / **Odinstaluj** w strefie **Strefa niebezpieczna** (zadanie kończy się po zamknięciu aplikacji).

**Wymuszone zamknięcie** (oferowane przy otwieraniu drugiej kopii, gdy jedna jest już otwarta): jeśli otwarta kopia działa jako administrator, a Windows odmawia jej zamknięcia, pojawi się okno powiadomienia informujące o tym i najpierw zadające pytanie. Dopiero po wybraniu **Tak** aplikacja uruchomi Windows PowerShell jeden raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetli własne pytanie) i zamknąć tę kopię; nic innego nie zostanie uruchomione. Wybór **Nie** pozostawia wszystko bez zmian.

Pytanie **Wyjść …?** (wyświetlane, gdy **Pytaj przed wyjściem** jest włączone) zawiera pole **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Wyjdź** wyłącza **Pytaj przed wyjściem**, a Ustawienia włączają je ponownie. Żadne inne okno nie ma takiego pola; Strefa niebezpieczna oraz wszystko, co przenosi lub usuwa pliki, pyta za każdym razem.

## Sprawdź to samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Budowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na własnych maszynach GitHub (Windows i Linux); nic nie jest przesyłane ręcznie. Każda wersja zawiera nazwę commita i link do dokładnego buildu.
- **Podpisane poświadczenia:** GitHub podpisuje rekord, który build utworzył każdy plik. Z użyciem [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 and VirusTotal:** każda wersja zawiera listę plików z ich sumami kontrolnymi SHA-256 oraz linkami do skanów VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu do wysyłania logów ani raportów. Własna lista błędów pozostaje na tym komputerze (Ustawienia → Logs).
- **Zbuduj to sam:** sklonuj repozytorium i uruchom workflow *Build apps*, lub na swoim PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Usuwanie

> ⚠️ **Reset the app** and **Uninstall** nie można cofnąć: usuwają ustawienia, listę ostatnich projektów, szkic projektu, Twoje presety eksportu, listę błędów oraz Twoje klucze AI (Twoje pliki projektowe pozostają w miejscu, w którym je zapisałeś, a kopie Backup w `Backups` również pozostają). **Zapisane pliki pozostają**, chyba że zaznaczysz pole wyboru poniżej.

**Z aplikacji:** Ustawienia → **Danger zone** (ciemnoczerwona, zwinięta, dopóki jej nie rozwiniesz). Naciśnij przycisk 3 razy, a następnie aplikacja
zapyta ponownie i pokaże dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Reset the app** opróżnia folder `Settings` i otwiera go ponownie.
- **Uninstall** usuwa foldery `Settings` i `bin`, skróty oraz uruchamianie z systemem Windows (Linux: przy logowaniu), a następnie informuje,
  gdzie znajduje się plik .exe (jest on usuwany tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Eksporty i lektorskie pozostają**, chyba że zaznaczysz **Also delete my saved files (N files, X MB)** (domyślnie niezaznaczone). Kopie
  Backup w `Backups` również pozostają (okno dialogowe je wymienia; usuń je samodzielnie, jeśli chcesz, aby zniknęły). Folder,
  który wybrałeś samodzielnie, zawsze pozostaje. Folder aplikacji jest usuwany tylko wtedy, gdy nie ma w nim niczego.

**Ręcznie:**

**Windows:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenEditor.exe` w miejscu, w którym go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenEditor`
(folder `Files` zawiera zapisane pliki, a `Backups` kopie Backup: zachowaj je, jeśli chcesz). Jeśli włączyłeś *Start with Windows*, najpierw go wyłącz. Narzędzia pobrane przez *Get it* znajdują się w `%LOCALAPPDATA%\aGolden tools` (inne aplikacje aGolden również z nich korzystają: usuń ten folder tylko wtedy, gdy żadna z nich ich nie potrzebuje).

**Linux:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenEditor.AppImage`, a następnie `~/aGolden/aGoldenEditor`. Jeśli włączyłeś *Start when I sign in*,
najpierw go wyłącz (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w systemowym skrzynce kluczy pozostaje tam, dopóki go nie usuniesz
za pomocą aplikacji do zarządzania kluczami pulpitu. Narzędzia znajdują się w `~/.local/share/aGolden tools`.

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). W aplikacji: **Ustawienia → Zaproponuj pomysł lub zgłoś błąd** (otwiera tę stronę; sama aplikacja niczego nie wysyła).

## Licencja

MIT, zobacz [LICENSE](LICENSE). Darmowe narzędzia, których używa, mają własne licencje (zobacz powyżej). Projekt hobbystyczny, dostarczany w stanie, w jakim jest, bez gwarancji.
