# BalticWay — Web Sitesi

Vilnius / Litvanya merkezli; Bolt & Uber taksi kiralama, leasing, rent a car, havalimanı karşılama ve turlar,
Litvanya oturum kartı, Avrupa'da çalışma izni ve Code 95 hizmetleri için tek sayfalık, modern ve mobil uyumlu site.

Saf HTML + CSS + JS — derleme gerektirmez. `index.html` dosyasını tarayıcıda açmanız yeterli.

## Yayına almadan önce düzenlenecekler

| Ne | Nerede |
|---|---|
| Şirket adı ("BalticWay") ve logo harfi | `index.html` (logo, `<title>`, footer) |
| WhatsApp numarası | `assets/main.js` → `WHATSAPP_NUMBER`, `index.html` → `wa.me/...` linkleri |
| Telefon, e-posta, adres | `index.html` → `#contact` bölümü |
| Fiyatlar (€180 / €220 / €29 — **örnek değerler**) | `index.html` → `.plan__price` ve hero kartı |
| İngilizce metinler | `assets/i18n.js` |

## Yeni dil eklemek (ör. Litvanca, Rusça)
`assets/i18n.js` içine aynı anahtarlarla `lt: {...}` / `ru: {...}` ekleyin ve `index.html`'deki
`.lang` grubuna `<button class="lang__btn" data-lang="lt">LT</button>` butonu ekleyin.

## Yayınlama
Klasörü Netlify, Vercel, Cloudflare Pages veya GitHub Pages'e olduğu gibi yükleyebilirsiniz.
İletişim formu bilgileri sunucuya göndermez; mesajı hazırlayıp WhatsApp'ta açar.
