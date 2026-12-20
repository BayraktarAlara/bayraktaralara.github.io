/* =========================================================
   BACK TO BLUE — TAM KAPSAMLI SCRIPT.JS (AÇIKLAMALI AĞIR METAL VERİLERİ)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initMobileMenu();
  initRevealAnimations();
  initOceanCanvas();
  initClaritySlider();
  initInteractiveMap();
  initQuiz();
  initPillars();
  initNewsCarousel();
  initStakeholdersAndEvents();
  initSurveyRing();
  initFooterAndShareActions();
});

function initScrollProgress() {
  const bar = document.getElementById("scrollWaterBar");
  const header = document.getElementById("siteHeader");
  if (!bar) return;

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    if (header) header.classList.toggle("is-scrolled", scrollTop > 40);
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mobileNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    nav.hidden = isExpanded;
    toggle.classList.toggle("is-open", !isExpanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.hidden = true;
      toggle.classList.remove("is-open");
    });
  });
}

function initRevealAnimations() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => observer.observe(el));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add("is-show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove("is-show");
    toast.hidden = true;
  }, 2800);
}

function initOceanCanvas() {
  let canvas = document.getElementById("oceanCanvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = "oceanCanvas";
    document.body.appendChild(canvas);
  }

  Object.assign(canvas.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100vw",
    height: "100vh",
    pointerEvents: "none",
    zIndex: "9999"
  });

  const ctx = canvas.getContext("2d");
  let w, h, ripples = [], droplets = [], lastSpawn = 0;

  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  function spawnRippleAndDrops(x, y, isClick = false) {
    if (window.scrollY > window.innerHeight) return;
    ripples.push({ x, y, r: isClick ? 8 : 5, speed: isClick ? 3.2 : 2.2, alpha: isClick ? 0.9 : 0.7, decay: isClick ? 0.014 : 0.018 });
    const count = isClick ? 10 : 3;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = isClick ? 1.5 + Math.random() * 2.5 : 0.7 + Math.random() * 1.5;
      droplets.push({ x, y, vx: Math.cos(angle) * spd, vy: Math.sin(angle) * spd - (isClick ? 1.0 : 0.3), size: isClick ? 2.5 + Math.random() * 3.5 : 2 + Math.random() * 2.5, alpha: 0.9, decay: 0.016 + Math.random() * 0.01 });
    }
  }

  window.addEventListener("mousemove", (e) => {
    const now = performance.now();
    if (now - lastSpawn > 25) { lastSpawn = now; spawnRippleAndDrops(e.clientX, e.clientY, false); }
  });
  window.addEventListener("click", (e) => spawnRippleAndDrops(e.clientX, e.clientY, true));

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(56, 189, 248, ${rp.alpha})`; ctx.lineWidth = 2; ctx.stroke();
      rp.r += rp.speed; rp.alpha -= rp.decay;
      if (rp.alpha <= 0) ripples.splice(i, 1);
    }
    for (let i = droplets.length - 1; i >= 0; i--) {
      const d = droplets[i];
      ctx.beginPath(); ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(125, 211, 252, ${d.alpha})`; ctx.fill();
      d.x += d.vx; d.y += d.vy; d.vy += 0.03; d.alpha -= d.decay;
      if (d.alpha <= 0) droplets.splice(i, 1);
    }
    requestAnimationFrame(draw);
  }
  draw();
}

function initClaritySlider() {
  const slider = document.getElementById("claritySlider");
  const clearLayer = document.getElementById("waterClearLayer");
  const badge = document.getElementById("clarityBadge");
  const headline = document.getElementById("clarityHeadline");
  const copy = document.getElementById("clarityCopy");
  const mClarity = document.getElementById("metricClarity");
  const mOdor = document.getElementById("metricOdor");
  const mEco = document.getElementById("metricEco");
  if (!slider || !clearLayer) return;

  function update(val) {
    const v = Number(val);
    clearLayer.style.clipPath = `inset(${100 - v}% 0 0 0)`;
    clearLayer.style.opacity = String(0.2 + (v / 100) * 0.8);
    if (mClarity) mClarity.textContent = `%${Math.round(28 + (v / 100) * 66)}`;

    if (v < 35) {
      if (badge) badge.textContent = "Mevcut Ekolojik Baskı";
      if (headline) headline.textContent = "Havza Yükü ve Kıyısal Koku Algısı";
      if (copy) copy.textContent = "Gediz Havzası boyunca taşınan çok kaynaklı yükler ve mevsimsel debi değişimleri su berraklığını azaltırken kıyı hattında koku algısını artırıyor.";
      if (mOdor) mOdor.textContent = "Yüksek"; if (mEco) mEco.textContent = "Hassas";
    } else if (v < 72) {
      if (badge) badge.textContent = "Geçiş ve Rehabilitasyon";
      if (headline) headline.textContent = "Sirkülasyon ve Arıtma İyileşmesi";
      if (copy) copy.textContent = "Karadan gelen besin tuzu yükü kontrol altına alındıkça tabandaki oksijensizleşme geriliyor; kıyı boyunca su berraklığı ve oksijen seviyesi yükseliyor.";
      if (mOdor) mOdor.textContent = "Orta"; if (mEco) mEco.textContent = "Dengeleniyor";
    } else {
      if (badge) badge.textContent = "2050 Mavi Dönüşüm Vizyonu";
      if (headline) headline.textContent = "Berrak Körfez ve Canlı Delta Ekosistemi";
      if (copy) copy.textContent = "Çok paydaşlı izleme ve şeffaf bilimsel yönetimle deniz çayırları güçleniyor, koku baskısı ortadan kalkıyor ve kamusal kıyı alanları yeniden canlanıyor.";
      if (mOdor) mOdor.textContent = "Düşük"; if (mEco) mEco.textContent = "Sağlıklı";
    }
  }
  slider.addEventListener("input", (e) => update(e.target.value));
  update(slider.value);
}

/* ---------------------------------------------------------
   İNTERAKTİF İZMİR HARİTASI (4 İLÇE · AÇIKLAMALI AĞIR METAL VERİLERİ)
   --------------------------------------------------------- */
