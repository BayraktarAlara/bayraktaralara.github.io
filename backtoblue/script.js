/* =========================================================
   BACK TO BLUE — TAM KAPSAMLI SCRIPT.JS (GÜNCEL)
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

/* ---------------------------------------------------------
   1. ÜST KAYDIRMA ÇUBUĞU & MOBİL MENÜ
   --------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById("scrollWaterBar");
  const header = document.getElementById("siteHeader");
  if (!bar) return;

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 40);
    }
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

/* ---------------------------------------------------------
   2. HERO OKYANUS, İMLEÇ SU DAMLALARI & DALGA ANİMASYONU
   --------------------------------------------------------- */
function initOceanCanvas() {
  const canvas = document.getElementById("oceanCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, t = 0;
  let ripples = [];
  let droplets = [];
  let lastSpawn = 0;

  function resize() {
    w = canvas.width = canvas.offsetWidth || window.innerWidth;
    h = canvas.height = canvas.offsetHeight || window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  function spawnRippleAndDrops(clientX, clientY, isClick = false) {
    const rect = canvas.getBoundingClientRect();
    // İmleç canvas (hero) alanı dışındaysa çizme
    if (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    ) {
      return;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Genişleyen belirgin su halkası
    ripples.push({
      x,
      y,
      r: isClick ? 8 : 5,
      speed: isClick ? 3.2 : 2.0,
      alpha: isClick ? 0.9 : 0.65,
      decay: isClick ? 0.014 : 0.016
    });

    // Hareket eden su damlacıkları
    const count = isClick ? 10 : 3;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = isClick ? 1.4 + Math.random() * 2.5 : 0.6 + Math.random() * 1.4;
      droplets.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - (isClick ? 0.9 : 0.3),
        size: isClick ? 2.5 + Math.random() * 3.5 : 2 + Math.random() * 2.5,
        alpha: 0.85,
        decay: 0.015 + Math.random() * 0.01
      });
    }
  }

  // Tüm pencere üzerinden dinle (yazıların/butonların üstündeyken de çalışır)
  window.addEventListener("mousemove", (e) => {
    const now = performance.now();
    if (now - lastSpawn > 28) {
      lastSpawn = now;
      spawnRippleAndDrops(e.clientX, e.clientY, false);
    }
  });

  // Tıklayınca daha büyük sıçrama
  window.addEventListener("click", (e) => {
    spawnRippleAndDrops(e.clientX, e.clientY, true);
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    t += 0.012;

    const layers = [
      { amp: 24, freq: 0.004, speed: 1.0, color: "rgba(0, 119, 255, 0.16)", offset: 0.62 },
      { amp: 18, freq: 0.006, speed: 1.4, color: "rgba(34, 211, 238, 0.12)", offset: 0.68 },
      { amp: 14, freq: 0.008, speed: 1.8, color: "rgba(56, 189, 248, 0.10)", offset: 0.74 }
    ];

    layers.forEach((layer) => {
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 12) {
        const y =
          h * layer.offset +
          Math.sin(x * layer.freq + t * layer.speed) * layer.amp +
          Math.cos(x * layer.freq * 0.6 - t * 0.7) * (layer.amp * 0.45);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = layer.color;
      ctx.fill();
    });

    // Su halkalarını çiz
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(56, 189, 248, ${rp.alpha})`;
      ctx.lineWidth = 2;
      ctx.stroke();
      rp.r += rp.speed;
      rp.alpha -= rp.decay;
      if (rp.alpha <= 0) ripples.splice(i, 1);
    }

    // Su damlacıklarını çiz
    for (let i = droplets.length - 1; i >= 0; i--) {
      const d = droplets[i];
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(125, 211, 252, ${d.alpha})`;
      ctx.fill();
      d.x += d.vx;
      d.y += d.vy;
      d.vy += 0.03;
      d.alpha -= d.decay;
      if (d.alpha <= 0) droplets.splice(i, 1);
    }

    requestAnimationFrame(draw);
  }

  draw();
}

/* ---------------------------------------------------------
   3. DİKEY SU BERRAKLIĞI DENEYİMİ (#vizyon)
   --------------------------------------------------------- */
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

    const clarityPct = Math.round(28 + (v / 100) * 66);
    if (mClarity) mClarity.textContent = `%${clarityPct}`;

    if (v < 35) {
      if (badge) badge.textContent = "Mevcut Ekolojik Baskı";
      if (headline) headline.textContent = "Havza Yükü ve Kıyısal Koku Algısı";
      if (copy)
        copy.textContent =
          "Gediz Havzası boyunca taşınan çok kaynaklı yükler ve mevsimsel debi değişimleri su berraklığını azaltırken kıyı hattında koku algısını artırıyor.";
      if (mOdor) mOdor.textContent = "Yüksek";
      if (mEco) mEco.textContent = "Hassas";
    } else if (v < 72) {
      if (badge) badge.textContent = "Geçiş ve Rehabilitasyon";
      if (headline) headline.textContent = "Sirkülasyon ve Arıtma İyileşmesi";
      if (copy)
        copy.textContent =
          "Karadan gelen besin tuzu yükü kontrol altına alındıkça tabandaki oksijensizleşme geriliyor; kıyı boyunca su berraklığı ve oksijen seviyesi yükseliyor.";
      if (mOdor) mOdor.textContent = "Orta";
      if (mEco) mEco.textContent = "Dengeleniyor";
    } else {
      if (badge) badge.textContent = "2050 Mavi Dönüşüm Vizyonu";
      if (headline) headline.textContent = "Berrak Körfez ve Canlı Delta Ekosistemi";
      if (copy)
        copy.textContent =
          "Çok paydaşlı izleme ve şeffaf bilimsel yönetimle deniz çayırları güçleniyor, koku baskısı ortadan kalkıyor ve kamusal kıyı alanları yeniden canlanıyor.";
      if (mOdor) mOdor.textContent = "Düşük";
      if (mEco) mEco.textContent = "Sağlıklı";
    }
  }

  slider.addEventListener("input", (e) => update(e.target.value));
  update(slider.value);
}

/* ---------------------------------------------------------
   4. İNTERAKTİF İZMİR HARİTASI & 4 İLÇE VERİLERİ (#harita)
   --------------------------------------------------------- */
