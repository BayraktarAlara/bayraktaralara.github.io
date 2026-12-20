/* =========================================================
   BACK TO BLUE — TAM KAPSAMLI SCRIPT.JS (DALGA EFEKTİ & SADE HARİTA)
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

/* Arka Planda Katmanlı, Akıcı Deniz Dalgası Efekti */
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
    zIndex: "0"
  });

  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, t = 0;

  const waves = [
    { amp: 28, len: 0.0042, speed: 0.011, yRatio: 0.62, color: "rgba(0, 119, 255, 0.16)", stroke: "rgba(56, 189, 248, 0.25)" },
    { amp: 22, len: 0.0056, speed: -0.014, yRatio: 0.69, color: "rgba(0, 212, 255, 0.12)", stroke: "rgba(125, 211, 252, 0.22)" },
    { amp: 18, len: 0.0072, speed: 0.018, yRatio: 0.77, color: "rgba(14, 165, 233, 0.14)", stroke: "rgba(56, 239, 125, 0.18)" },
    { amp: 14, len: 0.0085, speed: -0.021, yRatio: 0.85, color: "rgba(3, 105, 161, 0.22)", stroke: "rgba(224, 242, 254, 0.20)" }
  ];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  function draw() {
    ctx.clearRect(0, 0, w, h);
    t += 1;

    waves.forEach((wv, idx) => {
      const baseY = h * wv.yRatio;
      ctx.beginPath();
      ctx.moveTo(0, h);

      for (let x = 0; x <= w; x += 12) {
        const y =
          baseY +
          Math.sin(x * wv.len + t * wv.speed + idx * 1.3) * wv.amp +
          Math.cos(x * wv.len * 0.55 - t * wv.speed * 0.7) * (wv.amp * 0.45);
        ctx.lineTo(x, y);
      }

      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = wv.color;
      ctx.fill();

      ctx.beginPath();
      for (let x = 0; x <= w; x += 12) {
        const y =
          baseY +
          Math.sin(x * wv.len + t * wv.speed + idx * 1.3) * wv.amp +
          Math.cos(x * wv.len * 0.55 - t * wv.speed * 0.7) * (wv.amp * 0.45);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = wv.stroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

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
   İNTERAKTİF İZMİR HARİTASI (4 İLÇE · SADE DİLDE REHBER)
   --------------------------------------------------------- */
const DISTRICT_DATA = {
  cigli: {
    name: "Çiğli",
    hudTitle: "Çiğli · Gediz Deltası & Kuş Cenneti",
    coords: [38.4962, 26.9565],
    coordText: "38.4962° K · 26.9565° D",
    freshness: "2006 / 2015 Dip Çamuru · Kasım 2026 Plan",
    tag: "Sulak Alan & Flamingo Yuvası",
    title: "Çiğli: Kuş Cenneti ve Tabandaki Metaller",
    summary:
      "Çiğli'deki lagünler ve tuzlalar yaklaşık 290 kuş türünün ve dünya flamingolarının yaklaşık %10'unun yaşadığı yer. 2015'te dip çamuruna bakıldığında tüm noktalarda krom ve nikel güvenli sınırın üstünde çıkmış; 2006'da deri atık kanalının birleştiği yerlerde krom 2565,5 ppm'e kadar yükselmiş.",
    metrics: [
      { label: "Krom / Nikel (2015)", value: "66–325 / 115–343" },
      { label: "Cıva / Kurşun (2015)", value: "0,31–6,24 / 13,2–55,2" },
      { label: "En Yüksek Krom (2006)", value: "2565,5 ppm" }
    ],
    hud: {
      water: { text: "Dip çamurunda (2015) krom 66–325, nikel 115–343; ikisi de her noktada yüksek.", stat: "343", label: "En Yüksek Nikel" },
      survey: { text: "Çiğli anketi: n=113 (%89,4). Mayıs 2026'da ~18 bin flamingo yavrusu sayıldı.", stat: "n=113", label: "%89,4" },
      note: { text: "2026 için sayısal metal tablosu yok; Ocak 2026 raporu 'sınır üstü' diyor.", stat: "2015", label: "Son Sayısal" }
    },
    findings: [
      {
        label: "Dip çamurunda ne kadar metal çıktı? (7 nokta)",
        detail: "Cıva 0,31–6,24 (6. nokta 4,07; 7. nokta 6,24), kurşun 13,2–55,2, krom 66–325, bakır 7,8–40,7, nikel 115–343, çinko 35–141, kadmiyum 0,11–0,19. Kıyas eşikleri (kısmen kirli): kurşun 40–60, krom 25–75, bakır 25–50, nikel 20–50, çinko 90–200. Krom ve nikel her noktada yüksek.",
        date: "2015",
        source: "Uluturhan Suzer vd."
      },
      {
        label: "Krom ne iş yapar, nereden gelir?",
        detail: "Deri işleme atıkları ve sanayiden gelir; suda kalmayıp çamura çöker, dipteki canlılara zarar verir. 2006'da deri kanalının birleştiği 2. ve 3. noktalarda 2565,5 ppm'e ulaşmış.",
        date: "2006",
        source: "Su Ürünleri Dergisi"
      },
      {
        label: "Nikel, cıva, kurşun ve kadmiyum neye yol açar?",
        detail: "Nikel fazlası su canlılarını yorar; cıva besin zincirinde birikebilir; kurşun ve kadmiyum pil, egzoz, sanayi ve gübreden gelir. Kasım 2026 İZKUŞ toplantısında düzenli temiz su akışının önemi öne çıktı.",
        date: "Kasım 2026",
        source: "İZKUŞ / Doğa Derneği"
      }
    ],
    audio: {
      episode: "Deltanın Sesleri · Bölüm 01",
      duration: "04:20 · Sade Anlatım",
      title: "Çiğli'de Metaller Kuşları ve Suyu Nasıl Etkiler?",
      desc: "Krom, nikel, cıva ve kurşunun ne olduğu ve 2006–2015 kayıtlarının özeti."
    },
    approach:
      "mg/kg kuru ağırlık ile ppm pratikte aynı mantığı anlatır: 1 kilo kurumuş çamurda kaç miligram metal var. Ocak–Şubat 2026 raporunda sayısal metal tablosu yok.",
    pills: ["Çamur: 2015", "Max Krom: 2565,5", "Max Cıva: 6,24", "n=113 (%89,4)"]
  },
  karsiyaka: {
    name: "Karşıyaka",
    hudTitle: "Karşıyaka · İç Körfez Dip Çamuru",
    coords: [38.4580, 27.1100],
    coordText: "38.4580° K · 27.1100° D",
    freshness: "2008–2025 İç Körfez · 2026 Su Kalitesi",
    tag: "İç Körfez Geneli (Tek İlçe Değil)",
    title: "Karşıyaka: İç Körfez Çamuru ve Tarama Durumu",
    summary:
      "Bu sayılar Karşıyaka'nın tek başına değil, İç Körfez'in ortak kayıtları. 2012'de (23 nokta) krom 154,9–385,4, kurşun 81,2–172,8, çinko 105,4–265,3, bakır 31,6–81,6, cıva 0,3–0,82, kadmiyum 0,02–0,49, mangan 210–305 ölçülmüş.",
    metrics: [
      { label: "Krom / Kurşun (2012)", value: "154,9–385,4 / 81,2–172,8" },
      { label: "Çinko / Bakır (2012)", value: "105,4–265,3 / 31,6–81,6" },
      { label: "Dip Tarama", value: "1,655M ton" }
    ],
    hud: {
      water: { text: "2008 tezi (7 nokta): krom 404–1563, çinko 217–1031, kurşun 18–203.", stat: "1563", label: "En Yüksek Krom" },
      survey: { text: "Karşıyaka anketi: n=106 (%84,9). Dip tarama 1,655M ton.", stat: "n=106", label: "%84,9" },
      note: { text: "2025 yayını: kadmiyum, kurşun ve bakır doğal sınırın üstünde; tam tablo açık değil.", stat: "2012", label: "Sayısal Yıl" }
    },
    findings: [
      {
        label: "İç Körfez dip çamuru ve tarama durumu",
        detail: "2012'de 23 noktada krom 154,9–385,4 ve çinko 105,4–265,3; 2008'de 7 noktada krom 404–1563 ve çinko 217–1031 görülmüş. Dip taramasında 1,655 milyon ton çamur çıkarıldı (hedef 4 milyon ton).",
        date: "2008 / 2012",
        source: "Akademik Yayın / Tez"
      },
      {
        label: "Bu metaller nereden karışıyor?",
        detail: "Deri sanayi kromu; tekne/tersane boyaları bakır ve çinkoyu; yol ve araç aşınması kurşun ile çinkoyu taşır. 2009 ölçütüne göre bakır, arsenik, nikel, krom ve kurşunda 'ağır', çinkoda 'orta' kirlilik var; 2023 çalışması dipteki canlılar için en riskli metalin çinko olduğunu söylüyor.",
        date: "2009–2025",
        source: "PubMed / Çok İndeksli"
      },
      {
        label: "Açık veri portalında ne var?",
        detail: "İZBB Açık Veri (27 Ekim 2026) kıyı noktalarında yalnızca bakteri değerlerini paylaşıyor; güncel ağır metal tablosu bu portalda yer almıyor.",
        date: "Ekim 2026",
        source: "İZBB Açık Veri"
      }
    ],
    audio: {
      episode: "Deltanın Sesleri · Bölüm 02",
      duration: "03:55 · Sade Anlatım",
      title: "İç Körfez Çamuru ve Tarama Çalışmaları",
      desc: "Tekne boyası, yol akışı ve dip tarama sürecinin sade özeti."
    },
    approach:
      "Mangan doğal bir elementtir ama şehir ve sanayi akışlarıyla birlikte arttığında su dengesini bozabilir. İç Körfez'in sığ yapısı suyun yenilenmesini yavaşlatır.",
    pills: ["Çamur: 2008–2012", "Tarama: 1,655M t", "n=106 (%84,9)"]
  },
  menemen: {
    name: "Menemen",
    hudTitle: "Menemen · Nehir Ağzı & Sulama",
    coords: [38.6062, 27.0689],
    coordText: "38.6062° K · 27.0689° D",
    freshness: "1999–2012 Sayısal · 2026 Nitel",
    tag: "Havza, Nehir Ağzı & Sulama",
    title: "Menemen: Gediz'in Taşıdığı Metaller",
    summary:
      "Gediz'in denize döküldüğü ağızda (2005) çamurda kurşun 125,8, çinko 117, nikel 93,3, krom 75,4, bakır 43,8 ve kadmiyum 3,05 ölçülmüş. Suda ve planktonda (balıkların yediği minik canlılarda) daha düşük. Menemen tarım toprağına ait doğrudan metal ölçümü bulunamadı.",
    metrics: [
      { label: "Ağız Çamuru (2005)", value: "Pb 125,8 · Zn 117" },
      { label: "Muradiye Krom (2007)", value: "59–814" },
      { label: "Su Sınıfı / Debi", value: "3. Sınıf · 5x (2026)" }
    ],
    hud: {
      water: { text: "Muradiye suyu (2007): cıva 0,037–0,81, kurşun 0,59–1,5, nikel 0,39–9,0.", stat: "5x", label: "Debi (Eyl 2026)" },
      survey: { text: "Menemen anketi: n=59. İzmir'de 23, Manisa'da 36 aylık nokta.", stat: "n=59", label: "Anket" },
      note: { text: "39.359t KOİ, 10.505t TN, 1.182t TP eski yıllık yük hesabıdır.", stat: "2005", label: "Ağız Ölçümü" }
    },
    findings: [
      {
        label: "Nehir ağzı: Çamur > Plankton > Su",
        detail: "2005'te çamurda kurşun 125,8 ve çinko 117; suda kurşun 0,1582 ve demir 0,2734; planktonda kadmiyum 1,48 ve krom 0,44. Metaller sudan çok çamur ve canlılarda birikir.",
        date: "2005",
        source: "Aksoy Tezi"
      },
      {
        label: "Yukarı havza: Muradiye ve Manisa",
        detail: "Muradiye (2007) çamurunda krom 59–814, kurşun 38–198, bakır 15–148, çinko 34–196. Manisa (1999) çamurunda bakır 4,7–2.076, krom 8,8–1.146; Manisa AAT (2001–2002) çıkışında bakır 346, çinko 631.",
        date: "1999–2007",
        source: "EMA / Tez"
      },
      {
        label: "Sulama suyu, bor ve 2026 raporu",
        detail: "Menemen Sol Sahil taban suyunda (2011–2012) bor 0,9–1,5; fazlası bitkide yaprak yanması yapabilir. Manisa kuru üzümde kurşun 0,05–0,46, kadmiyum ort. 0,04. Ocak 2026 raporunda bromür, alüminyum, demir ve bakır tüm örneklerde sınır üstünde.",
        date: "2011–2026",
        source: "İZSU / MASKİ"
      }
    ],
    audio: {
      episode: "Deltanın Sesleri · Bölüm 03",
      duration: "04:10 · Sade Anlatım",
      title: "Nehirden Çamura ve Tarıma Uzanan Hat",
      desc: "Ağız ölçümleri, yukarı havza kayıtları ve bor/demir notu."
    },
    approach:
      "Demir ve alüminyum toprakta zaten vardır; sanayi ve evsel akışlarla karıştığında bulanıklık ve tortu yükü artar.",
    pills: ["Ağız: 2005", "Havza: 1999–2007", "3. Sınıf (2026)", "n=59"]
  },
  foca: {
    name: "Foça",
    hudTitle: "Foça · Dış Körfez & Koruma Alanı",
    coords: [38.6708, 26.7562],
    coordText: "38.6708° K · 26.7562° D",
    freshness: "2011 Çamur · Mayıs 2026 İzleme",
    tag: "Dış Körfez & 71,38 km² Koruma",
    title: "Foça: Dış Körfez ve Koruma Alanı",
    summary:
      "Dış Körfez çamurunda (2011) metaller İç Körfez'e göre daha düşük: krom 54–186, nikel 19–129, kurşun 5,4–26, cıva 0,22–0,91. Orta Körfez'de bu değerler daha yükseğe çıkabiliyor.",
    metrics: [
      { label: "Krom / Nikel (2011)", value: "54–186 / 19–129" },
      { label: "Kurşun / Cıva (2011)", value: "5,4–26 / 0,22–0,91" },
      { label: "Koruma Alanı", value: "71,38 km²" }
    ],
    hud: {
      water: { text: "2011 çamur: cıva 0,22–0,91, kurşun 5,4–26, krom 54–186, nikel 19–129.", stat: "186", label: "En Yüksek Krom" },
      survey: { text: "Foça anketi: n=63. 2026 deniz çayırı sayısal verisi yok.", stat: "n=63", label: "Anket" },
      note: { text: "E3 alanına dökülen dip çamurunun kendi metal analizi bulunamadı.", stat: "71,38", label: "km² Koruma" }
    },
    findings: [
      {
        label: "Dış Körfez dip çamuru",
        detail: "Cıva 0,22–0,91, kurşun 5,4–26, krom 54–186, bakır 6,5–35, nikel 19–129, çinko 28–122, kadmiyum 0,03–0,11. Orta Körfez değerleri bunun üstünde (krom 155–158, nikel 116–121).",
        date: "2011",
        source: "Küçüksezgin vd."
      },
      {
        label: "Akdeniz foku ve kıyı izleme",
        detail: "71,38 km² Foça Özel Çevre Koruma Bölgesi'nde Mayıs 2026 Akdeniz foku taraması kayıtlıdır. Bölgenin berraklığını korumak için dış akıntı ve kıyı baskısının birlikte izlenmesi önemlidir.",
        date: "Mayıs 2026",
        source: "SAD-AFAG / ÖÇK"
      },
      {
        label: "E3 dip çamuru döküm alanı notu",
        detail: "Foça–Karaburun açığına dökülen E3 çamurunun metal içeriğine dair bağımsız analiz açık kayıtlarda yer almıyor.",
        date: "Kayıt Eksik",
        source: "Açık Kaynak Taraması"
      }
    ],
    audio: {
      episode: "Deltanın Sesleri · Bölüm 04",
      duration: "03:45 · Sade Anlatım",
      title: "Dış Körfez Çamuru ve Foça Kıyıları",
      desc: "Dış Körfez ölçümleri ve koruma alanı notlarının kısa özeti."
    },
    approach:
      "2026 deniz çayırı sayısı ve E3 çamur analizi açık kayıtlarda yer almıyor; bu yüzden kesin varmış gibi yazılmıyor.",
    pills: ["Çamur: 2011", "71,38 km² ÖÇK", "n=63"]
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
    if (audioPlaying) { clearInterval(audioTimer); audioPlaying = false; if (icon) icon.textContent = "▶"; if (label) label.textContent = "Sade Özeti Dinle"; if (fill) fill.style.width = "0%"; return; }
    audioPlaying = true; let progress = 0;
    if (icon) icon.textContent = "⏸"; if (label) label.textContent = "Durdur"; showToast("Sesli anlatım önizlemesi oynatılıyor...");
    audioTimer = setInterval(() => {
      progress += 4; if (fill) fill.style.width = `${Math.min(100, progress)}%`;
      if (progress >= 100) { clearInterval(audioTimer); audioPlaying = false; if (icon) icon.textContent = "▶"; if (label) label.textContent = "Sade Özeti Dinle"; if (fill) fill.style.width = "0%"; }
    }, 300);
  });

  selectDistrict("cigli", false);
}

/* ---------------------------------------------------------
   12 SORULUK GEDİZ & KÖRFEZ TESTİ · HER 4 SORUDA AYRI ROZET
   --------------------------------------------------------- */
const QUIZ_POOL = [
  { q: "Gediz Nehri sularını hangi denize taşır?", options: ["İzmir Körfezi'ne", "Karadeniz'e", "Marmara Denizi'ne", "Van Gölü'ne"], answer: 0, feedback: "Gediz Nehri, havzasındaki suyu ve alüvyonu İzmir Körfezi'nin kuzeyindeki delta hattından denize ulaştırır." },
  { q: "Gediz Deltası hangi kuş türüyle en çok tanınır?", options: ["Penguenler", "Flamingolar", "Martılar", "Kargalar"], answer: 1, feedback: "Çiğli tuzlaları ve lagünleri, önemli flamingo üreme ve beslenme alanlarından biridir." },
  { q: "Çiğli, Karşıyaka, Menemen ve Foça'dan hangisi Gediz Nehri ağzına en yakındır?", options: ["Foça", "Menemen", "Çeşme", "Urla"], answer: 1, feedback: "Gediz Nehri'nin alt havzası ve delta geçişi Menemen ve Çiğli hattında denize açılır." },
  { q: "Sulak alanların kıyıdaki en temel doğal görevi nedir?", options: ["Dalga kırmak ve türlere yuva olmak", "Gemi trafiğini hızlandırmak", "Tuz üretimini durdurmak", "Yağmuru engellemek"], answer: 0, feedback: "Sulak alanlar hem kuş ve balıklar için yaşam alanıdır hem de taşkın/dalga yükünü tamponlar." },
  { q: "Gediz Deltası hangi uluslararası çevre sözleşmesiyle korunur?", options: ["Ramsar Sözleşmesi", "Basel Sözleşmesi", "Montrö Sözleşmesi", "CITES"], answer: 0, feedback: "Gediz Deltası, 1998'den bu yana Ramsar Sözleşmesi kapsamında uluslararası öneme sahip sulak alandır." },
  { q: "İç Körfez'de su yenilenmesinin yavaş olmasında hangi boğaz/geçit rol oynar?", options: ["Çanakkale Boğazı", "Yenikale Geçidi", "İstanbul Boğazı", "Mesina Boğazı"], answer: 1, feedback: "Yenikale Geçidi'nin sığ ve dar yapısı, İç Körfez ile Dış Körfez arasındaki su değişimini sınırlar." },
  { q: "Gediz Havzası'ndan suya karışan fazla besin tuzları neyi tetikler?", options: ["Alg çoğalması ve oksijen azalması", "Buzullaşma", "Tuzluluğun sıfırlanması", "Kaya erimesi"], answer: 0, feedback: "Fazla besin tuzu alg patlamalarına, ardından dipteki çürümeyle oksijensizleşmeye ve kokuya yol açar." },
  { q: "Kıyı ekosisteminde oksijen üretimi ve dip canlılarına yuva sağlayan bitki hangisidir?", options: ["Kavak ağaçları", "Deniz çayırları", "Kaktüsler", "Çam ormanları"], answer: 1, feedback: "Deniz çayırları (örneğin Posidonia oceanica) kıyı suyunu berraklaştırmaya ve yaşam alanı kurmaya yardımcı olur." },
  { q: "Deri sanayi veya atık sulardan gelen ağır metaller en çok nerede birikir?", options: ["Dip çamurunda", "Bulutlarda", "Kuru kumda", "Açık havada"], answer: 0, feedback: "Ağır metaller suda çözünmüş kalmaktan çok dipteki çamurda birikme eğilimindedir." },
  { q: "Gediz ve Körfez çalışmalarında 'havza bazlı yaklaşım' ne demektir?", options: ["Yalnızca tek bir plajı temizlemek", "Nehir, tarım, sanayi ve kıyıyı birlikte ele almak", "Ölçümleri durdurmak", "Sadece yaz aylarında bakmak"], answer: 1, feedback: "Nehir yukarıdan aşağıya yük taşıdığı için çözümde havza, sulama ve kıyı yönetimi birlikte değerlendirilir." },
  { q: "İzmir Körfezi'nin iç ve dış kesimleri arasındaki temel fark nedir?", options: ["İç Körfez'de su yenilenmesi daha yavaştır", "Dış Körfez tamamen tatlı sudur", "İç Körfez daha derindir", "İkisi arasında fark yoktur"], answer: 0, feedback: "İç Körfez'in sığ ve kapalı yapısı su değişimini yavaşlatır." },
  { q: "417 katılımcılı saha araştırmasında öne çıkan temel ihtiyaç nedir?", options: ["Verilerin gizlenmesi", "Açık ve anlaşılır bilimsel bilgilendirme", "Saha çalışmalarının bitmesi", "Tek ilçeye odaklanma"], answer: 1, feedback: "Katılımcıların önemli bir kısmı kirlilik kaynakları hakkında daha açık ve güvenilir bilgiye ihtiyaç duyduğunu belirtiyor." }
];

const BADGE_TIERS = {
  4: { pill: "4 / 4 · MAVİ PUSULA ROZETİ", title: "Delta Koruyucusu", sub: "4 sorunun tamamını doğru bildin; Gediz ve Körfez hattını net yakaladın.", border: "#00d4ff", glow: "rgba(0, 212, 255, 0.35)" },
  3: { pill: "3 / 4 · KIYI GÖZLEMCİSİ ROZETİ", title: "Körfez Kaşifi", sub: "3 doğruyla güçlü bir tur çıkardın; bir adım daha atarsan tam puan.", border: "#38ef7d", glow: "rgba(56, 239, 125, 0.28)" },
  2: { pill: "2 / 4 · DALGA YOLCUSU ROZETİ", title: "Havza Dostu", sub: "2 doğruyla temel bağlantıyı kurdun; yeni turla rozetini yükseltebilirsin.", border: "#38bdf8", glow: "rgba(56, 189, 248, 0.22)" },
  1: { pill: "1 / 4 · İLK DAMLA ROZETİ", title: "Maviye Adım", sub: "1 doğruyla yolculuğa başladın; haritadaki sade notlar işini kolaylaştırır.", border: "#f59e0b", glow: "rgba(245, 158, 11, 0.24)" },
  0: { pill: "0 / 4 · SAHA MİSAFİRİ ROZETİ", title: "Yeni Başlangıç", sub: "Bu turda hiç doğru çıkmadı; harita özetine göz atıp tekrar deneyebilirsin.", border: "#a78bfa", glow: "rgba(167, 139, 250, 0.24)" }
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
    activeShareText = `Ben (${userName}), Back to Blue Gediz & Körfez testinden ${quizScore}/4 yaparak "${tierTitle}" rozetini kazandım! #BackToBlueİzmir`;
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
    {
      tag: "Havza & Kıyı · İz Gazete",
      title: "Gediz Havzası can çekişiyor: Atıkların son durağı İzmir Körfezi",
      desc: "Havza boyunca taşınan kirlilik yükünün nehir hattı üzerinden Körfez kıyılarına etkisini ele alan haber.",
      date: "Arşiv Kaydı",
      url: "https://www.izgazete.net/gediz-havzasi-can-cekisiyor-atiklarin-son-duragi-izmir-korfezi"
    },
    {
      tag: "Bilim · DHA",
      title: "Bilim insanlarından İzmir Körfezi için havza bütününde değerlendirme",
      desc: "Akademik çevrelerin Körfez ve Gediz hattında birlikte izleme ve müdahale çağrısına dair haber.",
      date: "Arşiv Kaydı",
      url: "https://www.dha.com.tr/yerel-haberler/izmir/bilim-insanlarindan-izmir-korfezi-icin-havza-b-2861674"
    },
    {
      tag: "Temizlik · Gündeme Bakış",
      title: "İzmir Körfezi'nde temizlik harekâtı ve Gediz hattı müdahale planı",
      desc: "Körfez ve Gediz çevresinde planlanan temizlik ve iyileştirme adımlarına ilişkin haber özeti.",
      date: "Arşiv Kaydı",
      url: "https://www.gundemebakis.com/izmir-korfezinde-yeni-temizlik-harekati-basliyor-gedize-de-mudahale-edilecek"
    },
    {
      tag: "Hukuk & Çevre · soL",
      title: "İzmir Körfez Geçiş Projesi için yürütmeyi durdurma kararı",
      desc: "Körfez geçişine ilişkin alınan yürütmeyi durdurma kararını aktaran haber kaydı.",
      date: "Arşiv Kaydı",
      url: "https://haber.sol.org.tr/turkiye/izmir-korfez-gecis-projesi-icin-yurutmeyi-durdurma-karari-245368"
    }
  ];
  track.innerHTML = newsItems.map((n) => `
    <article class="news-card glass-card">
      <div>
        <div class="news-card-top"><span class="tag-pill">${n.tag}</span><span class="news-date">${n.date}</span></div>
        <h3>${n.title}</h3>
        <p>${n.desc}</p>
      </div>
      <a class="news-card-link" href="${n.url}" target="_blank" rel="noopener noreferrer">Habere git →</a>
    </article>
  `).join("");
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