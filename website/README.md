# Pax Global — Web Sitesi (paxglb.com)

Vilnius / Litvanya merkezli; tır şoförlüğü ile Avrupa'da oturum, Code 95, Bolt & Uber taksi kiralama, leasing, rent a car, satılık araçlar,
havalimanı karşılama ve turlar, Litvanya oturum kartı, Avrupa'da çalışma izni ve Code 95 hizmetleri için
modern, mobil uyumlu tek sayfalık site. Öne çıkan hizmet: **tır şoförlüğü ile Avrupa'da oturum ve Code 95**.

Saf HTML + CSS + JS — derleme gerekmez. Bu depo Netlify'a bağlıdır: GitHub'a yapılan her
değişiklik 1 dakika içinde siteye otomatik yansır.

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Sayfanın tüm yazıları (Türkçe) |
| `assets/cars.js` | **Satılık araçlar listesi** |
| `images/` | Araç fotoğrafları |
| `assets/i18n.js` | İngilizce çeviriler |
| `assets/main.js` | WhatsApp numarası (`WHATSAPP_NUMBER`) ve sayfa kodu |
| `assets/styles.css` | Tasarım |
| `assets/logo.png` / `logo-light.png` | Logo (koyu zemin için beyaz yazılı / açık zemin için orijinal renkli, ikisi de şeffaf) |

## Yeni satılık araç eklemek (GitHub sitesinden, program kurmadan)

1. **Fotoğrafları yükleyin:** GitHub'da `images` klasörüne girin → **Add file → Upload files** →
   fotoğrafları sürükleyin → **Commit changes**.
   İpucu: dosya adlarında boşluk ve Türkçe karakter olmasın (ör. `corolla-2021-1.jpg`).
   Fotoğrafları yüklemeden önce küçültün (genişlik ~1600 px, 500 KB altı) — site hızlı açılır.
2. **Aracı listeye ekleyin:** `assets/cars.js` dosyasını açın → sağ üstteki **kalem (✏️)** simgesi →
   bir araç bloğunu `{ ... },` kopyalayıp yapıştırın ve bilgileri değiştirin:

   ```js
   {
     marka: "Toyota",
     model: "Corolla",
     yil: 2021,
     km: 98000,
     yakit: "Hybrid",
     vites: "Otomatik",
     fiyat: 16900,
     durum: "satilik",            // "satilik" | "rezerve" | "satildi"
     etiketler: ["Bolt/Uber uygun"],
     aciklama: "Garantili, tek sahibinden.",
     fotolar: ["images/corolla-2021-1.jpg", "images/corolla-2021-2.jpg"]
   },
   ```
3. **Commit changes** düğmesine basın. Netlify siteyi otomatik günceller.

- Araç satıldıysa: `durum: "satildi"` yapın (kart soluk görünür, WhatsApp butonu kalkar).
- Aracı tamamen kaldırmak için: bloğunu silin.
- `ornek: true` yazan bir ilanın kartında "ÖRNEK" etiketi görünür (deneme ilanları için).

## İletişim

WhatsApp / telefon: **+370 622 83541** — değiştirmek için `assets/main.js` → `WHATSAPP_NUMBER`
ve `index.html` içindeki `37062283541` geçen tüm yerler.

## Henüz örnek olan bilgiler

| Ne | Nerede |
|---|---|
| E-posta (şu an info@paxglb.com — Hostinger'de kurulması gerekiyor), adres | `index.html` → İletişim bölümü ve footer |
| Kiralama fiyatları (€180 / €220 / €29 — **örnek**) | `index.html` → fiyat kartları ve üstteki taksi kartı |
