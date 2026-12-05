# BSM447 Mobil Uygulama Geliştirme - Dönem Ödevi

Bu depo, BSM447 Mobil Uygulama Geliştirme dersi kapsamında React Native ve Expo kullanılarak geliştirilecek Büyücülük Okulu (Okul Çalışanları) mobil uygulamasını içerir.

## Proje Bilgileri

 **Öğrenci No**  B231210056 
 **Konu ve Varyant**  K25 - Büyücülük Okulu / d. Okul çalışanları 
 **Kullanılan API**  `https://hp-api.onrender.com/api/characters/staff` 
 **Ek Kural**  9. Paylaş (Detay ekranından kaydın adını ve kısa özetini paylaşma) 
 **Kalıcı Veri Yöntemi** AsyncStorage (`@react-native-async-storage/async-storage`) 

## Proje Planı ve Mimari
1. **Navigasyon:** React Navigation (Bottom Tab: Liste & Kaydedilenler, Stack: Detay)
2. **Liste Ekranı:** HP-API'den canlı veri çekme (`fetch` + `useEffect`), `FlatList` (`id` anahtarlı), büyük/küçük harfe duyarsız arama, görseli olmayan çalışanlar için baş harf avatarı ve binaya (`house`) göre kart renklendirmesi.
3. **Detay Ekranı:** `route.params` ile aktarılan çalışanın `actor`, `species`, `dateOfBirth`, `patronus` ve tek satırda biçimlendirilmiş `wand` bilgileri (boş alanlar gizli), Kaydet/Çıkar ve Paylaş düğmeleri.
4. **Kaydedilenler Ekranı:** `AsyncStorage` ile saklanan çalışanların listelenmesi ve uygulama yeniden başlatıldığında korunması.

## Uygulama Mimarisi ve Planlanan Özellikler


Uygulama **React Navigation** (Bottom Tab Navigator + Stack Navigator) kullanılarak üç temel ekrandan oluşacak şekilde tasarlanacaktır:

1. **Liste Ekranı (Alt Sekme):**
   - `fetch` ve `useEffect` ile HP-API üzerinden okul çalışanlarının canlı olarak çekilmesi.
   - `FlatList` (`keyExtractor` olarak `id`) ile çalışanların listelenmesi (`name`, `image`, `house`).
   - Üst bölümde büyük/küçük harfe duyarsız anlık arama (`TextInput`).
   - Görseli bulunmayan çalışanlar için adın baş harflerinden oluşan avatar gösterimi.
   - Çalışanın binasına (`house`) göre özel kart renklendirmesi.

2. **Detay Ekranı (Stack):**
   - Seçilen çalışanın verisinin `route.params` üzerinden aktarılması.
   - `actor`, `species`, `dateOfBirth`, `patronus` ve `wand` bilgilerinin gösterilmesi (boş gelen alanların gizlenmesi).
   - Asa (`wand`) bilgisinin ağaç, öz ve uzunluk alanları birleştirilerek tek satırda biçimlendirilmesi.
   - **Kaydet / Kaydedilenlerden Çıkar** düğmesi.
   - **Paylaş Düğmesi (Ek Kural 9):** Çalışanın adı ve kısa özetinin sistem paylaşım menüsüyle paylaşılması.

3. **Kaydedilenler Ekranı (Alt Sekme):**
   - `AsyncStorage` ile saklanan çalışanların listelenmesi.
   - Uygulama tamamen kapatılıp açıldığında kayıtların korunması.

## Teslim Çıktıları *(Geliştirme Tamamlandığında Güncellenecektir)*

- **Ekran Görüntüleri:** *(Liste, Detay ve Kaydedilenler ekranlarından 3 görsel eklenecek)*
- **APK Bağlantısı:** *(Android APK linki eklenecek)*
- **Video Bağlantısı:** *(Üç ekranı gösteren en fazla 1 dakikalık ekran kaydı linki eklenecek)*