const DISTRICT_DATA = {
  cigli: {
    name: "Çiğli",
    hudTitle: "Çiğli · Gediz Deltası & Dalyanlar",
    coords: [38.4962, 26.9565],
    coordText: "38.4962° K · 26.9565° D",
    freshness: "2006 / 2015 Dip Çamuru · Kasım 2026 Plan",
    tag: "Sulak Alan & Kuş Cenneti",
    title: "Çiğli: Gediz Deltası'ndaki Metaller ve Etkileri",
    summary:
      "Çiğli'deki lagünler ve tuzlalar, ~290 kuş türünün ve dünya flamingo nüfusunun ~%10'unun yaşadığı sulak alandır. 2015 dip çamuru (sediment) ölçümlerinde tüm istasyonlarda krom ve nikel güvenli sınırın üstünde çıkmıştır. 2006 çalışmasında deri sanayi kanalının birleştiği noktalarda çok yüksek krom (2565,5 ppm) kaydedilmiştir.",
    metrics: [
      { label: "Krom / Nikel (2015)", value: "66–325 / 115–343" },
      { label: "Cıva / Kurşun (2015)", value: "0,31–6,24 / 13,2–55,2" },
      { label: "En Yüksek Krom (2006)", value: "2565,5 ppm" }
    ],
    hud: {
      water: { text: "Dip çamuru (2015, mg/kg): Krom 66–325, Nikel 115–343. İkisi de tüm noktalarda 'aşırı kirli' sınırında.", stat: "343", label: "Max Nikel (mg/kg)" },
      survey: { text: "Çiğli anket kaydı: n=113 (%89,4). Mayıs 2026'da ~18 bin flamingo yavrusu sayıldı.", stat: "n=113", label: "%89,4" },
      note: { text: "2026 için sayısal metal tablosu yok; Ocak 2026 raporu sadece 'sınır üstü' diyor.", stat: "2015", label: "Son Sayısal" }
    },
    findings: [
      {
        label: "Dip çamuru metal ölçümleri (7 nokta, mg/kg kuru ağırlık)",
        detail: "Cıva (Hg) 0,31–6,24 (6. nokta 4,07; 7. nokta 6,24), Kurşun (Pb) 13,2–55,2, Krom (Cr) 66–325, Bakır (Cu) 7,8–40,7, Nikel (Ni) 115–343, Çinko (Zn) 35–141, Kadmiyum (Cd) 0,11–0,19. Kalite eşikleri (kısmen kirli): Pb 40–60, Cr 25–75, Cu 25–50, Ni 20–50, Zn 90–200. Buna göre krom ve nikel her noktada aşırı kirlidir.",
        date: "2015",
        source: "Uluturhan Suzer vd."
      },
      {
        label: "Krom (Cr) nedir, nereden gelir, ne yapar?",
        detail: "Deri işleme fabrikalarının atık suyundan ve sanayiden gelir. Suda ve çamurda birikip dipteki canlılara ve balıklara zarar verebilir. 2006 ön çalışmasında deri sanayi kanalının birleştiği 2. ve 3. noktalarda krom 2565,5 ppm'e kadar çıkmıştır.",
        date: "2006",
        source: "Su Ürünleri Dergisi"
      },
      {
        label: "Nikel (Ni), Cıva (Hg), Kurşun (Pb) ve Kadmiyum (Cd) ne yapar?",
        detail: "Nikel sanayi ve doğal kayaçlardan gelir, fazlası su canlıları için zehirlidir. Cıva balık ve kuşların vücudunda birikip sinir sistemini etkiler. Kurşun ve kadmiyum pillerden, egzozdan, sanayiden ve gübreden gelir; canlı dokularında birikerek böbrek ve gelişim hasarına yol açabilir. Kasım 2026 İZKUŞ toplantısında Kuş Cenneti için düzenli temiz su akışının önemi kaydedilmiştir.",
        date: "Kasım 2026",
        source: "İZKUŞ / Doğa Derneği"
      }
    ],
    audio: {
      episode: "Deltanın Sesleri · Bölüm 01",
      duration: "04:20 · Kayıt Özeti",
      title: "Çiğli Dip Çamuru Metalleri ve Kuş Cenneti",
      desc: "Krom, nikel, cıva ve kurşunun ne olduğu, nereden geldiği ve 2006–2015 ölçümleri."
    },
    approach:
      "Birim açıklaması: 'mg/kg kuru ağırlık' ve 'ppm' aynı şeydir; 1 kilogram kurumuş dip çamurunun içinde kaç miligram metal bulunduğunu gösterir. Ocak–Şubat 2026 raporunda sayısal metal değeri yoktur.",
    pills: ["Sediment: 2015", "Max Krom: 2565,5", "Max Cıva: 6,24", "n=113 (%89,4)"]
  },
  karsiyaka: {
    name: "Karşıyaka",
    hudTitle: "Karşıyaka · İç Körfez Çamuru & Balık",
    coords: [38.4580, 27.1100],
    coordText: "38.4580° K · 27.1100° D",
    freshness: "2008–2025 İç Körfez · 2019 Balık",
    tag: "İç Körfez Geneli (Karşıyaka Özel Değil)",
    title: "Karşıyaka: İç Körfez Metalleri ve Etkileri",
    summary:
      "Buradaki sayılar Karşıyaka'nın tek başına değil, tüm İç Körfez'in ölçümleridir. 2012 çalışmasında (23 nokta, mg/kg) krom 154,9–385,4, kurşun 81,2–172,8, çinko 105,4–265,3, bakır 31,6–81,6, cıva 0,3–0,82, kadmiyum 0,02–0,49, mangan 210–305 ölçülmüştür.",
    metrics: [
      { label: "Krom / Kurşun (2012)", value: "154,9–385,4 / 81,2–172,8" },
      { label: "Çinko / Bakır (2012)", value: "105,4–265,3 / 31,6–81,6" },
      { label: "Kefal Bakır (2019)", value: "56,1–775 mg/kg" }
    ],
    hud: {
      water: { text: "2008 tezi (7 nokta): Krom 404–1563, Çinko 217–1031, Kurşun 18–203 mg/kg.", stat: "1563", label: "Max Krom (mg/kg)" },
      survey: { text: "Karşıyaka anket kaydı: n=106 (%84,9). Dip tarama 1,655M ton.", stat: "n=106", label: "%84,9" },
      note: { text: "2025 yayını: Kadmiyum, kurşun ve bakır doğal sınırın üstünde; tam tablo açık değil.", stat: "2012/19", label: "Sayısal Yıl" }
    },
    findings: [
      {
        label: "İç Körfez dip çamuru (23 nokta ve 7 nokta, mg/kg)",
        detail: "2012 (23 nokta): Cr 154,9–385,4, Pb 81,2–172,8, Zn 105,4–265,3, Cu 31,6–81,6, Hg 0,3–0,82, Cd 0,02–0,49, Mn 210–305. 2008 (7 nokta): Cr 404–1563, Zn 217–1031, Pb 18–203. Dip taramasında 1,655 milyon ton çamur çıkarıldı (hedef 4 milyon ton).",
        date: "2008 / 2012",
        source: "Akademik Yayın / Tez"
      },
      {
        label: "Çinko (Zn), Bakır (Cu), Kurşun (Pb) ve Krom (Cr) nereden gelir?",
        detail: "Deri sanayi krom (Cr); gemi ve tersane boyaları bakır (Cu) ve çinko (Zn); yol/araç lastikleri ve egzoz akışı kurşun (Pb) ve çinko (Zn) taşır. 2009 USEPA ölçütüne göre İç Körfez çamuru bakır, arsenik, nikel, krom ve kurşunda 'ağır', çinkoda 'orta' kirlidir. 2023 çalışması dipteki canlılar için en riskli metalin çinko olduğunu belirtir.",
        date: "2009–2025",
        source: "PubMed / Çok İndeksli"
      },
      {
        label: "Balık örneği: İnciraltı kefal karaciğeri (mg/kg)",
        detail: "Karaciğer vücuttaki metalleri süzdüğü için en yüksek birikim burada olur. Ölçümler: Cıva (Hg) 0,22–0,51, Kadmiyum (Cd) 2,40–4,51, Krom (Cr) 0,52–1,50, Bakır (Cu) 56,1–775, Çinko (Zn) 100–180 mg/kg kuru ağırlık. İZBB Açık Veri (27 Eki 2026) yalnızca bakteri ölçer, metal verisi içermez.",
        date: "Kasım 2019",
        source: "Balık Örneklemesi"
      }
    ],
    audio: {
      episode: "Deltanın Sesleri · Bölüm 02",
      duration: "03:55 · Kayıt Özeti",
      title: "İç Körfez Çamuru ve Balık Karaciğerinde Biriken Metaller",
      desc: "Tersane, yol ve sanayi kaynaklı metaller ile kefal karaciğeri ölçümleri."
    },
    approach:
      "Birim açıklaması: 'mg/kg kuru ağırlık', 1 kg kuru çamur veya balık dokusundaki metal miktarıdır. Mangan (Mn), demir ve bakır az miktarda doğaldır ama çok arttığında canlılara zarar verir.",
    pills: ["Sediment: 2008–2012", "Kefal: Kas 2019", "Tarama: 1,655M t", "n=106 (%84,9)"]
  },
  menemen: {
    name: "Menemen",
    hudTitle: "Menemen · Nehir Ağzı, Havza & Sulama",
    coords: [38.6062, 27.0689],
    coordText: "38.6062° K · 27.0689° D",
    freshness: "1999–2012 Sayısal · 2026 Nitel",
    tag: "Havza, Nehir Ağzı & Sulama Suyu",
    title: "Menemen: Gediz Nehri'ndeki Metaller ve Etkileri",
    summary:
      "Gediz Nehri'nin denize döküldüğü ağızda (2005) çamurda kurşun 125,8, çinko 117, nikel 93,3, krom 75,4, bakır 43,8 ve kadmiyum 3,05 ppm ölçülmüştür. Suda ve planktonda (minik su canlılarında) daha düşüktür. Menemen tarım toprağına ait doğrudan metal ölçümü bulunamamıştır.",
    metrics: [
      { label: "Ağız Çamuru (2005)", value: "Pb 125,8 · Zn 117 ppm" },
      { label: "Muradiye Krom (2007)", value: "59–814 mg/kg" },
      { label: "Su Sınıfı / Debi", value: "3. Sınıf · 5x (2026)" }
    ],
    hud: {
      water: { text: "Muradiye suyu (2007, µg/L): Cıva 0,037–0,81, Kurşun 0,59–1,5, Nikel 0,39–9,0.", stat: "5x", label: "Debi (Eyl 2026)" },
      survey: { text: "Menemen anket kaydı: n=59. İzmir'de 23, Manisa'da 36 aylık istasyon.", stat: "n=59", label: "Anket" },
      note: { text: "39.359t KOİ, 10.505t TN, 1.182t TP eski yıllık yük hesabıdır.", stat: "2005", label: "Ağız Ölçümü" }
    },
    findings: [
      {
        label: "Nehir ağzı: Çamur, Su ve Plankton (ppm)",
        detail: "Çamurda: Kurşun 125,8, Çinko 117, Nikel 93,3, Krom 75,4, Bakır 43,8, Kadmiyum 3,05. Suda: Kurşun 0,1582, Demir 0,2734, Mangan 0,1361, Çinko 0,0327, Krom 0,0169, Kadmiyum 0,0046. Planktonda (balıkların yediği minik canlılar): Kadmiyum 1,48, Krom 0,44, Nikel 0,27. Sıralama: çamur > plankton > su.",
        date: "2005",
        source: "Aksoy Tezi"
      },
      {
        label: "Yukarı havza: Muradiye & Manisa kesiti",
        detail: "Muradiye (2007) çamuru (mg/kg): Cıva 0,25–0,49, Krom 59–814, Kurşun 38–198, Bakır 15–148, Çinko 34–196, Mangan 235–1.371, Nikel 35–175, Demir 10.629–72.387. Askıdaki partikülde kurşun 190–8.100, nikel 100–510 µg/L. Manisa (1999) çamuru (ppm): Cu 4,7–2.076, Cr 8,8–1.146, Zn 38–931, Ni 15–208, Pb 0,1–231, Cd 0,08–1,90. Manisa AAT (2001–2002): Cu 346, Zn 631, Cr 159, Ni 135, Pb 25,5, Cd 0,95.",
        date: "1999–2007",
        source: "EMA / Tez"
      },
      {
        label: "Sulama suyu, bor ve 2026 raporu",
        detail: "Menemen Sol Sahil taban suyu (2011–2012): nitrat-N 10,5–15,8 ppm, bor 0,9–1,5 ppm, toplam fosfor 0,1–0,4 mg/L. Bor bitkilerde fazla olduğunda yaprak yanması ve verim kaybı yapar. Manisa kuru üzüm: kurşun 0,05–0,46 mg/kg, kadmiyum ort. 0,04 mg/kg. Ocak 2026 raporu: bromür, alüminyum, demir ve bakır tüm örneklerde sınır üstünde.",
        date: "2011–2026",
        source: "İZSU / MASKİ"
      }
    ],
    audio: {
      episode: "Deltanın Sesleri · Bölüm 03",
      duration: "04:10 · Kayıt Özeti",
      title: "Nehir Suyundan Çamura ve Tarıma Taşınan Metaller",
      desc: "1999–2007 havza ölçümleri, 2005 nehir ağzı verileri ve bor/alüminyum/demir açıklaması."
    },
    approach:
      "Birim açıklaması: 'ppm (mg/L)' ve 'µg/L' sudaki metal miktarını gösterir (1 mg/L = 1.000 µg/L). Demir (Fe), alüminyum (Al) ve mangan (Mn) toprakta doğal olarak da bulunur ama sanayi ve evsel atıklarla suya fazladan karıştığında bulanıklık ve tortu oluşturur.",
    pills: ["Ağız: 2005", "Havza: 1999–2007", "3. Sınıf (2026)", "n=59"]
  },
  foca: {
    name: "Foça",
    hudTitle: "Foça · Dış Körfez Çamuru & Balık",
    coords: [38.6708, 26.7562],
    coordText: "38.6708° K · 26.7562° D",
    freshness: "2011 Sediment · Kasım 2019 Balık",
    tag: "Dış Körfez & 71,38 km² ÖÇK",
    title: "Foça: Dış Körfez Metalleri ve Balık Örnekleri",
    summary:
      "Dış Körfez çamurunda (2011) metaller İç Körfez'e göre daha düşüktür: krom 54–186, nikel 19–129, kurşun 5,4–26, cıva 0,22–0,91 mg/kg. Kasım 2019'da Foça'da yakalanan balıklarda (çipura, kefal, karagöz) cıva, kurşun, kadmiyum, bakır ve çinko birikimi ölçülmüştür.",
    metrics: [
      { label: "Krom / Nikel (2011)", value: "54–186 / 19–129" },
      { label: "Çipura Cıva (kas, 2019)", value: "0,67–0,68 mg/kg" },
      { label: "Koruma Alanı", value: "71,38 km²" }
    ],
    hud: {
      water: { text: "2011 çamur (mg/kg): Cıva 0,22–0,91, Kurşun 5,4–26, Krom 54–186, Nikel 19–129.", stat: "186", label: "Max Krom (mg/kg)" },
      survey: { text: "Foça anket kaydı: n=63. 2026 deniz çayırı sayısal verisi yok.", stat: "n=63", label: "Anket" },
      note: { text: "E3 alanına dökülen dip çamurunun kendi metal analizi bulunamadı.", stat: "2019", label: "Balık Örneği" }
    },
    findings: [
      {
        label: "Dış Körfez dip çamuru (mg/kg kuru ağırlık)",
        detail: "Cıva (Hg) 0,22–0,91, Kurşun (Pb) 5,4–26, Krom (Cr) 54–186, Bakır (Cu) 6,5–35, Nikel (Ni) 19–129, Çinko (Zn) 28–122, Kadmiyum (Cd) 0,03–0,11. Orta Körfez değerleri bunun üstündedir (Krom 155–158, Nikel 116–121).",
        date: "2011",
        source: "Küçüksezgin vd."
      },
      {
        label: "Foça balıkları: Et (kas), solungaç ve karaciğer (mg/kg)",
        detail: "İnsanların yediği kısım kastır; karaciğer ve solungaç suyu/kanı süzdüğü için metali daha çok tutar. Çipura: kas Cıva 0,67–0,68; karaciğer Kadmiyum 1,34–1,41, Kurşun 3,61–3,98, Bakır 77,5–79,6, Çinko 367–368. Kefal karaciğer: Kadmiyum 3,19–3,66, Bakır 567–568, Çinko 162–165. Karagöz: solungaç Kurşun 16,2–16,5; karaciğer Kadmiyum 3,30–3,82.",
        date: "Kasım 2019",
        source: "Balık Örneklemesi"
      },
      {
        label: "ÖÇK saha & E3 dip çamuru durumu",
        detail: "71,38 km² Foça Özel Çevre Koruma Bölgesi'nde Mayıs 2026 Akdeniz foku taraması kayıtlıdır. Foça–Karaburun açığına dökülen E3 çamurunun metal içeriğine dair bağımsız analiz kaydı yoktur.",
        date: "Mayıs 2026",
        source: "SAD-AFAG / ÖÇK"
      }
    ],
    audio: {
      episode: "Deltanın Sesleri · Bölüm 04",
      duration: "03:45 · Kayıt Özeti",
      title: "Dış Körfez Çamuru ve Foça Balıklarındaki Metaller",
      desc: "Kas, solungaç ve karaciğerdeki cıva, kurşun, kadmiyum birikiminin sade açıklaması."
    },
    approach:
      "Birim açıklaması: 'mg/kg kuru ağırlık', 1 kg kurutulmuş çamur veya balık dokusundaki metal miktarıdır. 2026 deniz çayırı sayısı ve E3 çamur analizi bulunmamaktadır.",
    pills: ["Sediment: 2011", "Balık: Kas 2019", "71,38 km² ÖÇK", "n=63"]
  }
};

