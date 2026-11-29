# `src/components/share/LazyQrCode.tsx`

Faz 30 (F30-01). Paylaş penceresi (`ShareDialog`) ve "Telefonda aç" (`PhoneLinkButton`) QR'ı bu bileşenle çizer.

| Durum | Görünen |
|---|---|
| Parça yükleniyor | QR boyutunda yanıp sönen kutu (`Suspense`) |
| Parça yüklendi | `QrCode` (SVG) |
| Parça yüklenemedi | QR yerine `textEditor.share.qrFailed` notu; pencere, bağlantı ve "Bağlantıyı kopyala" çalışır |

Neden kendi hata sınırı var: Faz 29'da QR parçası yüklenemeyince (`qrcode-generator` kurulu değildi) hata rota hata
sınırına çıktı ve panel ya da stüdyo bütünüyle hata sayfasına döndü. Canlıda bir parçanın ilk yükleme hatası
`vite:preloadError` ile sayfayı bir kez yeniler (K223, `utils/preloadRecovery.ts`); ikinci hatada ya da geliştirme
sunucusunda artık yalnızca QR düşer.
