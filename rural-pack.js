/* ==========================================================================
   Mangal Ayojan — Bharat / Gaon-Friendly Extension Pack
   Adds Hindi/English i18n, Tent/Halwai/Band-Baja/Bus/Generator/Bartan services,
   budget-friendly rural listings, phone/WhatsApp contacts & token advance data
   ========================================================================== */

(function () {
  const D = window.MANGAL_DATA;
  if (!D) return;

  /* ---------- Add Hindi-friendly extra cities / districts ---------- */
  const extraDistricts = [
    "Varanasi / Purvanchal",
    "Prayagraj",
    "Gorakhpur",
    "Patna / Bihar",
    "Kanpur",
    "Agra",
    "Indore",
    "Bhopal",
    "Meerut",
    "Azamgarh",
    "Jaunpur",
    "Sultanpur",
    "Ayodhya",
    "Ghazipur",
    "Ballia",
    "Mirzapur",
    "Bareilly",
    "Jhansi",
    "Mathura",
    "Aligarh",
    "Moradabad",
    "Saharanpur",
    "Gaya",
    "Muzaffarpur",
    "Darbhanga",
    "Bhagalpur",
    "Ranchi",
    "Jamshedpur",
    "Dhanbad",
    "Jabalpur",
    "Gwalior",
    "Ujjain",
    "Kota",
    "Jodhpur",
    "Bikaner",
    "Ajmer",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Nagpur",
    "Nashik",
    "Aurangabad",
    "Kolkata",
    "Chandigarh",
    "Amritsar",
    "Ludhiana",
    "Dehradun",
    "Haridwar",
    "Noida",
    "Gurugram",
    "Ghaziabad",
    "Faridabad",
    "Chennai",
    "Kochi",
    "Visakhapatnam",
    "Guwahati"
  ];
  extraDistricts.forEach(c => {
    if (!D.cities.includes(c)) D.cities.push(c);
  });

  /* ---------- Add Real Village / Kasba Service Categories ---------- */
  const ruralCategories = [
    { id: "tent", name: "Tent House & Shamiana", hi: "टेंट हाउस व शामियाना", icon: "building", desc: "Shamiana, kursi, gadda, stage & fan" },
    { id: "band", name: "Band-Baja, Ghodi & DJ", hi: "बैंड-बाजा, घोड़ी व डीजे", icon: "music", desc: "Baraat band, ghodi, dhol & DJ trolley" },
    { id: "transport", name: "Barat Bus & Gadi", hi: "बारात बस व गाड़ी", icon: "grid", desc: "Dulhe ki car, Bolero, Scorpio & bus" },
    { id: "bartan", name: "Bartan & Generator", hi: "बर्तन व जनरेटर", icon: "flame", desc: "Bhagone, gas chulha, light & generator" }
  ];
  ruralCategories.forEach(rc => {
    if (!D.categories.find(c => c.id === rc.id)) {
      D.categories.push(rc);
    }
  });

  /* ---------- Enrich existing categories with Hindi labels ---------- */
  const catHiMap = {
    all: "सभी सेवाएँ",
    venue: "मैरिज लॉन / हॉल / धर्मशाला",
    decor: "फूल व मंडप सजावट",
    catering: "हलवाई व खाना-पीना",
    photography: "फ़ोटो व वीडियो",
    pandit: "पंडित जी व पूजा सामग्री",
    makeup: "मेकअप, मेहंदी व नाई",
    bakery: "केक व मिठाई",
    entertainment: "संगीत, डीजे व ढोल",
    planner: "पूरा कार्यक्रम प्रबंधक"
  };
  D.categories.forEach(c => {
    if (catHiMap[c.id]) c.hi = catHiMap[c.id];
  });

  /* ---------- Occasion list kept focused (removed Chhathi, Tilak & Janeu) ---------- */

  /* ---------- Add Realistic Online Bookable Vendor & Venue Listings ---------- */
  const ruralListings = [
    {
      id: "r1",
      name: "Royal Marriage Hall & Mandap",
      hiName: "रॉयल मैरिज हॉल व मंडप",
      type: "venue",
      city: "Varanasi / Purvanchal",
      area: "Cantt Road & Airport Highway",
      rating: 4.9,
      reviews: 342,
      price: 45000,
      priceUnit: "per event (AC hall + mandap)",
      advanceAmount: 2000,
      priceBand: "mid",
      capacity: "150 – 1,200 guests",
      maxGuests: 1200,
      phone: "+919800001122",
      verified: true,
      featured: true,
      ruralPopular: true,
      occasions: ["wedding", "engagement", "haldi-mehendi", "birthday", "anniversary", "festive"],
      image: "assets/vendors/pro-marriage-hall.jpg",
      summary: "Crystal chandelier AC marriage hall, grand floral mandap, candlelight aisle, VIP rooms aur badi parking — online book karein.",
      hiSummary: "क्रिस्टल झूमर वाला AC मैरिज हॉल, भव्य फूलों का मंडप, VIP कमरे और बड़ी पार्किंग।",
      highlights: ["Full AC Marriage Hall", "Crystal Chandelier & Mandap", "Bridal & Guest Rooms", "Advance Sirf ₹2,000"],
      packages: [
        { name: "Engagement / Anniversary AC Hall (200 log)", price: "₹32,000" },
        { name: "Full Wedding Hall + Floral Mandap (500 log)", price: "₹75,000" },
        { name: "Grand Shaadi + Reception + Rooms (1,000 log)", price: "₹1.35 Lakh" }
      ],
      sampleReviews: [
        { author: "Ramesh Yadav", event: "Beti Ki Shaadi", rating: 5, text: "Hall aur mandap dekh kar sabhi mehmaan khush ho gaye. Lighting aur safai bahut shandar thi." }
      ]
    },
    {
      id: "r2",
      name: "Royal Feast Catering & Buffet",
      hiName: "रॉयल फीस्ट कैटरिंग व बुफे",
      type: "catering",
      city: "Prayagraj",
      area: "Civil Lines & Sabhi Zile",
      rating: 4.9,
      reviews: 418,
      price: 450,
      priceUnit: "per plate",
      advanceAmount: 1500,
      priceBand: "mid",
      capacity: "50 – 2,000 guests",
      maxGuests: 2000,
      phone: "+919800002233",
      verified: true,
      featured: true,
      ruralPopular: true,
      occasions: ["wedding", "engagement", "anniversary", "birthday", "baby-shower", "festive"],
      image: "assets/vendors/pro-catering.jpg",
      summary: "Premium veg & Jain buffet catering, live chaat & tandoor counters, stainless chafing setup aur uniformed serving staff.",
      hiSummary: "प्रीमियम वेज व जैन बुफे कैटरिंग, लाइव चाट काउंटर, देसी घी मिठाई और ट्रेंड सर्विंग स्टाफ।",
      highlights: ["Live Buffet & Chaat Counters", "Pure Veg & Jain Kitchen", "Uniformed Serving Staff", "Advance Sirf ₹1,500"],
      packages: [
        { name: "Family Party / Birthday Buffet (100 log)", price: "₹38,000" },
        { name: "Engagement / Tilak Premium Veg (200 log)", price: "₹85,000" },
        { name: "Grand Shaadi Royal Buffet + Mithai (300+ log)", price: "₹1.45 Lakh" }
      ],
      sampleReviews: [
        { author: "Suresh Tiwari", event: "Wedding Reception", rating: 5, text: "Buffet presentation bahut royal tha aur har dish garma-garam aur swadisht thi." }
      ]
    },
    {
      id: "r3",
      name: "Starlight DJ, Sound & Live Dhol",
      hiName: "स्टारलाइट डीजे, साउंड व लाइव ढोल",
      type: "band",
      city: "Gorakhpur",
      area: "Golghar & Purvanchal Region",
      rating: 4.8,
      reviews: 287,
      price: 15000,
      priceUnit: "per event",
      advanceAmount: 1000,
      priceBand: "mid",
      capacity: "Pro DJ Console + Dhol + LED Stage",
      maxGuests: 1500,
      phone: "+919800003344",
      verified: true,
      featured: true,
      ruralPopular: true,
      occasions: ["wedding", "engagement", "haldi-mehendi", "sangeet", "birthday", "festive"],
      image: "assets/vendors/pro-dj-1.jpg",
      summary: "High-power Pioneer DJ setup, LED wall lighting, smoke effects, Punjabi live dhol players aur professional sound engineer.",
      hiSummary: "हाई-पावर DJ कंसोल, LED लाइटिंग, स्मोक इफेक्ट, पंजाबी लाइव ढोल और प्रोफेशनल साउंड सिस्टम।",
      highlights: ["Pioneer Pro DJ & LED Lights", "Live Punjabi Dhol Team", "Fog & Cold Pyro Add-on", "Advance Sirf ₹1,000"],
      packages: [
        { name: "Live Dhol + Haldi / Baraat Entry", price: "₹6,500" },
        { name: "Sangeet DJ Console + Lighting + Sound", price: "₹15,000" },
        { name: "Full Wedding Pack: DJ + LED Wall + Dhol + Pyro", price: "₹32,000" }
      ],
      sampleReviews: [
        { author: "Vikas Verma", event: "Sangeet & Baraat", rating: 5, text: "Sound quality aur stage lighting ekdum zabardast thi. Pure parivaar ne khoob dance kiya!" }
      ]
    },
    {
      id: "r4",
      name: "Shahi Wedding Cars & Luxury Fleet",
      hiName: "शाही वेडिंग कार्स व लग्ज़री फ्लीट",
      type: "transport",
      city: "Patna / Bihar",
      area: "Boring Road, Danapur & All Cities",
      rating: 4.9,
      reviews: 196,
      price: 6500,
      priceUnit: "per day (with driver)",
      advanceAmount: 1000,
      priceBand: "mid",
      capacity: "Rolls-Royce, Mercedes, BMW, Innova & Bus",
      maxGuests: 52,
      phone: "+919800004455",
      verified: true,
      featured: true,
      ruralPopular: true,
      occasions: ["wedding", "engagement", "anniversary", "birthday"],
      image: "assets/vendors/pro-car.jpg",
      summary: "Dulhe ki luxury wedding car (Rolls-Royce, Mercedes, Audi, vintage), mehmaanon ke liye Innova/Scorpio aur baraat AC bus online book karein.",
      hiSummary: "दूल्हे के लिए लग्ज़री वेडिंग कार (फूलों से सजी), मेहमानों के लिए इनोवा/स्कॉर्पियो और AC बारात बस।",
      highlights: ["Fresh Flower Car Decor", "Luxury & Budget Fleet", "Uniformed Chauffeur", "Online Pakki Rasid"],
      packages: [
        { name: "Decorated Sedan / Innova (Dulha Entry)", price: "₹6,500" },
        { name: "Mercedes / BMW Luxury Wedding Car (12 Hr)", price: "₹22,000" },
        { name: "Rolls-Royce Royal Bridal Entry + Decor", price: "₹55,000" }
      ],
      sampleReviews: [
        { author: "Manoj Kumar", event: "Wedding Car Booking", rating: 5, text: "Gadi bilkul chamakti hui aur samay se pehle aa gayi. Royal entry se shaadi yaadgar ban gayi!" }
      ]
    },
    {
      id: "r5",
      name: "Shakti Lighting, Sound & Generator",
      hiName: "शक्ति लाइटिंग, साउंड व जनरेटर",
      type: "bartan",
      city: "Kanpur",
      area: "Civil Lines & Gramin Kshetra",
      rating: 4.9,
      reviews: 234,
      price: 5500,
      priceUnit: "per day",
      advanceAmount: 500,
      priceBand: "budget",
      capacity: "Silent DG, Fairy Lights & Truss Setup",
      maxGuests: 1000,
      phone: "+919800005566",
      verified: true,
      featured: false,
      ruralPopular: true,
      occasions: ["wedding", "festive", "haldi-mehendi", "sangeet", "birthday"],
      image: "assets/sangeet-dj.jpg",
      summary: "Chandelier fairy-light canopies, silent diesel generator, LED truss gates, warm home lighting aur complete sound setup.",
      hiSummary: "झूमर व फेयरी लाइट कैनोपी, साइलेंट जनरेटर, LED गेट, घर की झालर लाइटिंग और माइक-साउंड।",
      highlights: ["Silent Diesel Generator", "Chandelier & Fairy Lights", "Warm Courtyard Lighting", "Urgent Same-Day Setup"],
      packages: [
        { name: "Home Fairy Lights + Sound Mike (2 Din)", price: "₹5,500" },
        { name: "Courtyard Canopy Lights + Generator", price: "₹14,000" },
        { name: "Grand Shaadi LED Truss + Silent DG", price: "₹26,000" }
      ],
      sampleReviews: [
        { author: "Harish Gupta", event: "Wedding Lighting", rating: 5, text: "Poore venue mein behad shandar chandelier aur fairy light lagayi." }
      ]
    },
    {
      id: "r6",
      name: "Heritage Banquet & Shubh Vivah Hall",
      hiName: "हेरिटेज बैंक्वेट व शुभ विवाह हॉल",
      type: "venue",
      city: "Indore",
      area: "AB Road & Vijay Nagar",
      rating: 4.8,
      reviews: 173,
      price: 28000,
      priceUnit: "per day (banquet + rooms)",
      advanceAmount: 1500,
      priceBand: "mid",
      capacity: "100 – 800 guests",
      maxGuests: 800,
      phone: "+919800006677",
      verified: true,
      featured: false,
      ruralPopular: true,
      occasions: ["wedding", "engagement", "haldi-mehendi", "birthday", "anniversary", "festive"],
      image: "assets/vendors/pro-ballroom.jpg",
      summary: "Classical pillars, sparkling crystal chandeliers, spacious AC dining hall aur dedicated parking — shadi, engagement aur reception ke liye perfect.",
      hiSummary: "शाही पिलर्स, क्रिस्टल झूमर, विशाल AC बैंक्वेट हॉल और बड़ी पार्किंग।",
      highlights: ["Heritage Chandelier Hall", "AC Dining & Stage", "6 Rooms + Parking", "Seedhi Advance Booking"],
      packages: [
        { name: "Daytime Puja / Birthday Hall (1 Din)", price: "₹18,000" },
        { name: "Complete Marriage Banquet + Rooms (24 Hr)", price: "₹28,000" },
        { name: "2-Day Shaadi + Decor Basic Pack", price: "₹54,000" }
      ],
      sampleReviews: [
        { author: "Devendra Patel", event: "Bete Ki Shaadi", rating: 5, text: "Bahut hi shandar interior aur comfortable arrangement tha." }
      ]
    }
  ];

  /* Attach friendly default phone & token advance to all existing listings too */
  D.listings.forEach((l, i) => {
    if (!l.phone) l.phone = `+91980010${String(1000 + i * 111)}`;
    if (!l.advanceAmount) l.advanceAmount = l.priceBand === "luxury" ? 5000 : l.priceBand === "premium" ? 2000 : 1000;
  });

  /* Put rural-friendly listings in catalog alongside existing ones */
  ruralListings.forEach(rl => {
    if (!D.listings.find(x => x.id === rl.id)) {
      D.listings.unshift(rl);
    }
  });

  /* ---------- Add Village Budget Combo Packs ---------- */
  const ruralPackages = [
    {
      id: "pkg-gaon-shaadi",
      occasionId: "wedding",
      badge: "Village Special · Best Rate",
      title: "Sampurna Gaon Shaadi Combo",
      subtitle: "Tent House + Halwai + Band-Baja/Ghodi + Lighting — Ek hi booking mein!",
      price: "₹68,000",
      savings: "Save ₹14,000",
      advanceAmount: 2000,
      includes: [
        "Shamiana, Stage, 250 Kursiyan & Gadda-Razai",
        "Halwai Team + Gas Bhatti + Bartan Set (2 Din)",
        "Band-Baja + Saji Hui Ghodi + Road Light",
        "Silent Generator + Ghar Ki Jhalar Lighting"
      ],
      image: "assets/vendors/pro-marriage-hall.jpg"
    }
  ];
  ruralPackages.forEach(p => {
    if (!D.packages.find(x => x.id === p.id)) D.packages.unshift(p);
  });

  /* ---------- Add Hindi/English UI Dictionary ---------- */
  window.MANGAL_I18N = {
    hi_en: {
      stripText: "🙏 गाँव हो या शहर — अब शादी, टेंट हाउस, हलवाई, पंडित जी, बैंड-बाजा और बस सब कुछ <strong>ऑनलाइन बुक करें</strong> (सिर्फ ₹500 टोकन या नकद!)",
      stripBtn: "Village Special Combos →",
      navHome: "Home",
      navExplore: "Book Services",
      navPackages: "Combos",
      navPlanner: "Planner",
      navInvites: "E-Invites",
      navStories: "Real Stories",
      shortlistBtn: "My Bookings",
      listBizBtn: "Add Shop",
      heroBadge: "बिना लॉगिन • बिना झंझट • गाँव-शहर हर जगह ऑनलाइन बुकिंग",
      heroTitle: "शादी, पूजा, टेंट, हलवाई —<br /><em>अब सब कुछ घर बैठे बुक करें।</em>",
      heroSub: "अपना गाँव या शहर चुनें, सही रेट देखें और <strong>सिर्फ ₹500–₹1,000 टोकन या कार्यक्रम पर नकद</strong> से टेंट हाउस, हलवाई, पंडित जी, बैंड-बाजा, डीजे, बस और मैरिज हॉल ऑनलाइन बुक करें।",
      searchOccLbl: "कार्यक्रम का प्रकार",
      searchCatLbl: "क्या बुक करना है?",
      searchCityLbl: "शहर / ज़िला / गाँव",
      searchBtn: "Check Rates &amp; Book",
      howTitle: "सिर्फ 3 आसान स्टेप में ऑनलाइन बुकिंग",
      howSub: "मोबाइल चलाना आसान है तो बुकिंग भी आसान है — कोई ईमेल या पासवर्ड नहीं चाहिए!",
      step1Title: "1. कार्यक्रम व गाँव चुनें",
      step1Desc: "शादी, सगाई, हल्दी, संगीत, बर्थडे, सालगिरह या गोद भराई चुनकर अपने ज़िले की सेवाएँ देखें।",
      step2Title: "2. टेंट, हलवाई, पंडित पसंद करें",
      step2Desc: "सही दाम, फोटो और परिवारों के भरोसेमंद रिव्यू देखकर चीज़ें चुनें।",
      step3Title: "3. ऑनलाइन पक्की रसीद पाएँ",
      step3Desc: "अपना मोबाइल नंबर डालें — UPI टोकन या नकद चुनें और WhatsApp पर पर्ची पाएँ।",
      bookNow: "Book Online",
      callNow: "Call",
      viewDetails: "View Details",
      helpBannerText: "ऑनलाइन बुकिंग में कोई दिक्कत हो रही है? हमारी सहायता टीम से सीधे बात करें:"
    },
    hi: {
      stripText: "🙏 गाँव हो या शहर — अब शादी, टेंट हाउस, हलवाई, पंडित जी, बैंड-बाजा और बस सब कुछ <strong>ऑनलाइन बुक करें</strong> (सिर्फ ₹500 टोकन या नकद!)",
      stripBtn: "गाँव स्पेशल पैकेज →",
      navHome: "होम",
      navExplore: "सभी सेवाएँ व बुकिंग",
      navPackages: "बजट पैकेज",
      navPlanner: "लिस्ट व बजट",
      navInvites: "कार्ड बनाएँ",
      navStories: "असली कार्यक्रम",
      shortlistBtn: "मेरी बुकिंग",
      listBizBtn: "दुकान जोड़ें",
      heroBadge: "बिना लॉगिन • बिना झंझट • गाँव-शहर हर जगह ऑनलाइन बुकिंग",
      heroTitle: "शादी, पूजा, टेंट, हलवाई —<br /><em>अब सब कुछ घर बैठे बुक करें।</em>",
      heroSub: "अपना गाँव या शहर चुनें, रेट देखें और <strong>सिर्फ ₹500–₹1,000 टोकन या कार्यक्रम पर नकद</strong> से टेंट हाउस, हलवाई, पंडित जी, बैंड-बाजा, डीजे, बस और मैरिज हॉल पक्का बुक करें।",
      searchOccLbl: "कार्यक्रम (Function)",
      searchCatLbl: "क्या बुक करना है?",
      searchCityLbl: "आपका ज़िला / शहर",
      searchBtn: "रेट देखें व बुक करें",
      howTitle: "सिर्फ 3 आसान स्टेप में ऑनलाइन बुकिंग",
      howSub: "मोबाइल चलाना आसान है तो बुकिंग भी आसान है — कोई ईमेल या पासवर्ड नहीं चाहिए!",
      step1Title: "1. कार्यक्रम व गाँव चुनें",
      step1Desc: "शादी, सगाई, हल्दी, संगीत, बर्थडे, सालगिरह या गोद भराई चुनकर अपने ज़िले की सेवाएँ देखें।",
      step2Title: "2. टेंट, हलवाई, पंडित पसंद करें",
      step2Desc: "सही दाम, फोटो और परिवारों के भरोसेमंद रिव्यू देखकर चीज़ें चुनें।",
      step3Title: "3. ऑनलाइन पक्की रसीद पाएँ",
      step3Desc: "अपना मोबाइल नंबर डालें — UPI टोकन या नकद चुनें और WhatsApp पर पर्ची पाएँ।",
      bookNow: "अभी बुक करें",
      callNow: "कॉल करें",
      viewDetails: "रेट व जानकारी",
      helpBannerText: "ऑनलाइन बुकिंग में कोई दिक्कत हो रही है? हमारी सहायता टीम से सीधे बात करें:"
    },
    en: {
      stripText: "🙏 Village or City — now book <strong>Weddings, Tent House, Halwai, Pandit Ji, Band-Baja &amp; Buses online</strong> (₹500 token or Cash on Event!)",
      stripBtn: "Village Special Combos →",
      navHome: "Home",
      navExplore: "Book Services",
      navPackages: "Combos",
      navPlanner: "Planner",
      navInvites: "E-Invites",
      navStories: "Real Stories",
      shortlistBtn: "My Bookings",
      listBizBtn: "Add Shop",
      heroBadge: "No Login Needed • Easy Booking For Every Village &amp; Town",
      heroTitle: "Tent, Halwai, Pandit, Wedding —<br /><em>Book Everything Online.</em>",
      heroSub: "Choose your village or district, check clear rates, and book Tent House, Halwai, Pandit Ji, Band-Baja, DJ, Buses &amp; Halls with <strong>₹500 token UPI or Cash on Event</strong>.",
      searchOccLbl: "Function Type",
      searchCatLbl: "What To Book?",
      searchCityLbl: "District / City",
      searchBtn: "Check Rates &amp; Book",
      howTitle: "Online Booking in 3 Simple Steps",
      howSub: "Made simple for every family — no complicated email, password, or paperwork!",
      step1Title: "1. Choose Function &amp; Village",
      step1Desc: "Select Wedding, Engagement, Haldi, Sangeet, Birthday, Anniversary or Godh Bharai.",
      step2Title: "2. Pick Trusted Services",
      step2Desc: "Compare honest rates for Tent, Halwai, Pandit Ji, Band-Baja, DJ &amp; Buses.",
      step3Title: "3. Get Instant Booking Slip",
      step3Desc: "Enter mobile number, pick UPI token or Cash on Event, and share slip on WhatsApp.",
      bookNow: "Book Online",
      callNow: "Call",
      viewDetails: "Rates &amp; Details",
      helpBannerText: "Need help booking online? Call our family support desk directly:"
    }
  };
})();