function initInteractiveMap() {
  const mapEl = document.getElementById("izmirRealMap");
  if (!mapEl) return;

  let currentDistrict = "cigli", currentHudMetric = "water", map = null, streetLayer = null, satelliteLayer = null;
  let overlayGroups = { ecoZone: null, circulation: null, audioStops: null, mudSite: null };

  if (typeof L !== "undefined") {
    map = L.map("izmirRealMap", { center: [38.55, 26.94], zoom: 10, zoomControl: false });
    streetLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors" }).addTo(map);
    satelliteLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { attribution: "Tiles &copy; Esri" });

    overlayGroups.ecoZone = L.layerGroup([
      L.polygon([[38.562, 26.885], [38.550, 26.945], [38.490, 26.960], [38.465, 26.915], [38.485, 26.865]], { color: "#38ef7d", fillColor: "#38ef7d", fillOpacity: 0.16, weight: 1.5 }).bindTooltip("Gediz Deltası Koruma Alanı (~290 tür)", { sticky: true }),
      L.circle([38.672, 26.742], { radius: 2600, color: "#22d3ee", fillColor: "#22d3ee", fillOpacity: 0.16, weight: 1.5 }).bindTooltip("Foça Özel Çevre Alanı (71,38 km² · 1990)", { sticky: true })
    ]).addTo(map);

    overlayGroups.circulation = L.layerGroup([
      L.polyline([[38.660, 26.770], [38.560, 26.835], [38.465, 26.920], [38.425, 27.015], [38.452, 27.105]], { color: "#00d4ff", weight: 2.5, dashArray: "6, 8", opacity: 0.9 }).bindTooltip("İç–Dış Körfez Su Hareketi", { sticky: true }),
      L.polyline([[38.606, 27.068], [38.535, 27.075], [38.472, 27.098]], { color: "#38bdf8", weight: 2, dashArray: "3, 6", opacity: 0.85 }).bindTooltip("Ağıldere / Eski Yatak Kaydı", { sticky: true })
    ]).addTo(map);

    overlayGroups.audioStops = L.layerGroup().addTo(map);
    overlayGroups.mudSite = L.layerGroup([
      L.circle([38.615, 26.675], { radius: 3500, color: "#f59e0b", fillColor: "#f59e0b", fillOpacity: 0.14, weight: 2, dashArray: "6, 6" }).bindTooltip("E3 Çamur Kaydı (Analiz Yok)", { sticky: true })
    ]).addTo(map);

    Object.keys(DISTRICT_DATA).forEach((key) => {
      const d = DISTRICT_DATA[key];
      const marker = L.circleMarker(d.coords, { radius: 9, fillColor: "#00d4ff", color: "#ffffff", weight: 2, opacity: 1, fillOpacity: 0.95 }).bindTooltip(`${d.name} · ${d.tag}`, { direction: "top" }).addTo(map);
      marker.on("click", () => selectDistrict(key, true));

      const audioMarker = L.circleMarker([d.coords[0] + 0.012, d.coords[1] + 0.012], { radius: 7, fillColor: "#a78bfa", color: "#ffffff", weight: 2, opacity: 1, fillOpacity: 1 }).bindTooltip(`🎧 ${d.audio.episode}`, { direction: "top" }).addTo(overlayGroups.audioStops);
      audioMarker.on("click", () => selectDistrict(key, true));
    });
  }

  function updateHud() {
    const d = DISTRICT_DATA[currentDistrict];
    const h = d.hud[currentHudMetric] || d.hud.water;
    const tEl = document.getElementById("mapHudTitle"), txtEl = document.getElementById("mapHudText"), valEl = document.getElementById("mapHudStatVal"), lblEl = document.getElementById("mapHudStatLabel");
    if (tEl) tEl.textContent = d.hudTitle; if (txtEl) txtEl.textContent = h.text; if (valEl) valEl.textContent = h.stat; if (lblEl) lblEl.textContent = h.label;

    document.querySelectorAll(".map-hud-pill").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.hudDistrict === currentDistrict));
    document.querySelectorAll(".map-hud-metric-btn").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.hudMetric === currentHudMetric));
  }

  function selectDistrict(key, fly = true) {
    if (!DISTRICT_DATA[key]) return;
    currentDistrict = key;
    const d = DISTRICT_DATA[key];
    if (map && fly) map.flyTo(d.coords, 11, { duration: 0.8 });

    const coordsEl = document.getElementById("mapCoords"), syncBadge = document.getElementById("mapSyncBadge");
    if (coordsEl) coordsEl.textContent = d.coordText; if (syncBadge) syncBadge.textContent = d.freshness;

    document.querySelectorAll(".district-tab").forEach((tab) => {
      const active = tab.dataset.district === key;
      tab.classList.toggle("is-active", active); tab.setAttribute("aria-selected", String(active));
    });

    const tag = document.getElementById("districtTag"), freshPill = document.getElementById("districtFreshnessPill"), title = document.getElementById("districtTitle"), summary = document.getElementById("districtSummary"), metricsGrid = document.getElementById("districtMetricsGrid"), dataList = document.getElementById("districtDataList"), approach = document.getElementById("districtApproach"), pills = document.getElementById("districtPills");
    if (tag) tag.textContent = d.tag; if (freshPill) freshPill.textContent = d.freshness; if (title) title.textContent = d.title; if (summary) summary.textContent = d.summary; if (approach) approach.textContent = d.approach;

    if (metricsGrid) metricsGrid.innerHTML = d.metrics.map((m) => `<div class="mini-metric"><span class="mini-metric__label">${m.label}</span><strong class="mini-metric__val">${m.value}</strong></div>`).join("");
    if (dataList) dataList.innerHTML = d.findings.map((f) => `<li><strong>${f.label}</strong><span class="finding-detail">${f.detail}</span><div class="finding-meta"><span>Tarih: ${f.date}</span><span>Kaynak: ${f.source}</span></div></li>`).join("");

    const aEp = document.getElementById("audioEpisodeTag"), aDur = document.getElementById("audioDuration"), aTit = document.getElementById("audioTitle"), aDesc = document.getElementById("audioDesc");
    if (aEp) aEp.textContent = d.audio.episode; if (aDur) aDur.textContent = d.audio.duration; if (aTit) aTit.textContent = d.audio.title; if (aDesc) aDesc.textContent = d.audio.desc;
    if (pills) pills.innerHTML = d.pills.map((p) => `<span class="tag-pill">${p}</span>`).join("");

    updateHud();
  }

  document.querySelectorAll(".district-tab").forEach((btn) => btn.addEventListener("click", () => selectDistrict(btn.dataset.district, true)));
  document.querySelectorAll(".map-hud-pill").forEach((btn) => btn.addEventListener("click", () => selectDistrict(btn.dataset.hudDistrict, true)));
  document.querySelectorAll(".map-hud-metric-btn").forEach((btn) => btn.addEventListener("click", () => { currentHudMetric = btn.dataset.hudMetric; updateHud(); }));
  document.getElementById("mapResetViewBtn")?.addEventListener("click", () => { if (map) map.flyTo([38.55, 26.94], 10, { duration: 0.7 }); });

  document.querySelectorAll(".map-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".map-mode-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (!map) return;
      if (btn.dataset.layer === "satellite") { map.removeLayer(streetLayer); map.addLayer(satelliteLayer); }
      else { map.removeLayer(satelliteLayer); map.addLayer(streetLayer); }
    });
  });

  document.querySelectorAll(".layer-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.overlay, isActive = btn.classList.toggle("is-active");
      if (!map || !overlayGroups[key]) return;
      if (isActive) map.addLayer(overlayGroups[key]); else map.removeLayer(overlayGroups[key]);
    });
  });

  let audioTimer = null, audioPlaying = false;
  document.getElementById("audioPlayBtn")?.addEventListener("click", () => {
    const icon = document.getElementById("audioPlayIcon"), label = document.getElementById("audioPlayLabel"), fill = document.getElementById("audioProgressFill");
    if (audioPlaying) { clearInterval(audioTimer); audioPlaying = false; if (icon) icon.textContent = "▶"; if (label) label.textContent = "Bilimsel Özeti Dinle"; if (fill) fill.style.width = "0%"; return; }
    audioPlaying = true; let progress = 0;
    if (icon) icon.textContent = "⏸"; if (label) label.textContent = "Durdur"; showToast("Sesli anlatım önizlemesi oynatılıyor...");
    audioTimer = setInterval(() => {
      progress += 4; if (fill) fill.style.width = `${Math.min(100, progress)}%`;
      if (progress >= 100) { clearInterval(audioTimer); audioPlaying = false; if (icon) icon.textContent = "▶"; if (label) label.textContent = "Bilimsel Özeti Dinle"; if (fill) fill.style.width = "0%"; }
    }, 300);
  });

  selectDistrict("cigli", false);
}

