/* ==========================================================================
   Mangal Ayojan — Function Themes, Bride Entry, Jaimala & Real Photo Galleries
   Covers ALL 13 functions with real Wikimedia Commons + candid village photos
   ========================================================================== */

window.MANGAL_THEMES = {
  /* ==================== 1. WEDDING (SHAADI) ==================== */
  "wedding": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "bride-entry", label: "Bride Entry" },
      { id: "jaimala", label: "Jaimala Themes" },
      { id: "mandap", label: "Mandap Designs" },
      { id: "baraat", label: "Baraat & Stage" }
    ],
    items: [
      // Bride Entry (15 styles: Classic, Filmy/Drama, Fun/Dance, Unique/Venue, Glass & Fire FX!)
      {
        id: "w-be-fire",
        sub: "bride-entry",
        badge: "Fire & Pyro Entry",
        title: "Royal Fire & Cold Pyro Throne Entry",
        desc: "सुनहरे सिंहासन और चारों तरफ़ चमकती कोल्ड फायर / स्पार्क फाउंटेन के साथ दुल्हन व दूल्हे की ग्रैंड शाही एंट्री।",
        budget: "₹18,000 – ₹45,000",
        includes: "8–12 कोल्ड फायर फाउंटेन, शाही आर्च, झूमर लाइट्स, फ़ोटो टाइमिंग",
        image: "assets/themes/be-fire-pyro.jpg"
      },
      {
        id: "w-be-glass",
        sub: "bride-entry",
        badge: "Glass / Mirror Aisle",
        title: "Glass & Fairy-Light Mirror Aisle Entry",
        desc: "चमकते ग्लास / मिरर पाथवे और पीछे झिलमिलाती फेयरी लाइट कर्टेन के बीच से सपनों जैसी दुल्हन की एंट्री।",
        budget: "₹22,000 – ₹52,000",
        includes: "मिरर/ग्लास वॉकवे, फेयरी लाइट कर्टेन, फूलों के पॉट व लाइट",
        image: "assets/themes/be-candles-glass.jpg"
      },
      {
        id: "w-be-fog",
        sub: "bride-entry",
        badge: "Fog & Cold Pyros",
        title: "Low Fog & Cold Sparklers Reveal",
        desc: "फ़र्श पर बादलों जैसे लो-फ़ॉग (ड्राई आइस धुआँ) और कोल्ड स्पार्कलर के साथ फ़िल्मी व ड्रामैटिक एंट्री।",
        budget: "₹12,000 – ₹28,000",
        includes: "लो-फ़ॉग मशीन, 6 कोल्ड पायरो गन, स्पॉटलाइट",
        image: "assets/themes/jaimala-sparkler-fx.jpg"
      },
      {
        id: "w-be-shadow",
        sub: "bride-entry",
        badge: "Shadow Reveal",
        title: "Shadow / Silhouette Curtain Reveal",
        desc: "पतले सफ़ेद पर्दे के पीछे पहले दुल्हन की खूबसूरत परछाईं (Silhouette) दिखती है, फिर पर्दा हटते ही ग्रैंड रिवील।",
        budget: "₹9,500 – ₹22,000",
        includes: "बैक-लिट सिल्क स्क्रीन, वार्म प्रोजेक्शन लाइट, म्यूज़िक क्यू",
        image: "assets/themes/be-silhouette.jpg"
      },
      {
        id: "w-be-stairs",
        sub: "bride-entry",
        badge: "Staircase Entry",
        title: "Grand Staircase & Petal Shower Entry",
        desc: "ऊपर की सीढ़ियों या बालकनी से उतरते वक्त परिवार द्वारा ताज़े फूलों की वर्षा — बिल्कुल फ़िल्मी अंदाज़।",
        budget: "₹8,000 – ₹18,000",
        includes: "सीढ़ी फूल सजावट, गुलाब पंखुड़ी वर्षा, स्पॉटलाइट",
        image: "assets/themes/be-stairs.jpg"
      },
      {
        id: "w-be-voice",
        sub: "bride-entry",
        badge: "Voice-Note Intro",
        title: "Emotional Voice-Note & Lantern Walk",
        desc: "एंट्री से पहले माता-पिता, भाई या दूल्हे का रिकॉर्डेड प्यारा संदेश बजता है — फिर लैंप व मोमबत्तियों के बीच वॉक।",
        budget: "₹6,500 – ₹15,000",
        includes: "ऑडियो एडिटिंग व साउंड क्यू, ग्लास लैंप/मोमबत्ती कॉरिडोर",
        image: "assets/themes/be-lanterns.jpg"
      },
      {
        id: "w-be-dance",
        sub: "bride-entry",
        badge: "Dance Entry",
        title: "Solo or Bridesmaids Dance Entry",
        desc: "सहेलियों व बहनों के साथ मनपसंद गाने पर हुक-स्टेप करते हुए जोश और ख़ुशी भरी दुल्हन की एंट्री।",
        budget: "₹7,500 – ₹18,000",
        includes: "कोरियोग्राफी सहायता, DJ ट्रैक सिंक, स्पॉटलाइट",
        image: "assets/sangeet-dj.jpg"
      },
      {
        id: "w-be-dhol",
        sub: "bride-entry",
        badge: "Dhol Lead Entry",
        title: "Pro Dancers & Live Dhol Lead Entry",
        desc: "पहले प्रोफ़ेशनल डांसर या पंजाबी ढोल टीम माहौल बनाती है, फिर उनके पीछे दुल्हन की धमाकेदार एंट्री।",
        budget: "₹9,000 – ₹22,000",
        includes: "2–4 ढोल वादक / डांसर ग्रुप, एंट्री कोऑर्डिनेशन",
        image: "assets/themes/dhol-1.jpg"
      },
      {
        id: "w-be-neon",
        sub: "bride-entry",
        badge: "Glow / Neon Entry",
        title: "Neon, LED Props & Night Dance Entry",
        desc: "संगीत या नाइट रिसेप्शन के लिए चमकते LED ग्लो प्रॉप्स, नियॉन बैकड्रॉप और डिस्को लाइट्स के साथ मॉडर्न एंट्री।",
        budget: "₹11,000 – ₹26,000",
        includes: "नियॉन बोर्ड, LED स्टिक्स/प्रॉप्स, DJ लाइट सेटअप",
        image: "assets/themes/be-neon-dance.jpg"
      },
      {
        id: "w-be-car",
        sub: "bride-entry",
        badge: "Vintage Car / Jeep",
        title: "Vintage Car, Open Jeep or Bullet Entry",
        desc: "खुले लॉन या फ़ार्महाउस शादी के लिए फूलों से सजी क्लासिक विंटेज कार, खुली जीप या बुलेट बाइक पर दमदार एंट्री।",
        budget: "₹10,000 – ₹32,000",
        includes: "सजी हुई विंटेज कार / जीप / बुलेट, ड्राइवर व फ़ोटो टाइमिंग",
        image: "assets/themes/be-car.jpg"
      },
      {
        id: "w-be-boat",
        sub: "bride-entry",
        badge: "Boat Entry",
        title: "Lake & Resort Decorated Boat Entry",
        desc: "झील, नदी या वॉटरफ़्रंट रिज़ॉर्ट शादी के लिए फूलों से सजी नाव (बोट) में शाही और शांत दुल्हन आगमन।",
        budget: "₹15,000 – ₹42,000",
        includes: "फूलों से सजी बोट, नाविक, पानी किनारे लाइटिंग",
        image: "assets/themes/be-boat.jpg"
      },
      {
        id: "w-be-umbrella",
        sub: "bride-entry",
        badge: "Floral Umbrella",
        title: "Floral / Clear Umbrella & Frame Walk",
        desc: "हाथ में फूलों से सजी छतरी (अम्ब्रेला) या सजावटी फ़्रेम के साथ प्यारी, साफ़ और क्लासी ब्राइडल वॉक।",
        budget: "₹4,500 – ₹10,000",
        includes: "कस्टम फ्लोरल छतरी / फ़्रेम प्रॉप, रिबन व लाइट",
        image: "assets/themes/be-umbrella.jpg"
      },
      {
        id: "w-be-1",
        sub: "bride-entry",
        badge: "Bride Entry",
        title: "Phoolon Ki Chadar Classic Entry",
        desc: "ताजे चमेली और गेंदे की चादर के नीचे भाइयों के साथ दुल्हन की पारंपरिक एंट्री।",
        budget: "₹6,500 – ₹12,000",
        includes: "फूलों की चादर, गुलाब की पंखुड़ियाँ, लाइटिंग",
        image: "assets/themes/jaimala-1.jpg"
      },
      {
        id: "w-be-2",
        sub: "bride-entry",
        badge: "Bride Entry",
        title: "Bridal Mehendi & Royal Lehenga Walk",
        desc: "सजी-धजी मेहंदी व गहनों के साथ स्लो-मोशन एंट्री — फ़ोटोग्राफ़ी के लिए सबसे पसंद की जाने वाली थीम।",
        budget: "₹8,000 – ₹15,000",
        includes: "एंट्री पाथ, वार्म स्पॉटलाइट, फ़ोटो कॉरिडोर",
        image: "assets/themes/mehendi-real-1.jpg"
      },
      {
        id: "w-be-3",
        sub: "bride-entry",
        badge: "Bride Entry",
        title: "Royal Courtyard Lantern Entry",
        desc: "पीतल के दीयों, फेयरी लाइट और फूलों के रास्ते से आँगन में दुल्हन का भव्य आगमन।",
        budget: "₹11,000 – ₹22,000",
        includes: "कार्पेट पाथ, ब्रास लैंप, फूलों के गमले, फेयरी लाइट",
        image: "assets/hero-celebration.jpg"
      },
      // Jaimala Themes (9 rich stage & concept styles!)
      {
        id: "w-jm-pastel",
        sub: "jaimala",
        badge: "Floral Canopy",
        title: "Floral & Pastel Canopy Jaimala",
        desc: "लटकते गुलाब, पीच-सेज़ व मोगरे के फूलों की छतरी — दिन की शादी या रोमांटिक शाम की जयमाल के लिए सबसे ट्रेंडिंग थीम।",
        budget: "₹35,000 – ₹75,000",
        includes: "हैंगिंग फ्लोरल कैनोपी, पेस्टल ड्रेप्स, गणपति बैकड्रॉप, वार्म लाइटिंग",
        image: "assets/themes/jaimala-pastel-canopy.jpg"
      },
      {
        id: "w-jm-ring",
        sub: "jaimala",
        badge: "Ring / Globe Stage",
        title: "Circular Ring & Floral Arch Varmala",
        desc: "360-डिग्री फ़ोटो के लिए सफ़ेद फूलों का गोल रिंग, ग्लोब या हार्ट-शेप जयमाल आर्च स्टेज और सुनहरी कुर्सियाँ।",
        budget: "₹28,000 – ₹62,000",
        includes: "गोल रिंग / आर्च स्ट्रक्चर, घने सफ़ेद फूल, स्टेज कार्पेट, गोल्डन चेयर्स",
        image: "assets/themes/jaimala-ring-arch.jpg"
      },
      {
        id: "w-jm-rajwada",
        sub: "jaimala",
        badge: "Temple & Rajwada",
        title: "Temple & Rajwada Royal Backdrop",
        desc: "हवामहल / मंदिर कटआउट, लटकती पीतल की घंटियाँ और गोल्डन फाइबर पिलर — शाही राजस्थानी जयमाल लुक।",
        budget: "₹45,000 – ₹95,000",
        includes: "रजवाड़ा/मंदिर बैकड्रॉप, ब्रास घंटियाँ, गोल्डन लाइटिंग, शाही स्टेज",
        image: "assets/themes/jaimala-rajwada-night.jpg"
      },
      {
        id: "w-jm-lotus",
        sub: "jaimala",
        badge: "Lotus & Kalash",
        title: "Lotus Petal & Golden Kalash Stage",
        desc: "नेट-पेटल कमल का फूल (Lotus) स्टेज और चमकदार गोल्डन कलश / फाइबर स्ट्रक्चर — पारंपरिक व भव्य जयमाल के लिए।",
        budget: "₹32,000 – ₹68,000",
        includes: "कमल पंखुड़ी स्टेज सेटअप, गोल्डन कलश पिलर, LED अपलाइटिंग",
        image: "assets/themes/jaimala-lotus.jpg"
      },
      {
        id: "w-jm-spark",
        sub: "jaimala",
        badge: "Cold Pyro FX",
        title: "Cold Fire, Sparkle & Smoke Entry",
        desc: "कोल्ड फायर, स्पार्कल फाउंटेन, ड्राई-आइस धुआँ (लो-फ़ॉग) और हाइड्रोलिक/ट्रस एंट्री — आधुनिक ग्रैंड जयमाल इफ़ेक्ट्स।",
        budget: "₹12,000 – ₹35,000",
        includes: "6–12 कोल्ड पायरो गन, लो-फ़ॉग मशीन, स्पार्क फाउंटेन, ट्रस लाइट्स",
        image: "assets/themes/jaimala-sparkler-fx.jpg"
      },
      {
        id: "w-jm-fountain",
        sub: "jaimala",
        badge: "Water Fountain FX",
        title: "Illuminated Water Fountain Stage",
        desc: "रंगीन LED वॉटर फाउंटेन जेट्स और चमकदार नाइट स्टेज लाइटिंग — शाम की जयमाल में जादुई नज़ारा।",
        budget: "₹25,000 – ₹58,000",
        includes: "LED फ़ाउंटेन सेटअप, वाटरप्रूफ़ ट्रस लाइट्स, म्यूज़िक सिंक इफ़ेक्ट",
        image: "assets/themes/jaimala-fountain-fx.jpg"
      },
      {
        id: "w-jm-1",
        sub: "jaimala",
        badge: "Jaimala Theme",
        title: "Traditional Rose & Jasmine Jaimala",
        desc: "ताजे गुलाब और चमेली की भारी वरमाला के साथ परिवार के आशीर्वाद भरी जयमाल रस्म।",
        budget: "₹4,500 – ₹9,500",
        includes: "2 असली फूलों की वरमाला, पंखुड़ी वर्षा, स्टेज लाइट",
        image: "assets/themes/jaimala-2.jpg"
      },
      {
        id: "w-jm-2",
        sub: "jaimala",
        badge: "Jaimala Theme",
        title: "Royal Couple Joyful Varmala Stage",
        desc: "रंग-बिरंगे बैकड्रॉप और खुला स्टेज ताकि पूरा परिवार आसानी से जयमाल देख और फ़ोटो ले सके।",
        budget: "₹14,000 – ₹28,000",
        includes: "स्टेज बैकड्रॉप, सोफा, फूलों की माला, वार्म लाइटिंग",
        image: "assets/themes/jaimala-3.jpg"
      },
      {
        id: "w-jm-3",
        sub: "jaimala",
        badge: "Jaimala Theme",
        title: "Close-Up Floral Garland Theme",
        desc: "पेस्टल गुलाब व मोगरे की नाज़ुक वरमाला थीम — आधुनिक और सिंपल शादी दोनों के लिए बेस्ट।",
        budget: "₹5,500 – ₹11,000",
        includes: "पेस्टल जयमाल जोड़ी, फूलों की झालर, मिरर बैकड्रॉप",
        image: "assets/themes/jaimala-1.jpg"
      },
      // Mandap Designs (3 real photos)
      {
        id: "w-md-1",
        sub: "mandap",
        badge: "Mandap Design",
        title: "White Dome & Pink Floral Mandap",
        desc: "सफ़ेद गुंबद वाला पारंपरिक मंडप, गुलाबी ड्रेप्स, फूलों की लड़ियाँ और पंडित जी व पूजा की पूरी जगह।",
        budget: "₹22,000 – ₹45,000",
        includes: "गुंबद मंडप स्ट्रक्चर, फूल सजावट, हवन बैठने की व्यवस्था",
        image: "assets/themes/mandap-real-1.jpg"
      },
      {
        id: "w-md-2",
        sub: "mandap",
        badge: "Mandap Design",
        title: "Classic Wooden Four-Pillar Mandap",
        desc: "सादा और शुभ चार खंभों वाला पारंपरिक मंडप — घर के आँगन और कम बजट वाली शादी के लिए उत्तम।",
        budget: "₹12,000 – ₹24,000",
        includes: "मंडप कपड़ा, आम पत्ता तोरण, गेंदा फूल, हवन कुंड स्थान",
        image: "assets/themes/mandap-real-2.jpg"
      },
      {
        id: "w-md-3",
        sub: "mandap",
        badge: "Mandap Design",
        title: "Open Lawn Evening Mandap",
        desc: "खुले लॉन में शाम के फेरे — झूमर लाइट, गुलाब व गेंदे के फूलों के साथ यादगार सेटअप।",
        budget: "₹35,000 – ₹75,000",
        includes: "आउटडोर मंडप, फेयरी लाइट कैनोपी, 40 फैमिली कुर्सियाँ",
        image: "assets/wedding-mandap.jpg"
      },
      // Baraat & Stage (4 real photos)
      {
        id: "w-br-1",
        sub: "baraat",
        badge: "Baraat Entry",
        title: "Jaipur Royal White Ghodi Baraat",
        desc: "सजी हुई सफ़ेद घोड़ी, लाल मखमली जीन और पारंपरिक बैंड-बाजे के साथ बारात की शानदार शुरुआत।",
        budget: "₹9,000 – ₹18,000",
        includes: "सजी हुई घोड़ी, छतरी, बैंड टीम",
        image: "assets/themes/baraat-horse.jpg"
      },
      {
        id: "w-br-2",
        sub: "baraat",
        badge: "Baraat Entry",
        title: "Pushkar Style Village Horse Procession",
        desc: "गाँव और क़स्बे के लिए असली पारंपरिक घोड़ी व ढोल-ताशे के साथ धूमधाम वाली बारात।",
        budget: "₹7,500 – ₹15,000",
        includes: "घोड़ी, ढोल टीम, बारात स्वागत माला",
        image: "assets/themes/baraat-2.jpg"
      },
      {
        id: "w-br-3",
        sub: "baraat",
        badge: "Baraat Band",
        title: "Varanasi Brass Band & Road Light",
        desc: "चमकदार रोड-लाइट, जनरेटर और पूरे 11 लोगों का ब्रास बैंड — रात की बारात में पूरा जोश।",
        budget: "₹12,000 – ₹24,000",
        includes: "11-पीस बैंड, रोड लाइट, साउंड",
        image: "assets/band-ghodi.jpg"
      },
      {
        id: "w-br-4",
        sub: "baraat",
        badge: "Dulha Car & Bus",
        title: "Decorated Dulha SUV & Baraat Bus",
        desc: "ताजे गेंदे व गुलाब से सजी दूल्हे की गाड़ी और रिश्तेदारों के लिए आरामदायक बारात बस।",
        budget: "₹4,500 – ₹16,000",
        includes: "फूल सजावट, ड्राइवर, लोकल/आउटस्टेशन सुविधा",
        image: "assets/barat-bus.jpg"
      }
    ]
  },

  /* ==================== 2. HALDI & MEHENDI ==================== */
  "haldi-mehendi": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "haldi", label: "Haldi Setup" },
      { id: "mehendi", label: "Mehendi Designs" }
    ],
    items: [
      {
        id: "hm-1",
        sub: "haldi",
        badge: "Haldi Setup",
        title: "Gaon Aangan Yellow Charpai Haldi",
        desc: "धूप वाले आँगन में पीली चादर, खाट, स्टील की कटोरियों में हल्दी और गेंदे की लड़ियाँ।",
        budget: "₹5,000 – ₹11,000",
        includes: "पीला कपड़ा, गेंदा फूल, हल्दी बाउल, बैठने की व्यवस्था",
        image: "assets/haldi-mehendi.jpg"
      },
      {
        id: "hm-2",
        sub: "haldi",
        badge: "Haldi Ritual",
        title: "Real Traditional Family Haldi",
        desc: "पूरे परिवार के साथ मस्ती और आशीर्वाद भरी पारंपरिक हल्दी रस्म का सादा सेटअप।",
        budget: "₹4,500 – ₹9,000",
        includes: "दरी/चादर, फूलों की थाली, फ़ोटो कवरेज विकल्प",
        image: "assets/themes/haldi-real-1.jpg"
      },
      {
        id: "hm-3",
        sub: "mehendi",
        badge: "Bridal Mehendi",
        title: "Full-Arm Traditional Bridal Henna",
        desc: "ऑर्गेनिक गाढ़ी मेहंदी से हथेलियों और बाजुओं पर बारीक पारंपरिक डिज़ाइन।",
        budget: "₹3,500 – ₹7,500",
        includes: "100% प्राकृतिक मेहंदी, दुल्हन + परिवार पैकेज",
        image: "assets/themes/mehendi-hands.jpg"
      },
      {
        id: "hm-4",
        sub: "mehendi",
        badge: "Mehendi Design",
        title: "Detailed Motif Bridal Mehendi",
        desc: "दूल्हा-दुल्हन और मोर डिज़ाइन वाली ख़ास शादी मेहंदी — घर आकर लगाने की सुविधा।",
        budget: "₹4,500 – ₹9,500",
        includes: "होम विज़िट, गहरे रंग की देखभाल टिप्स",
        image: "assets/themes/mehendi-real-1.jpg"
      },
      {
        id: "hm-5",
        sub: "mehendi",
        badge: "Guest Mehendi",
        title: "Family & Ladies Group Mehendi",
        desc: "माँ, बहन, चाची और सहेलियों के लिए सुंदर बेल-बूटी और अरेबिक मेहंदी डिज़ाइन।",
        budget: "₹150 – ₹400 / हाथ",
        includes: "2–4 मेहंदी आर्टिस्ट की टीम",
        image: "assets/themes/mehendi-real-2.jpg"
      }
    ]
  },

  /* ==================== 3. ENGAGEMENT & ROKA ==================== */
  "engagement": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "tilak", label: "Tilak & Shagun" },
      { id: "stage", label: "Ring Stage" }
    ],
    items: [
      {
        id: "eg-1",
        sub: "tilak",
        badge: "Tilak Thali",
        title: "Brass Tilak Thali & Mithai Setup",
        desc: "घर के सोफ़े और टेबल पर पीतल की थाली, रोली-अक्षत, लड्डू-बर्फी और ड्राई फ्रूट बास्केट।",
        budget: "₹3,500 – ₹8,000",
        includes: "पीतल थाली, मिठाई सजावट, फूलों की बैकड्रॉप",
        image: "assets/engagement-roka.jpg"
      },
      {
        id: "eg-2",
        sub: "stage",
        badge: "Ring Stage",
        title: "Small-Town Marriage Hall Stage",
        desc: "सगाई और अंगूठी रस्म के लिए साफ़, बजट-फ़्रेंडली स्टेज और कुर्सियों की व्यवस्था।",
        budget: "₹12,000 – ₹25,000",
        includes: "स्टेज ड्रेप, फूल सजावट, 100 कुर्सियाँ, लाइटिंग",
        image: "assets/banquet-venue.jpg"
      },
      {
        id: "eg-3",
        sub: "tilak",
        badge: "Shagun Ritual",
        title: "Kalash & Auspicious Shagun Puja",
        desc: "सगाई या रोका शुरू करने के लिए कलश स्थापना और पंडित जी द्वारा शुभ संकल्प।",
        budget: "₹3,100 – ₹7,500",
        includes: "पंडित जी, पूजा सामग्री गाइड, कलश",
        image: "assets/themes/griha-kalash.jpg"
      },
      {
        id: "eg-4",
        sub: "stage",
        badge: "Garland Moment",
        title: "Floral Couple Photo Backdrop",
        desc: "रिश्तेदारों के साथ सुंदर तस्वीरों के लिए ताजे फूलों वाला हल्का सगाई कॉर्नर।",
        budget: "₹8,000 – ₹16,000",
        includes: "फूलों का आर्च, सोफा/चेयर, स्पॉटलाइट",
        image: "assets/themes/jaimala-1.jpg"
      }
    ]
  },

  /* ==================== 4. SANGEET & COCKTAIL ==================== */
  "sangeet": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "dj", label: "DJ & Stage" },
      { id: "dhol", label: "Dhol & Folk" }
    ],
    items: [
      {
        id: "sg-1",
        sub: "dj",
        badge: "Shamiana DJ",
        title: "Colorful Tent DJ & Dance Night",
        desc: "लाल-पीले शामियाने में हाई-बेस DJ, रंगीन LED लाइट और परिवार के लिए नाचने का फ़्लोर।",
        budget: "₹10,000 – ₹24,000",
        includes: "DJ कंसोल, 4 स्पीकर, LED लाइट, जनरेटर बैकअप",
        image: "assets/sangeet-dj.jpg"
      },
      {
        id: "sg-2",
        sub: "dhol",
        badge: "Dhol & Folk",
        title: "Traditional Dholak & Mahila Sangeet",
        desc: "दादी-नानी और पूरे परिवार के लोकगीतों के लिए असली ढोलक व साउंड माइक सेटअप।",
        budget: "₹3,500 – ₹8,000",
        includes: "ढोलक आर्टिस्ट, 2 माइक, दरी बैठने की जगह",
        image: "assets/themes/sangeet-dance.jpg"
      },
      {
        id: "sg-3",
        sub: "dhol",
        badge: "Live Dhol",
        title: "Energetic Live Dhol Performance",
        desc: "नाच-गाने और बारात स्वागत में जोश भरने वाली अनुभवी ढोल टीम।",
        budget: "₹4,500 – ₹9,000",
        includes: "2 ढोल वादक, 3 घंटे कार्यक्रम",
        image: "assets/themes/dhol-1.jpg"
      },
      {
        id: "sg-4",
        sub: "dj",
        badge: "Lights & Power",
        title: "Evening Fairy Lights & Sound Setup",
        desc: "पूरे आँगन या छत पर झिलमिलाती झालर लाइटें ताकि रात भर बिजली व रोशनी बनी रहे।",
        budget: "₹6,500 – ₹14,000",
        includes: "झालर लाइट, साइलेंट जनरेटर, हेलोजन",
        image: "assets/bartan-generator.jpg"
      }
    ]
  },

  /* ==================== 5. GRIHA PRAVESH ==================== */
  "griha-pravesh": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "decor", label: "Toran & Rangoli" },
      { id: "puja", label: "Puja & Lights" }
    ],
    items: [
      {
        id: "gp-1",
        sub: "decor",
        badge: "Door Decor",
        title: "Mango-Leaf Toran & Flower Rangoli",
        desc: "नए घर के मुख्य दरवाज़े पर आम पत्तों का तोरण, गेंदा माला, कलश और फूलों की रंगोली।",
        budget: "₹4,500 – ₹11,000",
        includes: "ताजा तोरण, दरवाज़ा फूल, रंगोली डिज़ाइन, दीये",
        image: "assets/griha-pravesh.jpg"
      },
      {
        id: "gp-2",
        sub: "puja",
        badge: "Kalash Puja",
        title: "Vedic Kalash Sthapna & Hawan",
        desc: "पंडित जी द्वारा शुभ मुहूर्त पर पूरे परिवार की मौजूदगी में वास्तु शांति और हवन।",
        budget: "₹5,100 – ₹11,000",
        includes: "पंडित जी, पूजा सामग्री सूची, कलश व नारियल",
        image: "assets/themes/griha-kalash.jpg"
      },
      {
        id: "gp-3",
        sub: "decor",
        badge: "Rangoli Art",
        title: "Traditional Diya & Courtyard Rangoli",
        desc: "आँगन और पूजा स्थान के लिए रंगों, फूलों और दीयों से सजी शुभ रंगोली।",
        budget: "₹2,500 – ₹6,000",
        includes: "रंगोली कलाकार, दीये, फूल पंखुड़ी",
        image: "assets/themes/griha-rangoli.jpg"
      },
      {
        id: "gp-4",
        sub: "puja",
        badge: "Home Lighting",
        title: "Full House Jhalar & Gate Lighting",
        desc: "नए घर को बाहर से रोशन करने के लिए गोल्डन व रंगीन LED झालर लाइट।",
        budget: "₹5,500 – ₹12,500",
        includes: "पूरी इमारत झालर, इंस्टालेशन व जनरेटर विकल्प",
        image: "assets/bartan-generator.jpg"
      }
    ]
  },

  /* ==================== 6. BIRTHDAY PARTY ==================== */
  "birthday": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "cake", label: "Cakes & Table" },
      { id: "setup", label: "Party Setup" }
    ],
    items: [
      {
        id: "bd-1",
        sub: "setup",
        badge: "Balloon Theme",
        title: "Champagne & Gold Balloon Arch",
        desc: "घर या छोटे हॉल में शानदार बैलून आर्च, केक टेबल और वार्म फेयरी लाइटिंग।",
        budget: "₹6,000 – ₹15,000",
        includes: "बैलून आर्च, केक टेबल, लाइट्स",
        image: "assets/birthday-party.jpg"
      },
      {
        id: "bd-2",
        sub: "cake",
        badge: "Eggless Cake",
        title: "Pure Veg / Eggless Custom Cake",
        desc: "100% शुद्ध शाकाहारी व अंडा-रहित कस्टम बर्थडे केक — हर उम्र के लिए ताज़ा बेक्ड।",
        budget: "₹900 – ₹2,200 / kg",
        includes: "नाम लेखन, मोमबत्ती व चाकू, डिलीवरी",
        image: "assets/themes/bday-cake.jpg"
      },
      {
        id: "bd-3",
        sub: "cake",
        badge: "Friends & Family",
        title: "Simple Home Cake-Cutting Party",
        desc: "परिवार और दोस्तों के साथ घर पर प्यारे केक और स्नैक्स वाला ख़ुशियों भरा जन्मदिन।",
        budget: "₹3,500 – ₹8,500",
        includes: "केक, लाइट सजावट, नाश्ता पैकेज",
        image: "assets/themes/birthday-2.jpg"
      },
      {
        id: "bd-4",
        sub: "setup",
        badge: "Gaon Shamiana",
        title: "Courtyard Tent & Feast Birthday",
        desc: "बड़े परिवार या गाँव में बच्चों के जन्मदिन के लिए शामियाना, कुर्सियाँ व गरमा-गरम भोज।",
        budget: "₹12,000 – ₹28,000",
        includes: "छोटा टेंट, 100 कुर्सियाँ, हलवाई खाना",
        image: "assets/tent-house.jpg"
      }
    ]
  },

  /* ==================== 7. GODH BHARAI (BABY SHOWER) ==================== */
  "baby-shower": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "jhula", label: "Floral Jhula" },
      { id: "ritual", label: "Mehendi & Rituals" }
    ],
    items: [
      {
        id: "bs-1",
        sub: "jhula",
        badge: "Jhula Setup",
        title: "Pastel & Marigold Floral Jhula",
        desc: "होने वाली माँ के लिए आरामदायक सजा हुआ लकड़ी का झूला और पेस्टल फूलों का आर्च।",
        budget: "₹14,000 – ₹32,000",
        includes: "लकड़ी का झूला, फूल सजावट, कुशन, लाइट",
        image: "assets/baby-shower.jpg"
      },
      {
        id: "bs-2",
        sub: "ritual",
        badge: "Organic Henna",
        title: "Safe Organic Baby-Shower Mehendi",
        desc: "गर्भवती महिलाओं के लिए पूरी तरह प्राकृतिक व सुरक्षित हाथों की मेहंदी।",
        budget: "₹2,500 – ₹5,500",
        includes: "केमिकल-फ्री मेहंदी, होम सर्विस",
        image: "assets/themes/mehendi-hands.jpg"
      },
      {
        id: "bs-3",
        sub: "ritual",
        badge: "Blessing Thali",
        title: "Traditional Godh Bharai Shagun Puja",
        desc: "बड़े-बुजुर्गों के आशीर्वाद, मिठाई और कलश पूजा के साथ शुभ गोद भराई।",
        budget: "₹4,500 – ₹9,000",
        includes: "पूजा थाली, मिठाई सजावट, दरी बैठने की व्यवस्था",
        image: "assets/engagement-roka.jpg"
      }
    ]
  },

  /* ==================== 8. NAMKARAN & MUNDAN ==================== */
  "namkaran": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "ritual", label: "Puja & Prasad" },
      { id: "feast", label: "Tent & Bhoj" }
    ],
    items: [
      {
        id: "nk-1",
        sub: "ritual",
        badge: "Pandit Ji",
        title: "Vedic Namkaran & Blessings",
        desc: "शुभ मुहूर्त में शिशु के नामकरण व मुंडन के लिए अनुभवी पंडित जी और पूरी पूजा।",
        budget: "₹3,500 – ₹7,500",
        includes: "पंडित जी, पूजा सामग्री सूची, संकल्प",
        image: "assets/puja-katha.jpg"
      },
      {
        id: "nk-2",
        sub: "feast",
        badge: "Halwai Bhoj",
        title: "Desi Ghee Prasad & Family Bhoj",
        desc: "पूरी-सब्ज़ी, खीर और ताज़े बूंदी के लड्डू — गाँव के परिवार और रिश्तेदारों के लिए।",
        budget: "₹220 – ₹380 / plate",
        includes: "हलवाई टीम, बर्तन, गैस भट्टी, सर्व स्टाफ़",
        image: "assets/halwai-catering.jpg"
      },
      {
        id: "nk-3",
        sub: "feast",
        badge: "Home Tent",
        title: "Courtyard Shamiana & Seating",
        desc: "घर के बाहर मेहमानों की छाया और आराम के लिए सादा-सुंदर शामियाना और कुर्सियाँ।",
        budget: "₹7,500 – ₹16,000",
        includes: "शामियाना, 100 कुर्सियाँ, दरी-गद्दा",
        image: "assets/tent-house.jpg"
      }
    ]
  },

  /* ==================== 9. ANNIVERSARY ==================== */
  "anniversary": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "dinner", label: "Lawn Dinner" },
      { id: "cake", label: "Cake & Music" }
    ],
    items: [
      {
        id: "an-1",
        sub: "dinner",
        badge: "Evening Dinner",
        title: "Candlelit Fairy-Light Lawn Dinner",
        desc: "25वीं या 50वीं सालगिरह के लिए फेयरी लाइटों के नीचे शांत और यादगार फैमिली डिनर।",
        budget: "₹18,000 – ₹45,000",
        includes: "लॉन सेटअप, लाइट कैनोपी, मोमबत्ती व फूल",
        image: "assets/anniversary-dinner.jpg"
      },
      {
        id: "an-2",
        sub: "cake",
        badge: "Cake & Celebration",
        title: "Silver / Golden Jubilee Cake Table",
        desc: "माता-पिता की सालगिरह के लिए गुलदस्ते, केक और परिवार के साथ सम्मान मंच।",
        budget: "₹8,000 – ₹18,000",
        includes: "फूल माला, बुके, एगलेस केक, सजावट",
        image: "assets/farewell-event.jpg"
      },
      {
        id: "an-3",
        sub: "dinner",
        badge: "Intimate Courtyard",
        title: "Heritage Style Family Get-Together",
        desc: "तीनों पीढ़ियों के एक साथ बैठने के लिए सुंदर गोल मेज़ें, दीये और गरम रोशनी।",
        budget: "₹15,000 – ₹35,000",
        includes: "गोल मेज़ें, कुर्सियाँ, गेंदा सजावट, साउंड",
        image: "assets/hero-celebration.jpg"
      }
    ]
  },

  /* ==================== 10. PUJA & KATHA ==================== */
  "puja-katha": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "chowki", label: "Chowki & Pandit" },
      { id: "prasad", label: "Lights & Prasad" }
    ],
    items: [
      {
        id: "pk-1",
        sub: "chowki",
        badge: "Satyanarayan Katha",
        title: "Home Chowki & Pandit Ji Katha",
        desc: "घर की दरी पर पूरे परिवार के साथ सत्यनारायण कथा, आरती और हवन का शांत आयोजन।",
        budget: "₹3,100 – ₹7,500",
        includes: "पंडित जी, चौकी सजावट, कलश व आरती थाली",
        image: "assets/puja-katha.jpg"
      },
      {
        id: "pk-2",
        sub: "chowki",
        badge: "Kalash Setup",
        title: "Traditional Kalash & Flower Arch",
        desc: "आम पत्ते, नारियल, ताजे गेंदा फूल और दीयों से सजी शुभ पूजा चौकी।",
        budget: "₹2,500 – ₹6,500",
        includes: "पीतल कलश, फूल माला, पूजा सामग्री पैक",
        image: "assets/themes/griha-kalash.jpg"
      },
      {
        id: "pk-3",
        sub: "prasad",
        badge: "Satvik Bhoj",
        title: "Pure Satvik Prasad & Bhandara",
        desc: "बिना प्याज़-लहसुन का शुद्ध सात्विक भोजन, खीर और प्रसाद के डिब्बे।",
        budget: "₹180 – ₹320 / plate",
        includes: "हलवाई टीम, बर्तन, पत्तल-दोना, प्रसाद पैकिंग",
        image: "assets/halwai-catering.jpg"
      },
      {
        id: "pk-4",
        sub: "prasad",
        badge: "Diyas & Glow",
        title: "Evening Aarti & Clay Diya Glow",
        desc: "संध्या आरती व सुंदरकांड पाठ के लिए मिट्टी के दीयों और रंगोली की भव्य रोशनी।",
        budget: "₹3,000 – ₹7,000",
        includes: "दीये, तेल-बाती, फूल, साउंड माइक",
        image: "assets/themes/diyas-2.jpg"
      }
    ]
  },

  /* ==================== 11. CHHATHI, TILAK & JANEU ==================== */
  "chhathi-janeu": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "tent", label: "Tent & Halwai" },
      { id: "music", label: "Music & Lights" }
    ],
    items: [
      {
        id: "cj-1",
        sub: "tent",
        badge: "Gaon Shamiana",
        title: "Complete Village Sanskar Tent",
        desc: "छठी, तिलक और जनेऊ के लिए बांस का रंगीन शामियाना, कुर्सियाँ और गेंदा गेट।",
        budget: "₹8,500 – ₹22,000",
        includes: "शामियाना, 150 कुर्सियाँ, दरी-गद्दा, गेट",
        image: "assets/tent-house.jpg"
      },
      {
        id: "cj-2",
        sub: "tent",
        badge: "Halwai Feast",
        title: "Traditional Village Bhoj & Laddoo",
        desc: "ताजे बूंदी के लड्डू, पूरी-सब्ज़ी और रायता बनाने वाले अनुभवी गाँव हलवाई।",
        budget: "₹240 – ₹380 / plate",
        includes: "हलवाई, लोहे की कड़ाही, भगौने, गैस चूल्हा",
        image: "assets/halwai-catering.jpg"
      },
      {
        id: "cj-3",
        sub: "music",
        badge: "Dhol & Geet",
        title: "Manglik Dholak & Baraat Band",
        desc: "तिलक व छठी में पारंपरिक ढोलक, गीत और स्वागत बैंड की पूरी टीम।",
        budget: "₹5,500 – ₹14,000",
        includes: "ढोलक/बैंड टीम, माइक व स्पीकर",
        image: "assets/themes/baraat-3.jpg"
      },
      {
        id: "cj-4",
        sub: "music",
        badge: "Lights & Generator",
        title: "House Jhalar Light & Portable DG",
        desc: "पूरे घर की सजावटी लाइटिंग और बिजली कटने पर जनरेटर की पक्की व्यवस्था।",
        budget: "₹4,500 – ₹11,000",
        includes: "झालर लाइट, बर्तन सेट, जनरेटर",
        image: "assets/bartan-generator.jpg"
      }
    ]
  },

  /* ==================== 12. RETIREMENT & FAREWELL ==================== */
  "farewell": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "stage", label: "Stage & Honor" }
    ],
    items: [
      {
        id: "fw-1",
        sub: "stage",
        badge: "Honor Stage",
        title: "Classic Garland & Bouquet Stage",
        desc: "सामुदायिक भवन में शालीन पर्दे, फूलों की माला, गुलदस्ता और केक के साथ सम्मान मंच।",
        budget: "₹10,000 – ₹24,000",
        includes: "स्टेज ड्रेप, फूल माला, बुके, कुर्सी कवर",
        image: "assets/farewell-event.jpg"
      },
      {
        id: "fw-2",
        sub: "stage",
        badge: "Community Lawn",
        title: "Evening Tea & Dinner Hall",
        desc: "वरिष्ठ नागरिकों के लिए आरामदायक बैठने, चाय-नाश्ता और शुद्ध शाकाहारी डिनर हॉल।",
        budget: "₹15,000 – ₹32,000",
        includes: "हॉल/लॉन, 100 कुर्सियाँ, साउंड माइक",
        image: "assets/banquet-venue.jpg"
      },
      {
        id: "fw-3",
        sub: "stage",
        badge: "Cake & Tea",
        title: "Sweet Memory Cake Celebration",
        desc: "साथियों और परिवार के साथ यादगार केक कटिंग व मिठाई पैकेट।",
        budget: "₹3,500 – ₹8,000",
        includes: "एगलेस केक, मिठाई ट्रे, मोमबत्ती",
        image: "assets/themes/bday-cake.jpg"
      }
    ]
  },

  /* ==================== 13. FESTIVE PARTIES ==================== */
  "festive": {
    tabs: [
      { id: "all", label: "All Themes" },
      { id: "diyas", label: "Diyas & Lights" },
      { id: "rangoli", label: "Rangoli & Decor" }
    ],
    items: [
      {
        id: "fs-1",
        sub: "diyas",
        badge: "Diwali Courtyard",
        title: "Clay Diya & Marigold Evening",
        desc: "मिट्टी के दीयों, गेंदे की माला और गर्म बल्बों की रोशनी से जगमगाता पारिवारिक आँगन।",
        budget: "₹4,500 – ₹11,000",
        includes: "दीये, फूलों की लड़ियाँ, लाइट्स",
        image: "assets/festive-party.jpg"
      },
      {
        id: "fs-2",
        sub: "diyas",
        badge: "Festival Lights",
        title: "Traditional Window & Terrace Glow",
        desc: "त्योहार के लिए घर के कोने-कोने में पारंपरिक दीयों व झालर की सुंदर सजावट।",
        budget: "₹3,500 – ₹9,000",
        includes: "दीया सेट, झालर लाइट, मिठाई सजावट",
        image: "assets/themes/diyas-3.jpg"
      },
      {
        id: "fs-3",
        sub: "rangoli",
        badge: "Rangoli Special",
        title: "Glowing Family Rangoli Art",
        desc: "मेहमानों के स्वागत के लिए हाथों से बनी रंग-बिरंगी और फूलों वाली रंगोली।",
        budget: "₹2,000 – ₹5,500",
        includes: "कलाकार, रंग व फूल सामग्री",
        image: "assets/themes/griha-rangoli.jpg"
      },
      {
        id: "fs-4",
        sub: "rangoli",
        badge: "Festival Glow",
        title: "Courtyard Diyas & Sweet Platter",
        desc: "रिश्तेदारों व पड़ोसियों के साथ त्योहार मिलन की पूरी रोशनी और मिठाई व्यवस्था।",
        budget: "₹5,000 – ₹12,000",
        includes: "दीये, सजावट, मिठाई प्लेट, साउंड",
        image: "assets/themes/diyas-4.jpg"
      }
    ]
  }
};
