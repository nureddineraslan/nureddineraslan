(() => {
  // === Ayarlar: kendi WhatsApp numaranızı buraya yazın (ülke koduyla, + ve boşluk olmadan) ===
  const WHATSAPP_NUMBER = "37060000000";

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

  // --- Çoklu dil ---
  const nodes = $$("[data-i18n]");
  const original = new Map(nodes.map(n => [n, n.textContent]));
  const TR_EXTRA = { "ct.err": "Lütfen ad soyad ve telefon bilgisini girin." };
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
  }
  $$(".lang__btn").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (_) {}
  if (saved && saved !== "tr") setLang(saved);

  // --- Plan butonları formdaki hizmeti seçsin ---
  const select = $("#serviceSelect");
  const planMap = { "Taksi Kiralama": 0, "Leasing": 1, "Rent a Car": 2, "Havalimanı Transfer / Tur": 3 };
  $$("[data-plan]").forEach(btn => btn.addEventListener("click", () => {
    const idx = planMap[btn.dataset.plan];
    if (idx !== undefined) select.selectedIndex = idx;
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
      `👤 ${name}`,
      `📞 ${phone}`,
      `🛠 ${service}`,
      data.get("message").trim() && `💬 ${data.get("message").trim()}`
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });
})();
