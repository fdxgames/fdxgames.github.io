(function () {
  "use strict";

  const translations = {
    tr: {
      "nav.about": "Hakkımızda",
      "nav.games": "Oyunlarımız",
      "nav.contact": "İletişim",
      "hero.badge": "BAĞIMSIZ OYUN STÜDYOSU",
      "hero.lead":
        "Atmosferik 2D pixel-art bilim kurgu dünyaları, derin oynanış sistemleri ve keşif odaklı bağımsız oyunlar geliştiriyoruz.",
      "hero.ctaGames": "Oyunlarımızı İncele",
      "hero.ctaContact": "İletişime Geç",
      "meta.engineLabel": "OYUN MOTORU",
      "meta.focusLabel": "ODAK",
      "meta.focusValue": "2D Pixel Art & Bilim Kurgu",
      "meta.statusLabel": "AKTİF PROJE",
      "about.kicker": "STÜDYO BİO",
      "about.title": "Kimdir fdxgames?",
      "about.desc":
        "fdxgames; el emeği piksel sanatı, tatmin edici kaynak yönetimi ve gizemli gezegen atmosferlerini bir araya getiren bağımsız bir oyun geliştirme stüdyosudur. Her projede oyuncuya kendi stratejisini kurabileceği yaşayan dünyalar sunmayı hedefliyoruz.",
      "about.p1Title": "Katmanlı Oynanış",
      "about.p1Desc":
        "Madencilik, üs inşası, filo lojistiği ve aksiyonu tek bir akıcı döngüde birleştiren derin mekanikler.",
      "about.p2Title": "El Yapımı Piksel Atmosfer",
      "about.p2Desc":
        "Retro-endüstriyel bilim kurgu estetiği, yüksek kontrastlı ışıklandırma ve benzersiz gezegen biyomları.",
      "about.p3Title": "Bağımsız & Oyuncu Odaklı",
      "about.p3Desc":
        "Godot 4 ile geliştirilen, performansa ve topluluk geri bildirimlerine önem veren modern indie yapımlar.",
      "games.kicker": "OYUNLARIMIZ",
      "games.title": "Geliştirme Aşamasındaki Yapım",
      "games.comingSoon": "YAKINDA ÇIKACAK",
      "games.summary":
        "Uzak gezegenlerin derinliklerine in, nadir cevher damarlarını kaz, kazıcı ve savunma dronlarından oluşan filonu yönet ve kadim maden muhafızlarına karşı hayatta kal. <strong>Son Vardiya - Miras</strong>; keşif, üs lojistiği ve aksiyonu birleştiren 2D bilim kurgu madencilik oyunudur.",
      "games.f1Title": "Gezegenler Arası Keşif",
      "games.f1Desc":
        "Kepler–62f, Asterion ve Pyra başta olmak üzere farklı biyomlara sahip gezegenlerde 21 benzersiz cevheri keşfet.",
      "games.f2Title": "Üs, Depo & Filo Yönetimi",
      "games.f2Desc":
        "Outpost ağları kur, kazıcı ve koruma dronlarını konuşlandır, lojistik hatlarıyla pasif koloni geliri üret.",
      "games.f3Title": "Geliştirilebilir Ekipmanlar",
      "games.f3Desc":
        "Çok kademeli kazma, plazma silahı, jetpack, manyetik çapa ve koruyucu giysilerle daha derin katmanlara ulaş.",
      "games.f4Title": "Antik Muhafızlar & Tehditler",
      "games.f4Desc":
        "Uzaylı yaratıklara ve her gezegenin derinliklerinde bekleyen devasa antik reaktör muhafızlarına meydan oku.",
      "games.releaseLabel": "ÇIKIŞ DURUMU",
      "games.releaseValue": "Yakında Çıkacak — Geliştirme Sürüyor",
      "games.notifyBtn": "Bilgi Al / İletişime Geç",
      "gallery.t1": "Üs",
      "gallery.t5": "Tezgâh",
      "contact.kicker": "İLETİŞİM",
      "contact.title": "Bizimle İletişime Geçin",
      "contact.desc":
        "İş birliği, geri bildirim, basın veya <strong>Son Vardiya - Miras</strong> hakkında sorularınız için doğrudan e-posta gönderebilirsiniz.",
      "contact.emailLabel": "E-POSTA ADRESİ",
      "contact.sendBtn": "E-posta Gönder",
      "contact.copyBtn": "Adresi Kopyala",
      "contact.copied": "Kopyalandı!",
      "footer.rights": "© 2026 fdxgames. Tüm hakları saklıdır.",
      "footer.top": "Yukarı Çık ↑",
    },
    en: {
      "nav.about": "About",
      "nav.games": "Our Games",
      "nav.contact": "Contact",
      "hero.badge": "INDIE GAME STUDIO",
      "hero.lead":
        "We craft atmospheric 2D pixel-art sci-fi worlds, deep gameplay systems, and exploration-driven indie games.",
      "hero.ctaGames": "Explore Our Games",
      "hero.ctaContact": "Get in Touch",
      "meta.engineLabel": "GAME ENGINE",
      "meta.focusLabel": "FOCUS",
      "meta.focusValue": "2D Pixel Art & Sci-Fi",
      "meta.statusLabel": "ACTIVE PROJECT",
      "about.kicker": "STUDIO BIO",
      "about.title": "Who is fdxgames?",
      "about.desc":
        "fdxgames is an independent game studio blending handcrafted pixel art, rewarding resource management, and mysterious planetary atmospheres. Every project aims to give players living worlds where they can build their own strategy.",
      "about.p1Title": "Layered Gameplay",
      "about.p1Desc":
        "Deep mechanics uniting mining, outpost building, fleet logistics, and action into one fluid loop.",
      "about.p2Title": "Handcrafted Pixel Atmosphere",
      "about.p2Desc":
        "Retro-industrial sci-fi aesthetics, high-contrast lighting, and distinct planetary biomes.",
      "about.p3Title": "Indie & Player-First",
      "about.p3Desc":
        "Modern indie titles built with Godot 4, focused on crisp performance and community feedback.",
      "games.kicker": "OUR GAMES",
      "games.title": "Currently in Development",
      "games.comingSoon": "COMING SOON",
      "games.summary":
        "Delve beneath distant planets, mine rare mineral veins, command your fleet of mining and defense drones, and survive ancient archive guardians. <strong>Son Vardiya - Miras</strong> is a 2D sci-fi mining game combining exploration, outpost logistics, and action.",
      "games.f1Title": "Interplanetary Exploration",
      "games.f1Desc":
        "Discover 21 unique ores across diverse planetary biomes including Kepler–62f, Asterion, and Pyra.",
      "games.f2Title": "Outpost, Depot & Fleet Management",
      "games.f2Desc":
        "Build outpost networks, deploy mining and escort drones, and generate passive colony income through logistics.",
      "games.f3Title": "Upgradeable Gear",
      "games.f3Desc":
        "Reach deeper strata with multi-tier pickaxes, plasma weapons, jetpacks, magnetic grapples, and protective suits.",
      "games.f4Title": "Ancient Guardians & Threats",
      "games.f4Desc":
        "Face alien creatures and colossal ancient reactor guardians waiting in the depths of each world.",
      "games.releaseLabel": "RELEASE STATUS",
      "games.releaseValue": "Coming Soon — In Active Development",
      "games.notifyBtn": "Inquire / Contact Us",
      "gallery.t1": "Outpost",
      "gallery.t5": "Workbench",
      "contact.kicker": "CONTACT",
      "contact.title": "Get in Touch",
      "contact.desc":
        "For collaborations, feedback, press inquiries, or questions about <strong>Son Vardiya - Miras</strong>, feel free to reach out directly by email.",
      "contact.emailLabel": "EMAIL ADDRESS",
      "contact.sendBtn": "Send Email",
      "contact.copyBtn": "Copy Email",
      "contact.copied": "Copied!",
      "footer.rights": "© 2026 fdxgames. All rights reserved.",
      "footer.top": "Back to Top ↑",
    },
  };

  let currentLang = "tr";

  const mainImg = document.getElementById("gallery-main-img");
  const captionEl = document.getElementById("gallery-caption");
  const thumbBtns = Array.from(document.querySelectorAll(".thumb-btn"));
  const langToggleBtn = document.getElementById("lang-toggle");
  const copyBtn = document.getElementById("copy-email-btn");

  function getActiveThumb() {
    return thumbBtns.find((btn) => btn.classList.contains("is-active")) || thumbBtns[0];
  }

  function updateCaptionForThumb(btn) {
    if (!btn || !captionEl || !mainImg) return;
    const captionKey = currentLang === "tr" ? "captionTr" : "captionEn";
    const altKey = currentLang === "tr" ? "altTr" : "altEn";
    captionEl.textContent = btn.dataset[captionKey] || "";
    mainImg.alt = btn.dataset[altKey] || "";
  }

  function selectThumb(btn) {
    if (!btn || !mainImg) return;
    const nextSrc = btn.dataset.src;
    if (!nextSrc) return;

    thumbBtns.forEach((item) => {
      const active = item === btn;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", active ? "true" : "false");
    });

    if (mainImg.getAttribute("src") !== nextSrc) {
      mainImg.classList.add("is-fading");
      window.setTimeout(() => {
        mainImg.src = nextSrc;
        updateCaptionForThumb(btn);
        mainImg.classList.remove("is-fading");
      }, 130);
    } else {
      updateCaptionForThumb(btn);
    }
  }

  thumbBtns.forEach((btn) => {
    btn.addEventListener("click", () => selectThumb(btn));
  });

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = translations[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        if (dict[key].includes("<strong>")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    if (langToggleBtn) {
      langToggleBtn.textContent = lang === "tr" ? "EN" : "TR";
      langToggleBtn.setAttribute(
        "aria-label",
        lang === "tr" ? "Switch to English" : "Türkçeye geç"
      );
    }

    updateCaptionForThumb(getActiveThumb());
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "tr" ? "en" : "tr");
    });
  }

  if (copyBtn) {
    let resetTimer = null;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "fdxgamess1@gmail.com";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const input = document.createElement("input");
          input.value = email;
          document.body.appendChild(input);
          input.select();
          document.execCommand("copy");
          document.body.removeChild(input);
        }

        copyBtn.textContent = translations[currentLang]["contact.copied"];
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          copyBtn.textContent = translations[currentLang]["contact.copyBtn"];
        }, 2000);
      } catch (_err) {
        window.location.href = "mailto:" + email;
      }
    });
  }
})();