const DISTRICT_DATA = {
  cigli: {
    name: "Çiğli",
    hudTitle: "Çiğli · Gediz Deltası",
    coords: [38.4962, 26.9565],
    coordText: "38.4962° K · 26.9565° D",
    tag: "Ramsar Sulak Alan & Delta Hattı",
    title: "Çiğli: Gediz Deltası’nın Kalbi",
    summary:
      "Tuzla, lagünler ve kuş cennetiyle Türkiye’nin en önemli sulak alanlarından biri olan Çiğli kıyıları, hem yüksek biyolojik çeşitliliğe hem de yoğun havza baskısına ev sahipliği yapar.",
    metrics: [
      { label: "Anket Katılımı", value: "113 Kişi" },
      { label: "Yaşam Etkisi", value: "%89,4" },
      { label: "Kuş Türü", value: "~300 Tür" }
    ],
    hud: {
      water: { text: "İç Körfez su alışverişi yavaş; organik yük birikimi hassasiyet yaratıyor.", stat: "%89,4", label: "Yaşam Etkisi" },
      survey: { text: "Çiğli’den 113 katılımcı sahil kullanımının doğrudan etkilendiğini belirtiyor.", stat: "113", label: "Katılımcı" },
      note: { text: "Tuzla ve sazlıklar doğal bir filtre görevi görerek körfez dengesini korur.", stat: "Ramsar", label: "Koruma" }
    },
    findings: [
      { label: "Organik madde ve azot yükü", detail: "Ölçüm: Yüksek · Referansın ~2,1 katı · Risk: Kritik" },
      { label: "Mevsimsel koku ve ötrofikasyon", detail: "Ölçüm: Yaz aylarında pik · Risk: Yüksek" },
      { label: "Flamingo üreme alanı hassasiyeti", detail: "Türkiye popülasyonunun ~%33’ü · Koruma: Öncelikli" }
    ],
    audio: {
      episode: "Deltanın Sesleri · Bölüm 01",
      duration: "04:20 · Bilimsel Anlatım",
      title: "Tuzla’dan Körfez’e: Sulak Alanların Sessiz Filtresi",
      desc: "Gediz Deltası’nın kıyı ekosistemi için neden doğal bir arıtma ve yaşam kalkanı olduğunu anlatan sesli özet."
    },
    approach:
      "Saha anketimizde (n=384) Çiğli, en yüksek katılımın (113 yanıt) ve koku/kirlilik farkındalığının görüldüğü ilçe oldu.",
    pills: ["Ramsar Alanı", "Kuş Cenneti", "Doğal Filtre", "Kıyı İzleme"]
  },
  karsiyaka: {
    name: "Karşıyaka",
    hudTitle: "Karşıyaka · İç Körfez Kıyısı",
    coords: [38.4580, 27.1100],
    coordText: "38.4580° K · 27.1100° D",
    tag: "Yoğun Kamusal Kıyı Kullanımı",
    title: "Karşıyaka: Kıyı ve Kentlinin Buluşma Noktası",
    summary:
      "İzmir’in en yoğun yaya ve rekreasyon kıyı şeritlerinden biri olan Karşıyaka, körfezdeki görsel ve kokusal değişimlerin günlük yaşamda en hızlı hissedildiği bölgedir.",
    metrics: [
      { label: "Anket Katılımı", value: "106 Kişi" },
      { label: "Veri Beklentisi", value: "Yüksek" },
      { label: "Kıyı Hattı", value: "Kamusal Alan" }
    ],
    hud: {
      water: { text: "Sığ kıyı yapısı ve sınırlı akıntı nedeniyle alg birikimi hızlı görünür.", stat: "%84,9", label: "Algı Oranı" },
      survey: { text: "106 katılımcı şeffaf ve düzenli bilimsel bilgilendirme talep ediyor.", stat: "106", label: "Katılımcı" },
      note: { text: "Sahil şeridi, kirliliğin kamusal alan kullanımına etkisini en net gösterir.", stat: "İç Körfez", label: "Bölge" }
    },
    findings: [
      { label: "Çözünmüş oksijen dalgalanması", detail: "Ölçüm: Sıcak dönemlerde düşüş · Risk: Yüksek" },
      { label: "Bulanıklık ve ışık geçirgenliği", detail: "Ölçüm: Düşük (Sığ bölge) · Risk: Orta-Yüksek" },
      { label: "Kamusal kıyı kullanım sıklığı", detail: "Anket katılımcılarında yüksek duyarlılık" }
    ],
    audio: {
      episode: "Deltanın Sesleri · Bölüm 02",
      duration: "03:55 · Bilimsel Anlatım",
      title: "İç Körfez Akıntıları ve Kıyı Kullanımı",
      desc: "Yenikale Geçidi’nin dar yapısının Karşıyaka kıyılarındaki su yenilenmesini nasıl etkilediğini dinleyin."
    },
    approach:
      "Karşıyaka’dan katılan 106 kentli, bilimsel verilere anlaşılır biçimde erişmenin çözüm diyaloğunu güçlendireceğini vurguluyor.",
    pills: ["Kamusal Alan", "İç Körfez", "Şeffaf Veri", "Kentli Katılımı"]
  },
  menemen: {
    name: "Menemen",
    hudTitle: "Menemen · Gediz Nehri Ağzı",
    coords: [38.6062, 27.0689],
    coordText: "38.6062° K · 27.0689° D",
    tag: "Havza & Tarımsal Drenaj Girişi",
    title: "Menemen: Nehrin Körfez’le Buluştuğu Hat",
    summary:
      "Gediz Nehri’nin tarım ovasından geçerek denize ulaştığı Menemen hattı, havza boyunca biriken besin tuzu ve sediment yüklerinin deltaya giriş kapısıdır.",
    metrics: [
      { label: "Anket Katılımı", value: "59 Kişi" },
      { label: "Havza Etkisi", value: "Doğrudan" },
      { label: "Temel Yük", value: "Azot / Fosfor" }
    ],
    hud: {
      water: { text: "Tarımsal drenaj ve havza taşınımı nehir ağzında yoğunlaşır.", stat: "59", label: "Katılımcı" },
      survey: { text: "Katılımcılar havza-körfez bağlantısının daha çok anlatılmasını istiyor.", stat: "%44,5", label: "Veri İhtiyacı" },
      note: { text: "Çözüm yalnızca kıyıda değil, havzanın üst kesimlerinde başlar.", stat: "Havza", label: "Kaynak" }
    },
    findings: [
      { label: "Tarımsal azot ve fosfor taşınımı", detail: "Ölçüm: Mevsimsel artış · Risk: Yüksek" },
      { label: "Askıda katı madde (sediment)", detail: "Ölçüm: Yağışlı dönemde yüksek · Risk: Orta" },
      { label: "Nehir-delta etkileşimi", detail: "Bütünsel havza yönetimi gerektiriyor" }
    ],
    audio: {
      episode: "Deltanın Sesleri · Bölüm 03",
      duration: "04:10 · Bilimsel Anlatım",
      title: "Ova’dan Denize: Gediz Havzası’nın Yolculuğu",
      desc: "İç kesimlerden gelen tarımsal ve endüstriyel suların körfez dengesine etkisini anlatan kısa analiz."
    },
    approach:
      "Menemen verileri, deniz kirliliğinin sadece kıyı belediyelerinin değil tüm havza paydaşlarının ortak gündemi olması gerektiğini gösteriyor.",
    pills: ["Gediz Havzası", "Tarım Drenajı", "Sediment", "Bütünsel Çözüm"]
  },
  foca: {
    name: "Foça",
    hudTitle: "Foça · Dış Körfez & Deniz Çayırları",
    coords: [38.6708, 26.7562],
    coordText: "38.6708° K · 26.7562° D",
    tag: "Dış Körfez & Biyoçeşitlilik",
    title: "Foça: Akdeniz’in Akciğerleri ve Açık Deniz",
    summary:
      "Dış Körfez sınırında yer alan Foça kıyıları, açık deniz akıntılarıyla daha berrak kalsa da Posidonia oceanica (deniz çayırları) ve Akdeniz foku habitatı nedeniyle kırılgan bir öneme sahiptir.",
    metrics: [
      { label: "Anket Katılımı", value: "63 Kişi" },
      { label: "Su Berraklığı", value: "Yüksek" },
      { label: "Öncelik", value: "Koruma" }
    ],
    hud: {
      water: { text: "Açık deniz sirkülasyonu sayesinde su kalitesi iç körfeze göre daha yüksek.", stat: "63", label: "Katılımcı" },
      survey: { text: "Foça’daki katılımcılar önleyici koruma politikalarına güçlü destek veriyor.", stat: "Dış Körfez", label: "Konum" },
      note: { text: "Deniz çayırları (Posidonia) oksijen üreterek suyu doğal olarak süzer.", stat: "Özel Koruma", label: "Statü" }
    },
    findings: [
      { label: "Posidonia oceanica deniz çayırları", detail: "Durum: Hassas · Koruma: Öncelikli" },
      { label: "Açık deniz su değişimi", detail: "Ölçüm: Düzenli sirkülasyon · Risk: Düşük" },
      { label: "Kıyısal yapılaşma ve tekne baskısı", detail: "Ölçüm: Yazın artış · Risk: Orta" }
    ],
    audio: {
      episode: "Deltanın Sesleri · Bölüm 04",
      duration: "03:45 · Bilimsel Anlatım",
      title: "Mavi Kalmanın Şifresi: Deniz Çayırları",
      desc: "Foça açıklarındaki deniz çayırlarının iklim ve körfez temizliği için taşıdığı kritik rol."
    },
    approach:
      "63 katılımcının yanıtları, dış körfezdeki temiz görünümün kalıcı olması için iç körfez ve delta iyileşmesinin şart olduğunu ortaya koyuyor.",
    pills: ["Dış Körfez", "Deniz Çayırları", "Biyoçeşitlilik", "Önleyici Koruma"]
  }
};

