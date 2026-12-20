/* =========================================================
   BİLİMSEL FARKINDALIK TESTİ (TEKRARSIZ HAVUZ & SEVİYELİ ROZET)
   ========================================================= */
const QUIZ_POOL = [
  {
    q: "Gediz Deltası, Türkiye'deki toplam flamingoların yaklaşık yüzde kaçına ev sahipliği yapar?",
    options: ["%10", "%25", "%33 (Üçte biri)", "%5"],
    answer: 2,
    feedback: "Doğru! Gediz Deltası, dünyadaki tüm flamingoların yaklaşık %10'una ve Türkiye'deki üreyen popülasyonun yaklaşık üçte birine ev sahipliği yapar."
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
    q: "Foça ve çevresinde kıyı ekosisteminin sağlığı için kritik rol oynayan deniz canlısı/bitkisi hangisidir?",
    options: ["Posidonia oceanica (Deniz çayırları)", "Kırmızı Mercanlar", "Mavi Yengeçler", "Deniz Anaları"],
    answer: 0,
    feedback: "Posidonia oceanica (deniz çayırları), oksijen üreterek, suyu süzerek ve yavru balıklara barınak sağlayarak Akdeniz'in akciğerleri görevini görür."
  },
  {
    q: "Projemizdeki 417 katılımcılı saha anketine göre, katılımcıların yüzde kaçı kirlilik kaynakları hakkında 'hiç' veya 'çok az' bilgisi olduğunu belirtmiştir?",
    options: ["%12,4", "%28,0", "%44,5", "%76,2"],
    answer: 2,
    feedback: "Saha verilerimize göre %44,5'lik bir kesim kirlilik kaynaklarına dair bilimsel ve şeffaf bilgiye ihtiyaç duyuyor."
  },
  {
    q: "İzmir Körfezi'nde zaman zaman yaşanan yoğun koku probleminin temel biyolojik tetikleyicisi nedir?",
    options: ["Plastik atıkların erimesi", "Ötrofikasyon ve oksijensizleşme (anoksi)", "Gemi motorlarının sesi", "Yüksek tuzluluk oranı"],
    answer: 1,
    feedback: "Azot ve fosfor yükünün artmasıyla oluşan alg patlamaları (ötrofikasyon) ve dipteki oksijensizleşme, hidrojen sülfür gazı açığa çıkararak kokuya yol açar."
  },
  {
    q: "Gediz Nehri havzasında taşınan kirlilik yükü temel olarak hangi iki unsurdan kaynaklanır?",
    options: ["Sadece balıkçı tekneleri", "Tarımsal/endüstriyel atıklar ve evsel deşarjlar", "Yalnızca yağmur suları", "Doğal volkanik hareketler"],
    answer: 1,
    feedback: "Gediz Havzası'ndaki kirlilik tek bir noktadan değil; tarım, sanayi ve kentsel atıkların birleşimi olan çok kaynaklı yüklerden oluşur."
  },
  {
    q: "Back to Blue anketinde (n=384), katılımcıların yüzde kaçı körfez kirliliğinin günlük yaşamını ve sahil kullanımını etkilediğini söylemiştir?",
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
    feedback: "Back to Blue yaklaşımı, kutuplaşma yerine bilimsel verileri şeffaflaştırarak kentliler, akademi ve yerel yönetimler arasında ortak çözüm köprüsü kurar."
  },
  {
    q: "Menemen Ovası'ndan körfeze ulaşan tarımsal drenaj sularındaki hangi maddeler sucul ekosistemde alg patlamasını tetikler?",
    options: ["Kalsiyum ve Demir", "Azot ve Fosfor bileşikleri", "Oksijen ve Hidrojen", "Tuz ve Kum"],
    answer: 1,
    feedback: "Gübre kaynaklı azot ve fosfor bileşikleri suya karıştığında aşırı alg çoğalmasına neden olarak su berraklığını azaltır."
  },
  {
    q: "İzmir Körfezi'nin ekolojik olarak iyileştirilmesi hangi küresel hedefle doğrudan örtüşür?",
    options: ["SKH 14: Sudaki Yaşam", "SKH 1: Yoksulluğa Son", "SKH 4: Nitelikli Eğitim", "SKH 8: İnsana Yakışır İş"],
    answer: 0,
    feedback: "Birleşmiş Milletler Sürdürülebilir Kalkınma Hedefleri'nden 14. madde (Sudaki Yaşam), deniz ve kıyı ekosistemlerinin korunmasını kapsar."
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

let seenQuestionIndices = new Set();
let currentQuestions = [];
let currentQIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function pickFourFreshQuestions() {
  let available = QUIZ_POOL
    .map((_, idx) => idx)
    .filter(idx => !seenQuestionIndices.has(idx));

  // Eğer havuzda 4'ten az yeni soru kaldıysa geçmişi sıfırla
  if (available.length < 4) {
    seenQuestionIndices.clear();
    available = QUIZ_POOL.map((_, idx) => idx);
  }

  // Fisher-Yates karıştırma
  for (let i = available.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [available[i], available[j]] = [available[j], available[i]];
  }

  const chosenIndices = available.slice(0, 4);
  chosenIndices.forEach(idx => seenQuestionIndices.add(idx));
  return chosenIndices.map(idx => QUIZ_POOL[idx]);
}

function initQuiz() {
  currentQuestions = pickFourFreshQuestions();
  currentQIndex = 0;
  quizScore = 0;
  quizAnswered = false;

  document.getElementById("quizQuestionBody").hidden = false;
  document.getElementById("quizResultBody").hidden = true;
  document.getElementById("quizFeedbackBox").hidden = true;

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const qData = currentQuestions[currentQIndex];
  const stepLabel = document.getElementById("quizStepLabel");
  const scoreLabel = document.getElementById("quizScoreLabel");
  const barFill = document.getElementById("quizBarFill");
  const qText = document.getElementById("quizQuestionText");
  const optionsGrid = document.getElementById("quizOptionsGrid");
  const feedbackBox = document.getElementById("quizFeedbackBox");

  stepLabel.textContent = `Soru ${currentQIndex + 1} / 4`;
  scoreLabel.textContent = `Doğru: ${quizScore} / 4`;
  barFill.style.width = `${((currentQIndex + 1) / 4) * 100}%`;
  qText.textContent = qData.q;
  feedbackBox.hidden = true;
  quizAnswered = false;

  optionsGrid.innerHTML = "";
  qData.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleQuizAnswer(idx, btn));
    optionsGrid.appendChild(btn);
  });
}