/* Test, Kampanya, Haberler, Paydaşlar, Anket & Footer */
const QUIZ_POOL = [
  { q: "Gediz Deltası, Türkiye'deki toplam flamingoların yaklaşık yüzde kaçına ev sahipliği yapar?", options: ["%10", "%25", "%33 (Üçte biri)", "%5"], answer: 2, feedback: "Gediz Deltası, dünyadaki flamingoların yaklaşık %10'una ve Türkiye'deki üreyen popülasyonun yaklaşık üçte birine ev sahipliği yapar." },
  { q: "İzmir Körfezi'nin iç kesimlerinde su sirkülasyonunun yavaş olmasının temel coğrafi nedeni nedir?", options: ["Akıntının tersine dönmesi", "Yenikale Geçidi'nin sığ ve dar yapısı", "Rüzgârın hiç esmemesi", "Deniz seviyesinin çok yüksek olması"], answer: 1, feedback: "Yenikale Geçidi'nin dar ve sığ yapısı nedeniyle İç Körfez ile Dış Körfez arasındaki su alışverişi sınırlı kalır." },
  { q: "Gediz Deltası hangi uluslararası sözleşme kapsamında 'Önemli Sulak Alan' olarak korunmaktadır?", options: ["Paris İklim Anlaşması", "Ramsar Sözleşmesi", "Kyoto Protokolü", "Cenevre Sözleşmesi"], answer: 1, feedback: "Gediz Deltası, 1998 yılından bu yana Ramsar Sözleşmesi kapsamında uluslararası öneme sahip sulak alan statüsündedir." },
  { q: "Foça ve çevresinde kıyı ekosisteminin sağlığı için kritik rol oynayan deniz bitkisi hangisidir?", options: ["Posidonia oceanica (Deniz çayırları)", "Kırmızı Mercanlar", "Mavi Yengeçler", "Deniz Anaları"], answer: 0, feedback: "Posidonia oceanica (deniz çayırları), oksijen üretimi, filtrasyon ve habitat işleviyle kıyı ekosisteminde yer alır." },
  { q: "417 katılımcılı saha anketinde, katılımcıların yüzde kaçı kirlilik kaynakları hakkında 'hiç' veya 'çok az' bilgisi olduğunu belirtmiştir?", options: ["%12,4", "%28,0", "%44,5", "%76,2"], answer: 2, feedback: "Saha verilerinde %44,5'lik kesim kirlilik kaynaklarına dair bilgi düzeyini 'hiç' veya 'çok az' olarak belirtmiştir." },
  { q: "İzmir Körfezi'nde zaman zaman yaşanan yoğun koku probleminin temel biyolojik tetikleyicisi nedir?", options: ["Plastik atıkların erimesi", "Ötrofikasyon ve oksijensizleşme (anoksi)", "Gemi motorlarının sesi", "Yüksek tuzluluk oranı"], answer: 1, feedback: "Azot ve fosfor yükünün artmasıyla oluşan alg çoğalmaları ve dipteki oksijensizleşme kokuya yol açar." },
  { q: "Gediz Nehri havzasında taşınan kirlilik yükü temel olarak hangi unsurlardan kaynaklanır?", options: ["Sadece balıkçı tekneleri", "Tarımsal/endüstriyel atıklar ve evsel deşarjlar", "Yalnızca yağmur suları", "Doğal volkanik hareketler"], answer: 1, feedback: "Gediz Havzası'ndaki yük tarımsal, endüstriyel ve evsel girdilerden oluşur." },
  { q: "Back to Blue anketinde (n=384), katılımcıların yüzde kaçı kirliliğin günlük yaşamını etkilediğini söylemiştir?", options: ["%83,9", "%50,2", "%31,4", "%19,8"], answer: 0, feedback: "Katılımcıların %83,9'u kirliliğin açık alan ve kıyı kullanımını etkilediğini belirtmiştir." },
  { q: "Çiğli bölgesindeki Tuzla ve sulak alanların biyolojik çeşitlilik açısından kaydı nedir?", options: ["Yüzme alanlarının çokluğu", "Yaklaşık 290 kuş türüne ev sahipliği yapması", "Bölgede hiç rüzgâr esmemesi", "Sadece kışın su tutması"], answer: 1, feedback: "Gediz Deltası kayıtlarında yaklaşık 290 kuş türü yer alır." },
  { q: "Deniz kirliliğiyle mücadelede 'yapıcı kent diyaloğu' neyi hedefler?", options: ["Sadece suçlu aramayı", "Bilimsel veri şeffaflığı ve çok paydaşlı çözümü", "Verileri halktan gizlemeyi", "Sadece tek bir kurumun çalışmasını"], answer: 1, feedback: "Bilimsel verilerin şeffaflaştırılması ve kurumlar arası ortak değerlendirme çerçevesini kapsar." },
  { q: "Menemen Ovası'ndan körfeze ulaşan tarımsal drenaj sularındaki hangi maddeler alg patlamasını tetikler?", options: ["Kalsiyum ve Demir", "Azot ve Fosfor bileşikleri", "Oksijen ve Hidrojen", "Tuz ve Kum"], answer: 1, feedback: "Azot ve fosfor bileşikleri aşırı alg çoğalmasını tetikleyebilir." },
  { q: "İzmir Körfezi'nin ekolojik olarak iyileştirilmesi hangi küresel hedefle doğrudan örtüşür?", options: ["SKH 14: Sudaki Yaşam", "SKH 1: Yoksulluğa Son", "SKH 4: Nitelikli Eğitim", "SKH 8: İnsana Yakışır İş"], answer: 0, feedback: "BM Sürdürülebilir Kalkınma Hedefleri'nden 14. madde (Sudaki Yaşam) deniz ve kıyı ekosistemlerini kapsar." }
];