function initInteractiveMap() {
  const mapEl = document.getElementById("izmirRealMap");
  if (!mapEl) return;

  let currentDistrict = "cigli";
  let currentHudMetric = "water";
  let map = null;
  let streetLayer = null;
  let satelliteLayer = null;
  let overlayGroups = { ecoZone: null, circulation: null, audioStops: null };

  if (typeof L !== "undefined") {
    map = L.map("izmirRealMap", {
      center: [38.54, 26.97],
      zoom: 10,
      zoomControl: false
    });

    // Açık tema OpenStreetMap katmanı
    streetLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);

    satelliteLayer = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { attribution: "Tiles &copy; Esri" }
    );

    overlayGroups.ecoZone = L.layerGroup([
      // Gediz Deltası Ramsar Sulak Alanı (Çiğli - Menemen kıyı hattı)
      L.polygon(
        [
          [38.562, 26.885],
          [38.550, 26.945],
          [38.490, 26.960],
          [38.465, 26.915],
          [38.485, 26.865]
        ],
        { color: "#38ef7d", fillColor: "#38ef7d", fillOpacity: 0.16, weight: 1.5 }
      ).bindTooltip("Gediz Deltası Ramsar Sulak Alanı", { sticky: true }),

      // Foça Kıyı & Deniz Çayırları (Posidonia oceanica) Koruma Bölgesi
      L.circle([38.672, 26.742], {
        radius: 2200,
        color: "#22d3ee",
        fillColor: "#22d3ee",
        fillOpacity: 0.18,
        weight: 1.5
      }).bindTooltip("Foça Deniz Çayırları (Posidonia oceanica)", { sticky: true })
    ]).addTo(map);

    overlayGroups.circulation = L.layerGroup([
      // Dış Körfez -> Yenikale Geçidi -> İç Körfez (Karşıyaka) su sirkülasyonu
      L.polyline(
        [
          [38.660, 26.770],
          [38.560, 26.835],
          [38.465, 26.920],
          [38.425, 27.015],
          [38.452, 27.105]
        ],
        {
          color: "#00d4ff",
          weight: 2.5,
          dashArray: "6, 8",
          opacity: 0.9
        }
      ).bindTooltip("İç–Dış Körfez Su Sirkülasyon Hattı", { sticky: true })
    ]).addTo(map);

    overlayGroups.audioStops = L.layerGroup().addTo(map);

    Object.keys(DISTRICT_DATA).forEach((key) => {
      const d = DISTRICT_DATA[key];

      // İlçe ana noktası (mavi)
      const marker = L.circleMarker(d.coords, {
        radius: 8,
        fillColor: "#00d4ff",
        color: "#ffffff",
        weight: 2,
        opacity: 1,
        fillOpacity: 0.95
      })
        .bindTooltip(`${d.name} · ${d.tag}`, { direction: "top" })
        .addTo(map);

      marker.on("click", () => selectDistrict(key, true));

      // Bilimsel Podcast Durağı (MOR - #a78bfa)
      const audioMarker = L.circleMarker([d.coords[0] + 0.011, d.coords[1] + 0.011], {
        radius: 7,
        fillColor: "#a78bfa",
        color: "#ffffff",
        weight: 2,
        opacity: 1,
        fillOpacity: 1
      })
        .bindTooltip(`🎧 ${d.audio.episode}`, { direction: "top" })
        .addTo(overlayGroups.audioStops);

      audioMarker.on("click", () => selectDistrict(key, true));
    });
  }

  function updateHud() {
    const d = DISTRICT_DATA[currentDistrict];
    const h = d.hud[currentHudMetric] || d.hud.water;
    const tEl = document.getElementById("mapHudTitle");
    const txtEl = document.getElementById("mapHudText");
    const valEl = document.getElementById("mapHudStatVal");
    const lblEl = document.getElementById("mapHudStatLabel");

    if (tEl) tEl.textContent = d.hudTitle;
    if (txtEl) txtEl.textContent = h.text;
    if (valEl) valEl.textContent = h.stat;
    if (lblEl) lblEl.textContent = h.label;

    document.querySelectorAll(".map-hud-pill").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.hudDistrict === currentDistrict);
    });
    document.querySelectorAll(".map-hud-metric-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.hudMetric === currentHudMetric);
    });
  }

  function selectDistrict(key, fly = true) {
    if (!DISTRICT_DATA[key]) return;
    currentDistrict = key;
    const d = DISTRICT_DATA[key];

    if (map && fly) {
      map.flyTo(d.coords, 11, { duration: 0.8 });
    }

    const coordsEl = document.getElementById("mapCoords");
    if (coordsEl) coordsEl.textContent = d.coordText;

    document.querySelectorAll(".district-tab").forEach((tab) => {
      const active = tab.dataset.district === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    const tag = document.getElementById("districtTag");
    const title = document.getElementById("districtTitle");
    const summary = document.getElementById("districtSummary");
    const metricsGrid = document.getElementById("districtMetricsGrid");
    const dataList = document.getElementById("districtDataList");
    const approach = document.getElementById("districtApproach");
    const pills = document.getElementById("districtPills");

    if (tag) tag.textContent = d.tag;
    if (title) title.textContent = d.title;
    if (summary) summary.textContent = d.summary;
    if (approach) approach.textContent = d.approach;

    if (metricsGrid) {
      metricsGrid.innerHTML = d.metrics
        .map(
          (m) => `
        <div class="mini-metric">
          <span class="mini-metric__label">${m.label}</span>
          <strong class="mini-metric__val">${m.value}</strong>
        </div>`
        )
        .join("");
    }

    if (dataList) {
      dataList.innerHTML = d.findings
        .map(
          (f) => `
        <li title="${f.detail}">
          <strong>${f.label}</strong>
          <span class="finding-detail">${f.detail}</span>
        </li>`
        )
        .join("");
    }

    const aEp = document.getElementById("audioEpisodeTag");
    const aDur = document.getElementById("audioDuration");
    const aTit = document.getElementById("audioTitle");
    const aDesc = document.getElementById("audioDesc");
    if (aEp) aEp.textContent = d.audio.episode;
    if (aDur) aDur.textContent = d.audio.duration;
    if (aTit) aTit.textContent = d.audio.title;
    if (aDesc) aDesc.textContent = d.audio.desc;

    if (pills) {
      pills.innerHTML = d.pills.map((p) => `<span class="tag-pill">${p}</span>`).join("");
    }

    updateHud();
  }

  document.querySelectorAll(".district-tab").forEach((btn) => {
    btn.addEventListener("click", () => selectDistrict(btn.dataset.district, true));
  });

  document.querySelectorAll(".map-hud-pill").forEach((btn) => {
    btn.addEventListener("click", () => selectDistrict(btn.dataset.hudDistrict, true));
  });

  document.querySelectorAll(".map-hud-metric-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentHudMetric = btn.dataset.hudMetric;
      updateHud();
    });
  });

  document.getElementById("mapResetViewBtn")?.addEventListener("click", () => {
    if (map) map.flyTo([38.54, 26.97], 10, { duration: 0.7 });
  });

  document.querySelectorAll(".map-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".map-mode-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (!map) return;
      if (btn.dataset.layer === "satellite") {
        map.removeLayer(streetLayer);
        map.addLayer(satelliteLayer);
      } else {
        map.removeLayer(satelliteLayer);
        map.addLayer(streetLayer);
      }
    });
  });

  document.querySelectorAll(".layer-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.overlay;
      const isActive = btn.classList.toggle("is-active");
      if (!map || !overlayGroups[key]) return;
      if (isActive) map.addLayer(overlayGroups[key]);
      else map.removeLayer(overlayGroups[key]);
    });
  });

  let audioTimer = null;
  let audioPlaying = false;
  document.getElementById("audioPlayBtn")?.addEventListener("click", () => {
    const icon = document.getElementById("audioPlayIcon");
    const label = document.getElementById("audioPlayLabel");
    const fill = document.getElementById("audioProgressFill");

    if (audioPlaying) {
      clearInterval(audioTimer);
      audioPlaying = false;
      if (icon) icon.textContent = "▶";
      if (label) label.textContent = "Bilimsel Özeti Dinle";
      if (fill) fill.style.width = "0%";
      return;
    }

    audioPlaying = true;
    let progress = 0;
    if (icon) icon.textContent = "⏸";
    if (label) label.textContent = "Durdur";
    showToast("Sesli anlatım önizlemesi oynatılıyor...");

    audioTimer = setInterval(() => {
      progress += 4;
      if (fill) fill.style.width = `${Math.min(100, progress)}%`;
      if (progress >= 100) {
        clearInterval(audioTimer);
        audioPlaying = false;
        if (icon) icon.textContent = "▶";
        if (label) label.textContent = "Bilimsel Özeti Dinle";
        if (fill) fill.style.width = "0%";
      }
    }, 300);
  });

  selectDistrict("cigli", false);
}