function handleQuizAnswer(selectedIdx, selectedBtn) {
  if (quizAnswered) return;
  quizAnswered = true;

  const qData = currentQuestions[currentQIndex];
  const allBtns = document.querySelectorAll(".quiz-option-btn");
  const feedbackBox = document.getElementById("quizFeedbackBox");
  const feedbackText = document.getElementById("quizFeedbackText");
  const nextBtn = document.getElementById("quizNextBtn");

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

  document.getElementById("quizScoreLabel").textContent = `Doğru: ${quizScore} / 4`;
  feedbackText.textContent = qData.feedback;
  nextBtn.textContent = currentQIndex < 3 ? "Sonraki Soru →" : "Rozetimi Gör →";
  feedbackBox.hidden = false;
}

function showQuizResult() {
  document.getElementById("quizQuestionBody").hidden = true;
  document.getElementById("quizResultBody").hidden = false;

  const tier = BADGE_TIERS[quizScore] || BADGE_TIERS[0];
  const badgeCard = document.getElementById("ambassadorBadgeCard");

  document.getElementById("badgeScorePill").textContent = tier.pill;
  document.getElementById("badgeCardTitle").textContent = tier.title;
  document.getElementById("badgeCardSub").textContent = tier.sub;

  // Seviyeye göre kart kenarlık rengi ve parıltı
  badgeCard.style.borderColor = tier.border;
  badgeCard.style.boxShadow = `0 20px 50px ${tier.glow}`;

  // Paylaşım buton metinlerini de seviyeye göre güncelle
  const shareMsg = `Back to Blue İzmir Körfezi testinden ${quizScore}/4 yaparak "${tier.title}" rozetini kazandım! #BackToBlueİzmir`;
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(shareMsg);

  const wa = document.getElementById("shareWhatsappBtn");
  const li = document.getElementById("shareLinkedinBtn");
  const x = document.getElementById("shareXBtn");
  if (wa) wa.href = `https://wa.me/?text=${text}%20${url}`;
  if (li) li.href = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
  if (x) x.href = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
}

// Buton bağlantıları
document.getElementById("quizNextBtn")?.addEventListener("click", () => {
  if (currentQIndex < 3) {
    currentQIndex++;
    renderQuizQuestion();
  } else {
    showQuizResult();
  }
});

document.getElementById("quizRestartBtn")?.addEventListener("click", () => {
  initQuiz();
});

// Sayfa yüklendiğinde testi başlat
document.addEventListener("DOMContentLoaded", initQuiz);
