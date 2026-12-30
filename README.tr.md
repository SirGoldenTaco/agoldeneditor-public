<!-- source-sha256: ff799a16a81ad660de3dafcbeb02dd51c2b829343f9622688b8663d67726371f -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenEditor" width="100%"></p>

# aGoldenEditor

Zaman çizelgesi ve dışa aktarma kuyruğu olan bir video editörü. Windows ve Linux için.

- **Önce video:** bir bilgisayarda, video kenardan kenara uzanır ve düğmeleri üzerinde yer alır; medya dosyalarınız onun altında tek bir film şeridi gibidir (bir arama kutusuyla), ardından zaman çizelgesi gelir; bir kliğin (veya projenin) ayarları videonun üzerine açılır. Dar bir pencere, yığılmış sayfa düzenini korur.
- **Düzenle:** videolar, resimler ve sesler ekleyin (veya sürükleyip bırakın), onları zaman çizelgesinde satırlara yerleştirin, bölün, kırpın, taşıyın, soluklaştırın, bir kliğin boyutunu, konumunu, rengini ve hızını değiştirin, başlıklar ve renkli arka planlar ekleyin, seslendirme kaydedin ve her şeyi Geri Al / Yeniden Yap yapın. Projeler, seçtiğiniz herhangi bir yere `.agedit` dosyaları olarak kaydedilir.
- **Geçişler ve efektler:** Dissolve, Dip to black, sağdan veya soldan kaydırma; **Bir alanı bulanıklaştır** (bir yüz, bir isim, bir plaka), **Yeşil ekran** ve kısa klipler için **Tersine**. Önizleme ve dışa aktarma aynı şeyi yapar.
- **Kırp** (Böl'ün yanında veya **R**): resmin kalacak bölümünü çizin ya da bir şekil seçin. Bu bölüm birini takip etmek için klip boyunca bir başlangıç yerinden bir bitiş yerine de hareket edebilir.
- **Aynı anda birden çok proje**, her biri üst çubukta kendi sekmesinde (**Ctrl+T** yeni sekme açar, en fazla on iki), kendi geri alması ve önizlemesiyle. Tüm dışa aktarmalar tek bir sırayı paylaşır.
- **Ses:** ses seviyesi bir klip boyunca değişebilir; **Diğer sesin altında**, başka bir satırda ses varken bir ses kliğini 6, 12 veya 18 dB düşürür; **Sessizlikleri kaldır**, herhangi bir değişiklik yapılmadan önce neyin gideceğini (kırmızıyla) gösterir ve denemek için üç ayar sunar.
- **Dışa Aktar:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF veya sadece ses (MP3, WAV, FLAC), seçtiğiniz boyutta, kare hızında ve kalitede veya bir dosya boyutuna kadar indirgenmiş. **Hazır ayarlar** (YouTube 1080p ve 4K, Discord 10 MB, Küçük dosya, GIF, Sadece ses, Ana ve kendi ayarlarınız), videonuzun bir karesi ve dosyanın yaklaşık ne kadar büyük olacağı. Dışa aktarmalar bir kuyruğa girer ve bilgisayarınızda **ffmpeg** tarafından oluşturulur (aşağıya bakın: uygulama bunu almanızda size yardımcı olur; varsa grafik kartınızın video kodlayıcısını kullanır). Tek bir dışa aktarım için çok fazla klip içeren bir zaman çizelgesi: uygulama, In ve Out kullanarak parça parça dışa aktarmanızı söyler.
- **✨ Bir düzenlemeyi açıkla** (isteğe bağlı, kapalı: Ayarlar → AI/Internet başlangıçta Kapalıdır): ne istediğinizi yazın ("0:10'dan 0:15'e kes", "sonda müziği soluklaştır") ve seçtiğiniz yapay zeka düzenlemeleri yapar; tek bir Geri Al hepsini geri alır. Yalnızca zaman çizelgesinin düzeni gönderilir (klip adları, genellikle dosya adları, zamanlar ve ayarlar), asla video veya sesiniz değil. Kimin yanıt vereceği sizin seçiminizdir: **Claude** (kendi anahtarınız, `api.anthropic.com`), **OpenRouter** (kendi anahtarınız, `openrouter.ai`; ücretsiz modeller, gönderdiklerinizi saklayabilecek sağlayıcılar tarafından çalıştırılır ve kartta bu belirtilir), **Diğer hizmet** (girdiğiniz herhangi bir OpenAI uyumlu adres ve anahtar) veya **Bu PC'de** (Ollama `127.0.0.1:11434` adresinde: hiçbir şey bilgisayarınızdan çıkmaz). Birkaçını işaretleyin ve her ✨ bu sefer hangisinin yanıt vereceğini sorar.
- **Yapay zeka başlangıçta Kapalıdır ve İnternet kapalı başlar.** Ayarlar → AI/Internet'te bir yapay zeka seçene kadar, uygulamanın hiçbir yerinde ✨ çubuğu görünmez ve hiçbir şey asla bir yapay zekaya gönderilmez. **İnternet** kapalıyken, güncelleme kontrolleri dışında (kendi anahtarları) uygulamada hiçbir şey çevrimiçi gitmez.
- **Yedekleme (isteğe bağlı, kapalı):** Ayarlar'ın yanındaki kaydetme simgesi. Bu uygulamanın ayarlarının kopyaları, seçtiğiniz yerlere: bir klasör (OneDrive, Google Drive ve Dropbox klasörleri de çalışır), bir USB bellek veya WebDAV / Nextcloud (girdiğiniz bir adres, yalnızca İnternet açıkken). Anahtarlarınız, bir şifreyle kilitlemeniz durumunda yalnızca bir kopyada saklanır (AES-256-GCM). **Karşılaştır**, bir kopyanın neyi değiştireceğini gösterir ve **Geri getir** onu geri yükler.
- **Ayarlar → Kayıtlar:** uygulama, yalnızca bu bilgisayarda kendi hatalarının kısa bir listesini tutar (`Settings\logs\errors.txt`, en fazla 512 KB); hiçbir şey gönderilmez. **Kayıtlarımı dışa aktar**, kullanıcı adınızla, bu bilgisayarın adı, ana dizininiz, e-posta ve internet adresleriniz ve anahtarlarınız çıkarılmış bir kopyayı kaydeder ve kaydetmeden önce gösterir.
- **Diğer aGolden uygulamalarıyla aynı görünüm:** üst satırdaki sekmeler, sağda Ayarlar. Geniş bir pencerede Ayarlar bir panodur: her grup 2 veya 3 sütunda bir kart, üstte tek bir arama (yakın eşleşmeleri de bulur), altta güncellemeler ve Tehlike bölgesi. Büyük metin (150%, 200%) daha dar bir pencere sayılır ve bir dokunmatik ekranda sekmeler arasında geçiş yapmak için sola veya sağa kaydırırsınız.
- **Başlangıçta hiçbir şey açılmaz.** Ayarlar'daki her anahtar kapalı başlar (kenara yapıştırma, taslaklar, önizleme kopyaları, zaman çizelgesindeki klip resimleri ve ses şekilleri, son projeleri hatırlama, Yedekleme ve diğerleri): istediğinizi açın.

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. İngilizce dışındaki tüm diller yerel bir yapay zeka modeliyle çevrilmiş ve ardından
kontrol edilmiştir: birkaç satır İngilizce kalabilir veya biraz sert okunabilir. Düzeltmeler memnuniyetle karşılanır (bir issue açın).

Uygulama, cihazınızın diline sahipse bu dilde, aksi takdirde İngilizce olarak açılır. **Ayarlar → Dil** seçeneği bunu her zaman değiştirir: katlanabilir bir menü, bir arama kutusu ve her dil kendi adıyla yazılmış. Tüm metinler uygulamanın kendisindedir (`web/lang/`): çevrimiçi olarak hiçbir şey çevrilmez ve hiçbir şey indirilmez.

## Özel teşekkürler

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): insan beyni, test ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, test ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Düzenle"></a><br><b>Düzenle</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Ayarlar (hepsi kapalı)"></a><br><b>Ayarlar (hepsi kapalı)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-crop-dark.png"><img src="docs/screenshots/editor-crop-dark.png" width="420" alt="Kırp"></a><br><b>Kırp</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu kodla oluşturulan uygulamanın kendi arayüzüdür (isminin yanındaki küçük *Web* etiketi, görüntülerin alındığı önizleme modudur). Gösterilen yollar uydurmadır (`C:\Users\You\…`).</sub>

