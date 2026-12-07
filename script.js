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
      "meta.genreLabel": "TÜR",
      "meta.genreValue": "Bilim Kurgu & Keşif",
      "meta.focusLabel": "SANAT TARZI",
      "meta.focusValue": "2D Pixel Art",
      "meta.statusLabel": "İLK OYUN",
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
      "about.p3Title": "Bağımsız Ruh",
      "about.p3Desc":
        "Tutkuyla şekillendirilen, keşif hissini ve oyuncu deneyimini merkeze alan özgün bağımsız yapımlar.",
      "games.kicker": "OYUNLARIMIZ",
      "games.title": "Geliştirme Aşamasındaki Yapım",
      "games.comingSoon": "YAKINDA ÇIKACAK",
      "games.genreTag": "Bilim Kurgu",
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
      "games.pageBtn": "Oyun Sayfasını Aç",
      "games.privacyBtn": "Gizlilik Politikası",
      "nav.gamePage": "Son Vardiya",
      "gallery.t1": "Üs",
      "gallery.t2": "Mağara",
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
      "footer.privacy": "Gizlilik Politikası",
      "footer.terms": "Hizmet Şartları",
      "footer.top": "Yukarı Çık ↑",

      /* Dedicated Game Page (/last-shift/) */
      "gp.breadcrumbGame": "Son Vardiya",
      "gp.badgePlatform1": "Android · Google Play",
      "gp.badgePlatform2": "Windows",
      "gp.badgeOffline": "Çevrimdışı · Tek Oyunculu",
      "gp.title": "Son Vardiya - Miras",
      "gp.lead":
        "Babanın madencilik şirketi sana kaldı — 248.000 kredilik borçları da öyle. Derin katmanlara in, otonom dron filonu kur, yeraltı outpostlarını savun ve her gezegenin Arşiv Muhafızı'nı yen.",
      "gp.ctaGallery": "Ekran Görüntüleri",
      "gp.ctaFeatures": "Özellikler",
      "gp.ctaPrivacy": "Gizlilik Politikası",
      "gp.ctaTerms": "Hizmet Şartları",
      "gp.galleryKicker": "SAHA GÖRÜNTÜLERİ",
      "gp.galleryTitle": "Keşif, Üs & Biyomlar",
      "gp.planetsKicker": "ÜÇ DÜNYA",
      "gp.planetsTitle": "Katmanlı Gezegenler",
      "gp.planetsDesc":
        "Her gezegen kendine özgü yeraltı katmanları, tehlike bölgeleri, nadir cevherler ve devasa bir Arşiv Muhafızı barındırır.",
      "gp.p1Tag": "SINIR GEZEGENİ",
      "gp.p1Desc":
        "Tortul sınırlar, kristal galerileri, gaz sızıntılı tesisler ve termal yarıklar arasında 7 yerli cevheri kaz.",
      "gp.p2Tag": "KRİSTAL AY",
      "gp.p2Desc":
        "Mor kristal tabakaları, hızlı uzaylı yaratıklar ve yüksek enerjili yörünge muhafızına karşı gelişmiş donanımla ilerle.",
      "gp.p3Tag": "VOLKANİK DÖKÜMHANE",
      "gp.p3Desc":
        "Kızıl kül, cüruf katmanları ve yoğun termal riskler altında nadir osmiyum ve pyriton damarlarına ulaş.",
      "gp.featKicker": "OYNANIŞ SİSTEMLERİ",
      "gp.featTitle": "Temel Mekanikler",
      "gp.f1Title": "21 Cevher & Katmanlı Kazı",
      "gp.f1Desc":
        "Derine indikçe O₂ yönetimi, gaz filtreleri, ısı yalıtımı ve çok kademeli kazma gücü önem kazanır.",
      "gp.f2Title": "Otomatik Outpost & Baskınlar",
      "gp.f2Desc":
        "Mahzen odalarını temizle, üretim outpostlarına dönüştür, taret ve tahkimatlarla dalgalara karşı savun.",
      "gp.f3Title": "Kazıcı & Savunma Dronları",
      "gp.f3Desc":
        "Paletli ve uçan kazıcı dronelar ile taşıyıcı gemiler kurarak üs deposuna sürekli cevher akışı sağla.",
      "gp.f4Title": "Yetenek Ağacı & Donanım",
      "gp.f4Desc":
        "Jetpack, manyetik kanca, plazma tabancası, delme/sekme modları ve saha önbellekleri ile stratejini kur.",
      "gp.f5Title": "Arşiv Muhafızları",
      "gp.f5Desc":
        "Mühürlü mahzen arenalarında çok fazlı dev muhafızlarla savaş ve babanın bıraktığı mirası çöz.",
      "gp.f6Title": "%100 Çevrimdışı Oynanış",
      "gp.f6Desc":
        "Hesap veya internet bağlantısı olmadan yalnızca saf oynanış; ilerlemen cihazında güvenle saklanır.",
      "gp.specsKicker": "TEKNİK BİLGİLER",
      "gp.specsTitle": "Sürüm & Güvenlik Özeti",
      "gp.sDevLabel": "Geliştirici",
      "gp.sVerLabel": "Sürüm",
      "gp.sPlatLabel": "Platformlar",
      "gp.sPlatVal": "Android 8.0+ / Windows 64-bit",
      "gp.sLangLabel": "Diller",
      "gp.sLangVal": "Türkçe (Son Vardiya) · English (Last Shift)",
      "gp.sDataLabel": "Veri Toplama",
      "gp.sDataVal": "Yok — %100 Çevrimdışı",

      /* Privacy Policy Page (/last-shift/privacy-policy/) */
      "pp.breadcrumbPolicy": "Gizlilik Politikası",
      "pp.kicker": "YASAL & GOOGLE PLAY BİLGİLENDİRME",
      "pp.title": "Son Vardiya (Last Shift) — Gizlilik Politikası",
      "pp.subtitle":
        "Bu gizlilik politikası, fdxgames tarafından geliştirilen Son Vardiya (İngilizce adıyla Last Shift) mobil ve masaüstü oyunu için geçerlidir.",
      "pp.metaAppLabel": "UYGULAMA ADI",
      "pp.metaAppVal": "Son Vardiya / Last Shift",
      "pp.metaDevLabel": "GELİŞTİRİCİ",
      "pp.metaDateLabel": "SON GÜNCELLEME",
      "pp.metaDateVal": "8 Aralık 2026",
      "pp.callout":
        "<strong>Özet:</strong> Son Vardiya (Last Shift) tamamen çevrimdışı oynanan tek oyunculu bir oyundur. fdxgames hiçbir kişisel veriyi toplamaz, saklamaz, işlemez, satmaz veya üçüncü taraflarla paylaşmaz.",
      "pp.h1": "1. Genel Bakış",
      "pp.p1a":
        "<strong>fdxgames</strong> olarak oyuncu gizliliğine büyük önem veriyoruz. <strong>Son Vardiya</strong> (Google Play ve uluslararası sürümlerde <strong>Last Shift</strong>), kullanıcı hesabı, giriş ekranı veya çevrimiçi sunucu bağlantısı gerektirmeden oynanabilecek şekilde tasarlanmıştır.",
      "pp.h2": "2. Toplamadığımız Veriler",
      "pp.p2a": "Oyunumuz aşağıdaki verilerin <strong>hiçbirini toplamaz</strong> veya sunuculara aktarmaz:",
      "pp.l2_1": "Ad, e-posta adresi, telefon numarası veya kullanıcı hesabı kimlik bilgileri",
      "pp.l2_2": "Hassas veya yaklaşık konum (GPS) verileri",
      "pp.l2_3": "Reklam kimliği (AAID/IDFA), cihaz parmak izi veya analiz/telemetri kayıtları",
      "pp.l2_4": "Kişiler, fotoğraflar, dosyalar, mikrofon veya kamera verileri",
      "pp.l2_5": "Ödeme veya finansal işlem bilgileri",
      "pp.h3": "3. Yerel Kayıt Verileri ve Çevrimdışı Depolama",
      "pp.p3a":
        "Oyun içi ilerlemeniz (kazılan cevherler, kredi ve şirket borcu, yetenek ağacı, outpost durumları, ses/dil tercihleri ve şirket adı) yalnızca kendi cihazınızın yerel uygulama depolama alanında saklanır.",
      "pp.p3b":
        "Bu yerel kayıt dosyası fdxgames tarafından okunmaz veya dış sunuculara gönderilmez. Oyunu cihazınızdan kaldırdığınızda veya uygulama verilerini temizlediğinizde yerel kayıt dosyaları otomatik olarak silinir.",
      "pp.h4": "4. Üçüncü Taraf Servisler ve Analiz",
      "pp.p4a":
        "Son Vardiya (Last Shift) içinde üçüncü taraf veri analiz servisleri, sosyal medya girişi veya davranışsal izleme SDK'ları bulunmamaktadır.",
      "pp.h5": "5. Cihaz İzinleri",
      "pp.p5a":
        "Oyun; kamera, mikrofon, konum, kişiler veya harici depolama gibi hassas cihaz izinlerinin hiçbirini talep etmez. Oyun motoru derlemesinde yer alabilecek standart yerel ağ izni yalnızca cihaz içi varlık yükleme mekanizması tarafından kullanılmakta olup herhangi bir dış sunucuya veri gönderimi yapılmaz.",
      "pp.h6": "6. Çocukların Gizliliği",
      "pp.p6a":
        "Uygulama 13 yaş ve üzeri genel oyuncu kitlesine yöneliktir. Oyun hiçbir kullanıcıdan kişisel veri toplamadığı için çocuklardan da bilerek veya bilmeyerek kişisel bilgi toplanmaz.",
      "pp.h7": "7. Politika Güncellemeleri",
      "pp.p7a":
        "Gelecekteki sürümlerde yeni çevrimiçi özellikler eklenmesi hâlinde bu gizlilik politikası güncellenecek ve yeni yürürlük tarihi bu sayfada açıkça yayınlanacaktır.",
      "pp.h8": "8. İletişim",
      "pp.p8a":
        "Bu gizlilik politikası veya oyun hakkında sorularınız için doğrudan <a href=\"mailto:fdxgamess1@gmail.com\">fdxgamess1@gmail.com</a> adresinden fdxgames ile iletişime geçebilirsiniz.",
      "pp.backGameBtn": "← Oyun Sayfasına Dön",
      "pp.homeBtn": "fdxgames Ana Sayfa",

      /* Terms of Service Page (/last-shift/terms-of-service/) */
      "tos.breadcrumbTerms": "Hizmet Şartları",
      "tos.kicker": "YASAL & KULLANIM KOŞULLARI",
      "tos.title": "Son Vardiya (Last Shift) — Hizmet Şartları",
      "tos.subtitle":
        "Bu Hizmet Şartları, fdxgames tarafından geliştirilen ve yayınlanan Son Vardiya (İngilizce adıyla Last Shift) oyununa erişiminizi ve kullanımınızı düzenler.",
      "tos.callout":
        "<strong>Özet:</strong> Son Vardiya (Last Shift) oyununu indirerek veya oynayarak oyunu bu şartlara uygun biçimde kişisel, ticari olmayan eğlence amacıyla kullanmayı kabul etmiş olursunuz.",
      "tos.h1": "1. Şartların Kabulü",
      "tos.p1a":
        "<strong>Son Vardiya</strong> (<strong>Last Shift</strong>) oyununu indirerek, yükleyerek veya oynayarak bu Hizmet Şartları'nı ve <a href=\"../privacy-policy/\">Gizlilik Politikamızı</a> kabul etmiş olursunuz. Bu şartları kabul etmiyorsanız lütfen oyunu yüklemeyin veya kullanmayın.",
      "tos.h2": "2. Lisans ve İzin Verilen Kullanım",
      "tos.p2a":
        "fdxgames, Son Vardiya oyununu kişisel ve ticari olmayan eğlence amacıyla kullanmanız için size sınırlı, münhasır olmayan, devredilemez ve geri alınabilir bir lisans verir. Aşağıdakileri yapmamayı kabul edersiniz:",
      "tos.l2_1":
        "Yazılı izin olmadan oyunu veya oyun varlıklarını kopyalamak, yeniden dağıtmak, satmak, kiralamak veya alt lisanslamak",
      "tos.l2_2":
        "Yürürlükteki yasaların açıkça izin verdiği durumlar dışında oyun dosyalarını tersine mühendisliğe tabi tutmak, kaynak koda dönüştürmek veya değiştirmek",
      "tos.l2_3":
        "Oyunu yasa dışı, kötüye kullanım içeren veya ticari herhangi bir amaçla kullanmak",
      "tos.h3": "3. Sanal Para, İlerleme ve Güncellemeler",
      "tos.p3a":
        "Oyun içi tüm krediler, kazılan cevherler, ekipmanlar, outpostlar ve ilerleme öğeleri yalnızca oyun içinde var olur ve gerçek dünyada hiçbir parasal değere sahip değildir; uygulama dışında nakde çevrilemez.",
      "tos.p3b":
        "fdxgames gelecekteki sürümlerde özellikleri güncelleyebilir, dengeleyebilir, değiştirebilir veya sonlandırabilir. İlerleyen bir sürümde isteğe bağlı uygulama içi satın alımlar veya ödüllü özellikler eklenirse ilgili mağaza koşulları (Google Play Şartları gibi) da geçerli olur.",
      "tos.h4": "4. Yerel Kayıtlar ve Veri Sorumluluğu",
      "tos.p4a":
        "Oyun ilerlemeniz yalnızca kendi cihazınızda yerel olarak saklanır. Uygulamayı kaldırmak, uygulama verilerini temizlemek veya cihazınıza erişimi kaybetmek kayıt dosyalarınızı kalıcı olarak silebilir. fdxgames yerel kayıt verilerinin kaybından sorumlu değildir.",
      "tos.h5": "5. Fikri Mülkiyet",
      "tos.p5a":
        "Son Vardiya (Last Shift) ve fdxgames ile ilişkili tüm görseller, piksel tasarımlar, sesler, kodlar, arayüz tasarımları, metinler ve markalar fdxgames'in veya ilgili lisans sahiplerinin fikri mülkiyetidir.",
      "tos.h6": "6. Sorumluluk Reddi ve Sınırlandırma",
      "tos.p6a":
        "Son Vardiya; açık veya zımni hiçbir garanti olmaksızın \"olduğu gibi\" ve \"mevcut olduğu şekliyle\" sunulmaktadır. Yürürlükteki yasaların izin verdiği azami ölçüde fdxgames, oyunun kullanımından doğabilecek dolaylı, arızi veya sonuçsal zararlardan sorumlu tutulamaz.",
      "tos.h7": "7. Şartlarda Değişiklik",
      "tos.p7a":
        "Bu Hizmet Şartları'nı zaman zaman güncelleyebiliriz. Güncel sürüm ve yürürlük tarihi bu sayfada yayınlanır; oyunu kullanmaya devam etmeniz güncellenmiş şartları kabul ettiğiniz anlamına gelir.",
      "tos.h8": "8. İletişim",
      "tos.p8a":
        "Bu Hizmet Şartları hakkında sorularınız için <a href=\"mailto:fdxgamess1@gmail.com\">fdxgamess1@gmail.com</a> adresinden fdxgames ile iletişime geçebilirsiniz.",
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
      "meta.genreLabel": "GENRE",
      "meta.genreValue": "Sci-Fi & Exploration",
      "meta.focusLabel": "ART STYLE",
      "meta.focusValue": "2D Pixel Art",
      "meta.statusLabel": "FIRST TITLE",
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
      "about.p3Title": "Indie Spirit",
      "about.p3Desc":
        "Original indie worlds shaped with passion, centered on discovery and player experience.",
      "games.kicker": "OUR GAMES",
      "games.title": "Currently in Development",
      "games.comingSoon": "COMING SOON",
      "games.genreTag": "Sci-Fi",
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
      "games.pageBtn": "View Game Page",
      "games.privacyBtn": "Privacy Policy",
      "nav.gamePage": "Last Shift",
      "gallery.t1": "Outpost",
      "gallery.t2": "Caverns",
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
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Service",
      "footer.top": "Back to Top ↑",

      /* Dedicated Game Page (/last-shift/) */
      "gp.breadcrumbGame": "Last Shift",
      "gp.badgePlatform1": "Android · Google Play",
      "gp.badgePlatform2": "Windows",
      "gp.badgeOffline": "Offline · Single-Player",
      "gp.title": "Last Shift - Legacy",
      "gp.lead":
        "Your father's mining company was left to you — along with 248,000 credits of debt. Descend through layered alien worlds, command autonomous drones, defend underground outposts, and defeat each planet's Archive Guardian.",
      "gp.ctaGallery": "Screenshots",
      "gp.ctaFeatures": "Features",
      "gp.ctaPrivacy": "Privacy Policy",
      "gp.ctaTerms": "Terms of Service",
      "gp.galleryKicker": "FIELD GALLERY",
      "gp.galleryTitle": "Exploration, Base & Biomes",
      "gp.planetsKicker": "THREE WORLDS",
      "gp.planetsTitle": "Layered Alien Planets",
      "gp.planetsDesc":
        "Each planet features distinct underground strata, hazard zones, rare ores, and a multi-phase Archive Guardian.",
      "gp.p1Tag": "FRONTIER WORLD",
      "gp.p1Desc":
        "Mine 7 native ores across sedimentary rims, crystal galleries, gas-leaking facilities, and thermal fissures.",
      "gp.p2Tag": "CRYSTALLINE MOON",
      "gp.p2Desc":
        "Push through purple crystal strata, fast alien creatures, and an orbital Archive Guardian with upgraded gear.",
      "gp.p3Tag": "VOLCANIC FOUNDRY",
      "gp.p3Desc":
        "Brave ember ash, red tuff, and intense thermal vents to extract rare osmium and pyriton veins.",
      "gp.featKicker": "GAMEPLAY SYSTEMS",
      "gp.featTitle": "Core Features",
      "gp.f1Title": "21 Ores & Deep Strata Mining",
      "gp.f1Desc":
        "Balance O₂ supply, gas filters, heat insulation, and multi-tier pickaxe power as you dig deeper.",
      "gp.f2Title": "Automated Outposts & Raids",
      "gp.f2Desc":
        "Clear underground vault chambers, convert them into production outposts, and fortify against incoming waves.",
      "gp.f3Title": "Mining & Defense Drones",
      "gp.f3Desc":
        "Deploy tracked and flying mining units alongside cargo carriers for automated ore deliveries to base.",
      "gp.f4Title": "Skill Tree & Gear Upgrades",
      "gp.f4Desc":
        "Unlock jetpacks, magnetic grapples, plasma guns, piercing/ricochet shots, and portable field caches.",
      "gp.f5Title": "Archive Guardians",
      "gp.f5Desc":
        "Enter sealed vault arenas to battle colossal multi-phase bosses and uncover your father's testament.",
      "gp.f6Title": "100% Offline Gameplay",
      "gp.f6Desc":
        "Zero accounts and no internet required — pure gameplay with all progress stored locally on your device.",
      "gp.specsKicker": "TECHNICAL INFO",
      "gp.specsTitle": "Release & Privacy Summary",
      "gp.sDevLabel": "Developer",
      "gp.sVerLabel": "Version",
      "gp.sPlatLabel": "Platforms",
      "gp.sPlatVal": "Android 8.0+ / Windows 64-bit",
      "gp.sLangLabel": "Languages",
      "gp.sLangVal": "English (Last Shift) · Türkçe (Son Vardiya)",
      "gp.sDataLabel": "Data Collection",
      "gp.sDataVal": "None — 100% Offline",

      /* Privacy Policy Page (/last-shift/privacy-policy/) */
      "pp.breadcrumbPolicy": "Privacy Policy",
      "pp.kicker": "LEGAL & GOOGLE PLAY COMPLIANCE",
      "pp.title": "Last Shift (Son Vardiya) — Privacy Policy",
      "pp.subtitle":
        "This Privacy Policy applies to the mobile and desktop game Last Shift (localized as Son Vardiya in Turkish), developed and published by fdxgames.",
      "pp.metaAppLabel": "APP NAME",
      "pp.metaAppVal": "Last Shift / Son Vardiya",
      "pp.metaDevLabel": "DEVELOPER",
      "pp.metaDateLabel": "LAST UPDATED",
      "pp.metaDateVal": "December 8, 2026",
      "pp.callout":
        "<strong>Summary:</strong> Last Shift (Son Vardiya) is a 100% offline single-player game. fdxgames does not collect, store, process, sell, or share any personal or device data.",
      "pp.h1": "1. Overview",
      "pp.p1a":
        "At <strong>fdxgames</strong>, we respect your privacy. <strong>Last Shift</strong> (shown as <strong>Son Vardiya</strong> in Turkish) is a standalone single-player game designed to work completely offline without requiring user accounts, sign-ins, or online servers.",
      "pp.h2": "2. Information We Do Not Collect",
      "pp.p2a": "Last Shift <strong>does not collect</strong>, transmit, or share any of the following:",
      "pp.l2_1": "Personal identifiers such as name, email address, phone number, or account credentials",
      "pp.l2_2": "Precise or approximate location (GPS) data",
      "pp.l2_3": "Advertising IDs (AAID/IDFA), device identifiers, crash telemetry, or usage analytics",
      "pp.l2_4": "Photos, contacts, personal files, microphone recordings, or camera access",
      "pp.l2_5": "Financial or payment card details",
      "pp.h3": "3. Local Save Data & Offline Storage",
      "pp.p3a":
        "Your game progress (mined ores, credits and company debt, skill unlocks, outpost states, audio/language preferences, and in-game company name) is stored strictly locally in your device's private application storage.",
      "pp.p3b":
        "fdxgames cannot access these save files, and nothing is uploaded to external servers. Uninstalling the app or clearing app storage removes all locally stored save data.",
      "pp.h4": "4. Third-Party Services & Analytics",
      "pp.p4a":
        "Last Shift does not include any third-party analytics services, social logins, or behavioral tracking SDKs.",
      "pp.h5": "5. Device Permissions",
      "pp.p5a":
        "The game does not request any sensitive runtime permissions such as camera, microphone, location, contacts, or external file access. Any standard engine-level network capability included by the runtime is not used to collect, transmit, or receive player or telemetry data.",
      "pp.h6": "6. Children's Privacy",
      "pp.p6a":
        "Last Shift is intended for a general audience aged 13 and above. Because the game collects zero personal information from any user, we never knowingly or unknowingly collect data from children.",
      "pp.h7": "7. Changes to This Privacy Policy",
      "pp.p7a":
        "If future updates introduce online features, this Privacy Policy will be updated accordingly prior to release, with the revised effective date posted on this page.",
      "pp.h8": "8. Contact Us",
      "pp.p8a":
        "If you have any questions regarding this Privacy Policy or Last Shift, please contact fdxgames directly at <a href=\"mailto:fdxgamess1@gmail.com\">fdxgamess1@gmail.com</a>.",
      "pp.backGameBtn": "← Back to Game Page",
      "pp.homeBtn": "fdxgames Home",

      /* Terms of Service Page (/last-shift/terms-of-service/) */
      "tos.breadcrumbTerms": "Terms of Service",
      "tos.kicker": "LEGAL & USAGE TERMS",
      "tos.title": "Last Shift (Son Vardiya) — Terms of Service",
      "tos.subtitle":
        "These Terms of Service govern your access to and use of Last Shift (localized as Son Vardiya in Turkish), developed and published by fdxgames.",
      "tos.callout":
        "<strong>Summary:</strong> By downloading or playing Last Shift (Son Vardiya), you agree to use the game for personal, non-commercial entertainment in accordance with these terms.",
      "tos.h1": "1. Acceptance of Terms",
      "tos.p1a":
        "By downloading, installing, or playing <strong>Last Shift</strong> (<strong>Son Vardiya</strong>), you agree to be bound by these Terms of Service and our <a href=\"../privacy-policy/\">Privacy Policy</a>. If you do not agree to these terms, please do not install or use the game.",
      "tos.h2": "2. License & Permitted Use",
      "tos.p2a":
        "fdxgames grants you a limited, non-exclusive, non-transferable, revocable license to use Last Shift for personal, non-commercial entertainment. You agree not to:",
      "tos.l2_1":
        "Copy, redistribute, sell, rent, or sublicense the game or its assets without written permission",
      "tos.l2_2":
        "Reverse-engineer, decompile, or modify the game files except where explicitly permitted by applicable law",
      "tos.l2_3":
        "Use the game for any unlawful, abusive, or commercial purpose",
      "tos.h3": "3. Virtual Currency, Progress & Updates",
      "tos.p3a":
        "All in-game credits, mined ores, equipment, outposts, and progression items exist solely within the game and hold no real-world monetary value. They cannot be exchanged or redeemed for cash outside the application.",
      "tos.p3b":
        "fdxgames may update, rebalance, modify, or discontinue features in future versions. If optional in-app purchases or rewarded features are introduced in a later release, applicable platform store terms (such as Google Play Terms) will also apply.",
      "tos.h4": "4. Local Saves & Data Responsibility",
      "tos.p4a":
        "Game progress is stored locally on your device. Uninstalling the app, clearing app data, or losing access to your device may permanently remove your save files. fdxgames is not responsible for lost local save data.",
      "tos.h5": "5. Intellectual Property",
      "tos.p5a":
        "All artwork, pixel sprites, audio, code, UI designs, text, and trademarks associated with Last Shift (Son Vardiya) and fdxgames are the intellectual property of fdxgames or its respective licensors.",
      "tos.h6": "6. Disclaimer & Limitation of Liability",
      "tos.p6a":
        "Last Shift is provided on an \"as is\" and \"as available\" basis without warranties of any kind, express or implied. To the maximum extent permitted by applicable law, fdxgames shall not be liable for any indirect, incidental, or consequential damages arising from your use of the game.",
      "tos.h7": "7. Changes to These Terms",
      "tos.p7a":
        "We may revise these Terms of Service from time to time. The updated version and effective date will be posted on this page, and continued use of the game constitutes acceptance of the revised terms.",
      "tos.h8": "8. Contact Us",
      "tos.p8a":
        "If you have any questions about these Terms of Service, please contact fdxgames at <a href=\"mailto:fdxgamess1@gmail.com\">fdxgamess1@gmail.com</a>.",
    },
  };

  const urlParams = new URLSearchParams(window.location.search);
  const queryLang = urlParams.get("lang");
  const defaultLang =
    queryLang === "en" || queryLang === "tr"
      ? queryLang
      : document.documentElement.dataset.defaultLang === "en"
      ? "en"
      : "tr";
  let currentLang = defaultLang;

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
        if (dict[key].includes("<")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    const pageTitle = lang === "tr" ? document.documentElement.dataset.titleTr : document.documentElement.dataset.titleEn;
    if (pageTitle) {
      document.title = pageTitle;
    }

    if (langToggleBtn) {
      langToggleBtn.textContent = lang === "tr" ? "EN" : "TR";
      langToggleBtn.setAttribute(
        "aria-label",
        lang === "tr" ? "Switch to English" : "Türkçeye geç"
      );
    }

    updateCaptionForThumb(getActiveThumb());
  }

  if (currentLang !== "tr" || queryLang) {
    applyLanguage(currentLang);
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
  /* Twinkling deep-space starfield background */
  const canvas = document.getElementById("starfield");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [];
    let width = 0;
    let height = 0;

    function initStars() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(160, Math.max(70, Math.floor((width * height) / 11000)));
      const palette = [
        [241, 245, 249],
        [241, 245, 249],
        [186, 230, 253],
        [253, 230, 138],
        [196, 181, 253],
      ];

      stars = Array.from({ length: count }, () => {
        const rgb = palette[Math.floor(Math.random() * palette.length)];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.45 + 0.35,
          baseAlpha: Math.random() * 0.55 + 0.2,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.015 + 0.004,
          driftY: Math.random() * 0.06 + 0.015,
          rgb,
        };
      });
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!reducedMotion) {
          s.phase += s.speed;
          s.y -= s.driftY;
          if (s.y < -4) {
            s.y = height + 4;
            s.x = Math.random() * width;
          }
        }
        const alpha = Math.max(0.08, Math.min(0.95, s.baseAlpha + Math.sin(s.phase) * 0.24));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
      if (!reducedMotion) {
        window.requestAnimationFrame(drawFrame);
      }
    }

    initStars();
    drawFrame();
    window.addEventListener("resize", () => {
      initStars();
      if (reducedMotion) drawFrame();
    });
  }
})();
