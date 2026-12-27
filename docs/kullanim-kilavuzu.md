# Starlit DeskDownloader kullanıcı kılavuzu

Starlit DeskDownloader, doğrudan dosya bağlantılarını ve desteklenen videoları bilgisayarına kaydeder. Chrome eklentisi bir sekmeyi veya bağlantıyı uygulamaya gönderir.

## Masaüstü uygulamasını kur

[Son sürümün indirme sayfasını aç](https://github.com/wiski-i/Starlit-DeskDownloader/releases/latest) ve işletim sistemine uygun paketi seç. GitHub’ın oluşturduğu **Source code** arşivleri geliştiriciler içindir.

| Sistem | Paket | Kurulum |
| --- | --- | --- |
| Windows 10/11 x64 | Setup EXE | Önce çalışan sürümü bildirim alanından **Çıkış** ile kapat. Kurulumu tamamlayıp Başlat menüsünden **Starlit DeskDownloader** uygulamasını aç. |
| Apple Silicon Mac | macos-arm64.dmg | Uygulamayı Applications klasörüne sürükle ve oradan aç. |
| Intel Mac | macos-x64.dmg | Uygulamayı Applications klasörüne sürükle ve oradan aç. |

Windows paketi imzasızdır. macOS paketlerinde yerel imza bulunur. Apple Developer ID imzası ve noter onayı yoktur. macOS’ta tarayıcı adresini kısayolla okumak için Otomasyon izni istenebilir.

Pencerenin altındaki **Kayıt klasörü** dosyaların nereye ineceğini gösterir. Konumu değiştirmek için **Değiştir** düğmesine bas.

## Chrome eklentisini kur

1. Uygulamada **Eklentiyi kur → Chrome’u aç** seçeneğini kullan. Uygulama Chrome bağlantısını kaydeder, eklenti klasörünün yolunu kopyalar ve Chrome’un uzantılar sayfasını açar.
2. `chrome://extensions/` sayfasında **Geliştirici modu** seçeneğini aç ve **Paketlenmemiş öğe yükle** düğmesine bas.
3. Kopyalanan yolu klasör seçicisine yapıştır. macOS’ta **⌘⇧G** ile yol alanını açabilirsin. Klasörü seç ve **Starlit DeskDownloader** kartını kontrol et.
4. Chrome’un **Uzantılar** menüsünden eklentiyi araç çubuğuna sabitle. Seçtiğin klasörü silme.

**Ayrı ZIP kullanıyorsan** sürüm sayfasındaki **Chrome eklentisi** dosyasını kalıcı bir klasöre çıkar. İkinci adımda ZIP’ten çıkan ve doğrudan `manifest.json` içeren klasörü seç. Windows kurulumu Chrome bağlantısını hazırlar. Mac’te uygulama içinden **Eklentiyi kur** seçeneğini veya DMG içindeki `register-browser-macos.command` dosyasını kullan. Uygulamayı taşırsan bağlantıyı yeniden kaydet.

**0.2.1’den geçiyorsan** eski “Hızlı İndir” kartı aynı eklenti kimliğini kullanır. Yeni ZIP’i eski klasöre çıkarıp kartta **Yeniden yükle** düğmesine bas. Uygulamayla gelen klasöre geçmek istersen önce eski kartı kaldır, ardından yukarıdaki adımları uygula.

## İlk indirmeyi yap

| Yöntem | Yapacağın işlem | Kullanılan biçim ve kalite |
| --- | --- | --- |
| Masaüstü | Bir bağlantıyı **İndirme bağlantısı** alanına yapıştır ve **İndir**’e bas. | Masaüstünde seçtiğin ayar |
| Hızlı kısayol | Uygulama açıkken Chrome’da ilgili sekmeye geç ve **Ctrl+Shift+F9**’a bas. | Masaüstünde seçtiğin ayar |
| Chrome paneli | Eklentiyi aç, gösterilen adresi kontrol et, **Biçim** ve **Kalite** seçip **Bu sekmeyi gönder**’e bas. | Yalnızca bu indirme için seçtiğin ayar |
| Chrome sağ tık | Bir web bağlantısına sağ tıkla ve **Starlit DeskDownloader ile indir**’i seç. | Masaüstünde seçtiğin ayar |

Örneğin masaüstünde **MP4 · 1080p’ye kadar** seçiliyken klavye kısayolu bu ayarı kullanır. Bir videonun sesini almak istediğinde Chrome panelinden **MP3 · 320 kbps** seçebilirsin. Sonraki kısayol yine masaüstündeki MP4 ayarıyla çalışır.

İlerlemeyi masaüstü penceresinde görürsün. Bir sayfada birden fazla uygun video varsa uygulamada **Bir video seç** listesi açılır. İndirme tamamlanınca **Dosyayı göster** dosyayı Windows Gezgini’nde veya Finder’da seçer. Bir indirme devam ederken tamamlanmasını bekleyebilir veya **İptal et**’i kullanabilirsin.

Pencereyi kapatınca uygulama saatin yanındaki bildirim alanında çalışmaya devam eder. Simgeye tıklayarak pencereyi geri açabilir, simgeye sağ tıklayıp **Çıkış**’ı seçerek uygulamayı kapatabilirsin. Kısayolu **Ayarlar → Klavye kısayolu** bölümünden değiştirebilirsin.

## Biçim ve kaliteyi seç

| İstediğin çıktı | Seçim |
| --- | --- |
| Dosyayı olduğu gibi kaydetmek | **Orijinal**. Doğrudan dosyalar aynı şekilde kaydedilir. Video sayfalarında bir akış kalitesine öncelik verebilirsin. |
| Video | **MP4, MKV, WebM, MOV**. Kalite listesindeki çözünürlük üst sınırdır. Kaynak daha düşük çözünürlükteyse büyütülmez. |
| Sıkıştırılmış ses | **MP3, M4A, Opus, AAC, Ogg Vorbis**. Kalite seçimi çıktı bit hızını belirler. |
| WAV veya FLAC | **WAV**’da PCM bit derinliğini, **FLAC**’ta kayıpsız sıkıştırma seviyesini seçersin. |
| Eski oynatıcı ve cihazlar | **AVI, 3GP, FLV**. Bu biçimlerin kendi çözünürlük seçenekleri vardır. |

ZIP veya PDF gibi doğrudan dosyalar, panelde bir ses ya da video biçimi seçili olsa da kendi biçimlerini korur.

## Güncelle veya kaldır

- Windows’ta güncellemek için bildirim alanından **Çıkış**’ı seç ve yeni Setup dosyasını çalıştır. İndirme klasörün ve uygulama tercihlerin korunur.
- Uygulamayla gelen eklentiyi güncellemek için **Eklentiyi kur** düğmesine tekrar bas. Ayrı ZIP kullanıyorsan yeni dosyaları aynı klasöre çıkar. Chrome’da **Starlit DeskDownloader → Yeniden yükle**’yi seç.
- Kaldırmak için Windows 11’de **Ayarlar → Uygulamalar → Yüklü uygulamalar**, Windows 10’da **Ayarlar → Uygulamalar → Uygulamalar ve özellikler** bölümünden **Starlit DeskDownloader** uygulamasını kaldırabilirsin. Chrome eklentisini kaldırmak için `chrome://extensions` sayfasında eklenti kartındaki **Kaldır** düğmesini kullan.

## Sorun gider

| Belirti | Ne yapabilirsin? |
| --- | --- |
| **Manifest bulunamadı** | ZIP’i çıkar ve içinde doğrudan `manifest.json` bulunan klasörü seç. |
| **Bu sekme gönderilemiyor** | `chrome://extensions` veya yeni sekme yerine bir HTTP veya HTTPS web sayfası aç ve eklentiyi orada kullan. |
| **Starlit DeskDownloader bağlantısı kurulamadı** | Masaüstü uygulamasını açabildiğini kontrol et. Uygulamadan **Eklentiyi kur** düğmesine basıp bağlantıyı yenile ve eklentinin etkin olduğunu kontrol et. |
| **Chrome panelinde Biçim ve Kalite yok** | Masaüstü uygulamasını ve eklentiyi aynı sürüme güncelle. Uygulamadan **Eklentiyi kur** düğmesine basıp Chrome’daki kartı yeniden yükle. |
| **Kısayol çalışmıyor** | Uygulamanın bildirim alanında çalıştığını ve Chrome’un önde olduğunu kontrol et. Adres yine alınamıyorsa bağlantıyı masaüstü uygulamasına yapıştır. |
| **İndirme tamamlanamadı** | Bağlantıyı ve kayıt klasörünü kontrol et. Genel bir web sayfası desteklenmiyorsa doğrudan dosya bağlantısını dene. |