/* ---------------------------------------------------------
   5. BİLİMSEL FARKINDALIK TESTİ (TEKRARSIZ & SEVİYELİ ROZET)
   --------------------------------------------------------- */
const QUIZ_POOL = [
  {
    q: "Gediz Deltası, Türkiye'deki toplam flamingoların yaklaşık yüzde kaçına ev sahipliği yapar?",
    options: ["%10", "%25", "%33 (Üçte biri)", "%5"],
    answer: 2,
    feedback: "Doğru! Gediz Deltası, dünyadaki flamingoların yaklaşık %10'una ve Türkiye'deki üreyen popülasyonun yaklaşık üçte birine ev sahipliği yapar."
  },
  {
    q: "İzmir Körfezi'nin iç kesimlerinde su sirkülasyonunun yavaş olmasının temel coğrafi nedeni nedir?",
    options: ["Akıntının tersine dönmesi", "Yenikale Geçidi'nin sığ ve dar yapısı", "Rüzgârın hiç esmemesi", "Deniz seviyesinin çok yüksek olması"],
    answer: 1,
    feedback: "Yenikale Geçidi'nin dar ve sığ yapısı nedeniyle İç Körfez ile Dış Körfez arasındaki su alışverişi sınırlı kalır."
  },
  {
    q: "Gediz Deltası hangi uluslararası sözleşme kapsamında 'Önemli Sulak Alan' olarak korunmaktadır?",
    options: ["Paris İklim Anlaşması", "Ramsar Sözleşmesi", "Kyoto Protokolü", "Cenevre Sözleşmesi"],
    answer: 1,
    feedback: "Gediz Deltası, 1998 yılından bu yana Ramsar Sözleşmesi kapsamında uluslararası öneme sahip sulak alan statüsündedir."
  },
  {
    q: "Foça ve çevresinde kıyı ekosisteminin sağlığı için kritik rol oynayan deniz bitkisi hangisidir?",
    options: ["Posidonia oceanica (Deniz çayırları)", "Kırmızı Mercanlar", "Mavi Yengeçler", "Deniz Anaları"],
    answer: 0,
    feedback: "Posidonia oceanica (deniz çayırları), oksijen üreterek, suyu süzerek ve yavru balıklara barınak sağlayarak Akdeniz'in akciğerleri görevini görür."
  },
  {
    q: "417 katılımcılı saha anketimize göre, katılımcıların yüzde kaçı kirlilik kaynakları hakkında 'hiç' veya 'çok az' bilgisi olduğunu belirtmiştir?",
    options: ["%12,4", "%28,0", "%44,5", "%76,2"],
    answer: 2,
    feedback: "Saha verilerimize göre %44,5'lik bir kesim kirlilik kaynaklarına dair bilimsel ve şeffaf bilgiye ihtiyaç duyuyor."
  },
  {
    q: "İzmir Körfezi'nde zaman zaman yaşanan yoğun koku probleminin temel biyolojik tetikleyicisi nedir?",
    options: ["Plastik atıkların erimesi", "Ötrofikasyon ve oksijensizleşme (anoksi)", "Gemi motorlarının sesi", "Yüksek tuzluluk oranı"],
    answer: 1,
    feedback: "Azot ve fosfor yükünün artmasıyla oluşan alg patlamaları ve dipteki oksijensizleşme, kokuya yol açar."
  },
  {
    q: "Gediz Nehri havzasında taşınan kirlilik yükü temel olarak hangi unsurlardan kaynaklanır?",
    options: ["Sadece balıkçı tekneleri", "Tarımsal/endüstriyel atıklar ve evsel deşarjlar", "Yalnızca yağmur suları", "Doğal volkanik hareketler"],
    answer: 1,
    feedback: "Gediz Havzası'ndaki kirlilik; tarım, sanayi ve kentsel atıkların birleşimi olan çok kaynaklı yüklerden oluşur."
  },
  {
    q: "Back to Blue anketinde (n=384), katılımcıların yüzde kaçı kirliliğin günlük yaşamını etkilediğini söylemiştir?",
    options: ["%83,9", "%50,2", "%31,4", "%19,8"],
    answer: 0,
    feedback: "Katılımcıların %83,9 gibi büyük bir çoğunluğu kirliliğin doğrudan açık alan ve kıyı kullanımını etkilediğini vurguluyor."
  },
  {
    q: "Çiğli bölgesindeki Tuzla ve sulak alanların biyolojik çeşitlilik açısından en önemli özelliği nedir?",
    options: ["Yüzme alanlarının çokluğu", "Yaklaşık 300 kuş türüne ev sahipliği yapması", "Bölgede hiç rüzgâr esmemesi", "Sadece kışın su tutması"],
    answer: 1,
    feedback: "Gediz Deltası, Türkiye'deki kuş türlerinin yarıdan fazlası olan yaklaşık 300 farklı kuş türünün göç ve üreme alanıdır."
  },
  {
    q: "Deniz kirliliğiyle mücadelede 'yapıcı kent diyaloğu' neyi hedefler?",
    options: ["Sadece suçlu aramayı", "Bilimsel veri şeffaflığı ve çok paydaşlı çözümü", "Verileri halktan gizlemeyi", "Sadece tek bir kurumun çalışmasını"],
    answer: 1,
    feedback: "Back to Blue yaklaşımı, bilimsel verileri şeffaflaştırarak kentliler, akademi ve yerel yönetimler arasında ortak çözüm köprüsü kurar."
  },
  {
    q: "Menemen Ovası'ndan körfeze ulaşan tarımsal drenaj sularındaki hangi maddeler alg patlamasını tetikler?",
    options: ["Kalsiyum ve Demir", "Azot ve Fosfor bileşikleri", "Oksijen ve Hidrojen", "Tuz ve Kum"],
    answer: 1,
    feedback: "Gübre kaynaklı azot ve fosfor bileşikleri suya karıştığında aşırı alg çoğalmasına neden olarak su berraklığını azaltır."
  },
  {
    q: "İzmir Körfezi'nin ekolojik olarak iyileştirilmesi hangi küresel hedefle doğrudan örtüşür?",
    options: ["SKH 14: Sudaki Yaşam", "SKH 1: Yoksulluğa Son", "SKH 4: Nitelikli Eğitim", "SKH 8: İnsana Yakışır İş"],
    answer: 0,
    feedback: "BM Sürdürülebilir Kalkınma Hedefleri'nden 14. madde (Sudaki Yaşam), deniz ve kıyı ekosistemlerinin korunmasını kapsar."
  }
];

