<!-- source-sha256: 8842e9ea54c99c2b6ad5a5fc03ff37d54feb7c08e00e017b226af7046b0d4bf2 -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenEditor

Zaman çizelgesi ve dışa aktarma kuyruğu olan bir video düzenleyici. Windows ve Linux için.

- **Düzenle:** videolar, resimler ve ses ekleyin (veya bırakın), bunları zaman çizelgesindeki sıralara yerleştirin, bölün, kırpın, taşıyın,
  geçişler uygulayın, bir klipsin boyutunu, konumunu, rengini ve hızını değiştirin, başlıklar ve renkli arka planlar ekleyin, seslendirme kaydedin
  ve her şeyi Geri Al / Yinele. Projeler, seçtiğiniz herhangi bir yere `.agedit` dosyaları olarak kaydedilir.
- **Dışa Aktar:** MP4 (H.264, H.265, AV1), MKV, WebM, MOV (ProRes), GIF veya yalnızca ses (MP3, WAV, FLAC), seçtiğiniz boyut, kare hızı ve kalitede veya bir dosya boyutuna kadar. Dışa aktarmalar bir kuyruğa gider ve bilgisayarınızda **ffmpeg** tarafından yapılır (aşağıya bakın: uygulama, onu edinmenize yardımcı olur; bir grafik kartı video kodlayıcısı varsa onu kullanır).
- **✨ Bir düzeni tanımlayın** (isteğe bağlı, kapalı): kendi Claude API anahtarınızla (Ayarlar → Claude), istediğinizi yazın ("0:10'dan 0:15'e kesin", "müziği sonunda soldurun") ve Claude düzenlemeleri yapar; tek bir Geri Al hepsini geri alır. Yalnızca zaman çizelgesinin düzeni (klip adları, genellikle dosya adları, zamanlar ve ayarlar) gönderilir, asla videonuz veya sesiniz gönderilmez. Bunun için Anthropic'e ödeme yaparsınız.
- **AI, istediğinizde görünmez.** Ayarlar → **AI özelliklerini göster** başlangıçta kapalıdır: açana kadar uygulamanın hiçbir yerinde AI ile ilgili hiçbir şey görünmez, her AI ayarı kapalıdır ve hiçbir şey asla bir AI'ye gönderilmez.
- **Başlangıçta hiçbir şey açık değildir.** Ayarlardaki her anahtar kapalıdır (snapping, taslaklar, önizleme kopyaları, zaman çizelgesindeki klip resimleri ve ses şekilleri, son projeleri hatırlama ve diğerleri): istediğinizi açın.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. İngilizce dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildi ve ardından
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz garip okunabilir. Düzeltmeler bekliyoruz (bir sorun açın).

Uygulama, cihazınızda varsa cihazınızın dilinde açılır, aksi takdirde İngilizce olarak açılır. **Ayarlar → Dil** istediğiniz
zaman değiştirir: bir arama kutusu içeren, katlanabilir bir menü, her dil kendi adıyla yazılmıştır. Tüm metin uygulamanın
içindedir (`web/lang/`): hiçbir şey çevrimiçi olarak çevrilmez ve hiçbir şey indirilmez.

## Özel Teşekkürler

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): insan beyni, testler ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, testler ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, testler ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, testler ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/editor-edit-dark.png"><img src="docs/screenshots/editor-edit-dark.png" width="420" alt="Düzenle"></a><br><b>Düzenle</b></td><td align="center" valign="top"><a href="docs/screenshots/editor-settings-dark.png"><img src="docs/screenshots/editor-settings-dark.png" width="420" alt="Ayarlar (her şey kapalı)"></a><br><b>Ayarlar (her şey kapalı)</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu koddan oluşturulan uygulamanın kendi arayüzüdür (adının yanındaki küçük *Web* etiketi, çekildikleri önizleme modunu gösterir). Gösterilen yollar uydurmadır (`C:\Users\You\…`).</sub>

## İlk Başlatma

Uygulamayı ilk açışınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç Ayarı** tüm ayarları tek tek ekranlarda gözden geçirir. Siz değiştirmediğiniz sürece hiçbir şey değişmez; **Başlangıç Ayarını Atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç Ayarı → **Başlangıç Ayarını Tekrar Çalıştır** tekrar gösterir. **Çıkışta Sor** (Ayarlar, kapalı) X ve Çıkış'ın önce sormasını sağlar.

## Install

