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
     ornek   : true ise kartta "ÖRNEK" yazar
     plaka   : isteğe bağlı, WhatsApp mesajında aracı ayırt etmek için
     fiyatEtiket: fiyatın yanına küçük yazı, ör. "peşinat"
     odeme   : ödeme notu, ör. "Kalanı aylık taksitle"
     yil / km / fiyat boş bırakılabilir ("" ) — kartta gösterilmez, fiyat yerine "Fiyat için sorun" yazar

   Bir aracı kaldırmak için bloğunu silin. Satıldıysa durum: "satildi" yapın.
   ===================================================================== */
window.CARS = [
  {
    marka: "Toyota",
    model: "Prius",
    plaka: "OBV 790",
    yil: 2009,
    km: 320000,
    yakit: "Hybrid",
    vites: "Otomatik",
    fiyat: 4500,
    fiyatEtiket: "peşinat",          // fiyatın yanına küçük yazı (isteğe bağlı)
    odeme: "Kalanı aylık taksitle",  // ödeme notu (isteğe bağlı)
    durum: "satilik",
    etiketler: ["Bolt/Uber uygun", "Taksitle ödeme"],
    aciklama: "Siyah, LED gündüz farlı, sis farlı.",
    fotolar: ["images/prius-obv790-1.jpg"]
  },
  {
    marka: "Toyota",
    model: "Prius",
    yil: 2013,
    km: 310000,
    yakit: "Hybrid",
    vites: "Otomatik",
    fiyat: 7500,
    durum: "satildi",
    etiketler: ["Bolt/Uber uygun"],
    aciklama: "Siyah, açık renk deri döşeme, alaşım jant.",
    fotolar: ["images/prius-balticway-1.jpg"]
  },
  {
    marka: "Toyota",
    model: "Prius",
    yil: 2013,
    km: 280000,
    yakit: "Hybrid",
    vites: "Otomatik",
    fiyat: 6900,
    durum: "rezerve",
    etiketler: ["Bolt/Uber uygun"],
    aciklama: "Beyaz.",
    fotolar: []   // fotoğraf gelince: ["images/prius-beyaz-1.jpg"]
  }
];