## İlk açılış

İlk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç kurulumu** her ayarı gözden geçirir: atlayabileceğiniz adımlardan oluşan bir yol, her adımın ayarları ne değiştirdiğinizi ve **Geri Al**, Geri ve İleri seçeneklerini her zaman görünürde tutan büyük kartlar halinde. Hiçbir şey siz değiştirmedikçe değişmez; **Başlangıç kurulumunu atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç kurulumu → **Başlangıç kurulumunu tekrar çalıştır** onu tekrar gösterir. Bu bilgisayardaki başka bir aGolden uygulaması tercihlerini kaydettiyse, kurulum onun temasını, dilini, aGoldenHub çubuğunu ve Pencere anahtarlarını aktarabilir (ilk olarak kapalı; yalnızca bu uygulamaların bu bilgisayar üzerindeki kendi klasörleri okunur). **Çıkıştan önce sor** (Ayarlar, kapalı) X ve Çıkış'ın önce sormasını sağlar.

## Kurulum

En yeni dosyayı [Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases) adresinden indirin:

- **Windows:** `aGoldenEditor.exe` (kurulacak bir şey yok).
- **Linux:** `aGoldenEditor.AppImage`: program olarak çalıştırılmasına izin verin (`chmod +x`), ardından başlatın.

Uygulama, güncellemeleri yalnızca siz istediğinizde (Ayarlar → Check for updates) veya bunu açtıysanız her açılışta kontrol eder. Bulduğu yeni sürüm, **Install right away when I press Check for updates** seçeneğini (Ayarlar → Updates, ilk olarak kapalı) açmadığınız sürece yalnızca Güncelle düğmesine bastığınızda kurulur.

