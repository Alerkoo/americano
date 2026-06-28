AMERIKANO OKEY - GITHUB YÜKLEME REHBERİ
=======================================

Bu klasör GitHub Pages için hazırdır.

İÇİNDEKİ DOSYALAR
-----------------
index.html
  Ana sayfa. "Oyuna Başla" butonu içerir.

americano-game/index.html
  Oyunun sayfası.

americano-game/style.css
  Görsel tasarım dosyası.

americano-game/game.js
  Türkçeleştirilmiş başlangıç prototipi:
  - 106 okey taşı
  - 1 insan + 3 bot
  - taş dağıtma
  - taş çekme
  - açık taşı alma
  - taş atma
  - temel bot turları
  - görev kontrolü
  - PWA / çevrimdışı başlangıç altyapısı

americano-game/manifest.json
  Siteyi uygulama gibi hissettirir.

americano-game/service-worker.js
  İlk açılıştan sonra oyunun çevrimdışı yüklenmesine yardımcı olur.

americano-game/icons/
  Ana ekrana ekleme ikonları.

GITHUB'A NASIL YÜKLENİR
-----------------------
1. GitHub'da şu isimle bir repository oluştur:
   yourusername.github.io

2. Bu klasörün içindeki dosyaları repository'nin kök dizinine yükle.
   Önemli: index.html en üstte olmalı, başka klasörün içinde olmamalı.

3. GitHub'da şuraya git:
   Repository Settings -> Pages

4. Şunları seç:
   Source: Deploy from a branch
   Branch: main
   Folder: / root

5. Sonra şu adrese git:
   https://yourusername.github.io/

6. "Oyuna Başla" butonuna tıkla.

IPHONE'DA UYGULAMA GİBİ KULLANIM
--------------------------------
Siteyi Safari'de aç:
Paylaş -> Ana Ekrana Ekle

Böylece oyun uygulama gibi açılır.

GÜNCELLEME YAPINCA ESKİ SÜRÜM GÖRÜNÜRSE
---------------------------------------
Eğer iPhone veya tarayıcı eski sürümü göstermeye devam ederse,
americano-game/service-worker.js dosyasındaki şu satırı değiştir:

const CACHE_NAME = "americano-okey-tr-v2";

örneğin şuna çevir:
const CACHE_NAME = "americano-okey-tr-v3";

Sonra tekrar yükle/commit et.
