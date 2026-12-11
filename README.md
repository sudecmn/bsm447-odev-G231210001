# EuroCep – Euro Tabanlı Döviz Çevirici

BSM447 Mobil Uygulama Geliştirme · 2026–2027 Güz · Dönem Ödevi

| Bilgi | Değer |
| --- | --- |
| Öğrenci no | G231210001 |
| Ad Soyad | Sude Naz Çimen |
| Konu | K29 · Döviz Çevirici (Frankfurter, ECB kurları) |
| Varyant | c · Euro tabanlı (`https://api.frankfurter.dev/v1/latest?base=EUR`) |
| Ek kural | 3 · Kayıt sayısı ve "Sonuç bulunamadı" |
| Kalıcı veri yöntemi | AsyncStorage (`@react-native-async-storage/async-storage`) |
| APK | [EAS Build bağlantısı](https://expo.dev/accounts/sude13/projects/bsm447-odev-G231210001/builds/470452f2-2631-4e4c-9104-350f29b68e39) |
| Ekran kaydı | https://drive.google.com/file/d/15faZ7AGf1UidjQLvc9T1AlTJT7P8VpRI/view?usp=sharing

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
| --- | --- | --- |
| <img src="docs/screenshots/liste.png" width="250"> | <img src="docs/screenshots/detay.png" width="250"> | <img src="docs/screenshots/kaydedilenler.png" width="250"> |

## Özellikler

- **Liste:** Frankfurter API'den Euro tabanlı kurlar uygulama çalışırken çekilir; `rates` nesnesi `Object.entries` ile diziye çevrilip `FlatList` ile gösterilir (anahtar: para birimi kodu).
- **Miktar kutusu:** Yazılan Euro tutarı tüm satırlarda anında çevrilir (iki ondalık basamak, virgül desteği).
- **Arama:** Para birimi koduna göre, büyük/küçük harfe duyarsız.
- **Ek kural 3:** Listenin üstünde aramayla güncellenen "N kayıt"; sonuç yoksa "Sonuç bulunamadı".
- **Detay:** Seçilen kurla 1, 10, 100 ve 1000 EUR'nun karşılığı ve kurun tarihi; "Kaydet / Kaydedilenlerden çıkar" düğmesi.
- **Kaydedilenler:** AsyncStorage'da saklanır; uygulama kapatılıp açılınca yerinde durur.
- **Navigasyon:** React Navigation; Liste ve Kaydedilenler alt sekmelerde (Bottom Tab), Detay bunların üstünde Stack ile açılır ve veriyi `route.params` ile alır.

## Proje yapısı

    src/
      components/   RateRow, SearchBar, AmountInput
      navigation/   AppNavigator (Stack + Bottom Tab)
      screens/      RateListScreen, RateDetailScreen, SavedScreen
      services/     rateService (API isteği)
      storage/      savedRatesStorage (AsyncStorage)
      utils/        currency (bayrak, tutar), date (tarih biçimi)

## Çalıştırma

    npm install
    npx expo start

Telefonda Expo Go ile QR kodu okutun. Aynı ağda değilseniz: `npx expo start --tunnel`.

APK: `eas build -p android --profile preview`