# `src/components/share/PhoneLinkButton.tsx`

Faz 29.4 (K328). "Telefonda aç": `POST /invitations/{id}/preview-link` → 24 saatlik imzalı bağlantı → QR kod ve kopyala.
Stüdyonun üst çubuğunda (oturumlu ve kayıtlıysa, ≥ 1024 px) ve hızlı düzenlemenin başlığında. Bağlantı yayınlanmamış
değişiklikleri de gösterir ve taslak davetiyede de çalışır; pencere bunun ve geçerlilik süresinin altını çizer.

Faz 30:

- QR `LazyQrCode` ile (F30-01); parça yüklenemezse bağlantı ve kopyala çalışmaya devam eder.
