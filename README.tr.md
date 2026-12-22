<div align="center">

# Instagram Followers Control Panel by Maslyon

[English](README.md) · **Türkçe** · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [中文](README.zh.md) · [Русский](README.ru.md)

![License: MIT](https://img.shields.io/badge/license-MIT-e1306c) ![Version](https://img.shields.io/badge/version-2.0.0-8a3ab9) ![Chrome extension](https://img.shields.io/badge/Chrome-Manifest%20V3-f9a03f) ![Languages](https://img.shields.io/badge/languages-7-1f883d) ![No tracking](https://img.shields.io/badge/tracking-none-555)

</div>

**Instagram'da sizi geri takip etmeyenleri** görmenizi, **sizi kimin takipten çıkardığını** izlemenizi, hayranlarınızı bulmanızı ve güvenle takibi bırakmanızı sağlayan ücretsiz, açık kaynaklı Chrome eklentisi. Verileriniz kimseyle paylaşılmaz.

<p align="center"><a href="https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip"><b>⬇ Eklentiyi indirmek için buraya tıklayın (ZIP)</b></a></p>

<p align="center"><img src="docs/images/panel-overview.png" alt="Instagram Followers Control Panel by Maslyon" width="380"></p>

<sub>Ekran görüntülerinde kurgusal demo hesaplar (`sample_user_001`, ...) kullanılmıştır. Gerçek bir Instagram hesabı gösterilmez.</sub>

## Bir bakışta

- **Geri takip etmeyenler**: takip ettiğiniz ama sizi takip etmeyen hesaplar; arama, filtre ve tek tıkla kopyalama ile
- **Kim takipten çıktı**: her taramayı bir öncekiyle karşılaştırır; kaybedilen takipçileri, yeni takipçileri ve kaybolan hesapları listeler
- **Diğer hesaplar**: kullanıcı adı yazarak başka bir hesabı analiz edin, taramalarını ayrı kaydedin ve bir sonraki taramada değişimi görün
- **Güvenli takibi bırakma**: hesapları tek tek, rastgele aralıklarla bırakır; Instagram engel koyarsa kendiliğinden durur
- **Tasarımdan gizli**: her şey tarayıcınızda kalır; sunucu, izleme ve reklam yok
- **7 dil**: English, Türkçe, Deutsch, Français, Español, 中文, Русский
- **Açık kaynak (MIT)**: derleme adımı ve sıkıştırılmış kod yok, her satırı okuyabilirsiniz

## 2.0 sürümündeki yenilikler

- **Diğer hesapları analiz etme**: kullanıcı adı yazarak veya profil bağlantısı yapıştırarak o hesabı kimlerin geri takip etmediğini, hayranlarını ve değişimlerini görün
- **Her hesaba ayrı geçmiş**: her hesabın taramaları ayrı saklanır; sonraki tarama yeni ve kaybedilen takipçileri gösterir
- **Yeni ana ekran**: kendi hesabınız ve taradığınız diğer hesaplar, son sayılarıyla tek yerde
- **Eksiksiz listeler**: bir sayfadan uzun takip listelerinde artık hesap atlanmaz. Liste tam okunamazsa hiçbir şey kaydedilmez ve panel bunu bildirir
- **Açık mesajlar**: bulunamayan, gizli veya taranamayacak kadar büyük hesaplar için
- **Daha güvenli**: takibi bırakma yalnızca kendi hesabınızda kullanılabilir
- **Dışa aktarma ve tüm verileri silme** artık bütün hesapları kapsar

**1.x sürümünden güncelleme:** dosyaları aynı klasörde değiştirip eklentiyi yenilerseniz kayıtlı taramalarınız korunur. 1.0.3 öncesinde kaydedilen takip listeleri eksik olabilir; bu yüzden ilk karşılaştırma bazı hesapları yanlışlıkla yeni takip edilmiş gösterebilir.

Tam liste: [CHANGELOG](CHANGELOG.md) (İngilizce)

## Kurulum (adım adım)

Eklenti bir klasörden kurulur (Chrome Web Mağazası hesabı gerekmez). Yaklaşık bir dakika sürer.

### 1. Kodu indirin

[**ZIP'i indirmek için buraya tıklayın**](https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip). İsterseniz depo sayfasında **Code**, ardından **Download ZIP** düğmesine de basabilirsiniz. ZIP'i kalıcı tutacağınız bir yere (örneğin Belgeler klasörü) çıkarın.

<p align="center"><img src="docs/images/install-step1.png" alt="Adım 1: GitHub'dan ZIP dosyasını indirme" width="760"></p>

### 2. Chrome uzantılarını açın ve Geliştirici modunu etkinleştirin

Adres çubuğuna `chrome://extensions` yazıp Enter'a basın. Sağ üstten **Geliştirici modu**nu açın.

<p align="center"><img src="docs/images/install-step2.png" alt="Adım 2: chrome://extensions sayfasında Geliştirici modunu açma" width="760"></p>

### 3. Eklenti klasörünü yükleyin

**Paketlenmemiş öğeyi yükle** düğmesine basın ve çıkardığınız klasörü, yani `manifest.json` dosyasının bulunduğu klasörü seçin. Eklenti kartı listede görünür.

<p align="center"><img src="docs/images/install-step3.png" alt="Adım 3: Paketlenmemiş öğeyi yükle düğmesi" width="760"></p>

### 4. Sabitleyin ve Instagram'da paneli açın

instagram.com'u açıp giriş yapın. Yapboz simgesine tıklayın, eklentiyi sabitleyin, ona tıklayıp **Paneli aç** deyin. İlk tarama için **Taramayı başlat** düğmesine basın.

<p align="center"><img src="docs/images/install-step4.png" alt="Adım 4: Eklentiyi sabitleme ve paneli açma" width="760"></p>

Kurulumdan sonra klasörü silmeyin veya taşımayın; Chrome eklentiyi oradan çalıştırır. Diğer Chromium tarayıcılar (Edge, Brave, Opera) aynı şekilde çalışmalıdır, ancak yalnızca Chrome'da test edildi.

### Güncelleme ve kaldırma

Güncellemek için [yeni ZIP'i indirip](https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip) eski klasörün içeriğini değiştirin ve `chrome://extensions` sayfasında eklenti kartındaki yenile düğmesine basın. Kaldırmak için o karttaki **Kaldır** düğmesine basın. Kaldırınca kayıtlı tarama kayıtları da silinir.

## Özellikler

### Taramayı başlatın

Ana ekranda kendi hesabınız ve taradığınız diğer hesaplar görünür. İlk tarama için **Taramayı başlat**, sonrakiler için karttaki **Tara** düğmesine basın. Takip ve takipçi listeleri okunup karşılaştırılır. Tarama sırasında hesabınızda hiçbir şey değişmez.

<p align="center"><img src="docs/images/panel-welcome.png" alt="Kullanıcı adı alanı, kendi hesabınız ve taranan diğer hesaplarla ana ekran" width="340"></p>

### Başka bir hesabı inceleyin

Kullanıcı adını yazıp **Tara** düğmesine basın. Hesap **Diğer hesaplar** altına eklenir ve taramaları ayrı kaydedilir. Yeni ve kaybedilen takipçileri görmek için başka bir gün tekrar tarayın. Herkese açık hesapları ve takip ettiğiniz gizli hesapları tarayabilirsiniz.

<p align="center"><img src="docs/images/panel-account.png" alt="Başka bir hesabın kendi sayıları, grafiği ve değişimleriyle özet ekranı" width="340"></p>

### Özet

Takipçi, takip ve karşılıklı sayıları, zaman grafiği ve önemli rakamlar tek bakışta.

<p align="center"><img src="docs/images/panel-overview.png" alt="Takipçi, takip, karşılıklı sayıları ve zaman grafiğiyle Özet sekmesi" width="340"></p>

### Geri takip etmeyenler

Arama yapın, onaylı, gizli veya profil fotoğrafsız hesaplara göre filtreleyin, ilgilenmediğiniz hesapları **Gizle**, kullanıcı adlarını **Kopyala** ya da takibi bırakmak için hesap seçin. **Hayranlar** sekmesi tersini gösterir: sizi takip eden ama sizin takip etmediğiniz hesaplar.

<p align="center"><img src="docs/images/panel-nonfollowers.png" alt="Arama ve filtreli geri takip etmeyenler listesi" width="340"></p>

### Güvenli takibi bırakma

Hesapları seçip **Takibi bırak** deyin. Hesaplar tek tek, kısa rastgele aralıklarla işlenir. Instagram istek sınırı ya da güvenlik doğrulaması bildirirse işlem kendiliğinden durur ve nedenini söyler.

<p align="center"><img src="docs/images/panel-unfollow.png" alt="Seçili hesapların takibini bırakmadan önce onay penceresi" width="340"></p>

### Taramalar arası değişim

Sizi kimin takipten çıkardığını, yeni takipçilerinizi, takip listenizden kaybolan hesapları ve yeni takip ettiklerinizi görün. Artık bulunamayan hesaplar etiketlenir; çünkü devre dışı bırakılmış, silinmiş olabilir ya da sizi engellemiş olabilir.

<p align="center"><img src="docs/images/panel-changes.png" alt="Değişim sekmesi: takipten çıkanlar, yeni takipçiler, takipten kaybolanlar, yeni takip edilenler" width="340"></p>

### Geçmiş

Her tarama tarihiyle kaydedilir. Grafik ve tablo rakamlarınızın zamanla nasıl değiştiğini gösterir.

<p align="center"><img src="docs/images/panel-history.png" alt="Grafik ve tüm taramaların tablosuyla Geçmiş sekmesi" width="340"></p>

### Araç çubuğu penceresi

Araç çubuğundan hızlı özet ve paneli tek tıkla açan düğme.

<p align="center"><img src="docs/images/popup.png" alt="Son rakamlar ve Paneli aç düğmesiyle araç çubuğu penceresi" width="260"></p>

### Hız profilleri ve ayarlar

**Güvenli**, **Dengeli** (varsayılan) veya **Hızlı** seçin. Gelişmiş süreler tek tek ayarlanabilir.

<p align="center"><img src="docs/images/panel-settings.png" alt="Güvenli, Dengeli ve Hızlı profilleriyle hız ayarları penceresi" width="340"></p>

### 7 dil

Dili panel başlığından ya da ayarlar sayfasından değiştirin. Varsayılan dil İngilizcedir.

<p align="center"><img src="docs/images/panel-language.png" alt="Yedi dilli dil seçici" width="340"></p>

### Ayarlar sayfası

Tarama geçmişinizi JSON olarak dışa aktarın, başka bir bilgisayarda içe aktarın, tek tek taramaları silin ya da her şeyi silin.

<p align="center"><img src="docs/images/settings-page.png" alt="Ayarlar sayfası: hız, dil, geçmiş, dışa ve içe aktarma, gizlilik" width="560"></p>

### Hız profilleri

| Profil | Tarama aralığı | Takip bırakma aralığı | Mola | Tur sınırı |
|---|---|---|---|---|
| Güvenli | 0,6-1,2 sn | 6-10 sn | 8 işlemde bir 90 sn | 60 |
| **Dengeli** (varsayılan) | 0,4-0,9 sn | 4-8 sn | 10 işlemde bir 60 sn | 100 |
| Hızlı | 0,25-0,5 sn | 2,5-5 sn | 15 işlemde bir 45 sn | 150 |

Hızlı profiller Instagram'ın hesabınızı geçici kısıtlama ihtimalini artırır.

## Gizlilik ve güvenlik

- Sunucu yok: eklentinin hiç sunucusu bulunmaz
- Tüm kayıtlar yalnızca cihazınızda, Chrome'un eklenti deposunda kalır
- Analitik, izleme veya reklam kodu yoktur; hiçbir şey yüklenmez
- İnternete çıkan tek istek `instagram.com` adresinedir ve zaten açık olan oturumunuzla yapılır
- Şifreniz istenmez, okunmaz, saklanmaz
- İstenen izinler yalnızca `storage`, `unlimitedStorage` ve `https://www.instagram.com/*` izinleridir
- Sıkıştırılmış veya gizlenmiş kod yok, dışarıdan bir şey yüklenmez, derleme adımı yok

## Sık sorulan sorular

<details>
<summary><b>Güvenli mi? Hesabım banlanabilir mi?</b></summary>

Eklenti yalnızca kendi açık oturumunuzla instagram.com ile konuşur ve istekleri aralıklı yapar. Yine de Instagram kısa sürede çok işlem yapan hesapları kısıtlayabilir; bu yüzden **Dengeli** veya **Güvenli** profili kullanın ve bir günde yüzlerce hesabın takibini bırakmayın. Hiçbir araç sıfır risk vaat edemez.

</details>

<details>
<summary><b>Şifremi istiyor mu?</b></summary>

Hayır. Şifrenizi asla istemez, okumaz ve saklamaz. Zaten giriş yaptığınız Instagram sekmesinin içinde çalışır.

</details>

<details>
<summary><b>Verilerim nerede tutuluyor?</b></summary>

Yalnızca cihazınızdaki tarayıcının eklenti deposunda. Hiçbir sunucuya gönderilmez. Ayarlar'dan dışa aktarabilir veya silebilirsiniz.

</details>

<details>
<summary><b>Ücretsiz mi? Açık kaynak mı?</b></summary>

Evet. MIT lisansıyla ücretsiz ve açık kaynaktır.

</details>

<details>
<summary><b>Neden Chrome Web Mağazası'nda değil?</b></summary>

Neyin çalıştığını tam olarak okuyabilmeniz için kaynak klasörden kurulur. Mağaza sürümü yol haritasında.

</details>

<details>
<summary><b>İlk taramadan sonra neden "Değişim" boş?</b></summary>

Değişim bir taramayı öncekiyle karşılaştırır; bu yüzden en az iki tarama gerekir. Daha sonra tekrar tarayın, listeler dolar.

</details>

<details>
<summary><b>Bir hesapta "Bulunamadı" ne demek?</b></summary>

Instagram o profili artık döndürmüyor. Hesap devre dışı bırakılmış, silinmiş olabilir ya da sizi engellemiş olabilir. Instagram bunları ayırt etmeye izin vermez.

</details>

<details>
<summary><b>Gizli hesaplarla çalışır mı?</b></summary>

Evet. Takip ettiğiniz gizli hesaplar Gizli etiketiyle görünür. Gizli bir hesabın kendisini taramak için onu takip ediyor olmanız gerekir; aksi halde Instagram boş liste döndürür ve hiçbir şey kaydedilmez. Çok büyük hesaplar da taranamaz, çünkü Instagram listelerinin yalnızca küçük bir kısmını gösterir.

</details>

<details>
<summary><b>Tarama ne kadar sürer?</b></summary>

Kaç hesap takip ettiğinize ve hız profiline bağlıdır. İstekler bilerek aralıklı yapıldığı için büyük hesaplarda birkaç dakika sürebilir.

</details>

<details>
<summary><b>Mobilde kullanabilir miyim?</b></summary>

Hayır. Masaüstü Chrome eklentisidir.

</details>

<details>
<summary><b>Edge, Brave veya Firefox'ta çalışır mı?</b></summary>

Chromium tarayıcılarda (Edge, Brave, Opera) çalışması beklenir ama test edilmedi. Firefox henüz desteklenmiyor.

</details>

<details>
<summary><b>Instagram veya Meta ile bağlantılı mı?</b></summary>

Hayır. Bağımsız bir projedir.

</details>

<details>
<summary><b>Çeviri nasıl eklerim ya da düzeltirim?</b></summary>

Çeviriler `lib/lang/` klasöründedir. Mevcut bir dosyayı kopyalayın, metinleri çevirin ve pull request açın. CONTRIBUTING.md dosyasına bakın.

</details>

## Sorun giderme

- **Panel açılmıyor**: Eklentiyi kurduktan veya güncelledikten sonra Instagram sekmesini yenileyin (F5) ve **Paneli aç** düğmesine tekrar tıklayın.
- **Takibi bırakma çalışmıyor veya duruyor**: Instagram oturumu istek sınırına takılmış olabilir. Bir süre bekleyin, **Güvenli** profile geçin ve daha az hesapla tekrar deneyin. Hâlâ başarısızsa issue açın: Instagram web API'sini zaman zaman değiştirir.
- **Tarama boş dönüyor ya da çok küçük görünüyor**: Bu durumda tarama kaydedilmez, geçmişiniz bozulmaz. instagram.com'u yenileyin, giriş yaptığınızı kontrol edin ve tekrar tarayın.
- **Büyük hesaplarda rakamlar yanlış görünüyor**: Daha sonra tekrar tarayın; Instagram ilk denemeyi yavaşlattıysa eksik sonuç atılır.

## Yol haritası fikirleri

- Chrome Web Mağazası'nda yayınlama
- Firefox sürümü
- Tüm geçmişin CSV olarak dışa aktarılması
- "Asla takibi bırakma" korumalı listesi
- Açık tema
- Otomatik testler ve CI
- Daha fazla dil (pull request'ler memnuniyetle karşılanır)

## Katkı

Katkılar memnuniyetle karşılanır: hata bildirimleri, fikirler, çeviriler ve pull request'ler. Önce [CONTRIBUTING.md](CONTRIBUTING.md) dosyasını okuyun. Güvenlik sorunlarını [SECURITY.md](SECURITY.md) dosyasındaki gibi gizli bildirin.

## Lisans

[MIT Lisansı](LICENSE) ile yayımlanmıştır. Telif hakkı (c) 2026 Ibrahim Gökberk Demir (Maslyon). Telif hakkı bildirimi ve lisans metni korunduğu sürece bu yazılımı kullanabilir, kopyalayabilir, değiştirebilir ve dağıtabilirsiniz. Yazılım olduğu gibi, garanti verilmeden sunulur.

## Sorumluluk reddi

Bu proje Instagram veya Meta ile bağlantılı değildir. Kendi hesabınızı ve Instagram'ın size zaten gösterdiği takipçi listelerini kendi tarayıcınızda görüntülemeniz için yazılmıştır. Başkalarının gizliliğine saygı gösterin. Kullanım sorumluluğu size aittir ve Instagram'ın koşullarına uymalısınız.

---

**Geliştirici Maslyon** · [GitHub](https://github.com/Maslyon) · [LinkedIn](https://www.linkedin.com/in/ibrahim-g%C3%B6kberk-demir) · [Instagram](https://www.instagram.com/ibo.boi/)

İşinize yaradıysa depoya bir yıldız vermek en güzel teşekkürdür.

<sub>instagram takipçi, instagram beni kim takipten çıkardı, geri takip etmeyenler, takipten çıkaranlar, takipçi analizi, chrome eklentisi, açık kaynak, gizlilik</sub>
