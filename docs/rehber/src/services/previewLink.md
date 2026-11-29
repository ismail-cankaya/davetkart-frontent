# `src/services/previewLink.ts`

Faz 29.4 (K328). `create(id)` → `{ url, expiresAt }`; `open(id, search)` → `Invitation`. Misafir servisini
(`publicInvitation.ts`) içe aktarmaz: o modül paylaşılırsa misafir sayfasından ayrı parçaya düşer ve misafir paketi
büyür (K237); yük biçimi aynı, küçük ayrıştırma burada tekrarlanır.

## Bağlantının adresi (Faz 30, F30-02)

Backend bağlantıyı `davetkart.frontend.url` (`FRONTEND_URL`, yerelde varsayılan `http://localhost:3000`) ile kurar.
İmza göreli olduğundan (`CreatePreviewLinkAction`) adres imzanın parçası değildir. `create(id, origin)` bağlantının yolunu
ve sorgusunu `origin`'e taşır (`onOrigin`); varsayılan `window.location.origin`. Canlıda iki adres aynıdır; yerelde QR,
sayfa hangi adresle açıldıysa onu taşır (ör. `http://192.168.1.29:3000`). `verify:endpoints` iki ucu ve taşımayı sınar.
