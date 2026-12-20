/* =====================================================================
   SATILIK ARAÇLAR LİSTESİ
   ---------------------------------------------------------------------
   Yeni araç eklemek için:
     1) Fotoğrafları "images" klasörüne koyun (ör. images/prius-2019-1.jpg)
     2) Aşağıdaki bloklardan birini kopyalayıp bilgileri değiştirin
     3) Kaydedin, GitHub'a yükleyin — Netlify siteyi otomatik günceller

   Alanlar:
     marka, model, yil, km, yakit, vites, fiyat (sadece sayı, € olarak)
     durum   : "satilik" | "rezerve" | "satildi"
     fotolar : ["images/dosya1.jpg", "images/dosya2.jpg"]  (boş bırakılabilir)
     etiketler: ["Bolt/Uber uygun", "Taksi lisanslı"] gibi kısa notlar
     aciklama: kısa açıklama (isteğe bağlı)
     ornek   : true ise kartta "ÖRNEK" yazar — gerçek ilanlarda bu satırı silin

   Bir aracı kaldırmak için bloğunu silin. Satıldıysa durum: "satildi" yapın.
   ===================================================================== */
window.CARS = [
  {
    ornek: true,
    marka: "Toyota",
    model: "Prius+",
    yil: 2018,
    km: 185000,
    yakit: "Hybrid",
    vites: "Otomatik",
    fiyat: 11900,
    durum: "satilik",
    etiketler: ["Bolt/Uber uygun", "7 kişilik"],
    aciklama: "Düzenli bakımlı, taksi olarak kullanıma hazır.",
    fotolar: []
  },
  {
    ornek: true,
    marka: "Škoda",
    model: "Octavia",
    yil: 2020,
    km: 142000,
    yakit: "Benzin + LPG",
    vites: "Otomatik",
    fiyat: 13500,
    durum: "rezerve",
    etiketler: ["Bolt/Uber uygun"],
    aciklama: "Geniş bagaj, düşük yakıt maliyeti.",
    fotolar: []
  },
  {
    ornek: true,
    marka: "Toyota",
    model: "Corolla",
    yil: 2021,
    km: 98000,
    yakit: "Hybrid",
    vites: "Otomatik",
    fiyat: 16900,
    durum: "satilik",
    etiketler: ["Bolt/Uber uygun", "Leasing ile de alınabilir"],
    aciklama: "Garantili, tek sahibinden.",
    fotolar: []
  }
];