const BADGE_TIERS = {
  4: {
    pill: "4 / 4 · EN YÜKSEK SEVİYE",
    title: "Maviye Dönüş Elçisi",
    sub: "Tüm soruları eksiksiz yanıtlayarak Körfez ve Gediz Deltası hakkında en üst düzey ekolojik farkındalığa ulaştı!",
    border: "#00d4ff",
    glow: "rgba(0, 212, 255, 0.35)"
  },
  3: {
    pill: "3 / 4 · İLERİ SEVİYE",
    title: "Körfez Gözlemcisi",
    sub: "Harika bir sonuç! Gediz Deltası ve İzmir Körfezi dinamiklerini yakından takip eden bilinçli bir gözlemci olduğunu kanıtladın.",
    border: "#38ef7d",
    glow: "rgba(56, 239, 125, 0.28)"
  },
  2: {
    pill: "2 / 4 · ORTA SEVİYE",
    title: "Delta Destekçisi",
    sub: "İyi başlangıç! Körfez için farkındalık yolculuğunda önemli adımlar attın. Yeni sorularla bilgini daha da derinleştirebilirsin.",
    border: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.22)"
  },
  1: {
    pill: "1 / 4 · BAŞLANGIÇ SEVİYESİ",
    title: "Maviye Adım",
    sub: "İzmir Körfezi ve Gediz Deltası'nı keşfetmeye ilk adımı attın. İnteraktif haritayı inceleyip yeni sorularla tekrar dene!",
    border: "#7dd3fc",
    glow: "rgba(125, 211, 252, 0.18)"
  },
  0: {
    pill: "0 / 4 · KEŞİF SEVİYESİ",
    title: "Maviye Adım",
    sub: "Harika bir keşif fırsatı! Sitedeki bilimsel harita ve sesli anlatımlara göz atıp yeni sorularla rozetini yükseltebilirsin.",
    border: "#94a3b8",
    glow: "rgba(148, 163, 184, 0.16)"
  }
};

