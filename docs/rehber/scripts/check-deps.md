# `scripts/check-deps.mjs`

Faz 30 (F30-01). `npm run dev`'in `predev` adımı. `package.json`'daki her doğrudan bağımlılık için
`node_modules/<ad>/package.json` var mı ve sürümü `package-lock.json`'daki ile aynı mı bakar. Uymayan varsa listeyi
yazar ve 1 ile çıkar; Vite başlamaz.

Neden: Faz 29.1 `qrcode-generator`'ı ekledi; kapılar temiz kurulumlu ortamda geçti, ama yerel ana çalışma ağacında
`npm install` hiç koşmadı. Vite paylaş ve "Telefonda aç" açılınca `Failed to resolve import "qrcode-generator"` verdi.
Aynı sınıf Faz 20'de de görüldü (eksik Playwright paketleri).

Çözüm mesajı: `npm install` (Vite açıkken `npm ci` Windows'ta `EPERM` verir), sonra `npm run dev`. Süre ~1 sn.
Yalnızca doğrudan bağımlılıklar denetlenir; platforma özel isteğe bağlı alt paketler kapsam dışı.