.exe ve AppImage dosyalarını hangi klasöre koyarsanız oradan çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı veriler kendi klasöründedir (bkz. [Where it keeps things](#where-it-keeps-things)), asla yanındaki klasörde değil.

## İnternet üzerinden ne gönderir

Kendi başına: hiçbir şey. Açıldığında internetten hiçbir şey yüklenmez (yazım denetimi kapalıdır). Videolarınız,
resimleriniz ve sesleriniz asla bilgisayarınızdan çıkmaz.

**Ayarlar → AI/İnternet → İnternet** başlatır: kapalıyken, uygulamadaki hiçbir şey **Güncelleme kontrolü** dışında
(Updates altında kendi anahtarlarına sahiptir) çevrimiçi olmaz. Önce kapatıldığında neyin durduğu gösterilir.

- **Güncelleme kontrolü** (bastığınızda veya bunu açtıysanız her açılışta): bu depoyun
  Releases sayfasından en yeni sürümü ister.
- **✨ Bir düzenlemeyi açıkla** (yalnızca bir yapay zeka seçip anahtarını ekleyip ve Yap'a bastığınızda): kelimeleriniz ve zaman çizelgesinin düzeni
  (klip adları, genellikle dosya adları, süreler ve ayarlar) seçtiğiniz yapay zekaya gider: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), yazdığınız adres (Diğer hizmet) veya bu bilgisayardan hiçbir yere (Bu PC'de, `127.0.0.1:11434`). **Test** ve **Yenile** o hizmetin model listesini ister.
- **WebDAV / Nextcloud'a yedekle** (yalnızca o yeri ekleyip İnternet açıkken): ayarlar kopyası, verdiğiniz kullanıcı adı ve uygulama şifresiyle yazdığınız adrese gider.
- **Al** (Ayarlar → Araçlar, yalnızca İnternet açıkken, bastığınızda ve evet dediğinizde): ffmpeg'in GitHub release sayfasından
  en yeni derlemeyi ister, ardından o tek dosyayı indirir (bkz. [ffmpeg](#ffmpeg)).
- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini,
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)'e bir bağlantıyla gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (ilk başta kapalı) onları gezen bir çubuk ekler. İkisi de
  düz bağlantılardır: birine tıklamadan hiçbir şey yüklenmez veya gönderilmez.

## Verilerini nerede tutar

- **Windows:** uygulamanın tuttuğu her şey, kendi Windows hesabınızın tek bir klasöründe, `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (ayarları, kendi dışa aktarma ön ayarlarınız, açıksanız son projeler listesi, önizleme kopyaları, açık projenin taslağı, önizleme ses düzeyi, eklerseniz şifrelenmiş yapay zeka anahtarlarınız ve kendi hatalarını içeren `logs`), `Backups` (sadece açıksanız Yedekleme'nin yaptığı kopyalar), `Files` (başka bir klasör seçmediyseniz dışa aktarmalarınız ve seslendirmeleriniz (`Files\Recordings`)) ve uygulama yardımcı bir programa ihtiyaç duyarsa `bin` (her başlatmadan önce SHA-256 ile kontrol edilir; geçici bir klasörden hiçbir şey çalıştırılmaz). Bunu yalnızca kendi hesabınız açabilir, bu yüzden paylaşılan bir PC'deki her hesabın kendi klasörü vardır.
- **Linux:** aynı şey, `~/aGolden/aGoldenEditor` içinde.
- **.exe (veya AppImage) herhangi bir klasörde durabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey nerede olduğuyla ilgili değildir. Kendi kendine asla taşınmaz. Ayarlar → **Uygulamanın yeri** bunu gösterir: **Göster** klasörünü açar, **Taşı…** uygulamayı seçtiğiniz bir klasöre kopyalar, Windows ile Başlat ve kısayollarını yeni dosyaya taşır, oradan yeniden başlatır ve eski dosyayı siler.
- **Daha önceki bir sürümden geliyorsanız:** ayarları bir kez `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`) buraya taşınır; eski klasör, kopya kontrol edildikten sonra kaldırılır. Daha önceki bir sürümün kullandığı ve hâlâ dosyalar içeren bir dosyalar klasörü kullanılmaya devam eder (hiçbir şey kendi kendine taşınmaz). Daha önceki bir sürümde eklenmiş bir Claude anahtarı korunur: kullanmak için Ayarlar → AI/Internet'ten Claude'u seçin.
- **Tuşlar ve şifreler (yapay zeka anahtarlarınız ve WebDAV ile Yedekleme şifreleri) şifreli tutulur:** Windows'ta hesabınız için Windows'un kendi korumasıyla (DPAPI), Linux'ta sistem anahtarlığında (anahtarlık yoksa: yalnızca uygulama çalışırken, bu yüzden bir sonraki seferde tekrar girersiniz).
  Daha önceki bir sürümün düz metin olarak tuttuğu bir anahtar, ilk okunduğunda şifrelenir.

**Ayarlar → Dosyaların kaydedildiği yer → Değiştir…** başka bir klasör seçer; **Varsayılanı kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilenlerin taşınmasını isteyip istemediğinizi sorar: yalnızca orada yaptığı dışa aktarmalar (dışa aktarma listesi) taşınır; o klasördeki başka hiçbir şey kalmaz ve kendi dosyası yoksa hiçbir şey sorulmaz. Ayarlar → **Bu uygulamanın klasörü** → **Aç** `C:\Users\<you>\aGolden\aGoldenEditor` klasörünü açar.

## Bilgisayarınıza ne yazar

Uygulama çalışırken, kendi `Settings` klasöründe iki küçük not dosyasını yaklaşık saniyede iki kez arar: Güncelleme, kaldırma veya uygulamayı kapatmadan önce [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından bırakılan `quit.txt` (veya **Force close** seçeneğini seçtiğinizde bu uygulamanın ikinci bir kopyası tarafından bırakılan; açık kopya o zaman normal şekilde kapanır) ve uygulama zaten açıkken orada tıkladığınızda aGoldenHub tarafından bırakılan `raise.txt` (ön plana gelir). Uygulama notu siler ve içinden hiçbir şey okumaz; başlarken kalan bir notu da siler. Hiçbir şey çevrimiçi gitmez.

- projelerinizi (`.agedit`) kaydettiğiniz yerler ve C:\Users\<you>\aGolden\aGoldenEditor\Files içindeki dışa aktarımlar (Linux: ~/aGolden/aGoldenEditor/Files; veya
  Dışa Aktar'da seçtiğiniz klasör);
- kaydettiğiniz seslendirme dosyaları, C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings içinde;
- `Settings` klasöründe: ayarları, Choose a file… ile seçtiyseniz ffmpeg'in konumu, son projeler listesi (yalnızca **Remember my recent
  projects** seçeneğini açarsanız; ✕ birini listeden çıkarır), olduğu gibi oynatılamayan videoların daha hafif önizleme kopyaları
  (yalnızca bunu açarsanız), açık projenin taslağı (yalnızca bunu açarsanız her 20 saniyede bir veya kapatmadan önce Save as draft seçeneğini seçtiğinizde), kendi dışa aktarma ön ayarlarınız, yapay zeka anahtarlarınız
  (yalnızca eklerseniz, şifrelenmiş), hata listesi (`logs\errors.txt`, en fazla 512 KB, bir önceki dosya saklanır; Reset boşaltır)
  ve `look.json` (teması, dili, aGoldenHub çubuğu ve Window anahtarları, böylece başka bir aGolden uygulamasının başlangıç ayarları bunları
  sunabilir);
- yedeklemelerin kopyaları, yalnızca Backup'i açarsanız: `C:\Users\<you>\aGolden\aGoldenEditor\Backups` (Linux
  `~/aGolden/aGoldenEditor/Backups`) ve seçtiğiniz yerlerde;
- çok uzun bir zaman çizelgesi dışa aktarılırken, dışa aktarımın kendi geçici klasöründeki bir dosyada filtre listesi.

## ffmpeg

Uygulama, videolarınızı, resimlerinizi ve seslerinizi eklemek, önizleme kopyaları oluşturmak ve her tür dışa aktarma işlemi için **ffmpeg** kullanır ancak bunu birlikte sunmaz: ffmpeg'i kendi üreticilerinden, kendi lisansı altında (GNU GPL) kendiniz edinirsiniz.

- **Windows:** **Ayarlar → Araçlar → Get it** (bunun için **İnternet**in açık olması gerekir: Ayarlar → AI/İnternet, başlangıçta kapalıdır). Sadece bu düğmeye bastığınızda ve hangi dosya, ne kadar büyük ve nereden olduğu belirtildikten sonra, en güncel kararlı ffmpeg derlemesini [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) adresinden (GitHub; bu sayfa her derlemenin nasıl yapıldığını ve hangi kaynaklardan geldiğini gösterir) indirir, GitHub'ın bu dosya için verdiği SHA-256 değeriyle karşılaştırır ve `ffmpeg.exe` ile `ffprobe.exe` dosyalarını (derlemenin lisansı ile birlikte) uygulamanın kendi klasörüne açar. Kesintiye uğrayan bir indirme reddedilir ve yarıda kalmış hiçbir dosya bırakılmaz. Windows'a hiçbir şey kurulmaz. Dosya açma işlemi Windows'un kendi `tar.exe` programını ( `System32` içinde) kullanır; bu başarısız olursa Windows PowerShell'in `Expand-Archive` komutu denenir. İkisi de Windows'un bir parçasıdır, gizli çalışır ve internet üzerinden başka hiçbir şey gönderilmez. Hiçbiri çalışmazsa, mesaj her birinin ne yanıt verdiğini ve indirilen dosyanın nerede saklandığını belirtir, böylece dosyayı kendiniz açabilir ve **Choose a file…** seçeneğini kullanabilirsiniz (bu mesaj şu an için yalnızca İngilizcededir).
- **Get it** ile edinilen ffmpeg tek bir klasörde saklanır: `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Diğer aGolden uygulamaları da aynı klasörü kullanır, bu nedenle bunlardan birinde edindiğiniz ffmpeg diğerleri tarafından da bulunur: bir kez edinmeniz yeterlidir. **Choose a file…** ile seçtiğiniz dosya ilk sırada gelir, ardından bu klasör, standart kurulum klasörleri ve PATH gelir.
- **Zaten ffmpeg'iniz var mı?** Uygulama, ffmpeg'i standart kurulum klasörlerinde, winget, Chocolatey ve Scoop klasörlerinde ve PATH'inizde de bulur. Veya kopyanıza işaret etmek için **Choose a file…** düğmesine basın (Ayarlar → Araçlar) (bu seçim yalnızca bu cihazda hatırlanır; **Forget my choice** seçimi geri alır). Başka uygulamaların kendi klasörlerinde asla arama yapmaz.
- **Linux:** sistem paket yöneticinizle kurun (örneğin `sudo apt install ffmpeg`).

ffmpeg orada olana kadar, uygulama bunu belirtir (dosya ekleme ve dışa aktarma işlemleri bunu gerektirir).

## Açılır pencereler ve komut pencereleri

Her soru ve mesaj, kendi görünümüne sahip olan uygulamanın kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda gösterilir ve bir uygulama içi açılır pencere bunu, ne yaptığını belirterek önceden söyler: bir güncelleme yüklenirken (**Update to v…**, **Force update** veya **Install right away when I press Check for updates**: Windows'un kendi komut istemcisi uygulamanın kapanmasını bekler, yeni sürümü eski .exe'nin yerine koyar, uygulamayı tekrar açar ve kendini kapatır) ve Danger zone'daki **Reset the app** / **Uninstall** için (işlem, uygulama kapandıktan sonra tamamlanır).

**Force close** (zaten açık bir kopya varken ikinci bir kopya açtığınızda önerilir): Açık kopya yönetici olarak çalışıyorsa ve Windows kapatmayı reddediyorsa, bir açılır pencere bunu belirtir ve önce sorar. Yalnızca **Yes** seçildikten sonra uygulama, Windows PowerShell'i bir kez, pencere olmadan başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **No** seçeneği her şeyi olduğu gibi bırakır.

**Quit …?** sorusu (**Ask before quitting** açıkken gösterilir) bir **Don't ask again** kutusu içerir: Bu kutuyu işaretleyip **Quit** tuşuna basmak, **Ask before quitting** seçeneğini kapatır ve Ayarlar bunu tekrar açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Danger zone ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendiniz doğrulayın

- **Kod:** uygulamanın çalıştırdığı her şey bu repoda (`desktop/` ve `web/`).
- **GitHub tarafından derlendi:** her sürüm, bu koddan GitHub Actions tarafından oluşturulur ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub'ın kendi makinelerinde (Windows ve Linux); hiçbir şey elle yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı onaylar:** GitHub, hangi derlemenin her dosyayı oluşturduğunun kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 and VirusTotal:** her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasına (yaklaşık 70 antivirüs motoru) bağlantı verir.
- **Log sunucusu yok:** uygulamanın log veya rapor göndermek için bir adresi yoktur. Kendi hata listesi bu bilgisayarda kalır (Ayarlar → Logs).
- **Build it yourself:** repoyu fork'la ve *Build apps* iş akışını çalıştır veya kendi bilgisayarında (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Kaldırma

> ⚠️ **Uygulamayı sıfırla** ve **Kaldır** işlemleri geri alınamaz: ayarlarını, son projeler listesini, proje taslağını, dışa aktarma ön ayarlarını, hata listesini ve yapay zeka anahtarlarını siler (proje dosyalarınız kaydettiğiniz yerde kalır, `Backups` içindeki yedekler de kalır). **Kaydettiğiniz dosyalar** aşağıdaki kutuyu işaretlememeniz durumunda kalır.

**Uygulamadan:** Ayarlar → **Tehlike bölgesi** (koyu kırmızı, açana kadar katlanmış durumda). Bir düğmeye 3 kez basın, ardından uygulama
bir kez daha sorar ve tam olarak neyin gideceğini neyin kalacağını gösterir; Evet demeniz durumunda hiçbir şey gerçekleşmez.

- **Uygulamayı sıfırla**, `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile başlatma özelliğini (Linux: oturum açma ile) kaldırır, ardından
  .exe dosyasının nerede olduğunu söyler (yalnızca uygulama klasörünün içindeyse silinir; aksi halde kendiniz silin).
  **Dışa aktarımlar ve seslendirme dosyaları kalır**, **Kaydettiğim dosyaları da sil (N dosya, X MB)** kutusunu işaretlememeniz durumunda (başlangıçta işaretli değildir). `Backups` içindeki yedekler de kalır (açılır pencere bunları listeler; silmek isterseniz kendiniz silin). Kendi seçtiğiniz bir klasör her zaman kalır. Uygulama klasörü yalnızca içinde hiçbir şey kalmadıysa gider.

**Manuel olarak:**

**Windows:** Kapatın (görev çubuğundan da) ve `aGoldenEditor.exe` dosyasını nereye koyduysanız oradan silin, ardından `C:\Users\<you>\aGolden\aGoldenEditor`
( `Files` klasörü kaydettiğiniz dosyaları, `Backups` ise yedek kopyalarını içerir: isterseniz saklayın). *Windows ile başlat* özelliğini açtıysanız, önce kapatın. *Al* ile edindiğiniz araçlar `%LOCALAPPDATA%\aGolden tools` konumundadır (diğer aGolden uygulamaları da bunları kullanır: yalnızca hiçbirinin bunlara ihtiyacı yoksa silin).

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenEditor.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenEditor`. *Oturum açtığımda başlat* özelliğini açtıysanız,
önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtar halkanızda saklanan bir anahtar, masaüstünüzün anahtar halka uygulamasıyla
kaldırana kadar orada kalır. Araçlar `~/.local/share/aGolden tools` konumundadır.

## Neler değişti

[CHANGELOG.md](CHANGELOG.md)'ye bakın. Uygulamada: **Ayarlar → Fikir öner veya hata bildir** (bu sayfayı açar; uygulamanın kendisi hiçbir şey göndermez).

## Lisans

MIT, bkz. [LICENSE](LICENSE). Kullandığı ücretsiz araçların kendi lisansları vardır (bkz. yukarıda). Bir hobi projesidir, olduğu gibi sunulur, garanti verilmemektedir.
