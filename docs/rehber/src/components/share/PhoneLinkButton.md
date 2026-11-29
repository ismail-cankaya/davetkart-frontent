# `src/components/share/PhoneLinkButton.tsx`

Faz 29.4 (K328). "Telefonda aç": `POST /invitations/{id}/preview-link` → 24 saatlik imzalı bağlantı → QR kod ve kopyala.
Stüdyonun üst çubuğunda (oturumlu ve kayıtlıysa, ≥ 1024 px) ve hızlı düzenlemenin başlığında. Bağlantı yayınlanmamış
değişiklikleri de gösterir ve taslak davetiyede de çalışır; pencere bunun ve geçerlilik süresinin altını çizer.

Faz 30:

- QR `LazyQrCode` ile (F30-01); parça yüklenemezse bağlantı ve kopyala çalışmaya devam eder.
- Bağlantı sayfanın açıldığı adrese taşınır (F30-02, `previewLinkService.create`): yerelde sunucunun `FRONTEND_URL`'i
  `localhost:3000` olsa da QR, bilgisayarın ağ adresini taşır.
- Sayfa `localhost` / `127.x` / `[::1]` ile açıksa pencerede sarı not (`textEditor.phone.localOnly`): QR yalnızca o
  bilgisayarda açılır; telefondan okutmak için site ağ adresiyle açılmalı. Canlıda görünmez.
