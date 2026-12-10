# denizcanozcan.com

Denizcan Özcan'ın kişisel web sitesi. GitHub Pages üzerinde yayınlanan statik bir sitedir: sunucu tarafı kod, veritabanı veya form yoktur.

## Yapı

```
index.html              Ana sayfa
projeler/               Proje listesi ve her proje için bir klasör
hobiler/                Hobiler ve seyahat haritası
cv/                     CV ve portfolyo PDF'leri
404.html                Bulunamayan sayfalar
assets/css/main.css     Tüm sayfaların ortak stili (renkler :root değişkenlerinde)
assets/css/fonts.css    Siteden sunulan yazı tipleri (Inter, Sora)
assets/js/main.js       Menü, filtreler, galeri ve kaydırma animasyonu
assets/img/, assets/docs/  Görseller, raporlar ve PDF'ler
```

## Güvenlik kuralları

- Her sayfada sıkı bir Content Security Policy vardır: yalnızca bu siteden dosya yüklenir.
- Dış kaynak (CDN, Google Fonts, analiz betiği) eklenmez; satır içi `<script>` ve `style=""` kullanılmaz.
- Yeni dosya eklemeden önce kişisel bilgi (telefon, e-posta, kimlik no) içermediği kontrol edilir.

## Yerelde çalıştırma

```
python3 -m http.server 8000
```

Ardından http://localhost:8000 adresini açın.
