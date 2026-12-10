# denizcanozcan.com

Denizcan Özcan'ın kişisel web sitesi. GitHub Pages üzerinde yayınlanan statik bir sitedir: sunucu tarafı kod, veritabanı veya form yoktur.

Sayfalar **Jekyll** ile üretilir. Jekyll, GitHub Pages'in yerleşik şablon aracıdır: depoya gönderilen dosyalardan HTML sayfalarını GitHub kendisi derler. Ek bir sunucu, eklenti veya dış kaynak kullanılmaz.

## Yapı

```
_config.yml              Site ayarları (başlık, adres, proje sayfalarının ortak değerleri)
_layouts/
  default.html           Tüm sayfaların iskeleti: <head>, üst menü, alt bilgi
  sayfa.html             Başlık bandı olan alt sayfalar (Projeler, Hobiler, CV ...)
  proje.html             Proje detay sayfası şablonu
_includes/
  head.html              <head> içeriği (CSP, meta etiketleri, CSS/JS bağlantıları)
  header.html            Üst menü
  footer.html            Alt bilgi
  sayfa-basi.html        Alt sayfalardaki yol + başlık + açıklama bandı
  proje-karti.html       Projeler listesindeki kart
  rapor.html             Rapor listesindeki tek satır
  gorsel.html            Boyutları otomatik eklenen <img>
  harita-*.svg           Seyahat sayfasındaki haritalar
_data/
  menu.yml               Üst menüdeki bağlantılar (TR ve EN)
  i18n.yml               Şablonlardaki sabit yazıların Türkçe/İngilizce karşılıkları
  kategoriler.yml        Projeler sayfasındaki filtre düğmeleri
  ulkeler.yml            Seyahat sayfasındaki ülkeler ve İngilizce adları
  cv.yml                 CV sayfasındaki PDF kartları
  gorseller.yml          Proje görsellerinin genişlik/yükseklik bilgisi
_projeler/               Her proje için tek bir dosya (veriler + Türkçe metin)
_projects/               Projelerin İngilizce metinleri (dosya adları _projeler/ ile aynı)
en/                      İngilizce sayfalar
index.html, projeler/, hobiler/, cv/, 404.html   Sayfaların kendisi
assets/                  CSS, JS, yazı tipleri, görseller ve PDF'ler (olduğu gibi yayınlanır)
```

Klasör adı `_` ile başlayan dosyalar doğrudan yayınlanmaz; Jekyll onları sayfaları üretmek için kullanır.

## Sık yapılan işler

**Menüye bağlantı eklemek:** `_data/menu.yml` dosyasına bir satır ekleyin. Tüm sayfalarda güncellenir.

**Yeni proje eklemek:**
1. Görselleri `assets/img/projeler/` klasörüne, PDF'leri `assets/docs/raporlar/<proje-adı>/` klasörüne koyun.
2. Görsellerin boyutlarını `_data/gorseller.yml` dosyasına ekleyin.
3. `_projeler/` içindeki bir dosyayı kopyalayıp `_projeler/<proje-adı>.html` olarak kaydedin, üstteki bilgileri ve alttaki metni değiştirin.
4. `sira` değeriyle listedeki yerini belirleyin (1 = en yeni). Diğer projelerin `sira` değerlerini kaydırın.
5. İngilizce metin için `_projects/<proje-adı>.html` dosyasını ekleyin (aşağıdaki "Dil desteği" bölümüne bakın). Site haritası otomatik güncellenir.

Projeler sayfasındaki kart, sayfadaki "daha yeni / daha eski" bağlantıları ve proje sayfası bu dosyadan otomatik oluşur.

## Dil desteği (Türkçe / İngilizce)

Site iki dillidir. Türkçe sayfalar kök adreslerde (`/`, `/projeler/` ...), İngilizceleri `/en/` altındadır (`/en/`, `/en/projects/`, `/en/hobbies/`, `/en/cv/`). Üst menüdeki **TR | EN** düğmesi, açık olan sayfanın diğer dildeki karşılığına giden düz bir bağlantıdır: JavaScript, çerez, çeviri servisi veya dış istek yoktur. Sayfalarda `hreflang` etiketleri ve iki dilli site haritası otomatik üretilir.

- **Sabit yazılar** (menü, düğmeler, "İndir", "Rolüm" ...): `_data/i18n.yml`, `_data/menu.yml`, `_data/kategoriler.yml`.
- **Sayfalar:** Türkçe sayfa ile İngilizce karşılığı front matter'daki aynı `ref` değeriyle eşleşir (örn. `cv/index.html` ve `en/cv/index.html` ikisinde de `ref: cv`).
- **Projeler:** İngilizce metin `_projects/<proje-adı>.html` dosyasındadır; dosya adı Türkçe projeyle (`_projeler/`) aynı olmalıdır. Görseller, PDF'ler, yıl, takım ve sıra Türkçe dosyadan alınır; İngilizce dosyada yalnızca metin, görsel açıklamaları (`gorsel_alt`) ve rapor adları (`rapor_adlari`) bulunur.
- **PDF'ler:** CV ve portfolyo her dilde kendi dilindeki sürümüyle gösterilir (`_data/cv.yml`). Proje raporları yalnızca Türkçedir; İngilizce sayfalarda "Turkish" olarak işaretlenir.
- **Seyahat:** Ülke listesi ve İngilizce adlar `_data/ulkeler.yml` dosyasındadır.

Yeni proje eklerken İngilizce sayfa için `_projects/` içine aynı adla bir dosya da ekleyin. `sitemap.xml` artık otomatik üretildiği için elle düzenlenmez.

## Güvenlik kuralları

- Her sayfada sıkı bir Content Security Policy vardır (`_includes/head.html`): yalnızca bu siteden dosya yüklenir.
- Dış kaynak (CDN, Google Fonts, analiz betiği) eklenmez; satır içi `<script>` ve `style=""` kullanılmaz.
- Yeni dosya eklemeden önce kişisel bilgi (telefon, e-posta, kimlik no) içermediği kontrol edilir.

## Yerelde çalıştırma

Ruby kurulu olmalıdır (Windows için: https://rubyinstaller.org).

```
gem install jekyll webrick
jekyll serve
```

Ardından http://localhost:4000 adresini açın. Dosyaları değiştirdikçe sayfa yeniden üretilir.