[Releases](https://github.com/SirGoldenTaco/agoldeneditor-public/releases) adresinden en yeni dosyayı indirin:

- **Windows:** `aGoldenEditor.exe` (kurulum gerektirmez).
- **Linux:** `aGoldenEditor.AppImage`: bir program olarak çalışmasına izin verin (`chmod +x`), ardından başlatın.

Uygulama, yalnızca siz istediğinizde (Ayarlar → Güncellemeleri Kontrol Et) veya etkinleştirdiğinizde her açılışında güncelleme kontrolü yapar. Bulduğu yeni bir sürüm, yalnızca Güncelle'ye tıkladığınızda kurulur, aksi takdirde **Güncellemeleri Kontrol Et'e tıkladığımda hemen kur** (Ayarlar → Güncellemeler, başlangıçta kapalı) seçeneğini etkinleştirmeniz gerekir.

.exe ve AppImage, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı şeyler kendi klasöründedir (bkz. [Nereye Kaydeder](#where-it-keeps-things)), asla yanında değil.

## İnternet Üzerinden Ne Gönderir

Kendi başına: hiçbir şey. Açıldığında internetten hiçbir şey yüklenmez (yazım denetleyicisi kapalıdır). Videolarınız,
resimleriniz ve sesiniz asla bilgisayarınızdan ayrılmaz.

- **Güncellemeleri Kontrol Et** (tıkladığınızda veya her açılışında etkinleştirdiğinizde): bu depodaki
  Sürümler sayfasından en son sürümü ister.
- **✨ Düzenlemeyi Açıklayın** (yalnızca etkinleştirir, anahtarınızı eklerseniz ve "Yap"a basarsanız): kelimeleriniz ve zaman çizelgesinin düzeni
  (klip adları, genellikle dosya adları, zamanlar ve ayarlar) anahtarınızla birlikte Anthropic'in API'sine gider.
- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini ve [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısını gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalıdır) bunları geçiren bir çubuk ekler. Her ikisi de
  düz bağlantıdır: herhangi birine tıklayana kadar hiçbir şey yüklenmez veya gönderilmez.

## Neleri Nerede Saklar

- **Windows:** Uygulamanın sakladığı her şey, kendi Windows hesabınızdaki tek bir klasörde bulunur: `C:\Users\<you>\aGolden\aGoldenEditor`:
  `Settings` (ayarları, etkinleştirirseniz son projeler listesi, önizleme kopyaları, açık projenin taslağı, önizleme ses düzeyi, bir tane eklerseniz Claude API anahtarınız), `Files` (dışa aktarımlarınız ve seslendirmeleriniz (`Files\Recordings`), başka bir klasör seçmediğiniz sürece) ve uygulama yardımcı bir programa ihtiyaç duyarsa `bin` (her başlatmada SHA-256 ile kontrol edilir; hiçbir şey geçici bir klasörden çalıştırılmaz). Yalnızca hesabınız bunu açabilir, bu nedenle paylaşımlı bir bilgisayardaki her hesabın kendi klasörü vardır.
- **Linux:** Aynı şekilde, `~/aGolden/aGoldenEditor` içinde.
- **.exe (veya AppImage) herhangi bir klasörde bulunabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey bulunduğu yere bağlı değildir. Kendisi asla hareket etmez.
- **Daha eski bir sürümden geçiş:** Ayarları bir kez `%APPDATA%\aGoldenEditor` (Linux `~/.config/aGoldenEditor`) konumundan buraya taşır; eski klasör yalnızca kopyalama kontrol edildikten sonra kaldırılır. Daha eski bir sürümün hala dosya içerdiği bir dosya klasörü kullanılıyorsa, kullanılmaya devam eder (hiçbir şey kendi başına hareket etmez).
- **Anahtarlar (Claude API anahtarınız) şifreli olarak saklanır:** Windows'ta hesabınız için Windows'un kendi korumasıyla (DPAPI), Linux'ta sistem anahtar halkasında (anahtar halkası yoksa: yalnızca uygulama çalışırken, bu nedenle bir sonraki sefer tekrar girersiniz). Daha eski bir sürümde düz metin olarak saklanan anahtar, ilk okunduğunda şifrelenir.

**Settings → Değiştir…** başka bir klasör seçer; **Varsayılanı Kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilmiş olanları taşımak isteyip istemediğinizi sorar: yalnızca orada yaptığı dışa aktarımlar (dışa aktarım listesi) taşınır; o klasördeki diğer her şey kalır ve kendi klasörü yoksa hiçbir şey sorulmaz. Settings → **Bu Uygulamanın Klasörü** → **Aç** uygulamanın kendisinin nerede olduğunu gösterir.

## Bilgisayarınızda Ne Yazar

Uygulama çalışırken, kendi `Settings` klasöründe saniyede yaklaşık iki kez iki küçük not dosyası arar: `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından güncelleme, kaldırma veya uygulamayı kapatmadan önce veya uygulamanın ikinci bir kopyası tarafından **Zorla Kapat** seçeneğini seçtiğinizde (açık kopya daha sonra normal şekilde kapanır) bırakılan ve `raise.txt`, aGoldenHub tarafından uygulamayı zaten açıkken tıkladığınızda (öne çıkar) bırakılan. Uygulama notu siler ve ondan hiçbir şey okumaz; ayrıca başlatıldığında kalan bir dosyayı da siler. Hiçbir şey çevrimiçi gitmez.

- projeleriniz (`.agedit`) bunları kaydettiğiniz yer ve C:\Users\<you>\aGolden\aGoldenEditor\Files (Linux: ~/aGolden/aGoldenEditor/Files; veya Dışa Aktar'da seçtiğiniz klasör) konumundaki dışa aktarımlar;
- C:\Users\<you>\aGolden\aGoldenEditor\Files\Recordings konumundaki seslendirmeleriniz;
- `Settings` klasöründe: ayarlarınız, bir dosyayı seçtiyseniz ffmpeg'in bulunduğu yer, son projelerin listesi (yalnızca **Son projelerimi hatırla** seçeneğini açarsanız; ✕ birini kaldırır), oynatılamayan videoların daha hafif önizleme kopyaları (yalnızca bunu açarsanız) ve açık projenin taslağı (yalnızca 20 saniyede bir bunu açarsanız veya kapatmadan önce Taslak olarak kaydet seçeneğini seçerseniz).

## ffmpeg

Uygulama, videolarınızı, resimlerinizi ve sesinizi eklemek, önizleme kopyaları oluşturmak ve her dışa aktarım için **ffmpeg** kullanır, ancak kendisiyle birlikte gelmez: onu kendi lisansı (GNU GPL) altında yapımcısından kendiniz edinmeniz gerekir.

- **Windows:** **Ayarlar → Araçlar → Edin**. Yalnızca buna bastığınızda ve dosyanın adını, boyutunu ve kaynağını belirttikten sonra, en son kararlı ffmpeg sürümünü [BtbN'nin FFmpeg Derlemeleri](https://github.com/BtbN/FFmpeg-Builds) adresinden (GitHub; bu sayfa her derlemenin nasıl yapıldığını ve hangi kaynaklardan geldiğini gösterir) indirir, SHA-256'yı GitHub'ın o dosya için verdiği değerle karşılaştırır ve `ffmpeg.exe` ve `ffprobe.exe` dosyalarını (derlemenin lisansı ile birlikte) uygulamanın kendi klasörüne çıkarır. Windows'a hiçbir şey kurulmaz. Çıkarma işlemi Windows'un kendi `tar.exe` (System32 içinde) kullanır; bu başarısız olursa, Windows PowerShell'in `Expand-Archive` komutu denenir. Her ikisi de Windows'un bir parçasıdır, gizli olarak çalışır ve internet üzerinden başka bir şey gönderilmez. İkisi de işe yaramazsa, mesaj her birinin yanıtını ve indirilen dosyanın nerede saklandığını söyler, böylece kendiniz çıkarabilir ve **Bir dosya seç…** (bu mesaj şu anda yalnızca İngilizce) seçeneğini kullanabilirsiniz.
- **Edin**'den ffmpeg, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`) klasöründe saklanır. Diğer aGolden uygulamaları aynı klasörü kullanır, bu nedenle birinde edindiğiniz ffmpeg diğerleri tarafından bulunur: bir kez edinin. Önce burada, ardından seçtiğiniz dosya, standart kurulum klasörleri ve PATH aranır.
- **Zaten ffmpeg'iniz var mı?** Uygulama ayrıca onu standart kurulum klasörlerinde, winget, Chocolatey ve Scoop klasörlerinde ve PATH'inizde de bulur. Veya kopyanızı işaret etmek için **Bir dosya seç…** (Ayarlar → Araçlar) düğmesine basın (yalnızca bu cihazda hatırlanır; **Seçimimi unut** geri alır). Başka uygulamaların kendi klasörlerine asla bakmaz.
- **Linux:** Sistem paket yöneticinizle kurun (örneğin `sudo apt install ffmpeg`).

ffmpeg orada olana kadar uygulama bunu bildirir (dosya eklemek ve dışa aktarmak için gereklidir).

## Açılır Pencereler ve Komut Penceresi

Her soru ve mesaj, uygulamanın kendi görünümünde kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere önce bunun ne yaptığını bildirir: bir güncelleme yüklenirken (**v…'ye Güncelle**, **Zorla Güncelle** veya **Güncellemeleri Kontrol Et'e bastığımda Hemen Yükle**: Windows'un kendi komut istemi, uygulamanın kapanmasını bekler, yeni sürümü eski .exe dosyasının yerine koyar, uygulamayı yeniden açar ve kendisini kapatır) ve Tehlike Bölgesi'ndeki **Uygulamayı Sıfırla** / **Kaldır** işlemlerinde (işlemi uygulama kapandıktan sonra tamamlar).

**Zorla Kapat** (zaten açık bir tane varken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmasına izin vermiyorsa, bir açılır pencere bunu bildirir ve önce sorar. Yalnızca **Evet**'e bastıktan sonra uygulama bir kez Windows PowerShell'i penceresiz başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış Yap…?** sorusu (**Çıkış Yapmadan Önce Sor** açık olduğunda gösterilir) bir **Tekrar Sorma** kutusuna sahiptir: işaretlemek ve **Çıkış Yap**'a basmak **Çıkış Yapmadan Önce Sor**'u kapatır ve Ayarlar tekrar açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike Bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendi Kontrolünüz

- **Kod:** Uygulamanın çalıştığı her şey bu depoda (`desktop/` ve `web/`) bulunuyor.
- **GitHub tarafından oluşturuldu:** Her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub'ın kendi makinelerinde (Windows ve Linux) GitHub Actions tarafından oluşturulur; hiçbir şey manuel olarak yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı onaylar:** GitHub, her dosyayı oluşturan derlemenin kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenEditor.exe -R SirGoldenTaco/agoldeneditor-public
  gh attestation verify aGoldenEditor.AppImage -R SirGoldenTaco/agoldeneditor-public
  ```

- **SHA-256 ve VirusTotal:** Her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasını (yaklaşık 70 antivirüs motoru) içeren bağlantıları sağlar.
- **Günlük sunucusu yok:** Uygulama, günlük veya rapor göndermek için bir adrese sahip değildir.
- **Kendiniz oluşturun:** Depoyu çatallayın ve *Uygulamaları oluştur* iş akışını çalıştırın veya bilgisayarınızda (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Kaldırma

> ⚠️ **Uygulamayı Sıfırla** ve **Kaldır** geri alınamaz: ayarlarınızı, son projeler listesini, proje taslağınızı ve Claude API anahtarınızı silerler (proje dosyalarınız kaydettiğiniz yerde kalır). **Kaydettiğiniz dosyalar kalır** aşağıda kutuyu işaretlemediğiniz sürece.

**Uygulamadan:** Ayarlar → **Tehlike Bölgesi** (koyu kırmızı, açılana kadar katlanmış). Bir düğmeye 3 kez basın, ardından uygulama bir kez daha sorar ve nelerin gideceğini, nelerin kalacağını tam olarak gösterir; Evet demediğiniz sürece hiçbir şey olmaz.

- **Uygulamayı Sıfırla** `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır** `Settings` ve `bin` klasörlerini, kısayollarınızı ve Windows ile birlikte başlatmayı (Linux: oturum açmada) kaldırır, ardından size
  .exe dosyasının nerede olduğunu söyler (o da yalnızca uygulamanın klasörünün içinde oturuyorsa silinir; aksi takdirde kendiniz silin).
  **Dışa aktarımlar ve seslendirmeler kalır**, **Ayrıca kayıtlı dosyalarımı sil (N dosya, X MB)** kutusunu işaretlemediğiniz sürece (başlangıçta işaretli değil). Kendi seçtiğiniz bir klasör her zaman kalır. Uygulamanın klasörü yalnızca içinde hiçbir şey kalmadığında gider.

**Elle:**

**Windows:** Kapatın (tepsiden de) ve `aGoldenEditor.exe` dosyasını nereye koyduysanız silin, ardından `C:\Users\<you>\aGolden\aGoldenEditor`
(içindeki `Files` klasörü kaydettiklerinizi tutar: isterseniz saklayın). *Windows ile birlikte başlatmayı* etkinleştirdiyseniz, önce kapatın. *Alın* ile elde ettiğiniz araçlar `%LOCALAPPDATA%\aGolden tools` içinde bulunur (diğer aGolden uygulamaları da bunları kullanır: hiçbirinin ihtiyacı yoksa yalnızca o zaman silin).

**Linux:** Kapatın (tepsiden de) ve `aGoldenEditor.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenEditor`. *Oturum açtığımda başlatmayı* etkinleştirdiyseniz,
önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtar zincirinizde saklanan bir anahtar, masaüstünüzün anahtar zinciri uygulamasıyla silene kadar orada kalır. Araçlar `~/.local/share/aGolden tools` içinde bulunur.

## Ne değişti

[CHANGELOG.md](CHANGELOG.md) bölümüne bakın.

## Lisans

MIT, [LICENSE](LICENSE) bölümüne bakın. Kullandığı ücretsiz araçların kendi lisansları vardır (yukarıya bakın). Garantisi olmaksızın, olduğu gibi sağlanan bir hobi projesi.