function initQuiz() {
  const qBody = document.getElementById("quizQuestionBody");
  const rBody = document.getElementById("quizResultBody");
  if (!qBody || !rBody) return;

  let seenIndices = new Set();
  let currentQuestions = [];
  let currentQIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let activeShareText = "";

  function pickFourFreshQuestions() {
    let available = QUIZ_POOL.map((_, idx) => idx).filter((idx) => !seenIndices.has(idx));
    if (available.length < 4) {
      seenIndices.clear();
      available = QUIZ_POOL.map((_, idx) => idx);
    }
    for (let i = available.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [available[i], available[j]] = [available[j], available[i]];
    }
    const chosen = available.slice(0, 4);
    chosen.forEach((idx) => seenIndices.add(idx));
    return chosen.map((idx) => QUIZ_POOL[idx]);
  }

  function startRound() {
    currentQuestions = pickFourFreshQuestions();
    currentQIndex = 0;
    quizScore = 0;
    quizAnswered = false;

    qBody.hidden = false;
    qBody.style.display = "block";
    rBody.hidden = true;
    rBody.style.display = "none";

    const locked = document.getElementById("badgeLockedView");
    const unlocked = document.getElementById("badgeUnlockedView");
    if (locked) {
      locked.hidden = true;
      locked.style.display = "none";
    }
    if (unlocked) {
      unlocked.hidden = false;
      unlocked.style.display = "block";
    }

    renderQuestion();
  }

  function renderQuestion() {
    const qData = currentQuestions[currentQIndex];
    const stepLabel = document.getElementById("quizStepLabel");
    const scoreLabel = document.getElementById("quizScoreLabel");
    const barFill = document.getElementById("quizBarFill");
    const qText = document.getElementById("quizQuestionText");
    const optionsGrid = document.getElementById("quizOptionsGrid");
    const feedbackBox = document.getElementById("quizFeedbackBox");

    if (stepLabel) stepLabel.textContent = `Soru ${currentQIndex + 1} / 4`;
    if (scoreLabel) scoreLabel.textContent = `Doğru: ${quizScore} / 4`;
    if (barFill) barFill.style.width = `${((currentQIndex + 1) / 4) * 100}%`;
    if (qText) qText.textContent = qData.q;
    if (feedbackBox) {
      feedbackBox.hidden = true;
      feedbackBox.style.display = "none";
    }
    quizAnswered = false;

    if (optionsGrid) {
      optionsGrid.innerHTML = "";
      qData.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option-btn";
        btn.textContent = opt;
        btn.addEventListener("click", () => handleAnswer(idx, btn));
        optionsGrid.appendChild(btn);
      });
    }
  }

  function handleAnswer(selectedIdx, selectedBtn) {
    if (quizAnswered) return;
    quizAnswered = true;

    const qData = currentQuestions[currentQIndex];
    const allBtns = document.querySelectorAll(".quiz-option-btn");
    allBtns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === qData.answer) btn.classList.add("is-correct");
    });

    if (selectedIdx === qData.answer) {
      quizScore++;
      selectedBtn.classList.add("is-correct");
    } else {
      selectedBtn.classList.add("is-wrong");
    }

    const scoreLabel = document.getElementById("quizScoreLabel");
    if (scoreLabel) scoreLabel.textContent = `Doğru: ${quizScore} / 4`;

    const feedbackText = document.getElementById("quizFeedbackText");
    const nextBtn = document.getElementById("quizNextBtn");
    const feedbackBox = document.getElementById("quizFeedbackBox");

    if (feedbackText) feedbackText.textContent = qData.feedback;
    if (nextBtn) nextBtn.textContent = currentQIndex < 3 ? "Sonraki Soru →" : "Rozetimi Gör →";
    if (feedbackBox) {
      feedbackBox.hidden = false;
      feedbackBox.style.display = "block";
    }
  }

  function showResult() {
    qBody.hidden = true;
    qBody.style.display = "none";

    rBody.hidden = false;
    rBody.style.display = "block";

    const unlocked = document.getElementById("badgeUnlockedView");
    const locked = document.getElementById("badgeLockedView");
    if (unlocked) {
      unlocked.hidden = false;
      unlocked.style.display = "block";
    }
    if (locked) {
      locked.hidden = true;
      locked.style.display = "none";
    }

    const tier = BADGE_TIERS[quizScore] || BADGE_TIERS[0];
    const badgeCard = document.getElementById("ambassadorBadgeCard");
    const pill = document.getElementById("badgeScorePill") || badgeCard?.querySelector(".badge-score-pill");
    const title = document.getElementById("badgeCardTitle") || badgeCard?.querySelector(".badge-card-title");
    const sub = document.getElementById("badgeCardSub") || badgeCard?.querySelector(".badge-card-sub");

    if (pill) pill.textContent = tier.pill;
    if (title) title.textContent = tier.title;
    if (sub) sub.textContent = tier.sub;
    if (badgeCard) {
      badgeCard.style.borderColor = tier.border;
      badgeCard.style.boxShadow = `0 20px 50px ${tier.glow}`;
    }

    updateShareLinks(tier.title);
  }

  function updateShareLinks(tierTitle) {
    const nameEl = document.getElementById("ambassadorDisplayName");
    const userName = nameEl ? nameEl.textContent.trim() : "İzmir Kentlisi";
    activeShareText = `Ben (${userName}), Back to Blue İzmir Körfezi testinden ${quizScore}/4 yaparak "${tierTitle}" rozetini kazandım! #BackToBlueİzmir`;
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(activeShareText);

    const wa = document.getElementById("shareWhatsappBtn");
    const li = document.getElementById("shareLinkedinBtn");
    const x = document.getElementById("shareXBtn");
    if (wa) wa.href = `https://wa.me/?text=${text}%20${url}`;
    if (li) li.href = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    if (x) x.href = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
  }

  document.getElementById("quizNextBtn")?.addEventListener("click", () => {
    if (currentQIndex < 3) {
      currentQIndex++;
      renderQuestion();
    } else {
      showResult();
    }
  });

  document.getElementById("quizRestartBtn")?.addEventListener("click", startRound);

  document.getElementById("applyBadgeNameBtn")?.addEventListener("click", () => {
    const input = document.getElementById("ambassadorNameInput");
    const display = document.getElementById("ambassadorDisplayName");
    const val = input ? input.value.trim() : "";
    if (val && display) {
      display.textContent = val;
      const tier = BADGE_TIERS[quizScore] || BADGE_TIERS[0];
      updateShareLinks(tier.title);
      showToast("İsmin rozetine eklendi!");
    }
  });

  document.getElementById("copyBadgeTextBtn")?.addEventListener("click", () => {
    navigator.clipboard?.writeText(activeShareText).then(() => {
      showToast("Paylaşım metni kopyalandı!");
    });
  });

  document.getElementById("shareNativeBtn")?.addEventListener("click", () => {
    if (navigator.share) {
      navigator.share({ title: "Back to Blue Rozetim", text: activeShareText, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(activeShareText).then(() => {
        showToast("Metin kopyalandı! Instagram hikâyende paylaşabilirsin.");
      });
    }
  });

  document.getElementById("downloadBadgeBtn")?.addEventListener("click", () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext("2d");
    const tier = BADGE_TIERS[quizScore] || BADGE_TIERS[0];
    const nameEl = document.getElementById("ambassadorDisplayName");
    const userName = nameEl ? nameEl.textContent.trim() : "İzmir Kentlisi";

    const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
    grad.addColorStop(0, "#030b17");
    grad.addColorStop(1, "#0a2540");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1080);

    ctx.strokeStyle = tier.border;
    ctx.lineWidth = 10;
    ctx.strokeRect(54, 54, 972, 972);

    ctx.fillStyle = tier.border;
    ctx.font = "bold 32px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(tier.pill, 540, 220);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "28px sans-serif";
    ctx.fillText("Back to Blue · Gediz Deltası & İzmir Körfezi", 540, 310);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 72px sans-serif";
    ctx.fillText(tier.title, 540, 460);

    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 54px sans-serif";
    ctx.fillText(userName, 540, 580);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "28px sans-serif";
    ctx.fillText("İzmir Körfezi ve Gediz Deltası'nın", 540, 720);
    ctx.fillText("mavi dönüşüm vizyonuna katıldı.", 540, 765);

    ctx.fillStyle = "#38ef7d";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText("#BackToBlueİzmir · İzmir Kent Konseyi İş Birliğiyle", 540, 920);

    const link = document.createElement("a");
    link.download = `back-to-blue-rozet-${quizScore}-4.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Rozetin PNG olarak indirildi!");
  });

  startRound();
}

/* ---------------------------------------------------------
   6. KAMPANYA BİLEŞENLERİ (#strateji)
   --------------------------------------------------------- */
function initPillars() {
  const grid = document.getElementById("pillarsGrid");
  if (!grid) return;

  const pillars = [
    {
      num: "01",
      title: "Bilimsel Veri Şeffaflığı",
      desc: "Karmaşık ekolojik raporları ve su kalitesi ölçümlerini herkesin kolayca okuyabileceği interaktif görselleştirmelere dönüştürüyoruz."
    },
    {
      num: "02",
      title: "İnteraktif Saha Deneyimi",
      desc: "4 odak ilçeyi kapsayan harita, sesli anlatımlar ve seviyeli bilgi testiyle pasif okumadan aktif keşfe geçiyoruz."
    },
    {
      num: "03",
      title: "417 Katılımcılı Saha Araştırması",
      desc: "Eksiksiz tamamlanan 384 anketle kentlilerin algısını, günlük yaşam etkisini ve bilgi beklentisini veriye dayalı ortaya koyuyoruz."
    },
    {
      num: "04",
      title: "Çok Paydaşlı Diyalog",
      desc: "İzmir Kent Konseyi iş birliğiyle kutuplaşma yerine bilimsel, yapıcı ve çözüm odaklı kamusal iletişim alanı açıyoruz."
    }
  ];

  grid.innerHTML = pillars
    .map(
      (p) => `
    <article class="pillar-card glass-card reveal is-visible">
      <span class="pillar-num">${p.num}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </article>`
    )
    .join("");
}

/* ---------------------------------------------------------
   7. GEDİZ HABERLERİ KARUSELİ (#haberler)
   --------------------------------------------------------- */
function initNewsCarousel() {
  const track = document.getElementById("newsTrack");
  if (!track) return;

  const newsItems = [
    {
      tag: "Saha Notu · Çiğli",
      title: "Gediz Deltası'nda Mevsimsel Kuş Gözlemi ve Su Seviyesi Takibi",
      desc: "Lagünlerdeki tuzluluk ve su seviyesi değişimleri göçmen kuş popülasyonunun beslenme alanlarını doğrudan etkiliyor.",
      date: "2026 Güncel"
    },
    {
      tag: "Veri Analizi · Havza",
      title: "İç Körfez Sirkülasyonu ve Sıcaklık Artışının Oksijen Dengesine Etkisi",
      desc: "Yaz aylarında yüzey sıcaklığının artmasıyla birlikte dikey karışım yavaşlıyor ve taban oksijen değerleri hassaslaşıyor.",
      date: "2026 Güncel"
    },
    {
      tag: "Anket Bulgusu",
      title: "Katılımcıların %83,9’u Kirliliğin Sahil Kullanımını Etkilediğini Söylüyor",
      desc: "Çiğli, Karşıyaka, Menemen ve Foça hattında yürütülen araştırma şeffaf bilgi talebinin yüksekliğini ortaya koydu.",
      date: "n = 384 Analiz"
    },
    {
      tag: "Ekoloji · Foça",
      title: "Posidonia oceanica Deniz Çayırları Körfez İçin Doğal Oksijen Kaynağı",
      desc: "Dış Körfez sınırındaki çayırların korunması, su berraklığı ve denizel biyoçeşitliliğin devamı için kritik önem taşıyor.",
      date: "Bilimsel Rapor"
    }
  ];

  track.innerHTML = newsItems
    .map(
      (n) => `
    <article class="news-card glass-card">
      <div class="news-card-top">
        <span class="tag-pill">${n.tag}</span>
        <span class="news-date">${n.date}</span>
      </div>
      <h3>${n.title}</h3>
      <p>${n.desc}</p>
    </article>`
    )
    .join("");

  document.getElementById("newsPrevBtn")?.addEventListener("click", () => {
    track.scrollBy({ left: -340, behavior: "smooth" });
  });
  document.getElementById("newsNextBtn")?.addEventListener("click", () => {
    track.scrollBy({ left: 340, behavior: "smooth" });
  });
}

/* ---------------------------------------------------------
   8. PAYDAŞ AĞI & KENT KONSEYİ ETKİNLİKLERİ (#paydaslar)
   --------------------------------------------------------- */
function initStakeholdersAndEvents() {
  const sGrid = document.getElementById("stakeholderGrid");
  const eGrid = document.getElementById("councilEventsGrid");

  if (sGrid) {
    const stakeholders = [
      { role: "Kurumsal İş Birliği", name: "İzmir Kent Konseyi", desc: "Kamusal diyalog, yerel katılım ve kent konseyi çalışma gruplarıyla köprü." },
      { role: "Akademik Çerçeve", name: "Yaşar Üniversitesi", desc: "Yeni Medya ve İletişim Bölümü bitirme projesi kapsamında bilimsel veri doğrulama." },
      { role: "Hedef Ekosistem", name: "Gediz Deltası & Körfez", desc: "Çiğli, Karşıyaka, Menemen ve Foça hattında bütüncül havza farkındalığı." }
    ];
    sGrid.innerHTML = stakeholders
      .map(
        (s) => `
      <div class="stakeholder-card glass-card reveal is-visible">
        <span class="eyebrow">${s.role}</span>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
      </div>`
      )
      .join("");
  }

  if (eGrid) {
    const events = [
      { title: "Körfez ve İklim Söyleşisi", meta: "Açık Katılımlı Panel · İzmir" },
      { title: "Gediz Deltası Doğa Yürüyüşü", meta: "Kıyı Farkındalık Buluşması · Çiğli" },
      { title: "Kentte Veri Şeffaflığı Atölyesi", meta: "Gençlik & Ekoloji Meclisi" }
    ];
    eGrid.innerHTML = events
      .map(
        (ev) => `
      <div class="council-event-item">
        <strong>${ev.title}</strong>
        <span>${ev.meta}</span>
      </div>`
      )
      .join("");
  }
}

/* ---------------------------------------------------------
   9. ANKET HEDEF HALKASI (#anket)
   --------------------------------------------------------- */
function initSurveyRing() {
  const circle = document.getElementById("surveyRingFill");
  if (!circle) return;
  const radius = 66;
  const circumference = 2 * Math.PI * radius;
  circle.style.strokeDasharray = `${circumference}`;
  circle.style.strokeDashoffset = "0";
}

/* ---------------------------------------------------------
   10. ALT BİLGİ & PAYLAŞIM BUTONLARI
   --------------------------------------------------------- */
function initFooterAndShareActions() {
  document.getElementById("shareLinkBtn")?.addEventListener("click", () => {
    navigator.clipboard?.writeText(window.location.href).then(() => {
      showToast("Kampanya bağlantısı kopyalandı!");
    });
  });

  document.getElementById("footerEmailBtn")?.addEventListener("click", () => {
    navigator.clipboard?.writeText("iletisim@backtoblueizmir.org").then(() => {
      showToast("E-posta adresi kopyalandı!");
    });
  });
}
