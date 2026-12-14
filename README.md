
# KurCep - Döviz Çevirici

## Öğrenci Bilgileri

- Ad Soyad: Osman Oğuzhan Kırık
- Öğrenci No: B231210372
- Ders: BSM447 Mobil Uygulama Geliştirme
- Konu: K29 - Döviz Çevirici
- Varyant: a - TL tabanlı
- Ek Kural: 4 - Silerken onay

## Proje Hakkında

KurCep, Türk lirası cinsinden girilen miktarı güncel döviz
kurlarına göre diğer para birimlerine dönüştüren bir mobil
uygulamadır.

Döviz kurları Frankfurter API üzerinden alınmaktadır.

## Uygulama Özellikleri

- Güncel döviz kurlarının listelenmesi
- Para birimi koduna göre arama
- Anlık döviz hesaplama
- İki ondalık basamaklı sonuç gösterimi
- 1, 10, 100 ve 1000 TL için örnek dönüşümler
- Kur tarihinin gösterilmesi
- Dövizleri kaydetme ve silme
- Silme işleminden önce kullanıcı onayı
- Yükleniyor ve hata ekranları
- Kalıcı kayıt sistemi

## Kullanılan Teknolojiler

- React Native
- Expo
- JavaScript
- React Navigation
- AsyncStorage
- Frankfurter API
- EAS Build

## API Adresi

https://api.frankfurter.dev/v1/latest?base=TRY

## Kalıcı Veri Yöntemi

Kaydedilen dövizler AsyncStorage kullanılarak cihazın
yerel depolama alanında saklanmaktadır. Uygulama
kapatılıp tekrar açıldığında kayıtlar korunmaktadır.

## Ek Kural

Kaydedilen bir döviz silinmeden önce Alert bileşeni
ile kullanıcıdan onay alınmaktadır. Kullanıcı vazgeçerse
silme işlemi gerçekleştirilmez.

## Kurulum ve Çalıştırma

```bash
npm install
npx expo start
```

## Ekran Görüntüleri

| Döviz Kurları | Döviz Detayı | Kaydedilenler |
|---|---|---|
| ![Liste](screenshots/liste.png) | ![Detay](screenshots/detay.png) | ![Kaydedilenler](screenshots/kaydedilenler.png) |

## APK Dosyası

[KurCep v1.0.0 APK İndir](https://github.com/Quitx5454/bsm447-odev-B231210372/releases/download/v1.0.0/KurCep.apk)

## Tanıtım Videosu

[24 saniyelik uygulama ekran kaydı](https://github.com/Quitx5454/bsm447-odev-B231210372/releases/download/v1.0.0/KurCep-Demo.mp4)

## Proje Kontrolü

Expo Doctor: 20/20 kontrol başarılı.

Proje 10 farklı günde yapılan GitHub commit'leri
ile geliştirilmiştir.
