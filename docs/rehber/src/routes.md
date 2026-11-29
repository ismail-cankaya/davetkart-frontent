# `src/routes.tsx` · `src/App.tsx`

> **Faz:** 19.21 — `FE-02` · **Karar:** K222

## Neden ayrı dosya

Rota tablosu `App.tsx`'te `createBrowserRouter` çağrısının içindeydi; modül yüklenince tarayıcı
geçmişi gerekiyordu. Tablo artık `routes` olarak dışa aktarılıyor: `App.tsx` onu tarayıcı
yönlendiricisine, `verify:render` aynı tabloyu bellek yönlendiricisine veriyor. Test kopya değil,
gerçek tabloyu sınar.

## Hata sınırları (katmanlar)

| Katman | `errorElement` | Sonuç |
|---|---|---|
| Layout rotası | `<RouteError />` | `AppLayout` (başlık/alt bilgi) düşerse tam sayfa |
| Yolsuz iç rota (`appPages`'in ebeveyni) | `<RouteError />` | Sayfa düşerse başlık ve alt bilgi kalır |
| `/create` | `<RouteError scope="editor" />` | Kaydetme durumu notu |
| `/studio/:id?` | `<RouteError scope="editor" />` | Kaydetme durumu notu (Faz 28) |
| Misafir ebeveyni (`/invite/:id`, `/preview/:id`) | `<RouteError scope="guest" />` | Markasız çerçeve, site bağlantısı yok |

Hata en yakın `errorElement`'e çıkar; `/hesap` alt bölümleri de iç rotanın sınırını kullanır.

## Sık hata

Yeni sayfayı `routes`'un en üst düzeyine eklemek: yalnızca `appPages`'e eklenen sayfa iç sınırı alır.
Kendi metni gereken bölge (ör. ödeme) için rotaya `errorElement` + yeni `scope` ekle.

## Bilinmeyen adres (Faz 20, `FE-06`)

En dıştaki `*` → `<Navigate to="/">` kaldırıldı; `appPages`'in son satırı `{ path: '*', element: <NotFoundPage /> }`.
Böylece 404 kartı başlık ve alt bilgiyle çizilir. Ayrıntı: [`pages/NotFoundPage.md`](pages/NotFoundPage.md).

## Misafir ebeveyni (Faz 30, G1)

`/preview/:id` ("telefonda aç", K328) Faz 29.4'te `errorElement`'siz eklenmişti: sayfa çökünce React Router'ın ham
"Unexpected Application Error!" ekranı ve hata iletisi görünüyordu. İki misafir sayfası artık yolsuz bir ebeveynin
altında, tek `<RouteError scope="guest" />` ile. Neden iki ayrı `errorElement` değil: `routes.tsx` ilk yükleme
parçasında, misafir paketi de bütçenin 24 bayt altındaydı (K237). Satır içi ikinci kopya 39 bayt ekleyip bütçeyi
15 bayt aştı; ortak ebeveyn 13 bayt ekliyor (misafir 799 989 / 800 000). `verify:render` iki sayfayı da sınar.