const BADGE_TIERS = {
  4: { pill: "4 / 4 · EN YÜKSEK SEVİYE", title: "Maviye Dönüş Elçisi", sub: "Tüm soruları eksiksiz yanıtlayarak Körfez ve Gediz Deltası hakkında en üst düzey ekolojik farkındalığa ulaştı!", border: "#00d4ff", glow: "rgba(0, 212, 255, 0.35)" },
  3: { pill: "3 / 4 · İLERİ SEVİYE", title: "Körfez Gözlemcisi", sub: "Gediz Deltası ve İzmir Körfezi dinamiklerini yakından takip eden bilinçli bir gözlemci.", border: "#38ef7d", glow: "rgba(56, 239, 125, 0.28)" },
  2: { pill: "2 / 4 · ORTA SEVİYE", title: "Delta Destekçisi", sub: "Körfez için farkındalık yolculuğunda orta seviye sonuç.", border: "#38bdf8", glow: "rgba(56, 189, 248, 0.22)" },
  1: { pill: "1 / 4 · BAŞLANGIÇ SEVİYESİ", title: "Maviye Adım", sub: "İzmir Körfezi ve Gediz Deltası başlangıç seviye sonucu.", border: "#7dd3fc", glow: "rgba(125, 211, 252, 0.18)" },
  0: { pill: "0 / 4 · KEŞİF SEVİYESİ", title: "Maviye Adım", sub: "Harita ve kayıt özetlerine göz atarak tekrar denenebilir.", border: "#94a3b8", glow: "rgba(148, 163, 184, 0.16)" }
};

