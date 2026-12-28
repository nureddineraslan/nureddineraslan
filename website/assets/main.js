(() => {
  // === Ayarlar: kendi WhatsApp numaranızı buraya yazın (ülke koduyla, + ve boşluk olmadan) ===
  const WHATSAPP_NUMBER = "37069100492";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // --- Yıl ---
  $("#year").textContent = new Date().getFullYear();

  // --- Navbar scroll durumu ---
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // --- Mobil menü ---
  const burger = $("#burger");
  const links = $("#navLinks");
  burger.addEventListener("click", () => {
    burger.classList.toggle("is-open");
    links.classList.toggle("is-open");
  });
  $$("a", links).forEach(a => a.addEventListener("click", () => {
    burger.classList.remove("is-open");
    links.classList.remove("is-open");
  }));

  // --- Görünür olunca animasyon ---
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });

  // --- Kartlarda imleci takip eden ışık ---
  $$(".service").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // --- Satılık araçlar (veri: assets/cars.js) ---
  const carsGrid = $("#carsGrid");
  const carsEmpty = $("#carsEmpty");
  let carFilter = "all";
  const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ESC_MAP[c]);
  const fmtNum = n => Number(n).toLocaleString("de-DE");
  const carName = c => `${c.marka} ${c.model}${c.yil ? ` (${c.yil})` : ""}${c.plaka ? ` · ${c.plaka}` : ""}`;
  const has = v => v !== undefined && v !== null && v !== "";
  const priceText = c => has(c.fiyat)
    ? `€${fmtNum(c.fiyat)}${c.fiyatEtiket ? ` ${t(c.fiyatEtiket)}` : ""}${c.odeme ? ` — ${t(c.odeme)}` : ""}`
    : t("cars.askprice");
  const CAR_PH = '<svg viewBox="0 0 320 120"><path fill="currentColor" d="M20 82c0-10 6-16 18-18l42-8 34-26c8-6 16-8 26-8h70c12 0 20 4 28 12l26 24 34 6c12 2 18 8 18 18v10c0 4-3 6-6 6H26c-4 0-6-2-6-6z"/><circle cx="80" cy="96" r="18" fill="#0b0f1a"/><circle cx="246" cy="96" r="18" fill="#0b0f1a"/></svg>';

  function carCard(c) {
    const i = window.CARS.indexOf(c);
    const photos = c.fotolar || [];
    const st = c.durum || "satilik";
    const media = photos.length
      ? `<img src="${esc(photos[0])}" alt="${esc(carName(c))}" loading="lazy" />`
      : `<span class="car__ph">${CAR_PH}<span>${esc(t("cars.nophoto"))}</span></span>`;
    const waText = `${t("cars.msg")}\n${t("wa.car")} ${carName(c)}\n${t("wa.price")} ${priceText(c)}`;
    const askBtn = st === "satildi" ? "" :
      `<a class="btn btn--primary" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}"><svg class="ico"><use href="#i-wa"/></svg>${esc(t("cars.ask"))}</a>`;
    const tags = (c.etiketler || []).length
      ? `<div class="car__tags">${c.etiketler.map(x => `<span>${esc(x)}</span>`).join("")}</div>` : "";
    return `
      <article class="car${st === "satildi" ? " is-sold" : ""}">
        <button class="car__media" data-car="${i}" ${photos.length ? "" : "disabled"} aria-label="${esc(carName(c))}">
          ${media}
          <span class="car__status car__status--${esc(st)}">${esc(t("cars.st." + st))}</span>
          ${c.ornek ? `<span class="car__sample">${esc(t("cars.sample"))}</span>` : ""}
          ${photos.length > 1 ? `<span class="car__count">${photos.length} ${esc(t("cars.photos"))}</span>` : ""}
        </button>
        <div class="car__body">
          <h3 class="car__title">${esc(c.marka)} ${esc(c.model)} <small>${has(c.yil) ? esc(c.yil) : ""}</small></h3>
          ${c.aciklama ? `<p class="car__desc">${esc(c.aciklama)}</p>` : ""}
          <div class="car__specs">
            ${has(c.km) ? `<span>🛣 ${fmtNum(c.km)} km</span>` : ""}
            ${has(c.yakit) ? `<span>⛽ ${esc(c.yakit)}</span>` : ""}
            ${has(c.vites) ? `<span>⚙️ ${esc(t(c.vites))}</span>` : ""}
            ${has(c.yil) ? `<span>📅 ${esc(c.yil)}</span>` : ""}
          </div>
          ${c.odeme ? `<p class="car__pay">💳 ${esc(t(c.odeme))}</p>` : ""}
          ${tags}
          <div class="car__foot">
            <span class="car__price${has(c.fiyat) ? "" : " car__price--ask"}">${has(c.fiyat) ? `€${fmtNum(c.fiyat)}${c.fiyatEtiket ? ` <small>${esc(t(c.fiyatEtiket))}</small>` : ""}` : esc(t("cars.askprice"))}</span>
            ${askBtn}
          </div>
        </div>
      </article>`;
  }

  function renderCars() {
    const order = { satilik: 0, rezerve: 1, satildi: 2 };
    const list = (window.CARS || []).filter(c => carFilter === "all" || c.durum === carFilter)
      .sort((a, b) => (order[a.durum] ?? 0) - (order[b.durum] ?? 0));
    carsEmpty.hidden = list.length > 0;
    carsGrid.innerHTML = list.map(carCard).join("");
  }

  $$("#carFilters .chip").forEach(chip => chip.addEventListener("click", () => {
    carFilter = chip.dataset.filter;
    $$("#carFilters .chip").forEach(c => c.classList.toggle("is-active", c === chip));
    renderCars();
  }));

  // Fotoğraf galerisi
  const lb = $("#lightbox"), lbImg = $("#lightboxImg"), lbCount = $("#lightboxCount");
  let lbPhotos = [], lbIdx = 0;
  const lbShow = () => {
    lbImg.src = lbPhotos[lbIdx];
    lbCount.textContent = `${lbIdx + 1} / ${lbPhotos.length}`;
    $$(".lightbox__nav", lb).forEach(b => { b.hidden = lbPhotos.length < 2; });
  };
  const lbClose = () => { lb.hidden = true; document.body.style.overflow = ""; };
  const lbStep = d => { lbIdx = (lbIdx + d + lbPhotos.length) % lbPhotos.length; lbShow(); };
  carsGrid.addEventListener("click", e => {
    const m = e.target.closest(".car__media");
    if (!m || m.disabled) return;
    lbPhotos = window.CARS[+m.dataset.car].fotolar;
    lbIdx = 0;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lbShow();
  });
  $(".lightbox__nav--prev").addEventListener("click", () => lbStep(-1));
  $(".lightbox__nav--next").addEventListener("click", () => lbStep(1));
  $(".lightbox__close").addEventListener("click", lbClose);
  lb.addEventListener("click", e => { if (e.target === lb) lbClose(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") lbStep(-1);
    if (e.key === "ArrowRight") lbStep(1);
  });

  // --- Çoklu dil ---
  const nodes = $$("[data-i18n]");
  const original = new Map(nodes.map(n => [n, n.textContent]));
  const TR_EXTRA = {
    "ct.err": "Lütfen ad soyad ve telefon bilgisini girin.",
    "cars.st.satilik": "Satışta",
    "cars.st.rezerve": "Rezerve",
    "cars.st.satildi": "Satıldı",
    "cars.ask": "WhatsApp'tan Sor",
    "cars.sample": "ÖRNEK",
    "cars.photos": "foto",
    "cars.nophoto": "Fotoğraf yakında",
    "cars.msg": "Merhaba, web sitenizdeki şu araçla ilgileniyorum:",
    "cars.askprice": "Fiyat için sorun",
    "vip.msg": "Merhaba, VIP transfer rezervasyonu yapmak istiyorum:",
    "vip.f.flight": "Uçuş no:",
    "vip.f.date": "Tarih / saat:",
    "vip.f.pax": "Yolcu sayısı:",
    "vip.f.dest": "Varış adresi:",
    "tir.msg": "Merhaba, Avrupa'da tır şoförlüğü ve oturum için ön değerlendirme istiyorum:",
    "tir.f.name": "Ad Soyad:",
    "tir.f.lic": "Ehliyet sınıfı (C / CE):",
    "tir.f.exp": "Tır deneyimi (yıl):",
    "tir.f.c95": "Code 95 var mı:",
    "tir.f.country": "Uyruk / bulunduğum ülke:",
    "wa.car": "Araç:",
    "wa.price": "Fiyat:",
    "wa.vehicle": "Araç sınıfı:",
    "wa.name": "Ad Soyad:",
    "wa.phone": "Telefon:",
    "wa.service": "Hizmet:",
    "wa.message": "Mesaj:"
  };
  let lang = "tr";

  const t = key => (lang !== "tr" && window.I18N?.[lang]?.[key]) || TR_EXTRA[key] || key;

  function setLang(next) {
    lang = (next === "tr" || window.I18N?.[next]) ? next : "tr";
    document.documentElement.lang = lang;
    nodes.forEach(n => {
      const val = lang === "tr" ? original.get(n) : window.I18N[lang][n.dataset.i18n];
      if (val) n.textContent = val;
    });
    $$(".lang__btn").forEach(b => b.classList.toggle("is-active", b.dataset.lang === lang));
    try { localStorage.setItem("lang", lang); } catch (_) {}
    renderCars();
  }
  $$(".lang__btn").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (_) {}
  if (saved && saved !== "tr") setLang(saved); else renderCars();

  // --- Plan butonları formdaki hizmeti seçsin ---
  const select = $("#serviceSelect");
  const planMap = { "Taksi Kiralama": 1, "Leasing": 2, "Rent a Car": 3, "Havalimanı Transfer / Tur": 4 };
  $$("[data-plan]").forEach(btn => btn.addEventListener("click", () => {
    const idx = planMap[btn.dataset.plan];
    if (idx !== undefined) select.selectedIndex = idx;
  }));

  // --- Tır şoförlüğü ön başvuru → WhatsApp ---
  $$("[data-tir]").forEach(btn => btn.addEventListener("click", () => {
    const msg = [t("tir.msg"), "", ...["name", "lic", "exp", "c95", "country"].map(k => `${t("tir.f." + k)} `)].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  }));

  // --- VIP transfer rezervasyon butonları → WhatsApp ---
  $$("[data-vip]").forEach(btn => btn.addEventListener("click", () => {
    const msg = [
      t("vip.msg"),
      `${t("wa.vehicle")} ${btn.dataset.vip}`,
      `${t("vip.f.flight")} `,
      `${t("vip.f.date")} `,
      `${t("vip.f.pax")} `,
      `${t("vip.f.dest")} `
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  }));

  // --- İletişim formu → WhatsApp ---
  const form = $("#contactForm");
  const note = $("#formNote");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get("name").trim();
    const phone = data.get("phone").trim();
    form.name.classList.toggle("is-invalid", !name);
    form.phone.classList.toggle("is-invalid", !phone);
    if (!name || !phone) {
      note.textContent = t("ct.err");
      note.classList.add("is-error");
      return;
    }
    note.classList.remove("is-error");
    const service = select.options[select.selectedIndex].textContent;
    const msg = [
      lang === "tr" ? "Merhaba, web sitenizden ulaşıyorum." : "Hello, I'm contacting you from your website.",
      `${t("wa.name")} ${name}`,
      `${t("wa.phone")} ${phone}`,
      `${t("wa.service")} ${service}`,
      data.get("message").trim() && `${t("wa.message")} ${data.get("message").trim()}`
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });
})();
