# BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi

React Native ve Expo ile geliştirilmiş, Hogwarts personelini listeleyen mobil uygulama.

## Ödev Bilgileri

| Alan | Değer |
|---|---|
| Ad Soyad | Kagan Turgut Cevik |
| Öğrenci No | B231210056 |
| Github | https://github.com/kagan-cevik/bsm447-odev-b231210056 |
| Konu ve Varyant | K25 Büyücülük Okulu · d) Okul çalışanları |
| API | https://hp-api.onrender.com/api/characters/staff |
| Ek Kural | 9 · Paylaş |
| Kalıcı Veri Yöntemi | AsyncStorage (`@react-native-async-storage/async-storage`) |
| Uygulama Adı | MagiDesk |

## Ekranlar

1. **Liste:** Personel API'den `fetch` + `useEffect` ile çekilir ve `FlatList` ile listelenir (`keyExtractor`: `id`). Üstteki arama kutusu büyük/küçük harfe duyarsız süzer. Kartlar binaya göre renklenir, görseli olmayanlarda baş harf avatarı gösterilir. Veri gelirken yükleniyor göstergesi, hata durumunda "Tekrar dene" düğmesi çıkar.
2. **Detay:** Kayıt `route.params` ile alınır. Oyuncu, tür, doğum tarihi, patronus ve asa (tek satırda) gösterilir, boş alanlar gizlenir. **Kaydet / Kaydedilenlerden çıkar** ve **Paylaş** düğmeleri bu ekrandadır.
3. **Kaydedilenler:** Kaydedilen personel burada listelenir, dokununca Detay açılır. Kayıtlar AsyncStorage'da saklanır, uygulama kapatılıp açılınca yerinde durur.

Düzen: Liste ve Kaydedilenler alt sekmelerde (Bottom Tab Navigator), Detay Stack Navigator ile üstlerinde açılır.

## Ek Kural 9 · Paylaş

Detaydaki "Paylaş" düğmesi, kişinin adını ve kısa bir özetini (oyuncu, bina, patronus, asa) telefonun paylaşım menüsüyle paylaşır (`Share.share`). API'de kayıtlar için bağlantı bulunmadığı için ad ve kısa özet paylaşılır.

## Ekran Görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](screenshots/liste.png) | ![Detay](screenshots/detay.png) | ![Kaydedilenler](screenshots/kaydedilenler.png) |

## Bağlantılar

- **APK:** https://expo.dev/accounts/topti/projects/MagiDesk/builds/709f333b-63e7-43ec-b058-2f69d255638e
- **Ekran kaydı :** https://drive.google.com/file/d/1T8NX8FFky-PmdtNbRbSkmdc4E3xE2SoE/view?usp=sharing

## Notlar

API ücretsiz bir sunucuda çalıştığı için uzun süre kullanılmadıysa ilk yükleme 30 saniyeyi bulabilir;

## Çalıştırma

```bash
cd MagiDesk
npm install
npx expo start
```