function initQuiz() {
  const qBody = document.getElementById("quizQuestionBody"), rBody = document.getElementById("quizResultBody");
  if (!qBody || !rBody) return;
  let seenIndices = new Set(), currentQuestions = [], currentQIndex = 0, quizScore = 0, quizAnswered = false, activeShareText = "";

  function pickFourFreshQuestions() {
    let available = QUIZ_POOL.map((_, idx) => idx).filter((idx) => !seenIndices.has(idx));
    if (available.length < 4) { seenIndices.clear(); available = QUIZ_POOL.map((_, idx) => idx); }
    for (let i = available.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [available[i], available[j]] = [available[j], available[i]]; }
    const chosen = available.slice(0, 4); chosen.forEach((idx) => seenIndices.add(idx)); return chosen.map((idx) => QUIZ_POOL[idx]);
  }
  function startRound() { currentQuestions = pickFourFreshQuestions(); currentQIndex = 0; quizScore = 0; quizAnswered = false; qBody.hidden = false; qBody.style.display = "block"; rBody.hidden = true; rBody.style.display = "none"; renderQuestion(); }
  function renderQuestion() {
    const qData = currentQuestions[currentQIndex];
    const stepLabel = document.getElementById("quizStepLabel"), scoreLabel = document.getElementById("quizScoreLabel"), barFill = document.getElementById("quizBarFill"), qText = document.getElementById("quizQuestionText"), optionsGrid = document.getElementById("quizOptionsGrid"), feedbackBox = document.getElementById("quizFeedbackBox");
    if (stepLabel) stepLabel.textContent = `Soru ${currentQIndex + 1} / 4`; if (scoreLabel) scoreLabel.textContent = `Doğru: ${quizScore} / 4`; if (barFill) barFill.style.width = `${((currentQIndex + 1) / 4) * 100}%`; if (qText) qText.textContent = qData.q; if (feedbackBox) { feedbackBox.hidden = true; feedbackBox.style.display = "none"; }
    quizAnswered = false;
    if (optionsGrid) { optionsGrid.innerHTML = ""; qData.options.forEach((opt, idx) => { const btn = document.createElement("button"); btn.type = "button"; btn.className = "quiz-option-btn"; btn.textContent = opt; btn.addEventListener("click", () => handleAnswer(idx, btn)); optionsGrid.appendChild(btn); }); }
  }
  function handleAnswer(selectedIdx, selectedBtn) {
    if (quizAnswered) return; quizAnswered = true;
    const qData = currentQuestions[currentQIndex];
    document.querySelectorAll(".quiz-option-btn").forEach((btn, idx) => { btn.disabled = true; if (idx === qData.answer) btn.classList.add("is-correct"); });
    if (selectedIdx === qData.answer) { quizScore++; selectedBtn.classList.add("is-correct"); } else selectedBtn.classList.add("is-wrong");
    const scoreLabel = document.getElementById("quizScoreLabel"); if (scoreLabel) scoreLabel.textContent = `Doğru: ${quizScore} / 4`;
    const feedbackText = document.getElementById("quizFeedbackText"), nextBtn = document.getElementById("quizNextBtn"), feedbackBox = document.getElementById("quizFeedbackBox");
    if (feedbackText) feedbackText.textContent = qData.feedback; if (nextBtn) nextBtn.textContent = currentQIndex < 3 ? "Sonraki Soru →" : "Rozetimi Gör →"; if (feedbackBox) { feedbackBox.hidden = false; feedbackBox.style.display = "block"; }
  }
  function showResult() {
    qBody.hidden = true; qBody.style.display = "none"; rBody.hidden = false; rBody.style.display = "block";
    const tier = BADGE_TIERS[quizScore] || BADGE_TIERS[0], badgeCard = document.getElementById("ambassadorBadgeCard"), pill = document.getElementById("badgeScorePill"), title = document.getElementById("badgeCardTitle"), sub = document.getElementById("badgeCardSub");
    if (pill) pill.textContent = tier.pill; if (title) title.textContent = tier.title; if (sub) sub.textContent = tier.sub; if (badgeCard) { badgeCard.style.borderColor = tier.border; badgeCard.style.boxShadow = `0 20px 50px ${tier.glow}`; }
    updateShareLinks(tier.title);
  }
  function updateShareLinks(tierTitle) {
    const userName = document.getElementById("ambassadorDisplayName")?.textContent.trim() || "İzmir Kentlisi";
    activeShareText = `Ben (${userName}), Back to Blue İzmir Körfezi testinden ${quizScore}/4 yaparak "${tierTitle}" rozetini kazandım! #BackToBlueİzmir`;
    const url = encodeURIComponent(window.location.href), text = encodeURIComponent(activeShareText), wa = document.getElementById("shareWhatsappBtn"), li = document.getElementById("shareLinkedinBtn"), x = document.getElementById("shareXBtn");
    if (wa) wa.href = `https://wa.me/?text=${text}%20${url}`; if (li) li.href = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`; if (x) x.href = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
  }
  document.getElementById("quizNextBtn")?.addEventListener("click", () => (currentQIndex < 3 ? (currentQIndex++, renderQuestion()) : showResult()));
  document.getElementById("quizRestartBtn")?.addEventListener("click", startRound);
  document.getElementById("applyBadgeNameBtn")?.addEventListener("click", () => { const val = document.getElementById("ambassadorNameInput")?.value.trim(), display = document.getElementById("ambassadorDisplayName"); if (val && display) { display.textContent = val; updateShareLinks((BADGE_TIERS[quizScore] || BADGE_TIERS[0]).title); showToast("İsmin rozetine eklendi!"); } });
  document.getElementById("copyBadgeTextBtn")?.addEventListener("click", () => navigator.clipboard?.writeText(activeShareText).then(() => showToast("Paylaşım metni kopyalandı!")));
  document.getElementById("shareNativeBtn")?.addEventListener("click", () => { if (navigator.share) navigator.share({ title: "Back to Blue Rozetim", text: activeShareText, url: window.location.href }).catch(() => {}); else navigator.clipboard?.writeText(activeShareText).then(() => showToast("Metin kopyalandı!")); });
  document.getElementById("downloadBadgeBtn")?.addEventListener("click", () => {
    const canvas = document.createElement("canvas"); canvas.width = 1080; canvas.height = 1080; const ctx = canvas.getContext("2d"), tier = BADGE_TIERS[quizScore] || BADGE_TIERS[0], userName = document.getElementById("ambassadorDisplayName")?.textContent.trim() || "İzmir Kentlisi";
    const grad = ctx.createLinearGradient(0, 0, 1080, 1080); grad.addColorStop(0, "#030b17"); grad.addColorStop(1, "#0a2540"); ctx.fillStyle = grad; ctx.fillRect(0, 0, 1080, 1080);
    ctx.strokeStyle = tier.border; ctx.lineWidth = 10; ctx.strokeRect(54, 54, 972, 972);
    ctx.fillStyle = tier.border; ctx.font = "bold 32px sans-serif"; ctx.textAlign = "center"; ctx.fillText(tier.pill, 540, 220);
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 72px sans-serif"; ctx.fillText(tier.title, 540, 460);
    ctx.fillStyle = "#38bdf8"; ctx.font = "bold 54px sans-serif"; ctx.fillText(userName, 540, 580);
    const link = document.createElement("a"); link.download = `back-to-blue-rozet-${quizScore}-4.png`; link.href = canvas.toDataURL("image/png"); link.click(); showToast("Rozetin PNG olarak indirildi!");
  });
  startRound();
}

function initPillars() {
  const grid = document.getElementById("pillarsGrid"); if (!grid) return;
  const pillars = [
    { num: "01", title: "Bilimsel Veri Şeffaflığı", desc: "Ekolojik rapor ve su kalitesi kayıtlarının tarih ve kaynaklarıyla sunumu." },
    { num: "02", title: "İnteraktif Saha Deneyimi", desc: "4 odak ilçeyi kapsayan harita, sesli kayıt özetleri ve bilgi testi." },
    { num: "03", title: "417 Katılımcılı Saha Araştırması", desc: "384 eksiksiz anket kaydına dayalı algı, etki ve bilgi düzeyi analizi." },
    { num: "04", title: "Çok Paydaşlı Diyalog", desc: "İzmir Kent Konseyi iş birliğiyle kurumsal ve kamusal değerlendirme." }
  ];
  grid.innerHTML = pillars.map((p) => `<article class="pillar-card glass-card reveal is-visible"><span class="pillar-num">${p.num}</span><h3>${p.title}</h3><p>${p.desc}</p></article>`).join("");
}

function initNewsCarousel() {
  const track = document.getElementById("newsTrack"); if (!track) return;
  const newsItems = [
    { tag: "Saha Kaydı · Çiğli", title: "Gediz Deltası Mevsimsel Kuş ve Su Kayıtları", desc: "Lagünlerdeki tuzluluk ve su seviyesi değişimlerinin göçmen kuş kayıtlarıyla ilişkisi.", date: "2026" },
    { tag: "Veri Analizi · Havza", title: "İç Körfez Sirkülasyonu ve Sıcaklık Kayıtları", desc: "Yüzey sıcaklığı ve dikey karışım değişimlerinin oksijen kayıtlarına etkisi.", date: "2026" },
    { tag: "Anket Kaydı", title: "n=384 Analiz: %83,9 Kıyı Kullanım Etkisi", desc: "Çiğli, Karşıyaka, Menemen ve Foça örneklemi anket sonuçları.", date: "n = 384" },
    { tag: "Ekoloji · Foça", title: "Posidonia oceanica Deniz Çayırları", desc: "Dış Körfez sınırındaki çayırların ekolojik işlevi ve veri durumu.", date: "Literatür" }
  ];
  track.innerHTML = newsItems.map((n) => `<article class="news-card glass-card"><div class="news-card-top"><span class="tag-pill">${n.tag}</span><span class="news-date">${n.date}</span></div><h3>${n.title}</h3><p>${n.desc}</p></article>`).join("");
  document.getElementById("newsPrevBtn")?.addEventListener("click", () => track.scrollBy({ left: -340, behavior: "smooth" }));
  document.getElementById("newsNextBtn")?.addEventListener("click", () => track.scrollBy({ left: 340, behavior: "smooth" }));
}

function initStakeholdersAndEvents() {
  const sGrid = document.getElementById("stakeholderGrid"), eGrid = document.getElementById("councilEventsGrid");
  if (sGrid) {
    const stakeholders = [
      { role: "Kurumsal İş Birliği", name: "İzmir Kent Konseyi", desc: "Kamusal katılım ve çalışma grubu kayıtları." },
      { role: "Akademik Çerçeve", name: "Yaşar Üniversitesi", desc: "Yeni Medya ve İletişim Bölümü bitirme projesi kapsamında veri doğrulama." },
      { role: "Hedef Ekosistem", name: "Gediz Deltası & Körfez", desc: "Çiğli, Karşıyaka, Menemen ve Foça hattı." }
    ];
    sGrid.innerHTML = stakeholders.map((s) => `<div class="stakeholder-card glass-card reveal is-visible"><span class="eyebrow">${s.role}</span><h3>${s.name}</h3><p>${s.desc}</p></div>`).join("");
  }
  if (eGrid) {
    const events = [
      { title: "Körfez ve İklim Söyleşisi", meta: "Panel · İzmir" },
      { title: "Gediz Deltası Doğa Yürüyüşü", meta: "Saha Buluşması · Çiğli" },
      { title: "Kentte Veri Şeffaflığı Atölyesi", meta: "Çalışma Grubu" }
    ];
    eGrid.innerHTML = events.map((ev) => `<div class="council-event-item"><strong>${ev.title}</strong><span>${ev.meta}</span></div>`).join("");
  }
}

function initSurveyRing() {
  const circle = document.getElementById("surveyRingFill"); if (!circle) return;
  const circumference = 2 * Math.PI * 66; circle.style.strokeDasharray = `${circumference}`; circle.style.strokeDashoffset = "0";
}

function initFooterAndShareActions() {
  document.getElementById("shareLinkBtn")?.addEventListener("click", () => navigator.clipboard?.writeText(window.location.href).then(() => showToast("Kampanya bağlantısı kopyalandı!")));
  document.getElementById("footerEmailBtn")?.addEventListener("click", () => navigator.clipboard?.writeText("iletisim@backtoblueizmir.org").then(() => showToast("E-posta adresi kopyalandı!")));
}